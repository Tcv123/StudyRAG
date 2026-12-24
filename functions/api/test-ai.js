// Preview branch only, never merged. Runs one open-source image model on this
// site's Cloudflare AI for the handwriting accuracy tests (sample pages only,
// no student data). Refuses anyone without the token whose SHA-256 is below.
const TOKEN_SHA256 = '9ed2c05cffd9619cb18082395753833147cb069685a6b41adb60a0bce62bab54';
const MODELS = ['@cf/qwen/qwen3.8-27b', '@cf/meta/llama-4-scout-17b-16e-instruct', '@cf/mistralai/mistral-small-3.1-24b-instruct', '@cf/google/gemma-4-26b-a4b-it', '@cf/moondream/moondream3.1-9B-A2B', '@cf/moonshotai/kimi-k2.5'];
export async function onRequestPost({ request, env }) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(request.headers.get('x-test-token') || ''));
  const hex = [...new Uint8Array(digest)].map(b => b.toString(16).padStart(2, '0')).join('');
  if (hex !== TOKEN_SHA256) return new Response('Forbidden', { status: 403 });
  const { model, ...body } = await request.json();
  if (!MODELS.includes(model)) return Response.json({ error: 'model not allowed' }, { status: 400 });
  if (!env.AI) return Response.json({ error: 'no AI binding' }, { status: 500 });
  try { return Response.json(await env.AI.run(model, body)); }
  catch (e) { return Response.json({ error: String(e?.message || e) }, { status: 500 }); }
}
