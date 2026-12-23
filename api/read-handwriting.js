/**
 * Reads photos of a student's handwritten answer and returns the text, which
 * the page then sends to marking like a typed answer. Used by photo-answer.js.
 *
 * The photos are passed to the AI service and nowhere else: nothing here
 * stores or logs them, or the text read from them.
 *
 * Pro only. A read uses one of the day's AI requests.
 */
const Groq = require('groq-sdk');
const { createClient } = require('@supabase/supabase-js');
const { classifyGroqError } = require('./_groq');
const { consumeAiCall, quotaExceeded } = require('./_ai-quota');
const { UNREADABLE, languageOf, buildReadRequest, cleanReading } = require('./_handwriting');

const MAX_PHOTOS = 3;                 // the model's own limit per request
const MAX_PHOTO_CHARS = 4_000_000;    // about 3 MB; the page sends well under 1 MB

let groq = null;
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
  if (!process.env.GROQ_API_KEY || !process.env.SUPABASE_URL || !process.env.SUPABASE_SERVICE_ROLE_KEY) {
    return res.status(502).json({ error: 'not_configured' });
  }

  try {
    if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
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

    const { photos, subject } = req.body || {};
    if (!Array.isArray(photos) || !photos.length) return res.status(400).json({ error: 'missing_photo' });
    if (photos.length > MAX_PHOTOS) return res.status(400).json({ error: 'too_many_photos' });
    if (!photos.every(isPhoto)) return res.status(400).json({ error: 'invalid_photo' });

    if (!(await consumeAiCall(supabaseAdmin, user.id))) return quotaExceeded(res);

    const completion = await groq.chat.completions.create(buildReadRequest(photos, { language: languageOf(subject) }));
    const choice = completion.choices?.[0];
    const text = cleanReading(choice?.message?.content);
    if (!text) return res.status(422).json({ error: 'no_handwriting' });
    if (choice.finish_reason === 'length') return res.status(422).json({ error: 'answer_too_long' });

    // Marking a page that was mostly guesswork would cost the student marks
    // for a bad photo, so ask for a better one instead.
    const words = text.split(/\s+/).length;
    const unread = text.split(UNREADABLE).length - 1;
    if (unread > 2 && unread / words > 0.1) return res.status(422).json({ error: 'photo_unclear' });

    return res.status(200).json({ text, unread });
  } catch (err) {
    // The message only: an SDK error can carry the request, photo included.
    console.error('read-handwriting error:', err?.status, String(err?.message || err).slice(0, 300));
    const { code, body } = classifyGroqError(err);
    return res.status(code).json({ error: body.error });
  }
};
