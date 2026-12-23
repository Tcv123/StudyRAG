/**
 * Reads one photo of a student's handwritten answer and returns the text, which
 * the page then sends to marking like a typed answer. Used by photo-answer.js.
 *
 * The photo is passed to Cloudflare's AI models and nowhere else: nothing here
 * stores or logs it, or the text read from it.
 *
 * Pro only. A read uses one of the day's AI requests.
 */
const { createClient } = require('@supabase/supabase-js');
const { consumeAiCall, quotaExceeded } = require('./_ai-quota');
const { UNREADABLE, languageOf, turnNeeded, readHandwriting } = require('./_handwriting');

const MAX_PHOTO_CHARS = 4_000_000;    // about 3 MB; the page sends well under 1 MB

let supabaseAdmin = null;

// Only a photo sent in the request itself. A web address is refused, so this
// cannot be used to make the AI service fetch other sites.
const isPhoto = (p) => typeof p === 'string' && p.length <= MAX_PHOTO_CHARS
  && /^data:image\/jpeg;base64,[A-Za-z0-9+/]+={0,2}$/.test(p);

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }
  if (!req.ai || !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(502).json({ error: 'not_configured' });
  }

  try {
    if (!supabaseAdmin) {
      supabaseAdmin = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY,
        { auth: { persistSession: false, autoRefreshToken: false } });
    }

    const token = (req.headers.authorization || '').replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ error: 'no_token' });
    const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
    const user = userData?.user;
    if (userErr || !user) return res.status(401).json({ error: 'invalid_token' });

    const { data: profile } = await supabaseAdmin
      .from('profiles')
      .select('subscription_tier, subscription_status, subscription_expires_at')
      .eq('id', user.id)
      .single();
    const tier = profile?.subscription_tier || 'free';
    const status = profile?.subscription_status || 'active';
    const exp = profile?.subscription_expires_at ? new Date(profile.subscription_expires_at) : null;
    const isPro = tier !== 'free' && ['active', 'trialing'].includes(status) && (!exp || exp > new Date());
    if (!isPro) return res.status(403).json({ error: 'pro_required' });

    // `sheet` is the photo at all four turns, sent the first time only.
    const { photo, sheet, subject } = req.body || {};
    if (!photo) return res.status(400).json({ error: 'missing_photo' });
    if (!isPhoto(photo) || (sheet && !isPhoto(sheet))) return res.status(400).json({ error: 'invalid_photo' });

    if (!(await consumeAiCall(supabaseAdmin, user.id))) return quotaExceeded(res);

    const run = (model, request) => req.ai.run(model, request);
    // Sideways or upside down: the page turns it and sends it again.
    const turn = sheet ? await turnNeeded(run, sheet) : 0;
    if (turn) return res.status(200).json({ turn });
    const { text, unsure } = await readHandwriting(run, photo, { language: languageOf(subject) });
    if (!text) return res.status(422).json({ error: 'no_handwriting' });

    // Marking a page that was mostly guesswork would cost the student marks
    // for a bad photo, so ask for a better one instead.
    const words = text.split(/\s+/).length;
    const unread = text.split(UNREADABLE).length - 1;
    if (unread > 2 && unread / words > 0.1) return res.status(422).json({ error: 'photo_unclear' });
    if (words > 8 && unsure.length / words > 0.4) return res.status(422).json({ error: 'photo_unclear' });

    return res.status(200).json({ text, unread, unsure });
  } catch (err) {
    // The message only: an error can carry the request, photo included.
    const msg = String(err?.message || err).slice(0, 300);
    console.error('read-handwriting error:', msg);
    if (/too long/.test(msg)) return res.status(422).json({ error: 'answer_too_long' });
    if (/429|rate|capacity|neurons|limit/i.test(msg)) return res.status(429).json({ error: 'rate_limited' });
    return res.status(502).json({ error: 'read_failed' });
  }
};
