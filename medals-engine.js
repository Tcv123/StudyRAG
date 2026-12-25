/* ═══════════════════════════════════════════════════════════════════════
   MEDAL ENGINE — shared award logic
   ─────────────────────────────────────────────────────────────────────
   Single source of truth for *earning* medals. medals-data.js holds the
   definitions; this file decides who has earned what and writes it.

   Loaded by:
     • Dashboard.html        — runs the full check on load
     • medals.html           — runs the full check before rendering, so the
                               Medals page can't show stale data
     • diagnostics/*.html    — awardDiagnosticMedals() for the per-run medals
                               (perfect score, all tiers correct)

   Requires supabase-config.js (window.supabaseClient) to be loaded first.
   ALL_MEDALS (medals-data.js) is optional — only needed for 'medals_all'.
═══════════════════════════════════════════════════════════════════════ */

// ── Level-aware key lookup ───────────────────────────────────────────────
// Pass an explicit level where you have one (the profile row); otherwise we
// fall back to the level cached by the Dashboard. Falling back to 'gcse' for
// an A-Level student would silently pick the wrong topic counts, so an
// explicit level always wins.
// Defined once in supabase-config.js, which every page loads first.
// `level || undefined` preserves this file's documented fallback: a falsy
// level here means "not supplied", so the cached level is used.
const _lvSuffix = (level)            => window.levelSuffix(level || undefined);
const _lvLookup = (map, base, level) => window.levelLookup(map, base, level || undefined);

// ── Subject → topic key mapping ──────────────────────────────────────────
// Key format: "SubjectName_Board"  →  topic_progress.subject value
// Keep in sync with SUBJECT_TOPICS in practice.html (same keys, same totals).
const SUBJECT_TOPIC_KEY = {
  'Computer Science_OCR': 'cs-ocr',
  'Computer Science_OCR|alevel': 'cs-ocr-alevel',
  'Mathematics_OCR B|alevel': 'maths-ocr-b-alevel',
  'Computer Science_AQA|gcse': 'cs-aqa-gcse',
  'Computer Science_AQA|alevel': 'cs-aqa-alevel',
  'Physics_Edexcel': 'physics-edexcel',
  'Physics_AQA': 'physics-aqa',
  'Combined Science_AQA|gcse': 'combined-science-aqa-gcse',
  'Physics_AQA|gcse': 'physics-aqa-gcse',
  'Physics_Edexcel|gcse': 'physics-edexcel-gcse',
  'Physics_OCR A|gcse': 'physics-ocr-a-gcse',
  'Physics_OCR A': 'physics-ocr-a',
  'Physics_OCR B': 'physics-ocr-b',
  'Physics_OCR B|gcse': 'physics-ocr-b-gcse',
  'Economics_AQA': 'economics-aqa',
  'Psychology_AQA|alevel': 'psychology-aqa-alevel',
  'Combined Science_Edexcel|gcse': 'combined-science-edexcel-gcse',
  'Combined Science_OCR A|gcse': 'combined-science-ocr-a-gcse',
  'Combined Science_OCR B|gcse': 'combined-science-ocr-b-gcse',
  'English Language_Edexcel|gcse': 'english-language-edexcel-gcse',
  'English Language_OCR|gcse': 'english-language-ocr-gcse',
  'English Language_Eduqas|gcse': 'english-language-eduqas-gcse',
  'Psychology_Edexcel|alevel': 'psychology-edexcel-alevel',
  'Psychology_OCR|alevel': 'psychology-ocr-alevel',
  'Psychology_Eduqas|alevel': 'psychology-eduqas-alevel',
  'History_AQA|gcse': 'history-aqa-gcse',
  'History_Edexcel|gcse': 'history-edexcel-gcse',
  'History_OCR A|gcse': 'history-ocr-a-gcse',
  'History_OCR B|gcse': 'history-ocr-b-gcse',
  'Sociology_AQA|alevel': 'sociology-aqa-alevel',
  'Sociology_OCR|alevel': 'sociology-ocr-alevel',
  'History_Eduqas|gcse': 'history-eduqas-gcse',
  'Sociology_Eduqas|alevel': 'sociology-eduqas-alevel',
  'English Literature_AQA|gcse': 'english-literature-aqa-gcse',
  'English Literature_Edexcel|gcse': 'english-literature-edexcel-gcse',
  'English Literature_OCR|gcse': 'english-literature-ocr-gcse',
  'English Literature_Eduqas|gcse': 'english-literature-eduqas-gcse',
  'French_AQA|gcse': 'french-aqa-gcse',
  'French_Edexcel|gcse': 'french-edexcel-gcse',
  'Spanish_AQA|gcse': 'spanish-aqa-gcse',
  'Spanish_Edexcel|gcse': 'spanish-edexcel-gcse',
  'German_AQA|gcse': 'german-aqa-gcse',
  'German_Edexcel|gcse': 'german-edexcel-gcse',
  'Religious Studies_Eduqas|gcse': 'religious-studies-eduqas-gcse',
  'Religious Studies_OCR|gcse': 'religious-studies-ocr-gcse',
  'Religious Studies_Edexcel|gcse': 'religious-studies-edexcel-gcse',
  'Religious Studies_AQA|gcse': 'religious-studies-aqa-gcse',
  'English Literature_AQA B|alevel': 'english-literature-aqa-b-alevel',
  'Mathematics_Edexcel IGCSE|gcse': 'maths-edexcel-igcse',
  'English Language_AQA|alevel': 'english-language-aqa-alevel',
  'English Language_OCR|alevel': 'english-language-ocr-alevel',
  'English Language_Edexcel|alevel': 'english-language-edexcel-alevel',
  'English Language_Eduqas|alevel': 'english-language-eduqas-alevel',
  'English Language_Edexcel IGCSE|gcse': 'english-language-edexcel-igcse',
  'Business Studies_AQA 2027|alevel': 'business-aqa-2027-alevel',
  'Business Studies_AQA|alevel': 'business-aqa-alevel',
  'Business Studies_OCR 2027|alevel': 'business-ocr-2027-alevel',
  'Business Studies_OCR|alevel': 'business-ocr-alevel',
  'Business Studies_Eduqas|alevel': 'business-eduqas-alevel',
  'English Literature_Edexcel IGCSE|gcse': 'english-literature-edexcel-igcse',
  'History_AQA|alevel': 'history-aqa-alevel',
  'Religious Studies_Edexcel Catholic|gcse': 'religious-studies-edexcel-catholic-gcse',
  'Religious Studies_AQA Catholic|gcse': 'religious-studies-aqa-catholic-gcse',
  'Religious Studies_Eduqas Catholic|gcse': 'religious-studies-eduqas-catholic-gcse',
  'History_OCR|alevel': 'history-ocr-alevel',
  'Computer Science_Edexcel|gcse': 'cs-edexcel-gcse',
  'Mathematics_Eduqas|gcse': 'maths-eduqas-gcse',
  'Computer Science_Eduqas|gcse': 'cs-eduqas-gcse',
  'Geography_Edexcel A|gcse': 'geography-edexcel-a-gcse',
  'Geography_OCR A|gcse': 'geography-ocr-a-gcse',
  'Geography_Eduqas A|gcse': 'geography-eduqas-a-gcse',
  'History_Edexcel|alevel': 'history-edexcel-alevel',
  'Biology_Eduqas|alevel': 'biology-eduqas-alevel',
  'Chemistry_Eduqas|alevel': 'chemistry-eduqas-alevel',
  'English Literature_AQA A|alevel': 'english-literature-aqa-a-alevel',
  'English Literature_Eduqas|alevel': 'english-literature-eduqas-alevel',
  'Physics_Eduqas|alevel': 'physics-eduqas-alevel',
  'English Literature_Edexcel|alevel': 'english-literature-edexcel-alevel',
  'English Literature_OCR|alevel': 'english-literature-ocr-alevel',
  'Computer Science_Eduqas|alevel': 'cs-eduqas-alevel',
  'Economics_Eduqas|alevel': 'economics-eduqas-alevel',
  'Business Studies_AQA|gcse': 'business-aqa-gcse',
  'Business Studies_Edexcel|gcse': 'business-edexcel-gcse',
  'Business Studies_OCR|gcse': 'business-ocr-gcse',
  'Business Studies_Eduqas|gcse': 'business-eduqas-gcse',
  'Law_AQA|alevel': 'law-aqa-alevel',
  'Law_OCR|alevel': 'law-ocr-alevel',
  'Law_Eduqas|alevel': 'law-eduqas-alevel',
  'Religious Studies_AQA|alevel': 'religious-studies-aqa-alevel',
  'Religious Studies_Edexcel|alevel': 'religious-studies-edexcel-alevel',
  'Religious Studies_OCR|alevel': 'religious-studies-ocr-alevel',
  'Religious Studies_Eduqas|alevel': 'religious-studies-eduqas-alevel',
  'Psychology_AQA|gcse': 'psychology-aqa-gcse',
  'Psychology_Edexcel|gcse': 'psychology-edexcel-gcse',
  'Psychology_OCR|gcse': 'psychology-ocr-gcse',
  'Sociology_AQA|gcse': 'sociology-aqa-gcse',
  'Sociology_Eduqas|gcse': 'sociology-eduqas-gcse',
  'Economics_AQA|gcse': 'economics-aqa-gcse',
  'Economics_OCR|gcse': 'economics-ocr-gcse',
  'Statistics_AQA|gcse': 'statistics-aqa-gcse',
  'Statistics_Edexcel|gcse': 'statistics-edexcel-gcse',
  'Physical Education_AQA|gcse': 'physical-education-aqa-gcse',
  'Physical Education_Edexcel|gcse': 'physical-education-edexcel-gcse',
  'Physical Education_OCR|gcse': 'physical-education-ocr-gcse',
  'Physical Education_Eduqas|gcse': 'physical-education-eduqas-gcse',
  'Physical Education_AQA|alevel': 'physical-education-aqa-alevel',
  'Physical Education_Edexcel|alevel': 'physical-education-edexcel-alevel',
  'Physical Education_OCR|alevel': 'physical-education-ocr-alevel',
  'Physical Education_Eduqas|alevel': 'physical-education-eduqas-alevel',
  'Media Studies_AQA|alevel': 'media-studies-aqa-alevel',
  'Media Studies_OCR|alevel': 'media-studies-ocr-alevel',
  'Media Studies_Eduqas|alevel': 'media-studies-eduqas-alevel',
  'French_AQA|alevel': 'french-aqa-alevel',
  'French_Edexcel|alevel': 'french-edexcel-alevel',
  'Spanish_AQA|alevel': 'spanish-aqa-alevel',
  'Spanish_Edexcel|alevel': 'spanish-edexcel-alevel',
  'German_AQA|alevel': 'german-aqa-alevel',
  'German_Edexcel|alevel': 'german-edexcel-alevel',
  'Politics_AQA|alevel': 'politics-aqa-alevel',
  'Politics_Edexcel|alevel': 'politics-edexcel-alevel',
  'Business Studies_Edexcel|alevel': 'business-edexcel-alevel',
  'Economics_Edexcel A': 'economics-edexcel-a',
  'Economics_OCR': 'economics-ocr',
  'Economics_Edexcel B': 'economics-edexcel-b',
  'Chemistry_AQA': 'chemistry-aqa',
  'Chemistry_AQA|gcse': 'chemistry-aqa-gcse',
  'Chemistry_Edexcel': 'chemistry-edexcel',
  'Chemistry_Edexcel|gcse': 'chemistry-edexcel-gcse',
  'Chemistry_OCR A': 'chemistry-ocr-a',
  'Chemistry_OCR A|gcse': 'chemistry-ocr-a-gcse',
  'Chemistry_OCR B|gcse': 'chemistry-ocr-b-gcse',
  'Chemistry_OCR B': 'chemistry-ocr-b',
  'Biology_AQA': 'biology-aqa',
  'Biology_AQA|gcse': 'biology-aqa-gcse',
  'Biology_Edexcel|gcse': 'biology-edexcel-gcse',
  'Biology_Edexcel IGCSE|gcse': 'biology-edexcel-igcse',
  'Biology_Edexcel A': 'biology-edexcel-a',
  'Biology_Edexcel B': 'biology-edexcel-b',
  'Biology_OCR A': 'biology-ocr-a',
  'Biology_OCR A|gcse': 'biology-ocr-a-gcse',
  'Biology_OCR B': 'biology-ocr-b',
  'Biology_OCR B|gcse': 'biology-ocr-b-gcse',
  'Geography_AQA': 'geography-aqa',
  'Geography_Edexcel': 'geography-edexcel',
  'Geography_OCR': 'geography-ocr',
  'Geography_AQA|gcse': 'geography-aqa-gcse',
  'Geography_Edexcel|gcse': 'geography-edexcel-gcse',
  'Geography_OCR|gcse': 'geography-ocr-gcse',
  'Geography_Eduqas|gcse': 'geography-eduqas-gcse',
  'Geography_Eduqas|alevel': 'geography-eduqas-alevel',
  'Mathematics_AQA': 'maths-aqa',
  'Mathematics_OCR|gcse': 'maths-ocr-gcse',
  'Mathematics_AQA|gcse': 'maths-aqa-gcse',
  'Mathematics_Edexcel|gcse': 'maths-edexcel-gcse',
  'Mathematics_OCR|alevel': 'maths-ocr-alevel',
  'Mathematics_Edexcel': 'maths-edexcel',
  'Further Mathematics_Edexcel': 'further-maths-edexcel',
  'Further Mathematics_AQA': 'further-maths-aqa',
  'Further Mathematics_OCR A': 'further-maths-ocr',
  'Further Mathematics_OCR B': 'further-maths-ocr-b',
  'English Language_AQA|gcse': 'english-language-aqa-gcse',
};

/* Counts per spec, keyed by the slug SUBJECT_TOPIC_KEY maps to.
 *
 * This used to be typed out by hand alongside DIAG_TOPICS, and the two
 * disagreed on five specs — Maths AQA said 17 here and 12 in the question
 * bank; Politics had already drifted to 28 against 32 within a day of being
 * added. A count that is maintained separately from the list it counts will
 * always end up doing that, so it is derived now.
 *
 * The literal below is only a fallback, for two cases:
 *   - a page that does not load topics-config.js
 *   - a subject with practice content but no diagnostic yet, so no entry in
 *     DIAG_TOPICS to count (Biology Edexcel IGCSE is the one today)
 * Anything DIAG_TOPICS does describe overrides it. */
const TOPIC_TOTAL_FALLBACK = { 'business-edexcel-alevel': 20, 'cs-ocr': 11, 'cs-ocr-alevel': 8, 'cs-aqa-gcse': 8, 'cs-aqa-alevel': 12, 'physics-edexcel': 13, 'physics-edexcel-gcse': 15, 'physics-aqa': 9, 'combined-science-aqa-gcse': 24, 'english-language-aqa-gcse': 10, 'psychology-aqa-alevel': 11, 'combined-science-edexcel-gcse': 29, 'combined-science-ocr-a-gcse': 18, 'combined-science-ocr-b-gcse': 18, 'english-language-edexcel-gcse': 10, 'english-language-ocr-gcse': 9, 'english-language-eduqas-gcse': 11, 'psychology-edexcel-alevel': 9, 'psychology-ocr-alevel': 10, 'psychology-eduqas-alevel': 11, 'history-aqa-gcse': 14, 'history-edexcel-gcse': 15, 'history-ocr-a-gcse': 15, 'history-ocr-b-gcse': 15, 'sociology-aqa-alevel': 13, 'sociology-ocr-alevel': 13, 'history-eduqas-gcse': 14, 'sociology-eduqas-alevel': 14, 'english-literature-aqa-gcse': 10, 'english-literature-edexcel-gcse': 10, 'english-literature-ocr-gcse': 10, 'english-literature-eduqas-gcse': 10, 'french-aqa-gcse': 18, 'french-edexcel-gcse': 18, 'spanish-aqa-gcse': 18, 'spanish-edexcel-gcse': 18, 'german-aqa-gcse': 18, 'german-edexcel-gcse': 18, 'religious-studies-eduqas-gcse': 15, 'religious-studies-ocr-gcse': 14, 'religious-studies-edexcel-gcse': 14, 'religious-studies-aqa-gcse': 14, 'english-literature-aqa-b-alevel': 12, 'maths-edexcel-igcse': 27, 'english-language-aqa-alevel': 25, 'english-language-ocr-alevel': 24, 'english-language-edexcel-alevel': 25, 'english-language-eduqas-alevel': 23, 'english-language-edexcel-igcse': 15, 'business-aqa-2027-alevel': 24, 'business-aqa-alevel': 23, 'business-ocr-2027-alevel': 24, 'business-ocr-alevel': 23, 'business-eduqas-alevel': 24, 'english-literature-edexcel-igcse': 11, 'history-aqa-alevel': 10, 'religious-studies-edexcel-catholic-gcse': 16, 'religious-studies-aqa-catholic-gcse': 15, 'religious-studies-eduqas-catholic-gcse': 19, 'history-ocr-alevel': 18, 'cs-edexcel-gcse': 18, 'maths-eduqas-gcse': 22, 'cs-eduqas-gcse': 19, 'geography-edexcel-a-gcse': 19, 'geography-ocr-a-gcse': 18, 'geography-eduqas-a-gcse': 20, 'geography-eduqas-a-gcse': 20, 'geography-eduqas-a-gcse': 20, 'history-edexcel-alevel': 16, 'biology-eduqas-alevel': 24, 'chemistry-eduqas-alevel': 32, 'english-literature-aqa-a-alevel': 14, 'english-literature-eduqas-alevel': 14, 'physics-eduqas-alevel': 27, 'english-literature-edexcel-alevel': 14, 'english-literature-ocr-alevel': 12, 'cs-eduqas-alevel': 17, 'economics-eduqas-alevel': 27, 'business-aqa-gcse': 23, 'business-edexcel-gcse': 23, 'business-ocr-gcse': 23, 'business-eduqas-gcse': 23, 'law-aqa-alevel': 32, 'law-ocr-alevel': 31, 'law-eduqas-alevel': 28, 'religious-studies-aqa-alevel': 31, 'religious-studies-edexcel-alevel': 33, 'religious-studies-ocr-alevel': 29, 'religious-studies-eduqas-alevel': 28, 'psychology-aqa-gcse': 17, 'psychology-edexcel-gcse': 17, 'psychology-ocr-gcse': 15, 'sociology-aqa-gcse': 20, 'sociology-eduqas-gcse': 20, 'economics-aqa-gcse': 25, 'economics-ocr-gcse': 25, 'statistics-aqa-gcse': 22, 'statistics-edexcel-gcse': 22, 'physical-education-aqa-gcse': 23, 'physical-education-edexcel-gcse': 22, 'physical-education-ocr-gcse': 22, 'physical-education-eduqas-gcse': 22, 'physical-education-aqa-alevel': 29, 'physical-education-edexcel-alevel': 29, 'physical-education-ocr-alevel': 29, 'physical-education-eduqas-alevel': 30, 'media-studies-aqa-alevel': 26, 'media-studies-ocr-alevel': 32, 'media-studies-eduqas-alevel': 28, 'french-aqa-alevel': 30, 'french-edexcel-alevel': 30, 'spanish-aqa-alevel': 29, 'spanish-edexcel-alevel': 29, 'german-aqa-alevel': 31, 'german-edexcel-alevel': 31, 'physics-aqa-gcse': 8, 'physics-ocr-a': 6, 'physics-ocr-a-gcse': 8, 'physics-ocr-b': 6, 'physics-ocr-b-gcse': 6, 'economics-aqa': 14, 'economics-edexcel-a': 8, 'economics-ocr': 8, 'economics-edexcel-b': 8, 'chemistry-aqa': 6, 'chemistry-aqa-gcse': 10, 'chemistry-edexcel': 6, 'chemistry-edexcel-gcse': 9, 'chemistry-ocr-a': 6, 'chemistry-ocr-a-gcse': 6, 'chemistry-ocr-b': 10, 'chemistry-ocr-b-gcse': 6, 'biology-aqa': 8, 'biology-aqa-gcse': 7, 'biology-edexcel-gcse': 9, 'biology-edexcel-igcse': 21, 'biology-edexcel-a': 8, 'biology-edexcel-b': 10, 'biology-ocr-a': 6, 'biology-ocr-a-gcse': 15, 'biology-ocr-b': 6, 'biology-ocr-b-gcse': 23, 'geography-aqa': 7, 'geography-edexcel': 8, 'geography-ocr': 7, 'geography-eduqas-gcse': 11, 'geography-eduqas-alevel': 10, 'maths-aqa': 12, 'maths-ocr-gcse': 19, 'maths-ocr-alevel': 12, 'maths-ocr-b-alevel': 25, 'maths-edexcel': 36, 'further-maths-edexcel': 25, 'further-maths-aqa': 19, 'further-maths-ocr': 25, 'further-maths-ocr-b': 25, 'politics-aqa-alevel': 32, 'politics-edexcel-alevel': 28 };

const TOPIC_TOTAL = (function () {
  const out = Object.assign({}, TOPIC_TOTAL_FALLBACK);
  const diag = (typeof window !== 'undefined') && window.DIAG_TOPICS;
  if (diag) {
    for (const key in SUBJECT_TOPIC_KEY) {
      const slug  = SUBJECT_TOPIC_KEY[key];
      const entry = diag[key];
      // examinedTotal wins where a spec offers optional topics a student
      // cannot all sit (Politics: one of five ideologies). Without it the
      // denominator counts topics nobody can ever complete. The rule lives in
      // topics-config.js, which is loaded wherever DIAG_TOPICS is — the
      // inline fallback only covers a caller that somehow has one but not the
      // other, and must stay identical to it.
      if (entry && entry.topics) {
        out[slug] = window.TOPICS_EXAMINED_TOTAL
          ? window.TOPICS_EXAMINED_TOTAL(entry)
          : (entry.examinedTotal || entry.topics.length);
      }
    }
  }
  return out;
})();

/* ═══════════════════════════════════════
   WRITING MEDALS
═══════════════════════════════════════ */

// user_medals has UNIQUE (user_id, medal_id), so a plain .insert() of a list
// containing any id the user already has — or the same id twice — rejects the
// WHOLE batch and every medal in it is silently lost. Always go through here:
// it de-dupes and upserts, so one clash can never cost the user the rest.
// Returns the ids that are now safely stored (empty array on failure).
async function saveMedals(userId, medalIds) {
  const ids = [...new Set(medalIds)].filter(Boolean);
  if (!ids.length) return [];
  const rows = ids.map(id => ({ user_id: userId, medal_id: id }));
  const { error } = await supabaseClient
    .from('user_medals')
    .upsert(rows, { onConflict: 'user_id,medal_id', ignoreDuplicates: true });
  if (error) {
    console.error('medals: save failed', error, ids);
    return [];
  }
  return ids;
}

/* ═══════════════════════════════════════
   PER-DIAGNOSTIC MEDALS
   Called from the diagnostic pages, which are the only place that can see
   an individual run's per-question results.
═══════════════════════════════════════ */
/* "Move a topic from red to green" needs the topic's colour BEFORE this run,
   and the 58 diagnostic pages overwrite topic_progress before they call us.
   So snapshot the student's topic colours when the page loads (a diagnostic
   takes minutes, so this lands long before the save), then compare against
   the row the run just wrote. */
let _ragBefore = null;
function _snapshotRagBefore() {
  if (_ragBefore || typeof supabaseClient === 'undefined') return _ragBefore;
  _ragBefore = Promise.resolve(supabaseClient.auth.getSession()).then(res => {
    const u = res && res.data && res.data.session && res.data.session.user;
    if (!u) return new Map();
    return Promise.resolve(supabaseClient.from('topic_progress')
      .select('subject, exam_board, topic, rag_status').eq('user_id', u.id))
      .then(({ data }) => new Map((data || []).map(r =>
        [`${r.subject}|${r.exam_board}|${r.topic}`, r.rag_status])));
  }).catch(() => new Map());
  return _ragBefore;
}
if (typeof location !== 'undefined' && /\/diagnostics\//.test(location.pathname)) {
  _snapshotRagBefore();
}

// Running counts for the "move N topics" medals. user_medals can only hold one
// row per medal, so the count lives in the account's auth metadata.
async function _bumpMoveCount(user, key) {
  const { data } = await supabaseClient.auth.getUser();
  const meta = (data && data.user && data.user.user_metadata) || {};
  const counts = Object.assign({}, meta.medal_counts || {});
  counts[key] = (counts[key] || 0) + 1;
  await supabaseClient.auth.updateUser({ data: { medal_counts: counts } });
  return counts[key];
}

async function awardDiagnosticMedals(user, results, rag) {
  if (!user || !Array.isArray(results) || !results.length) return;
  const toAward = [];

  // Colour change on the topic this run just saved.
  try {
    const before = await (_snapshotRagBefore() || Promise.resolve(new Map()));
    const { data: latest } = await supabaseClient.from('topic_progress')
      .select('subject, exam_board, topic, rag_status')
      .eq('user_id', user.id).order('updated_at', { ascending: false }).limit(1);
    const row = latest && latest[0];
    const prev = row ? before.get(`${row.subject}|${row.exam_board}|${row.topic}`) : null;
    if (row && rag === 'green' && prev === 'red') {
      toAward.push('red_to_green');
      if (await _bumpMoveCount(user, 'red_to_green') >= 5) toAward.push('red_to_green_5');
    }
    if (row && rag === 'green' && prev === 'amber') {
      if (await _bumpMoveCount(user, 'amber_to_green') >= 3) toAward.push('amber_to_green_3');
    }
    if (row) before.set(`${row.subject}|${row.exam_board}|${row.topic}`, rag);
  } catch (e) { console.warn('medals: colour-change check failed', e); }

  const perfect = rag === 'green' && results.every(r => r.pts > 0);
  if (perfect) toAward.push('perfect_score');

  // Tier Conqueror — got marks on a green, an amber AND a red question in the
  // same diagnostic.
  const tiersHit = new Set(results.filter(r => r.pts > 0).map(r => r.tier));
  if (['green', 'amber', 'red'].every(t => tiersHit.has(t))) toAward.push('all_tiers_green');

  // Hat Trick / Flawless need a running count of perfect diagnostics, which
  // nothing else records — user_medals can only ever hold one 'perfect_score'
  // row. profiles.perfect_diagnostics is that counter.
  if (perfect) {
    const { data: prof, error } = await supabaseClient
      .from('profiles').select('perfect_diagnostics').eq('id', user.id).maybeSingle();
    if (!error) {
      const count = (prof?.perfect_diagnostics || 0) + 1;
      await supabaseClient.from('profiles').update({ perfect_diagnostics: count }).eq('id', user.id);
      if (count >= 3)  toAward.push('perfect_3');
      if (count >= 10) toAward.push('perfect_10');
    }
  }

  await saveMedals(user.id, toAward);
}

/* ═══════════════════════════════════════
   FULL MEDAL CHECK
═══════════════════════════════════════ */
async function checkAndAwardMedals(user, topicRows, subjects, existingMedalIds) {
  const earned = new Set(existingMedalIds);
  const newMedals = [];
  // Must guard against newMedals too — awarding the same id twice used to
  // build a batch that violated the unique constraint and lost everything.
  function award(id) { if (!earned.has(id) && !newMedals.includes(id)) newMedals.push(id); }

  const greenTopics = topicRows.filter(t => t.rag_status === 'green').length;
  const amberTopics = topicRows.filter(t => t.rag_status === 'amber').length;
  const redTopics   = topicRows.filter(t => t.rag_status === 'red').length;
  const totalTested = topicRows.length;
  const nonRed      = greenTopics + amberTopics;

  // ── Profile (streak, name, signup date, level, perfect-run count) ──
  const { data: prof } = await supabaseClient
    .from('profiles').select('*').eq('id', user.id).single();
  const level = prof?.level;

  // Total topics across all the user's subjects — used to scale medal thresholds
  // so that they're achievable for users with fewer topics in their curriculum.
  let totalCurriculumTopics = 0;
  for (const s of subjects) {
    const key = _lvLookup(SUBJECT_TOPIC_KEY, `${s.subject}_${s.exam_board}`, level);
    totalCurriculumTopics += TOPIC_TOTAL[key] || 0;
  }
  // Scaled threshold: never require more than the user actually has
  const scale = (n) => Math.min(n, Math.max(1, totalCurriculumTopics));
  const frac  = (p) => Math.max(1, Math.ceil(totalCurriculumTopics * p));

  // ── Practice attempts (drives the practice + written-question medals) ──
  const { data: attempts } = await supabaseClient
    .from('practice_attempts')
    .select('answered, questions, details, taken_at')
    .eq('user_id', user.id)
    .order('taken_at', { ascending: false })
    .limit(500);
  const attemptRows = attempts || [];

  // ── Getting Started ──
  if (totalTested >= 1)       award('first_diagnostic');
  if (greenTopics >= 1)       award('first_green');
  if (amberTopics >= 1)       award('first_amber');
  if (subjects.length > 0)    award('setup_complete');

  // ── Diagnostic Milestones ──
  if (totalTested >= Math.min(5, scale(5)))   award('diag_5');
  if (totalTested >= Math.min(10, scale(10))) award('diag_10');
  if (totalTested >= frac(0.25))              award('diag_25');
  if (totalTested >= frac(0.5))               award('diag_50');
  if (totalCurriculumTopics > 0 && totalTested >= totalCurriculumTopics) award('diag_100');

  // perfect_score / perfect_3 / perfect_10 / all_tiers_green are awarded by
  // awardDiagnosticMedals() at the end of a run — only that has the per-question
  // results. Nothing to do here.

  // ── Green Topics ──
  if (greenTopics >= 3)  award('green_3');
  if (greenTopics >= 5)  award('green_5');
  if (greenTopics >= Math.min(10, scale(10))) award('green_10');
  if (greenTopics >= Math.min(20, Math.max(scale(20), frac(0.25)))) award('green_20');
  if (greenTopics >= Math.max(scale(50), frac(0.5))) award('green_50');

  // ── Subject Mastery ──
  let masteredCount = 0;
  for (const s of subjects) {
    const key = _lvLookup(SUBJECT_TOPIC_KEY, `${s.subject}_${s.exam_board}`, level);
    const total = TOPIC_TOTAL[key];
    if (!key || !total) continue;
    const gCount = topicRows.filter(t =>
      t.subject === s.subject && t.exam_board === s.exam_board && t.rag_status === 'green'
    ).length;
    if (gCount >= total) masteredCount++;
  }
  if (masteredCount >= 1) award('subject_master');
  if (masteredCount >= 2) award('subject_master_2');
  if (masteredCount >= subjects.length && subjects.length > 0) award('subject_master_all');

  // all_clear — every topic green
  let allGreen = subjects.length > 0;
  for (const s of subjects) {
    const key = _lvLookup(SUBJECT_TOPIC_KEY, `${s.subject}_${s.exam_board}`, level);
    const total = TOPIC_TOTAL[key];
    if (!key || !total) { allGreen = false; break; }
    const gCount = topicRows.filter(t =>
      t.subject === s.subject && t.exam_board === s.exam_board && t.rag_status === 'green'
    ).length;
    if (gCount < total) { allGreen = false; break; }
  }
  if (allGreen) award('all_clear');

  // ── Improvement ──
  if (nonRed >= 5)  award('moving_up');
  if (nonRed >= 10) award('moving_up_10');
  // red_to_green / red_to_green_5 are awarded by awardDiagnosticMedals(),
  // which sees the topic's colour before and after a run. They used to be
  // guessed from the green count, so a first-time green earned "Full
  // Turnaround" without ever having been red.
  // "No More Reds" means clearing reds, not never having had one.
  if (redTopics === 0 && totalTested > 0 && earned.has('red_to_green')) award('no_reds');

  // ── Streaks ──
  const streak = prof?.streak_count || 0;
  if (streak >= 3)   award('streak_3');
  if (streak >= 7)   award('on_fire');
  if (streak >= 14)  award('streak_14');
  if (streak >= 30)  award('streak_30');
  if (streak >= 60)  award('streak_60');
  if (streak >= 100) award('streak_100');

  // profile_complete
  if (prof?.first_name && prof?.last_name) award('profile_complete');

  // ── Time-based ──
  if (prof?.created_at) {
    const daysSince = Math.floor((Date.now() - new Date(prof.created_at).getTime()) / 86400000);
    if (daysSince >= 7)   award('one_week');
    if (daysSince >= 30)  award('one_month');
    if (daysSince >= 90)  award('three_months');
    if (daysSince >= 180) award('six_months');
    if (daysSince >= 365) award('one_year');
  }

  // ── Coverage ──
  if (totalCurriculumTopics > 0 && totalTested >= Math.ceil(totalCurriculumTopics / 2)) award('half_topics');
  if (totalCurriculumTopics > 0 && totalTested >= totalCurriculumTopics) award('all_topics_tested');

  // ── Per-Subject Firsts ──
  const subjectNames = new Set(topicRows.map(t => t.subject));
  if (subjectNames.has('Computer Science')) award('first_cs');
  if (subjectNames.has('Physics'))          award('first_physics');
  if (subjectNames.has('Economics'))        award('first_economics');
  if (subjectNames.has('Chemistry'))        award('first_chemistry');
  if (subjectNames.has('Biology'))          award('first_biology');
  if (subjectNames.has('Geography'))        award('first_geography');
  if (subjectNames.has('Mathematics'))      award('first_maths');

  // ── Amber Milestones ──
  if (amberTopics >= 5)  award('amber_5');
  if (amberTopics >= 10) award('amber_10');
  // "No More Ambers — all green!": everything tested is green, across enough
  // topics to mean something (one green topic used to earn it).
  if (amberTopics === 0 && redTopics === 0 && totalTested >= Math.min(5, scale(5))) award('amber_clear');
  // amber_to_green_3 is awarded by awardDiagnosticMedals() from real colour changes.

  // ── Diagnostic Depth ──
  // These used to demand 150/200 distinct topics tested, impossible for most
  // curricula. Repurposed: diag_150 awards once every topic has been tested,
  // diag_200 once every topic is non-red (green or amber).
  if (totalCurriculumTopics > 0 && totalTested >= totalCurriculumTopics) award('diag_150');
  if (totalCurriculumTopics > 0 && nonRed >= totalCurriculumTopics) award('diag_200');

  // daily diagnostics — count today's entries. "Today" is the student's local
  // day, like the time-of-day medals below; the UTC date would move midnight
  // to 01:00 in UK summer time.
  const localDay = (ts) => {
    const d = new Date(ts);
    return isNaN(d) ? '' : `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  };
  const today = localDay(Date.now());
  const todayRows = topicRows.filter(t => t.updated_at && localDay(t.updated_at) === today);
  if (todayRows.length >= 3)  award('daily_3_diag');
  if (todayRows.length >= 5)  award('daily_5_diag');
  if (todayRows.length >= 7)  award('daily_7_diag');
  if (todayRows.length >= 10) award('daily_10_diag');

  // all_boards_tested — every board the user studies has at least one tested topic
  let allBoardsTested = subjects.length > 0;
  for (const s of subjects) {
    const hasTopic = topicRows.some(t => t.subject === s.subject && t.exam_board === s.exam_board);
    if (!hasTopic) { allBoardsTested = false; break; }
  }
  if (allBoardsTested && subjects.length > 0) award('all_boards_tested');

  // ── Green Topics Extended ──
  if (greenTopics >= Math.max(scale(75),  frac(0.75))) award('green_75');
  if (greenTopics >= scale(100)) award('green_100');
  // green_all_one_board — check if any single subject has all topics green
  for (const s of subjects) {
    const key = _lvLookup(SUBJECT_TOPIC_KEY, `${s.subject}_${s.exam_board}`, level);
    const total = TOPIC_TOTAL[key];
    if (!key || !total) continue;
    const gCount = topicRows.filter(t =>
      t.subject === s.subject && t.exam_board === s.exam_board && t.rag_status === 'green'
    ).length;
    if (gCount >= total) { award('green_all_one_board'); break; }
  }

  // ── Practice Questions ──
  // "Questions completed" = questions actually answered, not attempts started.
  const practiceQs = attemptRows.reduce((n, a) => n + (a.answered ?? a.questions ?? 0), 0);
  if (practiceQs >= 1)   award('practice_first');
  if (practiceQs >= 10)  award('practice_10');
  if (practiceQs >= 25)  award('practice_25');
  if (practiceQs >= 50)  award('practice_50');
  if (practiceQs >= 100) award('practice_100');

  // ── Written Questions ──
  // practice.html stores per-question detail with level 'full' | 'partial' |
  // 'miss' | 'skip'; 'full' means every mark on that question was earned.
  let fullMarkQs = 0;
  for (const a of attemptRows) {
    const details = Array.isArray(a.details) ? a.details : [];
    fullMarkQs += details.filter(d => d && d.level === 'full').length;
  }
  if (fullMarkQs >= 1) award('first_written_full');
  if (fullMarkQs >= 5) award('written_5_full');

  // ── Time-of-day / calendar medals ──
  // Judged on when the student actually studied (diagnostic saves + practice
  // attempts), NOT on when this page happens to be open. Revising at 7am and
  // opening the dashboard at 9am used to miss Early Bird entirely.
  const activity = [
    ...topicRows.map(t => t.updated_at),
    ...attemptRows.map(a => a.taken_at),
  ].filter(Boolean).map(ts => new Date(ts)).filter(d => !isNaN(d));

  const diagTimes = topicRows.map(t => t.updated_at).filter(Boolean)
    .map(ts => new Date(ts)).filter(d => !isNaN(d));

  const anyDiag  = (fn) => diagTimes.some(fn);
  const anyStudy = (fn) => activity.some(fn);

  if (anyDiag(d => d.getHours() < 8))                            award('early_bird');
  if (anyDiag(d => d.getHours() >= 22))                          award('night_owl');
  if (anyStudy(d => d.getHours() < 6))                           award('dawn_grinder');
  if (anyStudy(d => d.getHours() >= 12 && d.getHours() < 13))    award('lunch_learner');
  if (anyStudy(d => d.getHours() >= 16 && d.getHours() < 19))    award('after_school');
  if (anyStudy(d => d.getHours() < 3))                           award('midnight_oil');
  if (anyStudy(d => d.getDay() === 0 || d.getDay() === 6))       award('weekend_scholar');
  if (anyStudy(d => d.getDay() === 5 && d.getHours() >= 18))     award('friday_night');
  if (anyStudy(d => d.getMonth() === 0 && d.getDate() === 1))    award('new_year');
  if (anyStudy(d => d.getMonth() === 4 || d.getMonth() === 5))   award('exam_season');
  // Weekend Warrior needs BOTH days — not necessarily the same weekend.
  if (anyStudy(d => d.getDay() === 6) && anyStudy(d => d.getDay() === 0)) award('weekend_warrior');

  // ── Comeback & Recovery ──
  // comeback_kid — studied today after a 7+ day gap
  const nonTodayRows = topicRows.filter(t => t.updated_at && localDay(t.updated_at) !== today);
  if (nonTodayRows.length > 0 && todayRows.length > 0) {
    const lastDate = nonTodayRows.reduce((max, t) => t.updated_at > max ? t.updated_at : max, '');
    if (lastDate) {
      const daysSinceLast = Math.floor((Date.now() - new Date(lastDate).getTime()) / 86400000);
      if (daysSinceLast >= 7) award('comeback_kid');
    }
  }

  // clean_sweep — a subject with tested topics but zero reds
  for (const s of subjects) {
    const subjTopics = topicRows.filter(t => t.subject === s.subject && t.exam_board === s.exam_board);
    if (subjTopics.length >= 3 && subjTopics.every(t => t.rag_status !== 'red')) {
      award('clean_sweep');
      break;
    }
  }
  // bounce_back — if any topic changed today and is amber (approximate)
  if (todayRows.some(t => t.rag_status === 'amber')) award('bounce_back');
  // red_halved — if reds are less than half of total tested
  if (totalTested >= 4 && redTopics <= Math.floor(totalTested / 4)) award('red_halved');

  // ── Multi-Subject ──
  const greenSubjects = new Set(topicRows.filter(t => t.rag_status === 'green').map(t => t.subject));
  if (greenSubjects.size >= 3) award('cross_subject_green');

  let allSubjTested = subjects.length > 0;
  for (const s of subjects) {
    if (!topicRows.some(t => t.subject === s.subject)) { allSubjTested = false; break; }
  }
  if (allSubjTested && subjects.length > 0) award('all_subjects_tested');

  // ── Streak Extended ──
  if (streak >= 150) award('streak_150');
  if (streak >= 200) award('streak_200');
  if (streak >= 365) award('streak_365');
  // weekend_streak_4 — approximate: if streak >= 28 they've studied 4 weekends
  if (streak >= 28) award('weekend_streak_4');

  // ── Speed Records ──
  const todaySubjects = new Set(todayRows.map(t => t.subject));
  if (todaySubjects.size >= 2) award('two_subj_one_day');
  const todayGreens = todayRows.filter(t => t.rag_status === 'green').length;
  if (todayGreens >= 3) award('three_green_one_day');
  if (todayGreens >= 5) award('five_green_one_day');

  // ── Medal collection meta-medals ──
  const totalEarned = earned.size + newMedals.length;
  if (totalEarned >= 10) award('medals_10');
  if (totalEarned >= 25) award('medals_25');
  if (totalEarned >= 40) award('medals_40');
  if (totalEarned >= 50) award('medals_50');
  if (totalEarned >= 75) award('medals_75');
  if (totalEarned >= 90) award('medals_90');
  if (typeof ALL_MEDALS !== 'undefined' && totalEarned >= ALL_MEDALS.length - 1) {
    award('medals_all'); // -1 because this IS a medal
  }

  // Only report back what actually made it into the database — returning
  // optimistically made the Dashboard show medals the Medals page didn't have.
  const saved = await saveMedals(user.id, newMedals);
  return new Set([...existingMedalIds, ...saved]);
}

/* ═══════════════════════════════════════
   CONVENIENCE — fetch everything, then check
   Used by pages that don't already have the data loaded (medals.html).
═══════════════════════════════════════ */
async function loadAndCheckMedals(user) {
  const [{ data: subjects }, { data: medals }, { data: topicProgress }] = await Promise.all([
    supabaseClient.from('user_subjects').select('*').eq('user_id', user.id).order('created_at'),
    supabaseClient.from('user_medals').select('medal_id').eq('user_id', user.id),
    supabaseClient.from('topic_progress')
      .select('subject, exam_board, topic, rag_status, updated_at').eq('user_id', user.id),
  ]);
  const existing = new Set((medals || []).map(m => m.medal_id));
  try {
    return await checkAndAwardMedals(user, topicProgress || [], subjects || [], existing);
  } catch (err) {
    console.error('medals: check failed', err);
    return existing;
  }
}
