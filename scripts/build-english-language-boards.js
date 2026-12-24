#!/usr/bin/env node
/**
 * Builds the question banks for GCSE English Language on Edexcel, OCR and Eduqas.
 *
 *   node scripts/build-english-language-boards.js edexcel|ocr|eduqas|edexcel-igcse
 *
 * The skills are shared between boards, so rows from the AQA source are reused
 * where they fit. How each board asks, marks and orders its questions comes from
 * scripts/english-language/boards/ (see config.js). Never edit the output by hand.
 */
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, 'english-language');
const BOARDS = path.join(SRC, 'boards');
const key = process.argv[2];
const cfg = require('./english-language/boards/config.js')[key];
if (!cfg) throw new Error('say which board: edexcel, ocr or eduqas');

const SIZES = { green: 20, amber: 20, red: 10, 'w-green': 4, 'w-amber': 4, 'w-red': 2, practice: 40 };
// Rows about how AQA sets its paper never fit another board.
const AQA_ONLY = /Paper [12]\b|Question \d|AQA|summer 2026|For the story task|If a picture is given|the description task|Which part of the exam has two sources/;

const passages = {};
for (const file of [path.join(SRC, 'passages.txt'), path.join(BOARDS, 'passages.txt')]) {
  for (const block of fs.readFileSync(file, 'utf8').split(/^@/m).slice(1)) {
    const [id, ...rest] = block.trim().split('\n');
    passages[id.trim()] = rest;
  }
}
function withPassage(ref, question) {
  if (ref === '-') return question;
  const parts = ref.split('+').map((id, i, all) => {
    const p = passages[id];
    if (!p) throw new Error(`no passage "${id}"`);
    const from = p.length > 1 ? ` (${p[0].replace(/\.$/, '')})` : '';
    return `${all.length > 1 ? `Text ${'AB'[i]}` : 'Passage'}${from}:\n${p[p.length - 1]}`;
  });
  return `${parts.join('\n\n')}\n\n${question}`;
}

function read(file) {
  const out = {};
  let section = '';
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
    if (!line.trim() || line.startsWith('# ')) return;
    if (line.startsWith('## ')) { section = line.slice(3).trim(); out[section] = out[section] || []; return; }
    const cells = line.split(' | ').map(s => s.trim());
    cells.at = `${path.basename(file)}:${n + 1}`;
    (out[section] = out[section] || []).push(cells);
  });
  return out;
}
const aqa = id => {
  const out = read(path.join(SRC, `${id}.txt`));
  out.practice = Object.values(read(path.join(SRC, 'practice', `${id}.txt`))).flat();
  return out;
};
const structureOf = {};
for (const line of fs.readFileSync(path.join(BOARDS, 'nf-structure.txt'), 'utf8').split('\n')) {
  const [id, points] = line.split(' | ');
  if (points) structureOf[id] = points;
}
// The two halves of a language and structure answer live in two AQA topics.
const half = { '1.2': {}, '1.3': {} };
for (const id of ['1.2', '1.3']) for (const c of aqa(id).practice) {
  const [points, level] = c[4].split(' @@ ');
  if (level) half[id][c[0]] = points.split('; ').slice(-2).join('; ');
}
const otherHalf = (from, ref) => from === '1.2' ? half['1.3'][ref] : from === '1.3' ? half['1.2'][ref] : structureOf[ref];

const fill = s => s.replace(/\bSource ([AB])\b/g, 'Text $1').replace(/\bboth sources\b/g, 'both texts').replace(/\beach source\b/g, 'each text')
  .replace(/\bthe two sources\b/g, 'the two texts').replace(/\bthe older source\b/g, 'the older text');
function writingRows(rows, kind, topic) {
  return rows.map(c => {
    let row;
    if (kind === 'titles') row = ['-', '40', 'Write', /^Write/.test(c[0]) ? c[0] : `Write a story or an account with the title "${c[0]}".`, `${c[1]} @@ WRITING40`];
    else {
      const could = topic.could || 'you could';
      const thing = kind === 'transactional' ? c[0].match(/^Write (?:the text of )?an? (\w+)/)[1] : 'response';
      const list = c[1].split('; ').map(b => `\\n• ${b}`).join('');
      const ask = kind === 'transactional' ? `${c[0]}.` : `${c[0]}${topic.real ? ' Your response could be real or imagined.' : ''}`;
      row = ['-', '40', 'Write', `${ask} In your ${thing}, ${could}:${list}`, `${c[2]} @@ WRITING40`];
    }
    row.at = c.at;
    return row;
  });
}

/* Turn a row into what this board would ask, or null if it does not fit. */
function adapt(c, topic, from, section) {
  const row = c.map(fill);
  row.at = c.at;
  if (from && (AQA_ONLY.test(c.join(' | ').replace('This is a shorter version of Question 4. ', '')) || (topic.drop && topic.drop.test(c.join(' | '))))) return null;
  if (row.length !== 5) return row;
  const isPractice = section === 'practice';
  const q = isPractice ? 3 : 2, mark = 1;
  const ms = row[4].split(' @@ ');
  const level = isPractice ? ms[1] : /^[A-Z]+\d*$/.test(ms[0]) ? ms[0] : null;
  row[q] = row[q].replace('This is a shorter version of Question 4. ', '')
    .replace('Write the opening of a story', 'Write a story').replace('Write a story opening that begins', 'Write a story which begins');
  if (topic.real) row[q] = row[q].replace(/^Describe (.*)\. You can use your own ideas and experiences\.$/, 'Write about $1. Your response could be real or imagined.');
  const asks = row[q].match(/^\{\{EVAL:(.*?):(.*?)\}\}$/);
  let newLevel = level;
  if (asks) { row[q] = cfg.evalQuestion(asks[1], asks[2]); row[mark] = String(cfg.evalMarks[0]); newLevel = cfg.evalMarks[1]; }
  else if (level && topic.marks && topic.marks[level]) {
    [row[mark], newLevel] = topic.marks[level].map(String);
    if (topic.ask) row[q] = topic.ask(row[q]);
    if (topic.merge) {
      const more = otherHalf(from, row[0]);
      if (!more) throw new Error(`${row.at}: no second half for ${row[0]}`);
      const at = isPractice ? null : 3;
      if (isPractice) ms[0] += `; ${more}`; else row[at] += `; ${more}`;
    }
  }
  if (level || asks) {
    if (!cfg.levels[newLevel]) return null; // a question size this board does not use
    if (isPractice) row[4] = `${ms[0]} @@ ${newLevel}`; else row[4] = newLevel;
  }
  return row;
}

/* Take n rows spread evenly, so that every passage keeps its place. */
const spread = (rows, n) => rows.length <= n ? rows : Array.from({ length: n }, (_, i) => rows[Math.floor(i * rows.length / n)]);

function collect(topic) {
  const own = {}, shared = {};
  const put = (into, section, rows, from) => { for (const c of rows || []) { const r = adapt(c, topic, from, section); if (r) (into[section] = into[section] || []).push(r); } };
  const take = (into, spec, drop) => {
    const [name, only] = spec.split(':');
    const [file, theirs = topic.id] = name.split('@'); // "file@2.5" takes another topic's rows
    const src = read(path.join(BOARDS, file));
    for (const section of Object.keys(SIZES)) {
      const rows = (src[`${theirs} ${section}`] || (/^\d/.test(Object.keys(src)[0]) ? [] : src[section]) || []);
      put(into, section, drop ? rows.filter(c => !drop.test(c.join(' | '))) : rows);
    }
    if (only) put(into, 'practice', writingRows(src[only], only, topic));
  };
  topic.own.forEach(f => take(own, f));
  topic.aqa.forEach(id => { const src = aqa(id); for (const s of Object.keys(SIZES)) put(shared, s, src[s], id); });
  (topic.extra || []).forEach(f => take(shared, f, topic.extraDrop));
  const out = {};
  for (const [section, n] of Object.entries(SIZES)) {
    const seen = new Set();
    const uniq = r => { const k = `${r[0]}|${section === 'practice' ? r[3] : /^w/.test(section) ? r[2] : r[1] + r[2]}`; return !seen.has(k) && seen.add(k); };
    const mine = (own[section] || []).filter(uniq), rest = (shared[section] || []).filter(uniq);
    const bad = r => topic.avoid && topic.avoid.test(r[0]);
    let rows = spread([...mine.filter(r => !bad(r))], n);
    for (const pool of [mine.filter(bad), rest.filter(r => !bad(r)), rest.filter(bad)]) rows = rows.concat(spread(pool, n - rows.length));
    if (rows.length < n) { short.push(`${topic.id} ${section}: ${rows.length} of ${n}`); }
    out[section] = rows;
  }
  return out;
}

const scheme = s => cfg.levels[s] ? cfg.levels[s].join('\n') : s;
const bullets = s => s.split(/;\s+/).map(p => `• ${p[0].toUpperCase()}${p.slice(1)}`).join('\n');
const mcq = {}, written = {}, practice = {}, short = [];
for (const topic of cfg.topics) {
  const { id, name } = topic;
  const src = collect(topic);
  mcq[id] = { name };
  written[id] = {};
  for (const tier of ['green', 'amber', 'red']) {
    let longest = 0;
    mcq[id][tier] = src[tier].map((c, i) => {
      if (c.length !== 6) throw new Error(`${c.at}: ${c.length} cells, expected 6`);
      const [ref, q, right, ...wrong] = c;
      if (new Set([right, ...wrong]).size !== 4) throw new Error(`${c.at}: repeated option`);
      if (wrong.every(w => w.length < right.length)) longest++;
      const answer = (i * 3 + Number(id[2])) % 4;
      const options = wrong.slice();
      options.splice(answer, 0, right);
      return { q: withPassage(ref, q), options, answer };
    });
    if (longest / src[tier].length > 0.5) short.push(`${id} ${tier}: correct answer is longest in ${longest} of ${src[tier].length}`);
    written[id][tier] = src[`w-${tier}`].map(c => {
      if (c.length !== 5) throw new Error(`${c.at}: ${c.length} cells, expected 5`);
      const [ref, marks, q, model, ms] = c;
      return { q: withPassage(ref, q), marks: +marks, tier, modelAnswer: bullets(model), marks_scheme: scheme(ms) };
    });
  }
  practice[id] = { name, questions: src.practice.map(c => {
    if (c.length !== 5) throw new Error(`practice ${c.at}: ${c.length} cells, expected 5`);
    const [ref, marks, command, q, ms] = c;
    const [points, level] = ms.split(' @@ ');
    return { q: withPassage(ref, q.replace(/\\n/g, '\n')), marks: +marks, command,
      markScheme: points.split(/;\s+/).join('\n') + (level ? `\n\n${scheme(level)}` : '') };
  }) };
  console.log(`${id} ${name}: ${['green', 'amber', 'red'].map(t => mcq[id][t].length).join('/')} choice, ${['green', 'amber', 'red'].map(t => written[id][t].length).join('/')} written, ${practice[id].questions.length} practice`);
}

// Part of a course whose other topics come from build-course.js, which joins them.
if (cfg.part) fs.writeFileSync(path.join(require('os').tmpdir(), `${cfg.slug}.json`), JSON.stringify({ mcq, written, practice }));
const OUT = path.join(__dirname, '..', 'questions', cfg.slug);
const CONST = cfg.slug.toUpperCase().replace(/-/g, '_');
function write(suffix, constant, title, data) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, `${cfg.slug}${suffix}.js`),
    `/*\n * ${cfg.board} GCSE English Language (${cfg.code}) ${title}\n * GENERATED by scripts/build-english-language-boards.js. Do not edit by hand.\n */\n\n` +
    `const ${constant} = ${JSON.stringify(data, null, 1)};\n\nif (typeof module !== 'undefined') module.exports = ${constant};\n`);
}
if (!cfg.part) {
  write('', `${CONST}_QUESTIONS`, 'diagnostic questions', mcq);
  write('-written', `${CONST}_WRITTEN`, 'written diagnostic questions', written);
  write('-practice', `${CONST}_PRACTICE`, 'exam practice questions', practice);
}
short.forEach(s => console.log(`  ! ${s}`));
const text = JSON.stringify([mcq, written, practice]);
for (const bad of [/Source [AB]\b/g, /\bAQA\b/g, /\{\{/g, /summer 2026/g]) { const m = text.match(bad); if (m) console.log(`  ! ${m.length} left: ${m[0]}`); }
