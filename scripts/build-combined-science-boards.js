#!/usr/bin/env node
/*
 * Builds the GCSE Combined Science question banks for the boards other than AQA
 * (AQA has its own script, build-combined-science.js).
 *
 * For each board, scripts/combined-science-boards/ holds:
 *   <board>.js               the course: topics, and the bank each comes from
 *   <board>-exclusions.json  separate-science questions that are not in Combined
 *   <board>-fill.json        questions that bring each topic up to full size,
 *                            from another bank or from new-questions.js
 *
 * Questions are matched on their exact text, so the script stops if one is
 * edited or removed in its source bank. Do not edit the generated files. Run:
 *   node scripts/build-combined-science-boards.js [board]
 */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'combined-science-boards');
const NEW = require('./combined-science-boards/new-questions.js');
const TIERS = ['green', 'amber', 'red'];
const SHORT = { green: 'g', amber: 'a', red: 'r' };
// Every topic must match the site's standard size (same as CS OCR A-Level).
const SIZE = { choice: { green: 20, amber: 20, red: 10 }, written: { green: 4, amber: 4, red: 2 }, practice: 40 };

function load(rel, name) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), sandbox, { filename: rel });
  return vm.runInContext(name, sandbox);
}

// 'aqa' is AQA Combined Science; 'physics/ocr-a' is a separate-science bank.
const banks = {};
function bank(id) {
  if (banks[id]) return banks[id];
  const slug = id === 'aqa' ? 'combined-science-aqa-gcse' : `${id.replace('/', '-')}-gcse`;
  const dir = [`questions/${slug}`, `questions/${id.split('/')[0]}`].find(d => fs.existsSync(path.join(ROOT, d, `${slug}.js`)));
  const name = slug.toUpperCase().replace(/-/g, '_');
  const practice = load(`${dir}/${slug}-practice.js`, `${name}_PRACTICE`);
  return (banks[id] = {
    choice: load(`${dir}/${slug}.js`, `${name}_QUESTIONS`),
    written: load(`${dir}/${slug}-written.js`, `${name}_WRITTEN`),
    practice: Object.fromEntries(Object.entries(practice).map(([t, v]) => [t, { all: v.questions || v }])),
  });
}

// New rows have the correct answer first; spread it across A to D.
let placed = 0;
const make = {
  choice([q, correct, ...rest]) {
    const explanation = rest.pop();
    const answer = placed++ % 4;
    const options = rest.slice();
    options.splice(answer, 0, correct);
    return { q, options, answer, explanation };
  },
  written: ([marks, q, modelAnswer], tier) => ({ q, marks, tier, modelAnswer }),
  practice: ([marks, command, q, markScheme]) => ({ q, marks, command, markScheme }),
};
const TEXT = { choice: 0, written: 1, practice: 2 };

function find([from, topic, text], kind, tier) {
  let hit;
  if (from === 'new') {
    const rows = (NEW[topic] || {})[{ choice: 'm', written: 'w', practice: 'p' }[kind] + (SHORT[tier] || '')] || [];
    hit = rows.find(r => r[TEXT[kind]] === text);
    if (hit) return make[kind](hit, tier);
  } else hit = bank(from)[kind][topic][tier].find(q => q.q === text);
  if (!hit) throw new Error(`fill question not found in ${from} ${topic} ${kind}: ${text.slice(0, 90)}`);
  return hit;
}

function build(board) {
  const course = require(`./combined-science-boards/${board}.js`);
  const excluded = JSON.parse(fs.readFileSync(path.join(DIR, `${board}-exclusions.json`), 'utf8'));
  const fill = JSON.parse(fs.readFileSync(path.join(DIR, `${board}-fill.json`), 'utf8'));
  const problems = [];
  const out = { choice: {}, written: {}, practice: {} };

  for (const { id, name, from } of course.topics) {
    for (const kind of ['choice', 'written', 'practice']) {
      const topic = {};
      const tiers = kind === 'practice' ? ['all'] : TIERS;
      const drop = new Set(from ? ((excluded[from[0]] || {})[from[1]] || {})[kind] || [] : []);
      for (const tier of tiers) {
        const own = from ? bank(`${from[0]}/${board}`)[kind][from[1]][tier].filter(q => !drop.delete(q.q)) : [];
        const extra = (((fill[id] || {})[kind] || {})[tier] || []).map(ref => find(ref, kind, tier));
        const all = [...own, ...extra];
        const seen = new Set();
        for (const q of all) {
          if (seen.has(q.q)) problems.push(`${id} ${kind}: same question twice: ${q.q.slice(0, 80)}`);
          seen.add(q.q);
        }
        const want = tier === 'all' ? SIZE.practice : SIZE[kind][tier];
        if (all.length !== want) problems.push(`${id} ${kind} ${tier}: has ${all.length}, needs ${want}`);
        topic[tier] = all;
      }
      if (drop.size) throw new Error(`${id} ${kind}: excluded question not found in the source bank:\n  ${[...drop].join('\n  ')}`);
      out[kind][id] = kind === 'practice'
        ? { name, questions: topic.all.slice().sort((a, b) => a.marks - b.marks) }
        : { name, ...topic };
    }
  }
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }

  const slug = `combined-science-${board}-gcse`;
  const dir = path.join(ROOT, 'questions', slug);
  const prefix = slug.toUpperCase().replace(/-/g, '_');
  fs.mkdirSync(dir, { recursive: true });
  for (const [kind, suffix, global, title] of [
    ['choice', '', 'QUESTIONS', 'diagnostic questions'],
    ['written', '-written', 'WRITTEN', 'written questions'],
    ['practice', '-practice', 'PRACTICE', 'exam practice questions'],
  ]) {
    fs.writeFileSync(path.join(dir, `${slug}${suffix}.js`), `/*
 * ${course.title} ${title}
 * GENERATED by scripts/build-combined-science-boards.js. Do not edit by hand.
 */

const ${prefix}_${global} = ${JSON.stringify(out[kind], null, 1)};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = ${prefix}_${global};
}
`);
  }
  console.log(`${slug}: ${course.topics.length} topics, all full size`);
}

const only = process.argv[2];
const boards = fs.readdirSync(DIR).filter(f => f.endsWith('-fill.json')).map(f => f.replace('-fill.json', ''));
for (const board of only ? [only] : boards) build(board);
