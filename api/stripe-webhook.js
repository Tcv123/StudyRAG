const Stripe = require('stripe');
const { createClient } = require('@supabase/supabase-js');

/* Pinned so an npm upgrade cannot silently change the shape of what
 * subscriptions.retrieve returns. See the note on syncSubscriptionToProfile. */
const stripe = new Stripe((process.env.STRIPE_SECRET_KEY || '').trim(), { apiVersion: '2025-02-24.acacia' });
const WEBHOOK_SECRET = (process.env.STRIPE_WEBHOOK_SECRET || '').trim();

const supabaseAdmin = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY,
  { auth: { persistSession: false, autoRefreshToken: false } }
);

function readRawBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}

/* Stripe's plan nickname -> the value profiles.subscription_tier carries.
 * Anything not 'free' counts as Pro everywhere in the app; the specific
 * value only decides the label Settings shows. */
function mapTier(plan) {
  switch (plan) {
    case 'annual':   return 'pro_annual';
    case 'biannual': return 'pro_biannual';
    case 'monthly':  return 'pro_monthly';
    default:         return 'pro_monthly';
  }
}

const EXAM_PLAN_MONTHS = 3;

/* Same day of the month three months on, or the last day if that month is
 * shorter (30 Nov -> 28 Feb, not 2 Mar). */
function addMonths(date, months) {
  const d = new Date(date);
  const day = d.getUTCDate();
  d.setUTCDate(1);
  d.setUTCMonth(d.getUTCMonth() + months);
  const lastDay = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(day, lastDay));
  return d;
}

/* The 3-month exam plan is a single payment with no subscription behind it, so
 * this event is the only thing that switches Pro on. The end date is worked
 * out from the session, not the clock, so a retried delivery cannot extend it. */
async function grantExamPlan(session) {
  if (session.payment_status !== 'paid') return;
  const userId = session.metadata?.supabase_user_id || session.client_reference_id;
  if (!userId) {
    console.error('exam plan paid with no user id, session', session.id);
    return;
  }
  const from = new Date(session.metadata?.pro_from || session.created * 1000);
  const { error } = await supabaseAdmin
    .from('profiles')
    .update({
      stripe_customer_id:      session.customer,
      subscription_tier:       'pro_exam',
      subscription_status:     'active',
      subscription_expires_at: addMonths(from, EXAM_PLAN_MONTHS).toISOString(),
    })
    .eq('id', userId);
  if (error) {
    console.error('exam plan grant error:', error, 'user', userId, 'session', session.id);
    throw new Error('exam plan grant failed: ' + error.message);
  }
}

function mapStatus(stripeStatus) {
  switch (stripeStatus) {
    case 'trialing':            return 'trialing';
    case 'active':              return 'active';
    case 'past_due':            return 'past_due';
    case 'canceled':            return 'canceled';
    case 'unpaid':              return 'past_due';
    case 'incomplete':          return 'free';
    case 'incomplete_expired':  return 'free';
    default:                    return 'free';
  }
}

async function resolveUserId(subscription) {
  if (subscription.metadata?.supabase_user_id) {
    return subscription.metadata.supabase_user_id;
  }
  try {
    const customer = await stripe.customers.retrieve(subscription.customer);
    return customer?.metadata?.supabase_user_id || null;
  } catch {
    return null;
  }
}

/* Write the subscription onto the profile.
 *
 * This used to update pro_status, pro_plan, pro_current_period_end and
 * stripe_subscription_id. None of those columns exist on profiles, so every
 * update failed — and because the failure was only logged and the handler
 * still returned 200, Stripe treated the webhook as delivered and never
 * retried. A customer could pay, and nothing anywhere recorded it.
 *
 * The columns the rest of the app reads are subscription_tier,
 * subscription_status and subscription_expires_at. Those are what we write.
 *
 * Throws on failure rather than logging and moving on, so the handler can
 * answer Stripe with a 500 and get the delivery retried.
 *
 * Takes a subscription id and fetches it rather than trusting the event
 * payload. Events arrive in the webhook endpoint's API version, which for a
 * new Stripe account is the latest one — and from 2025-03-31 on,
 * current_period_end moved off the subscription onto its items. Read from the
 * payload, every paid subscription would have been written with no expiry
 * date. Fetching through the SDK gets the pinned version's shape every time,
 * and also means retries and out-of-order events write current state.
 */
async function syncSubscriptionToProfile(subscriptionId) {
  const subscription = await stripe.subscriptions.retrieve(subscriptionId);
  const userId = await resolveUserId(subscription);
  if (!userId) {
    console.warn('No supabase_user_id for subscription', subscription.id);
    return;
  }

  const status = mapStatus(subscription.status);
  const periodEndUnix =
    subscription.current_period_end ?? subscription.items?.data?.[0]?.current_period_end;
  const periodEnd = periodEndUnix
    ? new Date(periodEndUnix * 1000).toISOString()
    : null;

  /* A subscription that has lapsed is not a downgrade to a cheaper tier, it
   * is no subscription — and isPro() everywhere keys off tier !== 'free', so
   * leaving the tier set would keep Pro switched on for a cancelled account. */
  const live = status === 'active' || status === 'trialing' || status === 'past_due';

  /* A late event for an old, dead subscription must not switch off an exam plan
   * bought since. */
  if (!live) {
    const { data: current, error: readErr } = await supabaseAdmin
      .from('profiles')
      .select('subscription_tier, subscription_expires_at')
      .eq('id', userId)
      .maybeSingle();
    if (readErr) throw new Error('profile read failed: ' + readErr.message);
    if (current?.subscription_tier === 'pro_exam' &&
        new Date(current.subscription_expires_at) > new Date()) return;
  }

  const update = {
    stripe_customer_id:      subscription.customer,
    subscription_tier:       live ? mapTier(subscription.metadata?.plan) : 'free',
    subscription_status:     status,
    subscription_expires_at: periodEnd,
  };

  const { error } = await supabaseAdmin
    .from('profiles')
    .update(update)
    .eq('id', userId);

  if (error) {
    console.error('profile sync error:', error, 'user', userId, 'sub', subscription.id);
    throw new Error('profile sync failed: ' + error.message);
  }
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).send('method_not_allowed');
  }

  let event;
  try {
    const rawBody = await readRawBody(req);
    const sig = req.headers['stripe-signature'];
    /* The async form, because on Cloudflare the Stripe SDK verifies with
     * Web Crypto, which has no synchronous API. Node accepts either. */
    event = await stripe.webhooks.constructEventAsync(rawBody, sig, WEBHOOK_SECRET);
  } catch (err) {
    console.error('webhook signature error:', err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  try {
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object;
        if (session.mode === 'subscription' && session.subscription) {
          const sub = await stripe.subscriptions.retrieve(session.subscription);
          if (!sub.metadata?.supabase_user_id && session.client_reference_id) {
            await stripe.subscriptions.update(sub.id, {
              metadata: { ...sub.metadata, supabase_user_id: session.client_reference_id },
            });
          }
          await syncSubscriptionToProfile(sub.id);
        } else if (session.mode === 'payment' && session.metadata?.plan === 'exam') {
          await grantExamPlan(session);
        }
        break;
      }
      case 'customer.subscription.created':
      case 'customer.subscription.updated':
      case 'customer.subscription.deleted':
      case 'customer.subscription.trial_will_end': {
        await syncSubscriptionToProfile(event.data.object.id);
        break;
      }
      case 'invoice.payment_failed': {
        const invoice = event.data.object;
        // invoice.subscription moved under parent in 2025-03-31 payloads.
        const subId = invoice.subscription || invoice.parent?.subscription_details?.subscription;
        if (subId) {
          await syncSubscriptionToProfile(typeof subId === 'string' ? subId : subId.id);
        }
        break;
      }
      default:
        break;
    }
    return res.status(200).json({ received: true });
  } catch (err) {
    /* 500 on purpose. Stripe retries a non-2xx for up to three days, which is
     * the only thing standing between a transient database problem and a paid
     * subscription that the app never hears about. */
    console.error('webhook handler error:', err);
    return res.status(500).send('internal_error');
  }
};

module.exports.config = { api: { bodyParser: false } };
