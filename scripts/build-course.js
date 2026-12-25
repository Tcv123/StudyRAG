#!/usr/bin/env node
/**
 * Builds the question banks, notes and flashcard source for one course.
 *
 *   node scripts/build-course.js <course>        e.g. history-aqa-gcse
 *
 * Source: scripts/courses/<course>/config.js and one <topic>.txt per topic:
 *   ## green / ## amber / ## red      question | correct | wrong | wrong | wrong
 *   ## w-green / w-amber / w-red      marks | question | model; points | mark scheme or LEVEL key
 *   ## practice                       marks | command | question | points; points[ @@ LEVEL key]
 *   ## cards                          question ~~ answer (topped up to 30 from the green, then amber, rows)
 *   @2AB.1.green 1,4-6                reuse rows from another topic (counted within the section)
 *   @history-aqa-gcse/1AB.1.red 2     reuse rows from another course
 *   a course's config can add its own short forms (cfg.practice, cfg.written)
 *   and turn one practice row into several (cfg.expand)
 *   cfg.source and cfg.noteSource can supply a topic's rows and notes from elsewhere;
 *   a row marked `checked` skips the repeat check; a row's `audio` is a recording that plays with the question.
 *   cfg.from takes every topic file from another course's folder; cfg.notes and
 *   cfg.paper then give the board's own exam guidance and paper line.
 * "\n" in a question starts a new line. The correct option is written first
 * here and moved when built.
 * Notes: notes/<topic>.md (format in notes-markdown.js; first line "paper: ...").
 * "@@ [course/]<topic> Heading words" reuses that section of another page, and
 * "@@ ... Section > Subsection" one ### part of it. Section numbers are added here.
 */
const fs = require('fs');
const path = require('path');
const slug = process.argv[2];
const ALL = path.join(__dirname, 'courses');
const SRC = path.join(ALL, slug);
const ROOT = path.join(__dirname, '..');
const cfg = require(path.join(SRC, 'config.js'));
const fix = cfg.fix || (s => s);
const TIERS = ['green', 'amber', 'red'];
const split = s => s.split(/;\s+/).map(p => `${p[0].toUpperCase()}${p.slice(1)}`);
const nums = s => s.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
const locate = (ref, sub, ext) => { const [c, t] = ref.includes('/') ? ref.split('/') : [slug, ref]; return path.join(ALL, c, sub, `${t}.${ext}`); };

// A board can take a topic from a course written for several boards: cfg.from = 'english-literature-shared'.
const home = cfg.from ? path.join(ALL, cfg.from) : SRC;

const cache = {};
function read(file) {
  if (cache[file]) return cache[file];
  const out = {};
  let section = '';
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
    const at = `${path.relative(ALL, file)}:${n + 1}`;
    if (!line.trim() || line.startsWith('# ')) return;
    if (line.startsWith('## ')) { section = line.slice(3).trim(); out[section] = []; return; }
    const ref = line.match(/^@(\S+)\.([a-z-]+) ([\d,-]+)$/);
    if (ref) {
      // A bare topic id means the course that this file belongs to, not the one being built.
      const from = ref[1].includes('/') ? ref[1] : `${path.relative(ALL, file).split(path.sep)[0]}/${ref[1]}`;
      const rows = read(locate(from, '', 'txt'))[ref[2]];
      nums(ref[3]).forEach(k => {
        if (!rows[k - 1]) throw new Error(`${at}: no row ${k}`);
        const c = rows[k - 1].map(fix); c.at = `${at} (${rows[k - 1].at})`;
        out[section].push(c);
      });
      return;
    }
    const cells = section === 'cards' ? line.split(' ~~ ') : line.split(' | ').map(s => s.trim().replace(/\\n/g, '\n'));
    cells.at = at;
    out[section].push(cells);
  });
  return (cache[file] = out);
}
const need = (c, n) => { if (c.length !== n) throw new Error(`${c.at}: ${c.length} cells, expected ${n}\n${c.join(' | ')}`); };

const cardCount = cfg.cardCount || 30;
const mcq = {}, written = {}, practice = {};
const course = [cfg.board, cfg.levelName, cfg.subject, `(${cfg.code})`].filter(Boolean).join(' ');
let deck = `deck: ${cfg.subject}|${cfg.boardKey || cfg.board}|${cfg.level}\n# ${course}.\n# Made by scripts/build-course.js from scripts/courses/${slug}/.\n`;
Object.entries(cfg.topics).forEach(([id, name], topicIndex) => {
  const file = path.join(home, `${id}.txt`);
  if (!cfg.source && !fs.existsSync(file)) { console.log(`${id}: no source yet`); process.exitCode = 1; return; }
  const src = cfg.source ? cfg.source(id, read) : read(file);
  mcq[id] = { name };
  written[id] = {};
  const seen = new Set();
  const once = c => { if (c.checked) return; const k = (c.find(x => x.length > 14) || c[0]).toLowerCase(); if (seen.has(k)) { console.log(`  ${c.at}: REPEATED ${k.slice(0, 80)}`); process.exitCode = 1; } seen.add(k); };
  for (const tier of TIERS) {
    let longest = 0;
    mcq[id][tier] = src[tier].map((c, i) => {
      need(c, 5); once(c);
      const [q, right, ...wrong] = c;
      if (new Set([right, ...wrong]).size !== 4) throw new Error(`${c.at}: repeated option`);
      // Only count it when a student could see the difference.
      if (wrong.every(w => w.length * 1.12 < right.length)) longest++;
      const answer = (i * 3 + topicIndex) % 4;
      const options = wrong.slice();
      options.splice(answer, 0, right);
      return { q, options, answer, ...(c.audio && { audio: c.audio }) };
    });
    if (longest / src[tier].length > 0.4) console.log(`  ${id} ${tier}: correct answer is clearly longest in ${longest} of ${src[tier].length}`);
    written[id][tier] = src[`w-${tier}`].map(c => {
      if (cfg.written) { const { at, checked } = c; c = cfg.written(c, id); Object.assign(c, { at, checked }); }
      need(c, 4);
      const [marks, q, model, ms] = c;
      if (!c.checked) once([q]);
      if (/^[A-Z]+\d+$/.test(ms) && !cfg.levels[ms]) throw new Error(`${c.at}: no level ${ms}`);
      return { q, marks: +marks, tier, modelAnswer: split(model).map(p => `• ${p}`).join('\n'), marks_scheme: cfg.levels[ms] || ms };
    });
  }
  practice[id] = { name, questions: src.practice.flatMap(c => (cfg.expand ? cfg.expand(c).map(r => Object.assign(r, { at: c.at })) : [c])).map(c => {
    if (cfg.practice) { const { at, checked } = c; c = cfg.practice(c, id); Object.assign(c, { at, checked }); }
    need(c, 4);
    const { audio, modelAudio } = c;
    const [marks, command, q, ms] = c;
    if (!c.checked) once([q]);
    const [points, level] = ms.split(' @@ ');
    if (level && !cfg.levels[level]) throw new Error(`${c.at}: no level "${level}"`);
    return { q, marks: +marks, command, markScheme: split(points).join('\n') + (level ? `\n\n${cfg.levels[level]}` : ''), ...(audio && { audio }), ...(modelAudio && { modelAudio }) };
  }) };
  const own = (src.cards || []).map(c => { need(c, 2); return c; });
  const rows = src.green.concat(src.amber).filter(c => !/of these|which one/i.test(c[0]));
  const opens = re => rows.filter(c => re.test(c[0])).map(c => [c[0], `${c[1]}.`]);
  const fill = opens(/^(What|Who|Which|Why|How|When|Where)/).concat(opens(/^In .*?, (what|who|which|why|how|when|where)/));
  const fronts = new Set();
  const cards = own.concat(fill).filter(c => { const k = c[0].toLowerCase(); return !fronts.has(k) && fronts.add(k); }).slice(0, cardCount);
  deck += `\n## ${id}\n${cards.map(c => c.join(' ~~ ')).join('\n')}\n`;
  const n = o => TIERS.map(t => o[t].length).join('/');
  const asks = practice[id].questions.length, least = cfg.practiceCount || 40;
  const got = `${n(mcq[id])} ${n(written[id])} ${asks} ${cards.length}`;
  const ok = got === `20/20/10 4/4/2 ${asks} ${cards.length}` && cards.length >= 30 && asks >= least;
  if (!ok) process.exitCode = 1;
  console.log(`${id} ${name}: ${got}${ok ? '' : `   <-- expected 20/20/10 4/4/2 ${least}+ 30`}`);
});

const OUT = path.join(ROOT, 'questions', slug);
fs.mkdirSync(OUT, { recursive: true });
const base = slug.replace(/-/g, '_').toUpperCase();
const save = (file, constant, title, data) => fs.writeFileSync(path.join(OUT, file),
  `/*\n * ${course} ${title}\n * GENERATED by scripts/build-course.js. Do not edit by hand.\n */\n\n` +
  `const ${constant} = ${JSON.stringify(data, null, 1)};\n\nif (typeof module !== 'undefined') module.exports = ${constant};\n`);
save(`${slug}.js`, `${base}_QUESTIONS`, 'diagnostic questions', mcq);
save(`${slug}-written.js`, `${base}_WRITTEN`, 'written diagnostic questions', written);
save(`${slug}-practice.js`, `${base}_PRACTICE`, 'exam practice questions', practice);
fs.writeFileSync(path.join(ROOT, 'flashcards', 'topup', 'src', `${slug}.txt`), deck);

/* ---------- notes ---------- */
const stylePage = fs.readFileSync(path.join(ROOT, 'notes-psychology-aqa-alevel', '1_social_influence.html'), 'utf8');
const [c1, c2, c3, c4, c5] = cfg.colours;
const top = stylePage.slice(0, stylePage.indexOf('<h1>'))
  .replace(/#ea580c/g, c1).replace(/#9a3412/g, c2).replace(/#7c2d12/g, c3).replace(/#ffedd5/g, c4).replace(/#fff7ed/g, c5)
  .replace('</style>', cfg.css || '</style>');
const listenStyle = "    .listen { display: flex; align-items: center; gap: 12px; flex-wrap: wrap; font-weight: 600; color: #374151; }\n        .listen audio { height: 38px; min-width: 240px; }\n        @media print { .listen { display: none; } }\n    </style>";
const render = require('./notes-markdown.js')(cfg.diagrams || {}, cfg.passage || null);
const NOTES = path.join(ROOT, `notes-${slug}`);
fs.mkdirSync(NOTES, { recursive: true });
const sections = file => fs.readFileSync(file, 'utf8').split(/\n(?=## )/).slice(1);
function expand(md, name) {
  let n = 0;
  return md.split('\n').flatMap(line => {
    const m = line.match(/^@@ (\S+) (.*)$/);
    if (!m) return [line];
    const [want, sub] = m[2].split(' > ');
    let got = sections(locate(m[1], 'notes', 'md')).find(s => s.split('\n')[0].includes(want));
    if (!got) throw new Error(`${name}: no section "${want}" in ${m[1]}`);
    if (sub) {
      got = got.split(/\n(?=### )/).slice(1).find(s => s.split('\n')[0].includes(sub));
      if (!got) throw new Error(`${name}: no part "${sub}" in ${m[1]}`);
    }
    return fix(got).split('\n').filter(l => !/^@@/.test(l));
  }).map(l => (/^## (?!What this topic|Check yourself)/.test(l) ? `## ${++n}. ${l.slice(3).replace(/^\d+\. /, '')}` : l)).join('\n');
}
for (const [id, name] of Object.entries(cfg.topics)) {
  const file = path.join(home, 'notes', `${id}.md`);
  if (!cfg.noteSource && !fs.existsSync(file)) { console.log(`${id}: no notes yet`); process.exitCode = 1; continue; }
  const [paper, ...rest] = (cfg.noteSource ? cfg.noteSource(id) : fs.readFileSync(file, 'utf8')).split('\n');
  const text = expand(cfg.notes ? cfg.notes(rest.join('\n'), id) : rest.join('\n'), id);
  const others = ['AQA', 'Edexcel', 'OCR', 'Eduqas'].filter(b => !cfg.board.includes(b));
  const stray = text.split('\n').filter(l => others.some(b => l.includes(b)));
  if (stray.length) console.log(`  notes ${id} mentions another board:\n   ${stray.join('\n   ')}`);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — ${cfg.board} ${id} — ${name}</title>`) +
    `<h1>${id} ${name}</h1>\n<p class="spec-ref">${course.replace(/ \(/, ' (')} &mdash; ${cfg.paper ? cfg.paper(id) : paper.replace('paper: ', '')}</p>\n\n` +
    render(text, `${slug} ${id}`) + '\n\n</div>\n</body>\n</html>\n';
  const out = `${id}_${name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/_$/, '')}.html`;
  fs.writeFileSync(path.join(NOTES, out), html.includes('class="listen"') ? html.replace('</style>', listenStyle) : html);
  const words = text.split(/\s+/).length;
  console.log(`${out}  ${words} words${words < 1100 ? '   <-- short' : ''}`);
}
if (cfg.done) cfg.done();
