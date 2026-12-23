/**
 * Guards everything under /pro/: model answers, the AI-feedback essay banks
 * and each past paper's questions + mark schemes. scripts/build-cloudflare.js
 * moves those files there; this function hands them out only to a signed-in
 * user with an active Pro subscription, or an admin (the coverage pages).
 *
 * Until 2026-12-23 they were ordinary public files. The pages showed a lock
 * screen to free users, but the files themselves downloaded for anyone.
 *
 * The browser sends the Supabase access token as a Bearer header
 * (window.proFetch in supabase-config.js). The Pro test is the same one the
 * /api AI endpoints use.
 */
import { createClient } from '@supabase/supabase-js';

const json = (status, error) =>
  Response.json({ error }, { status, headers: { 'Cache-Control': 'no-store' } });

export async function onRequest({ request, env, next }) {
  if (request.method !== 'GET' && request.method !== 'HEAD') {
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } });
  }

  const token = (request.headers.get('authorization') || '').replace(/^Bearer\s+/i, '').trim();
  if (!token) return json(401, 'no_token');

  const url = (env.SUPABASE_URL || '').trim();
  const key = (env.SUPABASE_SERVICE_ROLE_KEY || '').trim();
  if (!url || !key) {
    console.error('[pro] SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY is not set');
    return json(500, 'not_configured');
  }
  const admin = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });

  const { data: userData, error: userErr } = await admin.auth.getUser(token);
  const user = userData?.user;
  if (userErr || !user) return json(401, 'invalid_token');

  const { data: profile, error: profileErr } = await admin
    .from('profiles')
    .select('subscription_tier, subscription_status, subscription_expires_at, is_admin')
    .eq('id', user.id)
    .maybeSingle();
  if (profileErr) {
    console.error('[pro] could not read profile', profileErr);
    return json(500, 'profile_unavailable');
  }

  const tier = profile?.subscription_tier || 'free';
  const status = profile?.subscription_status || 'active';
  const exp = profile?.subscription_expires_at ? new Date(profile.subscription_expires_at) : null;
  const isPro = tier !== 'free' && ['active', 'trialing'].includes(status) && (!exp || exp > new Date());
  if (!isPro && profile?.is_admin !== true) return json(403, 'pro_required');

  // The static file at this path.
  const asset = await next();
  const res = new Response(asset.body, asset);
  // Per user: never in a shared cache. A few minutes in the browser's own.
  res.headers.set('Cache-Control', 'private, max-age=300');
  res.headers.set('Vary', 'Authorization');
  return res;
}
