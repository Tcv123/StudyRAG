/**
 * Shared Groq model selection for the three AI marking endpoints
 * (mark-essay, generate-model-answer, mark-against-scheme).
 *
 * WHY THIS FILE EXISTS
 * ────────────────────
 * The model id used to be a bare string copy-pasted into all three handlers.
 * In September 2026 Groq started answering those calls with
 *
 *   404 {"error":{"message":"The model `llama-3.3-70b-versatile` does not
 *   exist or you do not have access to it.","code":"model_not_found"}}
 *
 * which took down AI marking everywhere at once, surfaced to students as a raw
 * `internal_error — 404 {...}` blob, and needed a code change + deploy per
 * endpoint to repoint. Three consequences, all handled here:
 *
 *   1. The model list is ONE definition, read from env (`GROQ_MODEL`), so
 *      repointing it is a Cloudflare env edit rather than a deploy — and it cannot
 *      half-land, where two endpoints get patched and the third is forgotten.
 *   2. `createCompletion` walks a fallback chain. A model the key cannot reach
 *      is skipped rather than fatal, so losing access to one model degrades
 *      quality instead of breaking the feature. A busy model is passed over
 *      the same way, and the chain waits and tries again before giving up.
 *   3. `classifyGroqError` gives the handlers one shared error taxonomy, so a
 *      404/model problem reads as `model_unavailable` instead of being
 *      swallowed by the catch-all 500.
 *
 * functions/api/[[path]].js does not route files whose name begins with `_`, so this is
 * a plain module, not an endpoint.
 */

// Ordered best-first. Every entry must be a Groq PRODUCTION model (not
// preview) with a >=64k context window and JSON-mode support, because all
// three callers pass `response_format: { type: 'json_object' }` or lean on a
// long prompt: a 30-mark Politics essay sends a ~750-token grading anchor plus
// the student's answer.
//
// The Llama models that used to be here were shut down on 16 August 2026
// (console.groq.com/docs/deprecations). Limits are counted per model, so the
// second entry is also spare capacity when the first is busy.
const DEFAULT_MODELS = [
  'openai/gpt-oss-120b',
  'openai/gpt-oss-20b',
];

// How long one request may spend waiting for a busy provider, in total.
const MAX_WAIT_MS = 30000;
const MAX_ROUNDS = 4;

/**
 * The chain to try, best-first. `GROQ_MODEL` may name one model or a
 * comma-separated list; whatever it names goes first, and the built-in chain
 * follows as a backstop so a typo in the env var cannot take marking down.
 */
function modelCandidates() {
  const configured = String(process.env.GROQ_MODEL || '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);
  const seen = new Set(configured);
  return [...configured, ...DEFAULT_MODELS.filter(m => !seen.has(m))];
}

// True when the error means "this key cannot use this model" rather than
// "this request was bad". Only these are worth retrying on the next model —
// retrying a malformed request against every candidate would just multiply
// the latency before failing anyway.
function isModelUnavailable(err) {
  const code = err?.error?.error?.code || err?.error?.code || err?.code || '';
  if (code === 'model_not_found' || code === 'model_decommissioned') return true;
  if (err?.status === 404) return true;
  return /model.{0,20}(not found|does not exist|decommissioned)|do not have access/i
    .test(String(err?.message || ''));
}

function isRateLimited(err) {
  return err?.status === 429 || /\b429\b|rate.?limit/i.test(String(err?.message || ''));
}

// A dropped connection, a fault on the provider's side, or a model that failed
// to finish its JSON: the same request may well work a moment later.
function isTransient(err) {
  const code = err?.error?.error?.code || err?.error?.code || err?.code || '';
  if (code === 'json_validate_failed') return true;
  return err?.status >= 500 || /connection error|timed? ?out|ECONNRESET|socket hang up/i.test(String(err?.message || ''));
}

// Seconds the provider asks us to wait, from the retry-after header or, when
// that is missing, from "Please try again in 1m2.5s" in the message.
function retryAfterSeconds(err) {
  const h = err?.headers;
  const header = parseFloat(typeof h?.get === 'function' ? h.get('retry-after') : h?.['retry-after']);
  if (Number.isFinite(header)) return header;
  const m = String(err?.message || '').match(/try again in (?:(\d+)h)?(?:(\d+)m(?!s))?(?:([\d.]+)(ms|s))?/i);
  if (!m || !(m[1] || m[2] || m[3])) return null;
  return (+m[1] || 0) * 3600 + (+m[2] || 0) * 60 + (m[3] ? (m[4] === 'ms' ? m[3] / 1000 : +m[3]) : 0);
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

/**
 * chat.completions.create with a model fallback chain.
 *
 * `params` is passed through untouched apart from `model`, which is filled in
 * per attempt — so callers keep their own temperature/max_tokens/response_format.
 * Returns the completion with the model that answered attached as `_model`.
 *
 * A model that is unavailable, busy or faulty is passed over for the next one.
 * If none answered and at least one was only busy, the whole chain is tried
 * again after the wait the provider asked for, up to MAX_WAIT_MS in total: a
 * class sending answers together waits a few seconds instead of seeing an error.
 * The SDK's own retries are off, because they would wait on one busy model
 * while the next is free. Throws the LAST error once there is nothing to try.
 *
 * `wait` is replaced in the tests.
 */
async function createCompletion(groq, params, wait = sleep) {
  const candidates = modelCandidates();
  const gone = new Set();
  let waited = 0;
  let lastErr = null;

  for (let round = 0; ; round++) {
    let pause = null;   // shortest wait any model asked for this round, in ms

    for (const model of candidates) {
      if (gone.has(model)) continue;
      try {
        const completion = await groq.chat.completions.create({ ...params, model }, { maxRetries: 0 });
        completion._model = model;
        // Worth a log line: a served-by-fallback response is a quiet warning
        // that the primary model needs attention before the chain runs out.
        if (model !== candidates[0]) {
          console.warn(`[groq] served by fallback model "${model}" — primary "${candidates[0]}" unavailable or busy`);
        }
        return completion;
      } catch (err) {
        if (isModelUnavailable(err)) {
          console.error(`[groq] model "${model}" unavailable: ${err?.message || err}`);
          gone.add(model);
          lastErr = lastErr || err;
          continue;
        }
        const busy = isRateLimited(err);
        if (!busy && !isTransient(err)) throw err;
        console.warn(`[groq] model "${model}" ${busy ? 'busy' : 'failed'}: ${err?.message || err}`);
        const ms = (retryAfterSeconds(err) ?? 2 ** round) * 1000;
        if (pause === null || ms < pause) { pause = ms; lastErr = err; }
      }
    }

    if (pause === null) throw lastErr || new Error('No Groq model candidates configured.');
    // Up to a second extra, so answers sent together do not all come back together.
    pause += 250 + Math.random() * 750;
    if (round + 1 >= MAX_ROUNDS || waited + pause > MAX_WAIT_MS) throw lastErr;
    await wait(pause);
    waited += pause;
  }
}

/**
 * Map a thrown Groq error onto the { code, body } shape the handlers return.
 * The provider's own wording stays in the server log (each handler logs the
 * error): it names our account and means nothing to a student.
 */
function classifyGroqError(err) {
  const msg = String(err?.message || err);

  if (isModelUnavailable(err)) {
    console.error(`[groq] no configured model is reachable (tried: ${modelCandidates().join(', ')})`);
    return { code: 503, body: { error: 'model_unavailable', message: 'AI marking is unavailable right now. Please try again later.' } };
  }
  if (isRateLimited(err) || /quota/i.test(msg)) {
    const secs = retryAfterSeconds(err);
    const when = secs === null || secs <= 60 ? 'in a minute'
      : secs < 3600 ? `in about ${Math.ceil(secs / 60)} minutes`
      : 'later today or tomorrow';
    return { code: 429, body: { error: 'rate_limited', message: `Lots of students are using the AI right now. Please try again ${when}.` } };
  }
  if (/401|API key|invalid.*key/i.test(msg)) return { code: 502, body: { error: 'api_key_invalid', message: 'AI marking is unavailable right now. Please try again later.' } };
  return { code: 500, body: { error: 'internal_error', message: 'Something went wrong with the AI. Please try again.' } };
}

module.exports = { DEFAULT_MODELS, MAX_WAIT_MS, modelCandidates, isModelUnavailable, retryAfterSeconds, createCompletion, classifyGroqError };
