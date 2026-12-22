#!/usr/bin/env node
/*
 * Builds the AQA GCSE Combined Science: Trilogy (8464) question banks from the
 * separate Biology, Chemistry and Physics banks.
 *
 * Trilogy content is a subset of the separate sciences, so every question is
 * reused except the ones listed in combined-science-exclusions.json. Those are
 * matched on their exact text: if a listed question is edited or removed in
 * its source bank, this script stops instead of letting it back in.
 *
 * Topic ids are the Trilogy spec section numbers: Biology 4.x, Chemistry 5.x,
 * Physics 6.x. Space physics (separate Physics 4.8) is not in Trilogy.
 *
 * Questions written for Trilogy fill the gaps: combined-science-extra-choice.js
 * (multiple choice), combined-science-extra.js (written) and
 * combined-science-practice/ (exam practice).
 *
 * Do not edit the generated files. Edit the source banks, then run:
 *   node scripts/build-combined-science.js
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const OUT_DIR = path.join(ROOT, 'questions/combined-science-aqa-gcse');
const EXCLUDED = require('./combined-science-exclusions.json');
const EXTRA = require('./combined-science-extra.js');
const EXTRA_CHOICE = require('./combined-science-extra-choice.js');

const SCIENCES = [
  { key: 'biology',   section: '4', topics: 7,  base: 'questions/biology/biology-aqa-gcse',               global: 'BIOLOGY_AQA_GCSE' },
  { key: 'chemistry', section: '5', topics: 10, base: 'questions/chemistry-aqa-gcse/chemistry-aqa-gcse', global: 'CHEMISTRY_AQA_GCSE' },
  { key: 'physics',   section: '6', topics: 7,  base: 'questions/physics-aqa-gcse/physics-aqa-gcse',     global: 'PHYSICS_AQA_GCSE' },
];
const EXTRA_PRACTICE = Object.assign({}, ...SCIENCES.map(s => require(`./combined-science-practice/${s.key}.js`)));
const TIERS = ['green', 'amber', 'red'];
// Every topic must match the site's standard size (same as CS OCR A-Level).
const SIZE = {
  diagnostic: { green: 20, amber: 20, red: 10 },
  written: { green: 4, amber: 4, red: 2 },
  practice: 40,
};
// AQA-style level descriptors for 6-mark practice questions.
const LEVELS = {
  Plan: [
    'The method would lead to a valid outcome. The key steps are identified and in a logical order.',
    'The method would not necessarily lead to a valid outcome. Most steps are identified, but they are not fully in a logical order.',
    'The method would not lead to a valid outcome. Some relevant steps are identified, but links are not made clear.',
  ],
  Evaluate: [
    'A judgement, strongly linked and logically supported by a range of correct reasons, is given.',
    'Some logically linked reasons are given. There may also be a simple judgement.',
    'Relevant points are made. They are not logically linked.',
  ],
  Compare: [
    'Relevant similarities and differences are identified in detail and logically linked.',
    'Relevant points are identified and there are attempts at comparing them. The links may not be clear.',
    'Relevant points are identified and stated simply, but not compared.',
  ],
  Explain: [
    'Relevant points are identified, given in detail and logically linked to form a clear account.',
    'Relevant points are identified and there are attempts at logical linking. The account is not fully clear.',
    'Points are identified and stated simply, but their relevance is not clear and they are not linked.',
  ],
};
LEVELS.Describe = LEVELS.Explain;

function practiceRow([marks, command, q, scheme]) {
  if (marks < 6) return { q, marks, command, markScheme: scheme };
  const [l3, l2, l1] = LEVELS[command];
  return {
    q, marks, command,
    markScheme: `Level 3 (5–6 marks): ${l3}\nLevel 2 (3–4 marks): ${l2}\nLevel 1 (1–2 marks): ${l1}\n0 marks: No relevant content.\n\nIndicative content:\n${scheme}`,
  };
}

// Rows are written with the correct answer first; spread it across A to D.
let placed = 0;
function fromRow([q, correct, ...rest]) {
  const explanation = rest.pop();
  const answer = placed++ % 4;
  const options = rest.slice();
  options.splice(answer, 0, correct);
  return { q, options, answer, explanation };
}

function load(rel, name) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
  return vm.runInContext(name, sandbox);
}

const problems = [];

function build(kind, suffix, globalSuffix) {
  const out = {};
  for (const s of SCIENCES) {
    const bank = load(`${s.base}${suffix}.js`, s.global + globalSuffix);
    const names = load(`${s.base}.js`, `${s.global}_QUESTIONS`);
    for (let n = 1; n <= s.topics; n++) {
      const from = `4.${n}`;
      const to = `${s.section}.${n}`;
      const drop = new Set((EXCLUDED[s.key][kind] || {})[from] || []);
      const topic = { name: names[from].name };
      for (const tier of TIERS) {
        topic[tier] = bank[from][tier].filter(q => !drop.delete(q.q));
        if (kind === 'written') topic[tier].push(...(((EXTRA[to] || {})[tier]) || []));
        else topic[tier].push(...(((EXTRA_CHOICE[to] || {})[tier]) || []).map(fromRow));
        const want = SIZE[kind][tier];
        if (topic[tier].length !== want) problems.push(`${to} ${kind} ${tier}: has ${topic[tier].length}, needs ${want}`);
      }
      if (drop.size) throw new Error(`${s.key} ${from} ${kind}: excluded question not found in the source bank:\n  ${[...drop].join('\n  ')}`);
      out[to] = topic;
    }
  }
  return out;
}

function buildPractice() {
  const out = {};
  for (const s of SCIENCES) {
    const bank = load(`${s.base}-practice.js`, `${s.global}_PRACTICE`);
    for (let n = 1; n <= s.topics; n++) {
      const from = `4.${n}`;
      const to = `${s.section}.${n}`;
      const drop = new Set(EXCLUDED[s.key].practice[from] || []);
      const questions = bank[from].questions.filter(q => !drop.delete(q.q));
      if (drop.size) throw new Error(`${s.key} ${from} practice: excluded question not found in the source bank:\n  ${[...drop].join('\n  ')}`);
      questions.push(...(EXTRA_PRACTICE[to] || []).map(practiceRow));
      questions.sort((a, b) => a.marks - b.marks);
      if (questions.length !== SIZE.practice) problems.push(`${to} practice: has ${questions.length}, needs ${SIZE.practice}`);
      out[to] = { name: bank[from].name, questions };
    }
  }
  return out;
}

function write(file, name, title, data) {
  const body = `/*
 * AQA GCSE Combined Science: Trilogy (8464) ${title}
 * GENERATED by scripts/build-combined-science.js. Do not edit by hand.
 */

const ${name} = ${JSON.stringify(data, null, 1)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ${name};
}
`;
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(path.join(OUT_DIR, file), body);
}

const mcq = build('diagnostic', '', '_QUESTIONS');
const written = build('written', '-written', '_WRITTEN');
const practice = buildPractice();
if (problems.length) {
  console.error(problems.join('\n'));
  process.exit(1);
}
write('combined-science-aqa-gcse.js', 'COMBINED_SCIENCE_AQA_GCSE_QUESTIONS', 'diagnostic questions', mcq);
write('combined-science-aqa-gcse-written.js', 'COMBINED_SCIENCE_AQA_GCSE_WRITTEN', 'written questions', written);
write('combined-science-aqa-gcse-practice.js', 'COMBINED_SCIENCE_AQA_GCSE_PRACTICE', 'exam practice questions', practice);

for (const id of Object.keys(mcq)) {
  const count = b => TIERS.map(t => b[id][t].length).join('/');
  console.log(`${id.padEnd(5)} ${mcq[id].name.padEnd(45)} choice ${count(mcq).padEnd(9)} written ${count(written)} practice ${practice[id].questions.length}`);
}
