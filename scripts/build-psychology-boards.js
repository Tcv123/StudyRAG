#!/usr/bin/env node
/**
 * Builds the A-level Psychology question banks, notes and flashcard source for
 * the boards other than AQA.
 *
 *   node scripts/build-psychology-boards.js <edexcel|ocr|eduqas>
 *
 * Source: scripts/psychology/boards/<board>/<topic>.txt, in the same format as
 * scripts/psychology/<topic>.txt, plus:
 *   @2.green 1,4-6       reuse rows from AQA topic 2 (counted within the section)
 *   @edexcel/4.red 2     reuse rows from another board's file
 *   ## cards             question ~~ answer (topped up to 30 from the green rows)
 * Notes: notes/<topic>.md in the same folder. "@@ 02 The multi-store model"
 * reuses the section of an AQA note whose heading contains those words, and
 * "@@ edexcel/4 Bandura" one from another board. Section numbers are added here.
 */
const fs = require('fs');
const path = require('path');
const board = process.argv[2];
const PSY = path.join(__dirname, 'psychology');
const SRC = path.join(PSY, 'boards', board);
const ROOT = path.join(__dirname, '..');
const cfg = require(path.join(SRC, 'config.js'));
const slug = `psychology-${board}-alevel`;
const TIERS = ['green', 'amber', 'red'];
const split = s => s.split(/;\s+/).map(p => `${p[0].toUpperCase()}${p.slice(1)}`);
const nums = s => s.split(',').flatMap(r => { const [a, b = a] = r.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i); });
const fileFor = ref => (ref.includes('/') ? path.join(PSY, 'boards', ref.split('/')[0], `${ref.split('/')[1]}.txt`) : path.join(PSY, `${ref}.txt`));

const cache = {};
function read(file) {
  if (cache[file]) return cache[file];
  const out = {};
  let section = '';
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
    const at = `${path.relative(PSY, file)}:${n + 1}`;
    if (!line.trim() || line.startsWith('# ')) return;
    if (line.startsWith('## ')) { section = line.slice(3).trim(); out[section] = []; return; }
    const ref = line.match(/^@(\S+)\.([a-z-]+) ([\d,-]+)$/);
    if (ref) {
      const rows = read(fileFor(ref[1]))[ref[2]];
      nums(ref[3]).forEach(k => {
        if (!rows[k - 1]) throw new Error(`${at}: no row ${k}`);
        const c = rows[k - 1].map(cfg.fix); c.at = `${at} (${rows[k - 1].at})`; c.reused = true;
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
const scheme = s => cfg.levels[s] || s;

const mcq = {}, written = {}, practice = {};
let deck = `deck: Psychology|${cfg.name}|alevel\n# ${cfg.name} A-level Psychology (${cfg.code}).\n# Made by scripts/build-psychology-boards.js from scripts/psychology/boards/${board}/.\n`;
for (const [id, name] of Object.entries(cfg.topics)) {
  const file = path.join(SRC, `${id}.txt`);
  if (!fs.existsSync(file)) { console.log(`${id}: no source yet`); continue; }
  const src = read(file);
  mcq[id] = { name };
  written[id] = {};
  const seen = new Set();
  const once = c => { const k = c.find(x => x.length > 14).toLowerCase(); if (seen.has(k)) { console.log(`  ${c.at}: REPEATED ${k.slice(0, 80)}`); process.exitCode = 1; } seen.add(k); };
  for (const tier of TIERS) {
    let longest = 0;
    mcq[id][tier] = src[tier].map((c, i) => {
      need(c, 5); once(c);
      const [q, right, ...wrong] = c;
      if (new Set([right, ...wrong]).size !== 4) throw new Error(`${c.at}: repeated option`);
      if (wrong.every(w => w.length < right.length)) longest++;
      const answer = (i * 3 + Math.round(Number(id) * 10)) % 4;
      const options = wrong.slice();
      options.splice(answer, 0, right);
      return { q, options, answer };
    });
    if (longest / src[tier].length > 0.5) console.log(`  ${id} ${tier}: correct answer is longest in ${longest} of ${src[tier].length}`);
    written[id][tier] = src[`w-${tier}`].map(c => {
      need(c, 4); once(c);
      const [marks, q, model, ms] = c;
      if (/^[A-Z]\d+$/.test(ms) && !cfg.levels[ms]) throw new Error(`${c.at}: no level ${ms}`);
      return { q, marks: +marks, tier, modelAnswer: split(model).map(p => `• ${p}`).join('\n'), marks_scheme: scheme(ms) };
    });
  }
  practice[id] = { name, questions: src.practice.map(c => {
    need(c, 4); once(c);
    const [marks, command, q, ms] = c;
    const [points, level] = ms.split(' @@ ');
    if (level && !cfg.levels[level]) throw new Error(`${c.at}: no level "${level}"`);
    return { q, marks: +marks, command, markScheme: split(points).join('\n') + (level ? `\n\n${cfg.levels[level]}` : '') };
  }) };
  const own = (src.cards || []).map(c => { need(c, 2); return c; });
  const fill = src.green.filter(c => /^(What|Who|Which|Why|How)/.test(c[0]) && !/of these|which one/i.test(c[0])).map(c => [c[0], `${c[1]}.`]);
  const fronts = new Set();
  const cards = own.concat(fill).filter(c => { const k = c[0].toLowerCase(); return !fronts.has(k) && fronts.add(k); }).slice(0, 30);
  deck += `\n## ${id}\n${cards.map(c => c.join(' ~~ ')).join('\n')}\n`;
  const n = o => TIERS.map(t => o[t].length).join('/');
  const got = `${n(mcq[id])} ${n(written[id])} ${practice[id].questions.length} ${cards.length}`;
  console.log(`${id} ${name}: ${got}${got === '20/20/10 4/4/2 40 30' ? '' : '   <-- expected 20/20/10 4/4/2 40 30'}`);
}

const OUT = path.join(ROOT, 'questions', slug);
fs.mkdirSync(OUT, { recursive: true });
const base = `PSYCHOLOGY_${board.toUpperCase()}_ALEVEL`;
const save = (file, constant, title, data) => fs.writeFileSync(path.join(OUT, file),
  `/*\n * ${cfg.name} A-level Psychology (${cfg.code}) ${title}\n * GENERATED by scripts/build-psychology-boards.js. Do not edit by hand.\n */\n\n` +
  `const ${constant} = ${JSON.stringify(data, null, 1)};\n\nif (typeof module !== 'undefined') module.exports = ${constant};\n`);
save(`${slug}.js`, `${base}_QUESTIONS`, 'diagnostic questions', mcq);
save(`${slug}-written.js`, `${base}_WRITTEN`, 'written diagnostic questions', written);
save(`${slug}-practice.js`, `${base}_PRACTICE`, 'exam practice questions', practice);
fs.writeFileSync(path.join(ROOT, 'flashcards', 'topup', 'src', `${slug}.txt`), deck);

/* ---------- notes ---------- */
const aqaPage = fs.readFileSync(path.join(ROOT, 'notes-psychology-aqa-alevel', '1_social_influence.html'), 'utf8');
const top = aqaPage.slice(0, aqaPage.indexOf('<h1>'));
const render = require('./notes-markdown.js')(require('./psychology-diagrams.js'));
const NOTES = path.join(ROOT, `notes-${slug}`);
fs.mkdirSync(NOTES, { recursive: true });
const sections = file => fs.readFileSync(file, 'utf8').split(/\n(?=## )/).slice(1);
function expand(md, name) {
  let n = 0;
  return md.split('\n').flatMap(line => {
    const m = line.match(/^@@ (\S+) (.*)$/);
    if (!m) return [line];
    const file = m[1].includes('/') ? path.join(PSY, 'boards', m[1].split('/')[0], 'notes', `${m[1].split('/')[1]}.md`) : path.join(PSY, 'notes', `${m[1]}.md`);
    // "Section > Subsection" takes only one ### part of a section.
    const [want, sub] = m[2].split(' > ');
    let got = sections(file).find(s => s.split('\n')[0].includes(want));
    if (!got) throw new Error(`${name}: no section "${want}" in ${m[1]}`);
    if (sub) {
      got = got.split(/\n(?=### )/).slice(1).find(s => s.split('\n')[0].includes(sub));
      if (!got) throw new Error(`${name}: no part "${sub}" in ${m[1]}`);
    }
    return cfg.fix(got).split('\n').filter(l => !/^@@/.test(l));
  }).map(l => (/^## (?!What this topic|Check yourself)/.test(l) ? `## ${++n}. ${l.slice(3).replace(/^\d+\. /, '')}` : l)).join('\n');
}
for (const [id, name] of Object.entries(cfg.topics)) {
  const file = path.join(SRC, 'notes', `${id}.md`);
  if (!fs.existsSync(file)) continue;
  const [paper, ...rest] = fs.readFileSync(file, 'utf8').split('\n');
  const text = expand(rest.join('\n'), id);
  const stray = text.match(/.*\bAQA\b.*/g);
  if (stray) console.log(`  notes ${id} mentions AQA:\n   ${stray.join('\n   ')}`);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — ${cfg.name} ${id} — ${name}</title>`) +
    `<h1>${id} ${name}</h1>\n<p class="spec-ref">${cfg.name} A-level Psychology (${cfg.code}) &mdash; ${paper.replace('paper: ', '')}</p>\n\n` +
    render(text, `${board} ${id}`) + '\n\n</div>\n</body>\n</html>\n';
  const out = `${id}_${name.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '_').replace(/_$/, '')}.html`;
  fs.writeFileSync(path.join(NOTES, out), html);
  console.log(`${out}  ${text.split(/\s+/).length} words`);
}
