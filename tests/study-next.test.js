/* ═══════════════════════════════════════════════════════════════════════
   STUDY NEXT, MARK POINTS AND FREE AI MARKING TESTS
   ─────────────────────────────────────────────────────────────────────
   Run with:  node tests/study-next.test.js
   No dependencies, no network. The topic picker and the links run against
   the real topics-config.js and the real pages; the mark-scheme reader runs
   against every shipped practice bank.
═══════════════════════════════════════════════════════════════════════ */
const fs = require('fs');
const vm = require('vm');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(ROOT, f), 'utf8');

let passed = 0, failed = 0;
function check(name, cond, detail) {
  if (cond) { passed++; return; }
  failed++; console.log(`  FAIL ${name}${detail ? ' — ' + detail : ''}`);
}

function load(files, level) {
  const w = { localStorage: { getItem: k => (k === 'cached_level' ? level : null) }, URLSearchParams, console };
  w.window = w;
  vm.createContext(w);
  files.forEach(f => vm.runInContext(read(f), w, { filename: f }));
  return w;
}

/* ── Study next ────────────────────────────────────────────────────── */
{
  const w = load(['level-config.js', 'topics-config.js', 'study-next.js'], 'a-level');
  const NOW = Date.parse('2027-03-01T12:00:00Z');
  const ago = d => new Date(NOW - d * 86400000).toISOString();
  const eco = { subject: 'Economics', exam_board: 'AQA' };
  const bio = { subject: 'Biology', exam_board: 'AQA' };
  const row = (s, topic, rag, days) => ({ ...s, topic, rag_status: rag, updated_at: ago(days) });
  const run = o => w.STUDY_NEXT.suggest({ subjects: [eco], topicRows: [], attempts: [], now: NOW, ...o });

  let r = run({});
  check('untested: first topic, straight to the diagnostic', r[0].topicId === '3.1.1' && r[0].step === 'diagnostic' && r[0].status === 'untested');

  r = run({ topicRows: [row(eco, '3.1.4', 'red', 3), row(eco, '3.1.2', 'amber', 3)] });
  check('red comes first, and starts with the notes', r[0].topicId === '3.1.4' && r[0].step === 'notes');
  check('amber comes after untested', r.findIndex(x => x.topicId === '3.1.2') === r.length - 1);

  const attempt = (pct, days) => ({ ...eco, topic: '3.1.4', pct, taken_at: ago(days) });
  r = run({ topicRows: [row(eco, '3.1.4', 'red', 3)], attempts: [attempt(80, 1)] });
  check('good practice since the test: retest', r[0].topicId === '3.1.4' && r[0].step === 'diagnostic' && r[0].group === 1);
  r = run({ topicRows: [row(eco, '3.1.4', 'red', 3)], attempts: [attempt(80, 5)] });
  check('practice from before the test does not count', r[0].step === 'notes');
  r = run({ topicRows: [row(eco, '3.1.4', 'red', 3)], attempts: [attempt(40, 1)] });
  check('weak practice since the test: practise again', r[0].step === 'practice');

  const green = r => r.some(x => x.status === 'green');
  check('a fresh green topic is left alone', !green(run({ topicRows: [row(eco, '3.1.1', 'green', 13)] })));
  check('a green topic left 15 days comes back', green(run({ topicRows: [row(eco, '3.1.1', 'green', 15)] })));
  check('practice counts as touching a green topic', !green(run({
    topicRows: [row(eco, '3.1.1', 'green', 30)], attempts: [{ ...eco, topic: '3.1.1', pct: 20, taken_at: ago(2) }] })));

  const exam = { Economics: '2027-05-20', Biology: '2027-05-10' };
  const both = [row(eco, '3.1.4', 'red', 3), row(bio, 'T2', 'red', 3)];
  r = run({ subjects: [eco, bio], topicRows: both, examRows: s => [{ date: '2026-05-01' }, { date: exam[s] }] });
  check('nearest exam first, past exams ignored', r[0].subject === 'Biology' && r[0].examDays === 70, `${r[0].subject} ${r[0].examDays}`);
  check('the reason names the exam', /Biology exam is in 70 days/.test(w.STUDY_NEXT.reason(r[0])));
  r = run({ subjects: [eco, bio], topicRows: both });
  check('no exam dates still works', r[0].subject === 'Economics' && r[0].examDays === null);

  check('unknown and unavailable subjects are skipped',
    run({ subjects: [{ subject: 'Nope', exam_board: 'AQA' }] }).length === 0 && run({ isAvailable: () => false }).length === 0);

  // Options: the Psychology options a student did not choose never come up.
  const psy = Object.keys(w.DIAG_TOPICS).find(k => w.DIAG_TOPICS[k].optionGroups);
  const entry = w.DIAG_TOPICS[psy], g = entry.optionGroups[0];
  const cut = psy.split('|')[0].indexOf('_');
  const all = { subject: psy.slice(0, cut), exam_board: psy.split('|')[0].slice(cut + 1) };
  const some = run({ subjects: [{ ...all, options: { [g.key]: g.choices[0].value } }] });
  check('options not chosen are left out', some.length < run({ subjects: [all] }).length && some.length > 0);

  // Every link of every topic of every course leads to a real page and topic.
  for (const key of Object.keys(w.DIAG_TOPICS)) {
    const [base, suffix] = key.split('|');
    const i = base.indexOf('_');
    const lw = load(['level-config.js', 'topics-config.js', 'study-next.js'], suffix === 'gcse' ? 'gcse' : 'a-level');
    const s = { subject: base.slice(0, i), exam_board: base.slice(i + 1) };
    if (lw.levelLookup(lw.DIAG_TOPICS, base) !== lw.DIAG_TOPICS[key]) continue;
    const list = lw.STUDY_NEXT.suggest({ subjects: [s], topicRows: [], attempts: [], now: NOW });
    const notes = list[0].links.notes.split('?')[0], diag = list[0].links.diagnostic.split('?')[0];
    check(`${key}: pages exist`, fs.existsSync(path.join(ROOT, notes)) && fs.existsSync(path.join(ROOT, diag)));
    const html = read(notes);
    const missing = list.filter(t => !html.includes(`id="topicBtn-${t.topicId}"`)).map(t => t.topicId);
    // RP is the required-practicals diagnostic, which has no notes page of its own.
    check(`${key}: notes page has every topic`, missing.every(id => id === 'RP'), missing.join(', '));
    const page = read(diag);
    check(`${key}: diagnostic offers the next step for the right course`,
      page.includes(`DIAG_NEXT?.result('${base}'`) && page.includes('DIAG_NEXT?.wrongAnswer(q)') && page.includes('diagnostic-next.js'));
  }
}

/* ── Mark points ───────────────────────────────────────────────────── */
{
  const w = load(['mark-points.js']);
  const { parse, levelFor } = w.MARK_POINTS;
  const boxes = (t, n) => (parse(t, n) || []).filter(p => p.marks).map(p => p.marks).join();
  check('"(1)" lines', boxes('First (1)\nSecond (1)\nAllow third', 2) === '1,1');
  check('two marks on one line get two boxes', boxes('• cause ✓ and effect ✓', 2) === '1,1');
  check('"any two from" keeps every point', boxes('any two from:\n• a (1)\n• b (1)\n• c (1)', 2) === '1,1,1');
  check('M1 / A1 lines', boxes('M1: method\nA1 answer\nNote: allow awrt', 2) === '1,1');
  check('A0 earns nothing', parse('M1 a\nA0 b', 2) === null);
  check('one plain point per mark', boxes('Speech marks\nCapital letter', 2) === '1,1');
  check('plain points that do not match the total are not guessed', parse('one\ntwo\nthree', 2) === null);
  check('a bracket in the maths is not a mark', boxes('M1: \\(V(0) = 50\\), \\(V(3) = 77\\)\nA1: \\(\\tfrac12(3)(2) = 3\\)', 2) === '1,1');
  check('O(1) is not a mark', boxes('O(1), O(log n), O(n) (2)', 2) === '2');
  check('levels are never split', parse('Level 1 (1 mark): x (1)\nLevel 2: y (1)', 2) === null);
  check('marks that do not reach the total are not trusted', parse('one (1)\ntwo', 3) === null);
  check('levels', levelFor(3, 3) === 'full' && levelFor(1, 3) === 'partial' && levelFor(0, 3) === 'miss');

  let total = 0, split = 0, broken = 0, essays = 0;
  const dir = path.join(ROOT, 'questions');
  const files = fs.readdirSync(dir, { recursive: true }).map(String).filter(f => /practice[^/]*\.js$/.test(f));
  for (const f of files) {
    const src = read(path.join('questions', f));
    const names = [...src.matchAll(/^(?:const|let|var)\s+(\w+)\s*=/gm)].map(m => m[1]);
    const c = {}; c.window = c; vm.createContext(c);
    vm.runInContext(`${src}\n;window.__all=[${[...new Set(names)]}]`, c);
    const walk = v => {
      if (!v || typeof v !== 'object') return;
      if (typeof v.markScheme === 'string' && v.q) {
        // Levels-marked essays are never split, on purpose, so they don't count here.
        if (/\blevel ([1-5]|guide)\b|^\d+ to \d+ marks:/im.test(v.markScheme)) { essays++; return; }
        total++;
        const p = parse(v.markScheme, v.marks);
        if (!p) return;
        split++;
        if (p.reduce((n, x) => n + x.marks, 0) < v.marks || p.some(x => !x.text.trim())) broken++;
        return;
      }
      Object.values(v).forEach(walk);
    };
    walk(c.__all);
  }
  check('every split scheme can reach full marks', broken === 0, `${broken} broken`);
  check('most real schemes split', split / total > 0.7, `${split} of ${total}`);
  console.log(`  ${split} of ${total} practice questions get tick-boxes`);
}

/* ── Notes extracts for wrong answers ──────────────────────────────── */
{
  const { bestBlock } = load(['diagnostic-next.js']).DIAG_NEXT;
  const notes = [
    'The Krebs cycle occurs in the mitochondrial matrix, where acetyl CoA joins oxaloacetate.',
    'Glycolysis occurs in the cytoplasm and splits glucose into two molecules of pyruvate.',
    'The electron transport chain is found on the inner mitochondrial membrane.',
  ];
  check('finds the passage', bestBlock('Where does the Krebs cycle occur?', 'Mitochondrial matrix', notes) === 0);
  check('shows nothing when unsure', bestBlock('What is the role of insulin?', 'Lowers blood glucose', notes) === -1);
  check('no extract for a calculation', bestBlock('Work out 3 x 4 pyruvate glucose', '12', notes) === -1);
  check('no extract for "which is NOT"', bestBlock('Which is NOT part of the Krebs cycle matrix?', 'Mitochondrial matrix', notes) === -1);
}

/* ── Free AI markings ──────────────────────────────────────────────── */
async function quotaTests() {
  const q = require('../api/_ai-quota');
  const today = new Date().toISOString().slice(0, 10);
  // A stand-in for the ai_usage table and consume_ai_call.
  const db = (rows, { down } = {}) => ({
    rows,
    from: () => ({
      select: () => ({ eq: async () => (down ? { error: { message: 'down' } } : { data: rows.map(r => ({ ...r })) }) }),
      update: v => {
        const eqs = {};
        const chain = { eq: (k, x) => { eqs[k] = x; return chain; },
          then: done => { rows.filter(r => r.day === eqs.day && r.calls === eqs.calls).forEach(r => Object.assign(r, v)); done({}); } };
        return chain;
      },
    }),
    rpc: async (_, { p_limit }) => {
      let r = rows.find(x => x.day === today);
      if (!r) { rows.push({ day: today, calls: 1 }); return { data: true }; }
      if (r.calls >= p_limit) return { data: false };
      r.calls++; return { data: true };
    },
  });
  const quiet = console.warn; console.warn = () => {};
  let d = db([]);
  const got = [];
  for (let i = 0; i < 4; i++) got.push(await q.consumeFreeMarking(d, 'u'));
  check('three free markings, then none', got.join() === 'true,true,true,false' && await q.freeMarkingsLeft(d, 'u') === 0);
  d = db([{ day: '2026-01-01', calls: 2 }]);
  check('earlier days count', await q.freeMarkingsLeft(d, 'u') === 1
    && await q.consumeFreeMarking(d, 'u') === true && await q.consumeFreeMarking(d, 'u') === false);
  await q.refundFreeMarking(d, 'u');
  check('a failed marking is given back', await q.freeMarkingsLeft(d, 'u') === 1);
  d = db([], { down: true });
  check('no counter, no free marking', await q.consumeFreeMarking(d, 'u') === false && await q.freeMarkingsLeft(d, 'u') === 0);
  console.warn = quiet;
}

quotaTests().then(() => {
  console.log(`${passed} passed, ${failed} failed`);
  if (failed) process.exit(1);
});
