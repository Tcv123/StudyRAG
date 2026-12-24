#!/usr/bin/env node
/*
 * Builds notes pages for a course out of sections of the fuller notes already on
 * the site, plus sections written for the course.
 *
 *   node scripts/build-shared-notes.js <course> [page id]
 *
 * scripts/shared-notes/<course>.js exports
 *   { folder, spec, back: [href, label], css, banned, sources: { A: 'notes-…' }, pages }
 * and each page is { id, file, title, sections, drop?, swap? }.
 * A section is 'A 1.2 # Heading' (the heading's start, without its number; add
 * ' @2' for the second match), 'A 1.2 # *' for every section of that page, or
 * 'W name' for scripts/shared-notes/written/name.html. ' > New title' renames it.
 * `drop` removes sections by heading after '*'. `swap` is a list of [from, to].
 * Sections with the same title are joined, and common mistakes and quick checks
 * go last. With `base` (a folder holding the course's earlier pages) the file
 * name, heading and links come from the earlier page and only the notes change,
 * so a page needs just { id, sections }. The script stops if a heading is missing or another course is named.
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'shared-notes');
const text = h => h.replace(/<[^>]+>/g, '').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&amp;/g, '&')
  .replace(/&rsquo;|&#8217;/g, '’').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
const unnumbered = h => h.replace(/^\s*(?:[A-Z]{0,3}\d+(?:\.\d+)*[a-z]?[.:)]?)\s+/, '');
const LAST = /^(common mistakes|common errors|summary|key points|exam technique|exam-style|quick check|practice)/i;
const rank = t => [/^(summary|key points)/i, /^common/i, /^exam/i, /^(quick check|practice)/i].findIndex(r => r.test(t));

// References to the numbering of the page a section came from.
const STALE = [
  [/<div class="[^"]*">\s*<strong>Summary of Topic \d+:[\s\S]*?<\/div>/g, ''],
  [/General exam tips for [A-Z]{0,2}\d[\d.]*/g, 'General exam tips'],
  [/ \(see (?:<[^>]+>)?B?\d+\.\d+(?:<\/[^>]+>)?\)/g, ''],
  [/ \(covered in more detail in Topic \d+\)/g, ''],
  [/ See (?:<[^>]+>)?section B?\d+\.\d+(?:<\/[^>]+>)?\./g, ''],
];
const cache = {};
function read(file) {
  if (cache[file]) return cache[file];
  let html = fs.readFileSync(file, 'utf8');
  const end = html.search(/<\/div>\s*(?:<script[\s\S]*)?<\/body>/);
  html = html.slice(html.search(/<h2[ >]/), end === -1 ? undefined : end);
  return cache[file] = html.split(/(?=<h2[ >])/).filter(s => /^<h2/.test(s)).map(part => {
    const m = part.match(/^<h2[^>]*>([\s\S]*?)<\/h2>/);
    const title = unnumbered(m[1].replace(/\s+/g, ' ').trim());
    return { title, plain: unnumbered(text(m[1])), html: part.slice(m[0].length).replace(/<hr\s*\/?>\s*$/, '').trim() };
  });
}
function sourceFile(folder, id) {
  const dir = path.join(ROOT, folder);
  const f = fs.readdirSync(dir).find(n => n.endsWith('.html') && (n.startsWith(id + '_') || n.startsWith(id + '-') || n === id + '.html'));
  if (!f) throw new Error(`no page ${id} in ${folder}`);
  return path.join(dir, f);
}

function buildPage(cfg, page) {
  const fail = m => { throw new Error(`${cfg.folder} ${page.id}: ${m}`); };
  const out = [];
  const add = (s, title) => {
    const t = title || s.title;
    const same = out.find(o => o.title.toLowerCase() === t.toLowerCase());
    if (same) { if (!same.html.includes(s.html)) same.html += '\n' + s.html; } else out.push({ title: t, plain: title || s.plain, html: s.html });
  };
  for (const entry of page.sections) {
    const [ref, title] = entry.split(' > ');
    if (ref.startsWith('W ')) { read(path.join(DIR, 'written', ref.slice(2).trim() + '.html')).forEach(s => add(s)); continue; }
    const m = ref.match(/^(\w+) (\S+) # (.+?)(?: @(\d))?$/) || fail(`cannot read "${entry}"`);
    const all = read(sourceFile(cfg.sources[m[1]] || fail(`no source ${m[1]}`), m[2]));
    if (m[3] === '*') { all.filter(s => !(page.drop || []).some(d => s.plain.startsWith(d))).forEach(s => add(s)); continue; }
    const hits = all.filter(s => s.plain.startsWith(m[3]));
    add(hits[(m[4] || 1) - 1] || fail(`heading not found: ${entry}`), title);
  }
  const ordered = [...out.filter(s => !LAST.test(s.plain)), ...out.filter(s => LAST.test(s.plain)).sort((a, b) => rank(a.plain) - rank(b.plain))];
  let body = ordered.map((s, i) => `<h2>${i + 1}. ${s.title}</h2>\n${s.html}`).join('\n\n');
  for (const [from, to] of [...STALE, ...(cfg.swap || []), ...(page.swap || [])]) {
    const has = from instanceof RegExp ? from.test(body) : body.includes(from);
    if (!has) { if ((page.swap || []).some(p => p[0] === from)) fail(`not found: ${from}`); continue; }
    body = from instanceof RegExp ? body.replace(from, to) : body.split(from).join(to);
  }
  body = body.replace(/(<h3[^>]*>\s*)(?:[A-Z]{0,2}\d+(?:\.\d+)+)\s+(?:&mdash;\s*|—\s*)?/g, '$1');
  if (process.env.ALL) for (const x of body.match(new RegExp(`.{0,90}(?:${cfg.banned}).{0,110}`, "g")) || []) console.log("    " + x); // ALL=1 lists every board name
  const bad = body.replace(/<svg[\s\S]*?<\/svg>/g, x => x.replace(/\sid="[^"]*"/g, '')).match(new RegExp(`.{0,60}(?:${cfg.banned}).{0,60}`));
  if (bad) fail(`names another course: ${bad[0]}`);
  const done = `${ordered.length} sections, ${text(body.replace(/<svg[\s\S]*?<\/svg>/g, ' ')).split(' ').length} words, ${(body.match(/<svg/g) || []).length} diagrams`;
  if (cfg.base) {
    const src = sourceFile(cfg.base, page.id);
    let html = fs.readFileSync(src, 'utf8').replace(/<style>[\s\S]*?<\/style>/, () => `<style>\n${cfg.css}\n</style>`);
    const start = html.search(/<h2[ >]/), stop = html.search(/<\/div>\s*(?:<script[\s\S]*)?<\/body>/);
    if (start === -1 || stop === -1) fail('cannot find the body of the base page');
    const math = cfg.katex && !html.includes('katex') ? KATEX : ['', ''];
    html = html.slice(0, start).replace('<style>', () => math[0] + '<style>') + body + '\n\n' + html.slice(stop).replace('</body>', () => math[1] + '</body>');
    fs.writeFileSync(path.join(ROOT, cfg.folder, path.basename(src)), html);
    console.log(`${path.basename(src)}: ${done}`);
    return;
  }
  const math = cfg.katex ? KATEX : ['', ''];
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${page.id}: ${page.title} | RAG Learning</title>
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
${math[0]}<style>
${cfg.css}
</style>
</head>
<body>
<div class="container">
<div style="background:#fff;border-bottom:1px solid #B8D0E8;padding:10px 20px;margin:-40px -20px 30px -20px;display:flex;align-items:center;gap:10px;">
  <a href="../Dashboard.html" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:#0B1E3F;font-family:system-ui,sans-serif;font-size:14px;font-weight:500;">
    <span style="width:8px;height:8px;border-radius:50%;background:#2563EB;display:inline-block;"></span> RAG Learning
  </a>
  <span style="color:#999;font-size:14px;">›</span>
  <a href="${cfg.back[0]}" style="text-decoration:none;color:#0B1E3F;font-size:14px;font-weight:500;">${cfg.back[1]}</a>
</div>

<p class="spec-ref">${cfg.spec}: Topic ${page.id}</p>
<h1>${page.id}: ${page.title}</h1>

${body}

</div>
${math[1]}</body>
</html>
`;
  const file = `${page.id}_${page.file}.html`;
  const dir = path.join(ROOT, cfg.folder);
  for (const f of fs.readdirSync(dir)) if (f.startsWith(page.id + '_') && f !== file && f !== file.replace('.html', '.pdf')) { fs.unlinkSync(path.join(dir, f)); console.log(`  removed ${f}`); }
  fs.writeFileSync(path.join(dir, file), html);
  console.log(`${file}: ${done}`);
}

const sample = fs.readFileSync(path.join(ROOT, 'notes-further-maths-edexcel-alevel/D1.3_critical_path_analysis.html'), 'utf8');
const katexHead = sample.slice(0, sample.indexOf('<style')).match(/<link[^>]*katex[^>]*>\s*|<script[^>]*katex[\s\S]*?<\/script>\s*/g).join('');
const KATEX = [katexHead, sample.slice(sample.lastIndexOf('</div>') + 6, sample.indexOf('</body>')).trimStart()];

const [course, only] = process.argv.slice(2);
const cfg = require(path.join(DIR, course + '.js'));
if (cfg.cssFrom) cfg.css = fs.readFileSync(path.join(ROOT, cfg.cssFrom), 'utf8').match(/<style>([\s\S]*?)<\/style>/)[1].trim();
const pages = cfg.pages.filter(p => !only || p.id === only);
const errors = [];
for (const p of pages) try { buildPage(cfg, p); } catch (e) { errors.push(e.message); }
if (errors.length) { console.error(errors.join('\n')); process.exit(1); }
