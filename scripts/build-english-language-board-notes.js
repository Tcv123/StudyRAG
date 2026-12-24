#!/usr/bin/env node
/*
 * Builds the notes for GCSE English Language on Edexcel, OCR and Eduqas.
 *
 *   node scripts/build-english-language-board-notes.js edexcel|ocr|eduqas|edexcel-igcse
 *
 * Source: scripts/english-language/boards/<board>/notes.md, one "# " page per topic.
 *   + 1.4 | A method            brings in that section of the AQA notes (skills are shared)
 *   + 1.4 | A method => Title   the same, under another heading
 *   + name                      brings in a piece from boards/snippets.md
 * A shared section that mentions how AQA sets its paper stops the build.
 */
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, 'english-language');
const key = process.argv[2];
const cfg = require('./english-language/boards/config.js')[key];
if (!cfg) throw new Error('say which board: edexcel, ocr or eduqas');
const OUT = path.join(__dirname, '..', `notes-${cfg.slug}`);

const passages = {};
for (const file of [path.join(SRC, 'passages.txt'), path.join(SRC, 'boards', 'passages.txt')]) {
  for (const block of fs.readFileSync(file, 'utf8').split(/^@/m).slice(1)) {
    const [id, ...rest] = block.trim().split('\n');
    passages[id.trim()] = rest;
  }
}
const snippets = {};
for (const block of fs.readFileSync(path.join(SRC, 'boards', 'snippets.md'), 'utf8').split(/^%% /m).slice(1)) {
  const n = block.indexOf('\n');
  snippets[block.slice(0, n).trim()] = block.slice(n + 1).trim();
}
// Words that point at another part of AQA's paper, and what to say instead.
const SWAPS = [
  [/\bSource ([AB])\b/g, 'Text $1'], [/\bboth sources\b/g, 'both texts'], [/\beach source\b/g, 'each text'], [/\bthe source\b/g, 'the text'],
  [/One source on this paper is about 150 to 200 years old\. It is still English/, 'A text from the 19th century is about 150 years old. It is still English'],
  [/the sources often look/, 'the texts often look'], [/the older source\b/g, 'the older text'], [/The gap between the sources/, 'The gap between the texts'],
  [/The rules are the same as for Paper 1 Question 5\. /, 'The rules are the same as for your creative writing. '],
  [/you have written a Question 2 answer/, 'you have only analysed language'],
  [/Everything in the Paper 1 language notes still applies:/, 'The language terms from the fiction notes still apply:'],
  [/, which you need for Questions 2, 3 and 4\./, ', which you need for the longer questions.'],
];
const AQA_ONLY = /Paper \d|Questions? \d|AQA|summer 2026|\b(16|20|8|12) marks|\bsources?\b/;
function section(id, heading, title) {
  const text = fs.readFileSync(path.join(SRC, 'notes', `${id}.md`), 'utf8');
  const found = text.split(/^## /m).slice(1).find(s => s.split('\n')[0].trim() === heading);
  if (!found) throw new Error(`no section "${heading}" in ${id}`);
  let out = SWAPS.reduce((s, [a, b]) => s.replace(a, b), found.trim());
  const swaps = (cfg.noteSwaps || {})[`${id} | ${heading}`] || [];
  for (const [a, b] of swaps) { if (!out.includes(a)) throw new Error(`${id} ${heading}: "${a}" not found`); out = out.replace(a, b); }
  const bad = out.split('\n').filter(l => AQA_ONLY.test(l));
  if (bad.length) problems.push(...bad.map(l => `${id} | ${heading}: ${l.slice(0, 230)}`));
  return `## ${title || heading}\n${out.slice(out.indexOf('\n') + 1)}`;
}
const problems = [];
const expand = line => {
  const m = line.match(/^\+ (\S+)(?: \| (.*?)(?: => (.*))?)?$/);
  if (!m) return line;
  if (m[2]) return `${section(m[1], m[2], m[3])}\n`;
  if (!snippets[m[1]]) throw new Error(`no snippet "${m[1]}"`);
  return `${snippets[m[1]]}\n`;
};

const css = fs.readFileSync(path.join(__dirname, 'build-english-language-notes.js'), 'utf8').match(/const css = `([\s\S]*?)`;/)[1];
const stylePage = fs.readFileSync(path.join(__dirname, '..', 'notes-combined-science-aqa-gcse', '4.3_infection_and_response.html'), 'utf8');
const top = stylePage.slice(0, stylePage.indexOf('<h1>'))
  .replace(/#16a34a/g, '#dc2626').replace(/#166534/g, '#991b1b').replace(/#14532d/g, '#7f1d1d')
  .replace(/#dcfce7/g, '#fee2e2').replace(/#f0fdf4/g, '#fef2f2')
  .replace('</style>', css.trimStart());
let page = '';
function passage(id, inline) {
  const p = passages[id];
  if (!p) throw new Error(`no passage "${id}"`);
  const pair = page.split('\n').filter(l => /^@N/.test(l)).map(l => l.slice(1).trim());
  const from = p.length > 1 ? p[0].replace(/\.$/, '') : '';
  // A label "Text A/B" only makes sense when two texts are shown together.
  const at = pair.indexOf(id), two = pair.length > 1;
  const fictionPair = page.split('\n').filter(l => /^@F/.test(l)).map(l => l.slice(1).trim());
  const label = id[0] === 'N' ? (two ? `Text ${'AB'[at % 2]}: ${from}` : from)
    : fictionPair.length === 2 && fictionPair.includes('F9') && fictionPair.includes('F1') ? `Text ${'AB'[fictionPair.indexOf(id)]} (fiction)`
      : from || 'Practice passage (fiction)';
  return `<div class="passage">\n    <div class="passage-label">${inline(label)}</div>\n    ${inline(p[p.length - 1])}\n</div>`;
}
const render = require('./notes-markdown.js')({}, passage);

const fileName = heading => heading.replace(/^(\S+) (.*)$/, (_, n, w) => `${n}_${w.toLowerCase().replace(/,/g, '').replace(/ /g, '_')}`);
const pages = fs.readFileSync(path.join(SRC, 'boards', key, 'notes.md'), 'utf8').split(/^# /m).slice(1);
const names = pages.map(p => p.split('\n')[0].trim());
const want = cfg.topics.map(t => `${t.id} ${t.name}`);
if (names.join() !== want.join()) throw new Error(`notes pages do not match the topics:\n${names.join('\n')}`);
if (cfg.part) { // build-course.js makes the pages, along with the course's other topics
  const md = pages.map(p => { const [heading, ...rest] = p.split('\n'); return [heading.split(' ')[0], rest.map(expand).join('\n')]; });
  fs.writeFileSync(path.join(require('os').tmpdir(), `${cfg.slug}-notes.json`), JSON.stringify(Object.fromEntries(md)));
} else fs.mkdirSync(OUT, { recursive: true });
for (const text of cfg.part ? [] : pages) {
  const [heading, paper, ...rest] = text.split('\n');
  page = rest.map(expand).join('\n');
  const [, num, words] = heading.match(/^(\S+) (.*)$/);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — ${cfg.board} ${num} — ${words}</title>`) +
    `<h1>${heading}</h1>\n<p class="spec-ref">${cfg.board} GCSE English Language (${cfg.code}) &mdash; ${paper.replace('paper: ', '')}</p>\n\n` +
    render(page, heading) + '\n\n</div>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT, `${fileName(heading)}.html`), html);
  console.log(`${fileName(heading)}  ${page.split(/\s+/).length} words`);
}
if (problems.length) { console.log([...new Set(problems)].join('\n')); process.exitCode = 1; }
