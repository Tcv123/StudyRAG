#!/usr/bin/env node
/**
 * Builds a course for a new exam board from the banks and notes that other
 * boards' courses already have, plus rows and sections written for that board.
 *
 *   node scripts/build-from-banks.js <course> [--list]
 *
 * Source: scripts/courses/<course>/
 *   config.js   subject, board, level, code, sources, topics, never, fix
 *     sources:  { o: { bank: 'cs/cs-ocr-gcse', notes: 'notes-cs-ocr-gcse', cards: 'cs-ocr-gcse' } }
 *     topics:   { id: { name, sub, paper, from: [['o2.1', /only/, /not/], 'a3.1'] } }
 *               and cards: [...] in the same form, for flashcards only
 *     never:    rows and cards that match are off this board's specification
 *     drop:     'o2.1.g19 a3.1.p4 ...', single rows left out
 *   <id>.txt    rows written for this board, one per line
 *     g|a|r     question || right || wrong || wrong || wrong
 *     wg|wa|wr  marks question || point; point
 *     p         marks Command question || point; point
 *     c         question ~~ answer
 *     "¦" starts a new line and keeps the spaces after it
 *   notes/<id>.md   in the format of notes-markdown.js, plus
 *     @@ o2.1 *                      the whole page; "* -- Heading; Heading" leaves sections out
 *     @@ o2.1 Heading words          that section of another board's page
 *     @@ o2.1 Heading > Part         one h3 part of it
 *     @@ o2.1 Heading -- Part; Part  the section without those parts
 * Rows for this board come first; the rest are taken in the order of `from`,
 * leaving out near repeats, or one from each source in turn with `mix: true`.
 * --list prints every row that was picked.
 */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const slug = process.argv[2];
const SRC = path.join(__dirname, 'courses', slug);
const cfg = require(path.join(SRC, 'config.js'));
const LIST = process.argv.includes('--list');
const SIZE = { g: 20, a: 20, r: 10, wg: 4, wa: 4, wr: 2, p: 40, c: 30, ...cfg.size };
const TIER = { g: 'green', a: 'amber', r: 'red' };
const drop = new Set((cfg.drop || '').split(/\s+/).filter(Boolean));
const fixText = s => (cfg.fix || []).reduce((t, [a, b]) => t.replace(a, b), s);
const deep = o => JSON.parse(JSON.stringify(o), (k, v) => (typeof v === 'string' && k !== 'diagram' ? fixText(v) : v));

/* ---------- other boards' banks ---------- */
function load(file) {
  const js = fs.readFileSync(path.join(ROOT, 'questions', `${file}.js`), 'utf8');
  const names = [...js.matchAll(/^(?:const|var|let) (\w+)\s*=/gm)].map(m => m[1]);
  return new Function('module', 'window', `${js}\n;return ${names[names.length - 1]};`)({}, {});
}
const toIndex = r => {
  const n = typeof r.answer === 'number' ? r.answer : r.options.indexOf(r.answer);
  return n >= 0 ? n : /^[A-D]$/.test(r.answer) ? 'ABCD'.indexOf(r.answer) : -1;
};
const pool = {};
for (const [s, src] of Object.entries(cfg.sources)) {
  const add = (t, k, rows) => {
    const list = (pool[s + t] = pool[s + t] || {})[k] = pool[s + t][k] || [];
    for (const r of rows || []) list.push({ at: `${s}${t}.${k}${list.length + 1}`, r });
  };
  const bank = load(src.bank), written = load(`${src.bank}-written`), practice = load(`${src.bank}-practice`);
  for (const t in bank) for (const k in TIER) add(t, k, bank[t][TIER[k]]);
  // Older banks keep the answer as `marks_scheme`; the diagnostic pages read `modelAnswer`.
  for (const t in written) for (const k in TIER) for (const r of written[t][TIER[k]] || []) {
    if (!r.modelAnswer && r.marks_scheme) { r.modelAnswer = r.marks_scheme.replace(/\. (?=\d marks?\b)/g, '.\n'); delete r.marks_scheme; }
  }
  for (const t in written) for (const k in TIER) add(t, `w${k}`, written[t][TIER[k]]);
  for (const t in practice) add(t, 'p', practice[t].questions || practice[t]);
  let t = '';
  for (const l of fs.readFileSync(path.join(ROOT, 'flashcards/topup/src', `${src.cards}.txt`), 'utf8').split('\n')) {
    if (l.startsWith('## ')) t = l.slice(3).trim();
    else if (l.includes(' ~~ ')) add(t, 'c', [l.trim()]);
  }
}

/* ---------- rows written for this board ---------- */
const lines = s => s.trim().replace(/ ?¦( *)/g, (m, sp) => `\n${'\u00a0'.repeat(sp.length)}`);
const split = s => s.split(/;\s+/).map(p => `• ${p.trim()}`);
function own(id) {
  const out = {};
  const file = path.join(SRC, `${id}.txt`);
  if (!fs.existsSync(file)) return out;
  fs.readFileSync(file, 'utf8').split('\n').forEach((l, n) => {
    if (!l.trim() || l.startsWith('#')) return;
    const at = `${id}.txt:${n + 1}`;
    const m = l.match(/^(wg|wa|wr|g|a|r|p|c) (.*)$/);
    if (!m) throw new Error(`${at}: ${l.slice(0, 60)}`);
    const [, k, body] = m;
    const put = r => (out[k] = out[k] || []).push({ at, r, own: true });
    if (k === 'c') { if (body.split(' ~~ ').length !== 2) throw new Error(`${at}: card`); return put(body); }
    const x = body.split(' || ').map(s => s.trim());
    if (TIER[k]) {
      if (x.length !== 5 || new Set(x.slice(1)).size !== 4) throw new Error(`${at}: needs four different options`);
      const answer = [...x[0]].reduce((h, ch) => (h * 31 + ch.charCodeAt(0)) >>> 0, 0) % 4;
      const options = x.slice(2);
      options.splice(answer, 0, x[1]);
      return put({ q: lines(x[0]), options, answer });
    }
    if (x.length !== 2) throw new Error(`${at}: needs a question and an answer`);
    if (k === 'p') {
      const y = x[0].match(/^(\d+) (\S+) ([\s\S]*)$/);
      // "Explain why …" can be typed once: a question that starts with a small letter gets its command word back
      return put({ q: lines(/^[a-z]/.test(y[3]) ? `${y[2].replace(/_/g, ' ')} ${y[3]}` : y[3]), marks: +y[1], command: y[2].replace(/_/g, ' ').replace(/,$/, ''), markScheme: split(x[1]).map(lines).join('\n') });
    }
    const y = x[0].match(/^(\d+) ([\s\S]*)$/);
    put({ q: lines(y[2]), marks: +y[1], tier: TIER[k[1]], modelAnswer: split(x[1]).map(lines).join('\n') });
  });
  return out;
}

/* ---------- picking ---------- */
const STOP = new Set('a an the of in is are to for and or on it what which how does do be by with at from as that this'.split(' '));
const words = s => new Set(s.toLowerCase().replace(/[^a-z0-9²³√.]+/g, ' ').split(' ').filter(w => w && !STOP.has(w)));
const same = (a, b) => { let n = 0; for (const w of a) if (b.has(w)) n++; return n / Math.max(a.size, b.size, 1); };
const text = (x, k) => (k === 'c' ? x.r : k in TIER ? `${x.r.q} ${x.r.options[toIndex(x.r)]}` : x.r.q);
const front = (x, k) => (k === 'c' ? x.r.split(' ~~ ')[0] : x.r.q);
const LIMIT = cfg.repeat || 0.7;
const Q = {}, W = {}, P = {}, deck = [`deck: ${cfg.subject}|${cfg.boardKey || cfg.board}|${cfg.level}`, ''];
const used = new Set(), short = [];
const mine = Object.fromEntries(Object.keys(cfg.topics).map(id => [id, own(id)]));
for (const [id, t] of Object.entries(cfg.topics)) {
  const got = {};
  for (const k of Object.keys(SIZE)) {
    const rows = got[k] = (mine[id][k] || []).slice();
    const seen = rows.map(x => words(front(x, k)));
    const lists = (t.from || []).concat((k === 'c' && t.cards) || []).map(f => {
      const [ref, inc, exc] = Array.isArray(f) ? f : [f];
      if (!pool[ref]) throw new Error(`${id}: no source ${ref}`);
      const list = (pool[ref][k] || []).map(x => ({ x, inc, exc }));
      // Practice banks run from 1 mark upwards, so step through them to get every tariff.
      return cfg.mix && k === 'p' ? list.map((_, i) => list[(i * 7) % list.length]).filter((x, i, l) => l.indexOf(x) === i) : list;
    });
    const queue = !cfg.mix ? lists.flat()
      : Array.from({ length: Math.max(0, ...lists.map(l => l.length)) }, (_, i) => lists.map(l => l[i]).filter(Boolean)).flat();
    for (const { x, inc, exc } of queue) {
      if (rows.length >= SIZE[k]) break;
      if (used.has(x.at) || drop.has(x.at)) continue;
      const all = JSON.stringify({ ...(k === 'c' ? { c: x.r } : x.r), diagram: undefined });
      if (cfg.never && cfg.never.test(all)) continue;
      // The topic patterns look at the question and its right answer, not the wrong options.
      const s = text(x, k);
      if ((inc && !inc.test(s)) || (exc && exc.test(s))) continue;
      if (k in TIER && (x.r.options.length !== 4 || toIndex(x.r) < 0)) continue;
      const w = words(front(x, k));
      if (seen.some(y => same(y, w) > LIMIT) || rows.some(y => front(y, k) === front(x, k))) continue;
      seen.push(w); used.add(x.at); rows.push(x);
    }
    if (k === 'c') for (const x of got.g.concat(got.a)) {
      if (rows.length >= SIZE.c) break;
      if (!/^(What|Why|How|Who|When|Where|State|Define)\b/.test(x.r.q) || /of (these|the following)|\n/.test(x.r.q)) continue;
      const w = words(x.r.q);
      if (seen.some(y => same(y, w) > LIMIT)) continue;
      seen.push(w); rows.push({ at: x.at, r: `${x.r.q} ~~ ${String(x.r.options[toIndex(x.r)]).replace(/([^.!?])$/, '$1.')}` });
    }
    if (rows.length < SIZE[k]) short.push(`${id} ${k} ${rows.length}/${SIZE[k]}`);
    if (LIST) rows.filter(x => !x.own).forEach(x => console.log(`${id} ${x.at}`, k === 'c' ? x.r.slice(0, 150) : `${x.r.q.replace(/\s+/g, ' ').slice(k === 'p' ? -150 : 0).slice(0, 150)}${k in TIER ? ` => ${String(x.r.options[toIndex(x.r)]).slice(0, 70)}` : ` [${x.r.marks}]`}`));
  }
  const rows = k => got[k].map(x => deep(x.r));
  const pickRows = k => rows(k).map(r => ({ ...r, answer: toIndex(r) }));
  Q[id] = { name: t.name, green: pickRows('g'), amber: pickRows('a'), red: pickRows('r') };
  W[id] = { name: t.name, green: rows('wg'), amber: rows('wa'), red: rows('wr') };
  P[id] = { name: t.name, questions: rows('p').sort((a, b) => a.marks - b.marks) };
  deck.push(`## ${id}`, ...got.c.map(x => fixText(x.r)), '');
}
if (LIST) return;
console.log(short.length ? `SHORT  ${short.join('; ')}` : 'every topic is full');

const course = `${cfg.board} ${cfg.levelName} ${cfg.subject} (${cfg.code})`;
const base = slug.replace(/-/g, '_').toUpperCase();
const OUT = path.join(ROOT, 'questions', slug);
fs.mkdirSync(OUT, { recursive: true });
const save = (sfx, constant, title, data) => fs.writeFileSync(path.join(OUT, `${slug}${sfx}.js`),
  `/*\n * ${course} ${title}\n * GENERATED by scripts/build-from-banks.js. Do not edit by hand.\n */\n\n` +
  `const ${constant} = ${JSON.stringify(data, null, 1)};\n\nif (typeof module !== 'undefined') module.exports = ${constant};\n`);
save('', `${base}_QUESTIONS`, 'diagnostic questions', Q);
save('-written', `${base}_WRITTEN`, 'written diagnostic questions', W);
save('-practice', `${base}_PRACTICE`, 'exam practice questions', P);
fs.writeFileSync(path.join(ROOT, 'flashcards/topup/src', `${slug}.txt`), deck.join('\n'));

/* ---------- notes ---------- */
const CLASS = { 'def-box': 'definition', 'definition-box': 'definition', 'tip-box': 'exam-tip', eq: 'equation', 'formula-box': 'equation', 'prac-box': 'practical-card' };
const pages = {};
function sections(ref) {
  if (pages[ref]) return pages[ref];
  const s = Object.keys(cfg.sources).find(k => ref.startsWith(k));
  const dir = path.join(ROOT, cfg.sources[s].notes);
  const file = fs.readdirSync(dir).find(f => f.endsWith('.html') && f.startsWith(`${ref.slice(s.length)}_`));
  if (!file) throw new Error(`no page ${ref}`);
  let h = fs.readFileSync(path.join(dir, file), 'utf8').replace(/\r\n/g, '\n').replace(/<!--[\s\S]*?-->/g, '');
  h = h.slice(h.indexOf('</h1>') + 5).replace(/<script[\s\S]*?<\/script>|<\/body>|<\/html>/g, '')
    .replace(/class="([\w -]+)"/g, (m, c) => `class="${c.split(' ').map(x => CLASS[x] || x).join(' ')}"`);
  return (pages[ref] = h.split(/(?=<h2)/).slice(1));
}
const strip = s => s.replace(/<[^>]*>/g, '').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&amp;/g, '&').replace(/&#39;|&rsquo;|&apos;/g, "'").replace(/\s+/g, ' ').trim();
const title = s => strip((s.match(/<h[23][^>]*>([\s\S]*?)<\/h[23]>/) || ['', ''])[1]);
// A section cut out of a page can close boxes that it did not open.
function balance(h, at) {
  let depth = 0;
  let out = h.replace(/<(\/?)div\b[^>]*>/g, (m, end) => { if (!end) { depth++; return m; } if (!depth) return ''; depth--; return m; });
  while (depth-- > 0) out += '\n</div>';
  return out.trim();
}
function pull(line, at) {
  const [, ref, rest] = line.match(/^@@ (\S+) (.*)$/);
  const [head, without] = rest.split(' -- ');
  if (head === '*') {
    const skip = without ? without.split('; ') : [];
    skip.forEach(p => { if (!sections(ref).some(s => title(s).includes(p))) throw new Error(`${at}: no section "${p}" in ${ref}`); });
    return sections(ref).filter(s => !skip.some(p => title(s).includes(p))).map(s => balance(s)).join('\n\n');
  }
  const [want, part] = head.split(' > ');
  const sec = sections(ref).find(s => title(s).includes(want));
  if (!sec) throw new Error(`${at}: no section "${want}" in ${ref}: ${sections(ref).map(title).join(' / ')}`);
  let parts = sec.split(/(?=<h3)/);
  const find = p => { const i = parts.findIndex((s, n) => (n || s.startsWith('<h3')) && title(s).includes(p)); if (i < 0) throw new Error(`${at}: no part "${p}" in ${ref} ${want}: ${parts.map(title).join(' / ')}`); return i; };
  if (part) parts = [parts[find(part)]];
  if (without) without.split('; ').forEach(p => parts.splice(find(p), 1));
  return balance(parts.join(''));
}
const stylePage = fs.readFileSync(path.join(ROOT, 'notes-psychology-aqa-alevel', '1_social_influence.html'), 'utf8');
const [c1, c2, c3, c4, c5] = cfg.colours;
const CSS = `
        .equation { background: ${c5}; border: 1px solid ${c4}; padding: 12px 18px; margin: 14px 0; border-radius: 8px; text-align: center; overflow-x: auto; }
        .worked-example { background: #f8fafc; border: 1px solid #cbd5e1; border-left: 4px solid ${c1}; padding: 16px 20px; margin: 16px 0; border-radius: 0 8px 8px 0; }
        .step { margin: 6px 0; }
        .practical-card, .case-study, .theorem-box, .theorem-card, .eval-box { background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px 20px; margin: 16px 0; border-radius: 0 8px 8px 0; }
        .higher-tag, .higher-label { background: #1e40af; color: #fff; font-size: 0.7em; padding: 2px 8px; border-radius: 10px; vertical-align: middle; }
        .diagram-wrap, .diagram-box, .svg-container { text-align: center; margin: 18px 0; overflow-x: auto; }
        .diagram-caption, .diagram-label { font-size: 0.9rem; color: #6b7280; text-align: center; margin-top: 6px; }
        .cs-title { font-weight: 700; margin-bottom: 6px; }
        h4 { font-size: 1.02rem; margin-top: 20px; margin-bottom: 8px; }
        table.tt { width: auto; } table.tt th, table.tt td { text-align: center; padding: 6px 14px; }
        svg { max-width: 100%; height: auto; }
${cfg.css || ''}    </style>`;
const KATEX = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js" onload="renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'\\\\[',right:'\\\\]',display:true},{left:'$',right:'$',display:false},{left:'\\\\(',right:'\\\\)',display:false}],throwOnError:false});"></script>`;
const top = stylePage.slice(0, stylePage.indexOf('<h1>'))
  .replace(/#ea580c/g, c1).replace(/#9a3412/g, c2).replace(/#7c2d12/g, c3).replace(/#ffedd5/g, c4).replace(/#fff7ed/g, c5)
  .replace(/\s*<\/style>/, () => CSS + (cfg.katex ? `\n${KATEX}` : ''));
const render = require('./notes-markdown.js')(cfg.diagrams || {});
const NOTES = path.join(ROOT, `notes-${slug}`);
fs.mkdirSync(NOTES, { recursive: true });
const keep = new Set();
for (const [id, t] of Object.entries(cfg.topics)) {
  const file = path.join(SRC, 'notes', `${id}.md`);
  if (!fs.existsSync(file)) { console.log(`${id}: no notes yet`); process.exitCode = 1; continue; }
  let body = '', md = [];
  const flush = () => { if (md.length) body += `${render(md.join('\n'), `${slug} ${id}`)}\n\n`; md = []; };
  for (const l of fs.readFileSync(file, 'utf8').split('\n')) {
    if (l.startsWith('@@ ')) { flush(); body += `${pull(l, id)}\n\n`; } else md.push(l);
  }
  flush();
  let n = 0;
  // The page style already prints "Exam Tip:" in front of a tip.
  body = fixText(body).replace(/(<div class="exam-tip">\s*(?:<p>)?)\s*<strong>\s*(?:Exam )?tip\s*:?\s*<\/strong>\s*:?\s*/gi, '$1').replace(/(<div class="exam-tip">\s*(?:<p>)?\s*<strong>)\s*Exam Tip\s*(?:—|–|-|&mdash;|&ndash;)\s*/gi, '$1').replace(/<h2([^>]*)>\s*([\s\S]*?)<\/h2>/g, (m, a, s) => `<h2>${/^(What this topic|Check yourself|Summary)/.test(strip(s)) ? '' : `${++n}. `}${s.replace(/^\s*[\w.]*\d[\d.]*[a-z]?(\s*(&mdash;|—|–|-))?\s+/, '').trim()}</h2>`);
  const plain = strip(body);
  const others = ['AQA', 'Edexcel', 'OCR', 'Eduqas', 'MEI', 'Pearson'].filter(b => !`${cfg.board} ${cfg.boardWords || ''}`.includes(b));
  const bad = new RegExp(`.{0,70}(\\b(${others.join('|')})\\b${cfg.notesNever ? `|${cfg.notesNever.source}` : ''}).{0,60}`, 'g');
  for (const m of plain.match(bad) || []) console.log(`  notes ${id}: ${m.trim()}`);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — ${cfg.board} ${id} — ${t.name}</title>`) +
    `<h1>${id} ${t.name}</h1>\n<p class="spec-ref">${course} &mdash; ${t.paper}</p>\n\n${body}</div>\n</body>\n</html>\n`;
  const out = `${id}_${t.name.toLowerCase().replace(/&/g, 'and').replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '_').replace(/_$/, '')}.html`;
  fs.writeFileSync(path.join(NOTES, out), html);
  keep.add(out.replace('.html', ''));
  const count = plain.split(/\s+/).length;
  console.log(`${out}  ${count} words${count < 1100 ? '   <-- short' : ''}`);
}
for (const f of fs.readdirSync(NOTES)) if (!keep.has(f.replace(/\.\w+$/, ''))) fs.unlinkSync(path.join(NOTES, f));
