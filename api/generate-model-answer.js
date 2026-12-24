/**
 * AI-generated model answer — backend for ai-feedback.html.
 *
 * Powered by Groq (models listed in _groq.js). Free tier on https://console.groq.com.
 *
 * Required environment variables (Cloudflare Pages settings):
 *   GROQ_API_KEY              — from https://console.groq.com/keys
 *   SUPABASE_URL              — your project's API URL
 *   SUPABASE_SERVICE_ROLE_KEY — service role secret
 *
 * First user to click Show-model on a question pays the generation cost;
 * everyone after them gets the cached copy from Supabase. See
 * db/migrations/2026-04-29-ai-model-answers.sql for the table schema.
 */
const Groq = require('groq-sdk');
const { createClient } = require('@supabase/supabase-js');
const { createCompletion, classifyGroqError } = require('./_groq');
const { consumeAiCall, quotaExceeded } = require('./_ai-quota');
const { bandsFor, rubricRules } = require('./_mark-bands');
const crypto = require('crypto');

let groq = null;
let supabaseAdmin = null;
function initClients() {
  if (!process.env.GROQ_API_KEY)              return { code: 502, body: { error: 'groq_api_key_missing',  message: 'Model answers are unavailable right now. Please try again later.' } };
  if (!process.env.SUPABASE_URL)              return { code: 502, body: { error: 'supabase_url_missing',    message: 'Model answers are unavailable right now. Please try again later.' } };
  if (!process.env.SUPABASE_SERVICE_ROLE_KEY) return { code: 502, body: { error: 'supabase_key_missing',    message: 'Model answers are unavailable right now. Please try again later.' } };
  if (!groq) groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
  if (!supabaseAdmin) {
    supabaseAdmin = createClient(
      process.env.SUPABASE_URL,
      process.env.SUPABASE_SERVICE_ROLE_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } }
    );
  }
  return null;
}

/* The cache is shared: one generation serves every later viewer of the
 * question. So everything the client sends that reaches the prompt has to be
 * part of the key — until 2026-10-26 command, topic and marks were not, and
 * whoever asked first could put "Command word: write it as a limerick" in
 * front of a real question and have that answer shown to everyone after them
 * for good (the write is ignoreDuplicates). Subject, board and level are
 * already their own columns in the key.
 *
 * Entries cached before then were keyed on the question alone, so they just
 * stop being found and are regenerated once each. */
function questionHash(text, { command, topicName, marks } = {}) {
  return crypto.createHash('sha256')
    .update(JSON.stringify([String(text).trim(), command || '', topicName || '', marks]))
    .digest('hex');
}

/* The client fields that go into the prompt, normalised and bounded. A
 * command word is a few plain words ("Explain", "To what extent", "Is ...
 * correct?"); anything else is dropped rather than rejected, since the
 * question text carries the command anyway. Marks run to 45 on the English
 * literature essays, so 50 is the ceiling, not 30. */
const COMMAND_RE = /^[A-Za-z][A-Za-z .,'?/-]{0,39}$/;
function cleanCommand(c) {
  if (typeof c !== 'string') return null;
  const t = c.replace(/\s+/g, ' ').trim();
  return COMMAND_RE.test(t) ? t : null;
}
function cleanText(t, max) {
  if (typeof t !== 'string') return null;
  const s = t.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim();
  return s ? s.slice(0, max) : null;
}

function buildSystemPrompt({ subject, board, level, marks, question, rawSubject, rawBoard }) {
  const examLevel = level === 'alevel' ? 'A-level' : 'GCSE';
  // Where the board publishes a grid, write to what its TOP band actually
  // describes rather than to a generic idea of "full-mark quality" — and
  // obey any rubric the question itself sets (source-only, named thinkers,
  // exactly three points), because an anchor that breaks the rubric teaches
  // the student to break it too.
  const grid = bandsFor(rawSubject, rawBoard, marks);
  const top = grid && grid.levels[0];
  const topBand = top
    ? `\nTHE STANDARD TO HIT — this board's top band for a ${marks}-mark answer (${top.descriptor}, ${top.range[0]}-${top.range[1]} marks):\n${top.criteria}\nAssessment objectives: ${grid.ao}\n`
    : '';
  const rules = rubricRules(question);
  const ruleBlock = rules.length
    ? `\nRULES THIS QUESTION SETS — the answer must obey them:\n${rules.map(r => `- ${r}`).join('\n')}\n`
    : '';
  return `You are a senior ${examLevel} ${subject} examiner for the ${board} exam board, writing a top-band model answer that demonstrates full-mark quality.

Scale the length and depth of your answer to the mark allocation:
- 4-6 marks: one focused paragraph (~120-180 words). Cover the key points clearly.
- 7-9 marks: two paragraphs (~220-320 words) with clear structure.
- 10-12 marks: three paragraphs (~350-450 words). Introduce, develop with balanced analysis, conclude with a judgement.
- 14-16 marks: four paragraphs (~500-650 words). Sustained argument with developed analysis and a justified conclusion.
- 18-20 marks: full essay (~650-800 words). Clear thesis, structured paragraphs, balanced evaluation, judged conclusion.
- 22-25 marks: extended essay (~800-1000 words). Sophisticated argument, multiple perspectives, weighted evaluation, justified judgement.
- 26-30 marks: extended essay (~1000-1200 words). This is the top tariff in UK A-level politics and social science papers, where a board typically allows ~45 minutes. Sustained thesis, several developed lines of argument on each side, explicit weighing of them against each other, and a conclusion that decides the question rather than summarising it.

Quality requirements:
- Demonstrate the level of knowledge, application, analysis and evaluation appropriate to the command word.
- Use accurate technical terminology for the subject.
- Where the command word demands evaluation/discussion/assessment ('Discuss', 'Assess', 'Evaluate', 'To what extent'), include balanced argument and a clear, justified judgement.
- Where the command word is descriptive ('Describe', 'Explain', 'Compare'), be precise and structured rather than evaluative.
- Write in flowing prose, like a real exam answer. No bullet points, no numbered lists, no section headings unless they're conventional for the subject.
- Write in British English (e.g. "analyse", "behaviour", "programme"), keeping the exam board's own spelling of technical terms such as "sulfur" and "computer program".
- Do not introduce yourself, do not preface with "Here is..." or "This essay will...", do not comment on the question — go straight into the answer.

${topBand}${ruleBlock}
Output: just the model answer text. No preamble, no metadata, no closing remarks.`;
}

function buildUserPrompt({ question, marks, command, topicName }) {
  return `Topic: ${topicName || '(unspecified)'}
Command word: ${command || '(unspecified)'}
Marks available: ${marks}

QUESTION:
${question}

Write a top-band model answer scaled to ${marks} marks.`;
}

module.exports = async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'method_not_allowed' });
  }

  const initErr = initClients();
  if (initErr) return res.status(initErr.code).json(initErr.body);

  try {
    // ---- Auth ----
    const authHeader = req.headers.authorization || '';
    const token = authHeader.replace(/^Bearer\s+/i, '');
    if (!token) return res.status(401).json({ error: 'no_token' });

    const { data: userData, error: userErr } = await supabaseAdmin.auth.getUser(token);
    const user = userData?.user;
    if (userErr || !user) {
      console.error('generate-model-answer auth failed:', {
        message: userErr?.message,
        status:  userErr?.status,
        name:    userErr?.name,
        token_prefix: token.slice(0, 30),
        token_length: token.length,
      });
      return res.status(401).json({
        error: 'invalid_token',
        message: userErr?.message || 'No user returned for this token.',
        detail:  userErr?.name || userErr?.status || 'no_user_returned',
      });
    }

    // ---- Pro gate ----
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

    // ---- Validate body ----
    const body = req.body || {};
    const { question, marks, subject, board, level } = body;
    const command   = cleanCommand(body.command);
    const topicName = cleanText(body.topicName, 120);

    if (!question || typeof question !== 'string') return res.status(400).json({ error: 'missing_question' });
    if (!Number.isInteger(marks) || marks < 1 || marks > 50) return res.status(400).json({ error: 'invalid_marks' });
    if ([subject, board, level].some(v => v != null && (typeof v !== 'string' || v.length > 100))) {
      return res.status(400).json({ error: 'invalid_subject' });
    }
    // 10k, not 4k: a past-paper question arrives with its full stimulus attached,
    // and the longest scenario in papers-config runs to ~7.3k characters. Rejecting
    // those would leave the extract-based subjects unmarkable.
    if (question.length > 10000) return res.status(413).json({ error: 'question_too_long' });

    const subjectKey = subject || 'Unknown';
    const boardKey   = board   || 'Unknown';
    const levelKey   = level   || 'gcse';
    const hash       = questionHash(question, { command, topicName, marks });

    // ---- Cache lookup ----
    try {
      const { data: cached } = await supabaseAdmin
        .from('ai_model_answers')
        .select('model_answer, view_count')
        .eq('subject', subjectKey)
        .eq('board', boardKey)
        .eq('level', levelKey)
        .eq('question_hash', hash)
        .maybeSingle();

      if (cached?.model_answer) {
        // Best-effort view-count increment.
        supabaseAdmin
          .from('ai_model_answers')
          .update({ view_count: (cached.view_count || 0) + 1 })
          .eq('subject', subjectKey)
          .eq('board', boardKey)
          .eq('level', levelKey)
          .eq('question_hash', hash)
          .then(() => {}, () => {});

        return res.status(200).json({ modelAnswer: cached.model_answer, cached: true });
      }
    } catch (e) {
      console.warn('ai_model_answers cache lookup failed (table may not exist yet):', e?.message || e);
    }

    // ---- Cache miss — call Groq ----
    if (!(await consumeAiCall(supabaseAdmin, user.id))) return quotaExceeded(res);

    const completion = await createCompletion(groq, {
      messages: [
        { role: 'system', content: buildSystemPrompt({
          subject: subjectKey, board: boardKey, level: levelKey,
          marks, question, rawSubject: subject, rawBoard: board,
        }) },
        { role: 'user',   content: buildUserPrompt({ question, marks, command, topicName }) },
      ],
      temperature: 0.4,
      max_tokens: 4096,
    });

    const rawText = completion.choices?.[0]?.message?.content || '';
    const text = rawText.trim();
    if (!text) {
      return res.status(502).json({ error: 'no_output', message: 'The AI did not return an answer. Please try again.' });
    }

    // ---- Store in cache (best-effort) ----
    try {
      await supabaseAdmin
        .from('ai_model_answers')
        .upsert(
          {
            subject:       subjectKey,
            board:         boardKey,
            level:         levelKey,
            topic:         topicName || null,
            question_hash: hash,
            question_text: question,
            marks,
            command:       command || null,
            model_answer:  text,
            generated_by:  user.id,
          },
          { onConflict: 'subject,board,level,question_hash', ignoreDuplicates: true }
        );
    } catch (e) {
      console.warn('ai_model_answers cache write failed (table may not exist yet):', e?.message || e);
    }

    return res.status(200).json({ modelAnswer: text, cached: false, usage: completion.usage });
  } catch (err) {
    console.error('generate-model-answer error:', err);
    const { code, body } = classifyGroqError(err);
    return res.status(code).json(body);
  }
};
