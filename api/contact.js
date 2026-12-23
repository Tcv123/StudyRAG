/**
 * Contact form endpoint — sends submitted messages to the site owner.
 *
 * Uses Resend (https://resend.com) — free tier: 100 emails/day, 3000/month.
 * No npm package needed; it's a plain HTTP POST.
 *
 * Required environment variable (Cloudflare Pages settings):
 *   RESEND_API_KEY  — from https://resend.com/api-keys (free account)
 *
 * The "from" address must be a domain you've verified in Resend.
 * During testing you can use onboarding@resend.dev as the from address.
 *
 * This used to fall back to a key written into the source. That key was
 * therefore published — this repo is public — and had to be revoked. It also
 * hid its own absence: the form kept working with RESEND_API_KEY unset, so
 * nobody noticed the variable had never been added, and the first endpoint
 * that genuinely needed it (api/cron/setup-reminder.js) failed with no
 * obvious cause. A missing key now fails immediately and loudly in the logs.
 */

/* Where the form lands, and who may post to it.
 *
 * Until 2026-10-07 this delivered to a personal Gmail address and answered
 * Access-Control-Allow-Origin: * — so any site on the internet could post
 * through it, and every enquiry about a company matter arrived in a personal
 * inbox. The company has its own address now, and the form is for this site. */
const CONTACT_INBOX = process.env.CONTACT_INBOX || 'TChandranivasan@raglearning.uk';

const ALLOWED_ORIGINS = [
  'https://www.raglearning.uk',
  'https://raglearning.uk',
  'https://raglearning.pages.dev',
];

module.exports = async function handler(req, res) {
  const origin = req.headers.origin;
  if (origin && ALLOWED_ORIGINS.includes(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Vary', 'Origin');
  }
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') return res.status(200).end();

  /* A browser on another site sends an Origin header; curl and the page's own
   * same-origin fetch may not. Reject only what we can see is cross-site. */
  if (origin && !ALLOWED_ORIGINS.includes(origin)) {
    return res.status(403).json({ error: 'Forbidden' });
  }
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  /* Spam limits, added 2026-12-23. Before this, a script could post here as
   * fast as it liked: every post was an email to the company inbox and used
   * up the Resend daily quota that the reminder emails share.
   *   - A browser always sends Origin on this POST; a bare script often does not.
   *   - `website` is a hidden field people never see; bots fill it in. They
   *     are told it worked, so they have no reason to try another way.
   *   - `elapsed` is how long the form was open. Under 3 seconds is a script.
   *   - Field lengths are capped.
   *   - At most RATE_LIMIT sends per hour from one connection (see rateLimited). */
  if (!origin) return res.status(403).json({ error: 'Forbidden' });

  const { name, email, subject, message, website, elapsed } = req.body || {};

  if (website) return res.status(200).json({ ok: true });
  if (typeof elapsed !== 'number' || elapsed < 3000) {
    return res.status(400).json({ error: 'Please wait a moment and try again.' });
  }

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if ([name, email, message].some(v => typeof v !== 'string') || (subject != null && typeof subject !== 'string')) {
    return res.status(400).json({ error: 'Name, email and message are required.' });
  }
  if (name.length > 100 || email.length > 254 || (subject || '').length > 200 || message.length > 5000) {
    return res.status(413).json({ error: 'That message is too long. Please keep it under 5,000 characters.' });
  }

  if (await rateLimited(req.headers['cf-connecting-ip'])) {
    return res.status(429).json({ error: 'You have sent several messages already. Please try again in an hour, or email us directly.' });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: 'Please enter a valid email address.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    /* Deliberately vague to the caller. This endpoint is public and
     * unauthenticated, so it must not report which piece of configuration is
     * missing — unlike the cron route, which only answers to CRON_SECRET and
     * can afford to name the variable. The detail goes to the log instead. */
    console.error('[contact] RESEND_API_KEY is not set — cannot send');
    return res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }

  const subjectLine = subject
    ? `[RAG Learning Contact] ${subject}`
    : `[RAG Learning Contact] Message from ${name}`;

  const html = `
    <div style="font-family:sans-serif;max-width:560px;margin:0 auto;">
      <h2 style="margin-bottom:4px;">New contact form submission</h2>
      <p style="color:#666;margin-top:0;">From the RAG Learning support page</p>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;">
      <table style="width:100%;border-collapse:collapse;">
        <tr><td style="padding:8px 0;font-weight:600;width:100px;">Name</td><td style="padding:8px 0;">${escHtml(name)}</td></tr>
        <tr><td style="padding:8px 0;font-weight:600;">Email</td><td style="padding:8px 0;"><a href="mailto:${escHtml(email)}">${escHtml(email)}</a></td></tr>
        ${subject ? `<tr><td style="padding:8px 0;font-weight:600;">Subject</td><td style="padding:8px 0;">${escHtml(subject)}</td></tr>` : ''}
      </table>
      <hr style="border:none;border-top:1px solid #e5e7eb;margin:20px 0;">
      <h3 style="margin-bottom:8px;">Message</h3>
      <p style="white-space:pre-wrap;line-height:1.6;">${escHtml(message)}</p>
    </div>
  `;

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: 'RAG Learning <contact@raglearning.uk>',
        to: [CONTACT_INBOX],
        reply_to: email,
        subject: subjectLine,
        html,
      }),
    });

    if (!response.ok) {
      const err = await response.text();
      console.error('Resend error:', err);
      return res.status(500).json({ error: 'Failed to send message. Please try again.' });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error('Contact send error:', err);
    return res.status(500).json({ error: 'Failed to send message. Please try again.' });
  }
};

function escHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* Per-connection limit kept in Cloudflare's edge cache, so it needs no
 * database. The address is hashed (with a fixed prefix) and the entry expires
 * after an hour; nothing is stored anywhere else. The cache is per data
 * centre, so this stops a script hammering the form, not a spread-out botnet.
 * Fails open: if the cache API is missing, the send goes ahead. */
const RATE_LIMIT = 5;
async function rateLimited(ip) {
  try {
    const cache = globalThis.caches && globalThis.caches.default;
    if (!cache || !ip) return false;
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rag-contact:' + ip));
    const id = Array.from(new Uint8Array(digest)).map(b => b.toString(16).padStart(2, '0')).join('').slice(0, 32);
    const keyUrl = `https://contact-rate.raglearning.internal/${id}`;
    const hit = await cache.match(keyUrl);
    const count = hit ? parseInt(await hit.text(), 10) || 0 : 0;
    if (count >= RATE_LIMIT) return true;
    await cache.put(keyUrl, new Response(String(count + 1), { headers: { 'Cache-Control': 'max-age=3600' } }));
    return false;
  } catch (e) {
    console.warn('[contact] rate limit check failed:', e?.message || e);
    return false;
  }
}
