/**
 * Per-user daily cap on AI calls, shared by mark-essay, mark-against-scheme
 * and generate-model-answer. The count lives in Postgres
 * (db/migrations/2026-10-10-ai-daily-quota.sql) because a serverless function
 * remembers nothing between invocations.
 *
 * Call it immediately before the Groq request, after any cache hit has
 * returned, so only real model calls are charged.
 *
 * Fails open: if the function is missing (migration not run) or Postgres
 * errors, the call is allowed and the problem is logged. A broken counter
 * should not lock every Pro student out of marking.
 *
 * Also counts the few free markings a student without Pro gets (mark-essay
 * only); see "Free trial" below.
 */
const DEFAULT_LIMIT = 100;

function dailyLimit() {
  const n = parseInt(process.env.AI_DAILY_LIMIT, 10);
  return Number.isFinite(n) && n > 0 ? n : DEFAULT_LIMIT;
}

async function consumeAiCall(supabaseAdmin, userId) {
  try {
    const { data, error } = await supabaseAdmin.rpc('consume_ai_call', { p_user: userId, p_limit: dailyLimit() });
    if (error) {
      console.warn('consume_ai_call failed (migration may not be applied):', error.message);
      return true;
    }
    return data === true;
  } catch (e) {
    console.warn('consume_ai_call threw:', e?.message || e);
    return true;
  }
}

// The response every endpoint sends when the cap is reached.
function quotaExceeded(res) {
  return res.status(429).json({
    error: 'daily_limit_reached',
    message: `You've used today's ${dailyLimit()} AI marking requests. The limit resets at midnight UTC.`,
  });
}

// ── Free trial ──────────────────────────────────────────────────────────
// A free student gets this many AI markings in total, ever, not per day. The
// count is the same ai_usage table, added up over every day, so a student
// who was once on Pro has already used theirs.
//
// Unlike the daily cap this fails CLOSED: with no working counter a free
// account could mark without limit, on the allowance Pro students pay for.
const FREE_MARKINGS = 3;

async function freeUsage(supabaseAdmin, userId) {
  const { data, error } = await supabaseAdmin.from('ai_usage').select('day, calls').eq('user_id', userId);
  if (error) throw new Error(`ai_usage read failed: ${error.message}`);
  const today = new Date().toISOString().slice(0, 10);
  let earlier = 0, now = 0;
  for (const row of data || []) {
    if (String(row.day).slice(0, 10) === today) now += row.calls; else earlier += row.calls;
  }
  return { earlier, today: now, day: today };
}

async function freeMarkingsLeft(supabaseAdmin, userId) {
  try {
    const u = await freeUsage(supabaseAdmin, userId);
    return Math.max(0, FREE_MARKINGS - u.earlier - u.today);
  } catch (e) {
    console.warn('freeMarkingsLeft:', e?.message || e);
    return 0;
  }
}

// Takes one free marking. The database counts and checks in one statement, so
// two requests sent together cannot both take the last one.
async function consumeFreeMarking(supabaseAdmin, userId) {
  try {
    const { earlier } = await freeUsage(supabaseAdmin, userId);
    const allowedToday = FREE_MARKINGS - earlier;
    if (allowedToday < 1) return false;
    const { data, error } = await supabaseAdmin.rpc('consume_ai_call', { p_user: userId, p_limit: allowedToday });
    if (error) throw new Error(error.message);
    return data === true;
  } catch (e) {
    console.warn('consumeFreeMarking:', e?.message || e);
    return false;
  }
}

// Gives a free marking back when the AI service failed and the student got
// nothing for it.
async function refundFreeMarking(supabaseAdmin, userId) {
  try {
    const { today, day } = await freeUsage(supabaseAdmin, userId);
    if (today < 1) return;
    // Matching on the count read above: if another request has changed it
    // since, this updates nothing rather than overwriting it.
    await supabaseAdmin.from('ai_usage').update({ calls: today - 1 })
      .eq('user_id', userId).eq('day', day).eq('calls', today);
  } catch (e) {
    console.warn('refundFreeMarking:', e?.message || e);
  }
}

module.exports = {
  consumeAiCall, quotaExceeded,
  FREE_MARKINGS, freeMarkingsLeft, consumeFreeMarking, refundFreeMarking,
};
