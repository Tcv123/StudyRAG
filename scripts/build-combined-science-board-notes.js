#!/usr/bin/env node
/*
 * Builds the GCSE Combined Science notes for the boards other than AQA, from
 * sections of the notes already on the site plus sections written for the board.
 *
 * scripts/combined-science-boards/<board>-notes.js lists the pages. Each page is
 *   { id, file, title, paper, base?, drop?, sections?, order?, swap?, points? }
 *   base      a source page to take whole, minus the h2/h3 headings in `drop`
 *   sections  [title, ...parts]: a part is HTML, or [source page, heading, opts]
 *             [source page, heading, opts] alone is a section with its own title
 *   cutRows   first words of table rows to leave out
 *   points    key points for the end of the page (replaces the source's own)
 * A heading is matched on its start, without its section number. The script
 * stops if a heading or a swapped sentence is no longer in the source page, or
 * if the result still names another course.
 *
 *   node scripts/build-combined-science-board-notes.js [board] [topic id]
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DIR = path.join(__dirname, 'combined-science-boards');
const CSS = fs.readFileSync(path.join(DIR, 'notes.css'), 'utf8').trim();
const BANNED = /\bAQA\b|\bTrilogy\b|\b(1BI0|1CH0|1PH0)\b|Separate Science|separate-(science|chemistry)|(chemistry|physics|biology)[- ]only|\(Triple|Triple only|Required Practical|\bRPA?\s?\d/i;
const plain = h => h.replace(/<[^>]+>/g, '').replace(/&mdash;/g, '—').replace(/&ndash;/g, '–').replace(/&amp;/g, '&')
  .replace(/&rsquo;/g, '’').replace(/\s+/g, ' ').trim();
const unnumbered = h => plain(h).replace(/^(?:[BCP]?\d+(?:\.\d+)*[A-Z]?)\.?\s+/, '');

const pages = {};
// 'biology-edexcel-gcse/2' is the page in notes-biology-edexcel-gcse starting "2_".
function blocks(ref) {
  if (pages[ref]) return pages[ref];
  const [dir, topic] = ref.split('/');
  const folder = path.join(ROOT, `notes-${dir}`);
  const file = fs.readdirSync(folder).find(f => f.endsWith('.html') && (f.startsWith(`${topic}_`) || f === `${topic}.html`));
  if (!file) throw new Error(`no notes page for ${ref}`);
  const html = fs.readFileSync(path.join(folder, file), 'utf8');
  const body = html.slice(html.search(/<h2[ >]/), html.search(/<\/div>\s*<\/body>/));
  // Split before every h2 and h3: [{ level, head, title, html }]
  pages[ref] = body.split(/(?=<h[23][ >])/).filter(Boolean).map(part => {
    const m = part.match(/^<h([23])[^>]*>([\s\S]*?)<\/h\1>/);
    if (!m) throw new Error(`${ref}: odd heading: ${part.slice(0, 80)}`);
    return { level: +m[1], title: plain(m[2]), short: unnumbered(m[2]), num: (plain(m[2]).match(/^[BCP]?(\d+\.\d+)\s/) || [])[1], rest: part.slice(m[0].length).trim() };
  });
  return pages[ref];
}
const is = (b, text) => b.title.startsWith(text) || b.short.startsWith(text);

// The blocks of one section: its own, then those of a lower level under it.
function take(ref, heading, fail) {
  const all = blocks(ref);
  const start = all.findIndex(b => is(b, heading));
  if (start === -1) fail(`heading not found in ${ref}: ${heading}`);
  let end = start + 1;
  while (end < all.length && all[end].level > all[start].level) end++;
  return all.slice(start, end);
}
function without(list, drop, fail) {
  for (const text of drop || []) {
    const start = list.findIndex(b => is(b, text));
    if (start === -1) fail(`heading to drop not found: ${text}`);
    let end = start + 1;
    while (end < list.length && list[end].level > list[start].level) end++;
    list = [...list.slice(0, start), ...list.slice(end)];
  }
  return list;
}

function build(board, course, page) {
  const fail = msg => { throw new Error(`${board} ${page.id}: ${msg}`); };
  let out = []; // [{ title, html }] one per h2
  const add = b => {
    if (b.level === 2) out.push({ title: b.short, html: b.rest, num: b.num });
    else out[out.length - 1].html += `\n\n<h3>${b.short}</h3>\n${b.rest}`;
  };
  if (page.base) without(blocks(page.base), page.drop, fail).forEach(add);
  if (page.points) out = out.filter(s => !/^(Key Points|Key Points Summary|End-of-topic summary|Summary Checklist)/.test(s.title));

  for (const entry of page.sections || []) {
    // [source page, heading, opts] on its own is a section with the source's title.
    const whole = typeof entry[0] === 'string' && entry[0].includes('-gcse/');
    const [title, ...parts] = whole ? [(entry[2] || {}).title || take(entry[0], entry[1], fail)[0].short, entry] : entry;
    const section = { title, html: '', num: whole ? take(entry[0], entry[1], fail)[0].num : undefined };
    for (const part of parts) {
      if (typeof part === 'string') { section.html += `\n${part.trim()}\n`; continue; }
      const [ref, heading, opts = {}] = part;
      const list = without(take(ref, heading, fail), opts.drop, fail);
      list.forEach((b, i) => {
        const lead = i === 0 && !opts.keep;
        const name = i === 0 && opts.as ? opts.as : b.short;
        section.html += `\n${lead && !opts.as ? '' : `<h3>${name}</h3>\n`}${b.rest}\n`;
      });
    }
    out.push(section);
  }
  for (const [title, before] of page.move || []) {
    const from = out.findIndex(s => s.title.startsWith(title));
    if (from === -1) fail(`cannot move: ${title}`);
    const [s] = out.splice(from, 1);
    const to = out.findIndex(x => x.title.startsWith(before));
    if (to === -1) fail(`cannot move before: ${before}`);
    out.splice(to, 0, s);
  }

  let n = 0;
  const tail = /^(Key |Glossary|Summary|End-of-topic|Practical)/;
  let html = out.map(s => `<h2>${tail.test(s.title) ? s.title : `${page.id}.${++n} ${s.title}`}</h2>\n${s.html.trim()}`).join('\n\n');
  if (page.points) html += `\n\n<h2>Key Points Summary</h2>\n<ul>\n${page.points.map(p => `  <li>${p}</li>`).join('\n')}\n</ul>`;

  for (const [from, to] of [...(course.swap || []), ...(page.swap || [])]) {
    const shared = (course.swap || []).some(s => s[0] === from);
    if (from instanceof RegExp) html = html.replace(from, to);
    else if (html.includes(from)) html = html.split(from).join(to);
    else if (!shared) fail(`text not found: ${from.slice(0, 80)}`);
  }
  // "(see 9.10)" in a source page means its own section 9.10: give the new number.
  const renumbered = {};
  let k = 0;
  for (const s of out) if (!tail.test(s.title)) { k++; if (s.num) renumbered[s.num] = `${page.id}.${k}`; }
  html = html.replace(/\b(see (?:section )?)[BCP]?(\d+\.\d+)(?!\d|\.\d)/gi, (m, lead, num) => {
    if (!renumbered[num]) fail(`refers to a section that is not on the page: ${m}`);
    return lead + renumbered[num];
  });
  // Single elements, found by some plain text inside them.
  for (const [tag, text] of page.cut || []) {
    const at = html.indexOf(text);
    if (at === -1) fail(`<${tag}> to cut not found: ${text}`);
    const start = html.lastIndexOf(`<${tag}`, at);
    html = html.slice(0, start) + html.slice(html.indexOf(`</${tag}>`, at) + tag.length + 3).trimStart();
  }
  // Table rows (mostly glossary terms) about content that is not in the course.
  for (const word of page.cutRows || []) {
    const before = html;
    html = html.replace(/<tr[^>]*>(?:(?!<\/tr>)[\s\S])*<\/tr>\s*/g, row => plain((row.match(/<t[dh][^>]*>([\s\S]*?)<\/t[dh]>/) || ['', ''])[1]).startsWith(word) ? '' : row);
    if (html === before) fail(`no table row starts with: ${word}`);
  }
  // Examples and drawings now come from several pages: number the examples
  // again, and keep the drawings' marker and gradient ids apart.
  let example = 0;
  html = html.replace(/<h3>Worked Example \d+/g, () => `<h3>Worked Example ${++example}`);
  let svg = 0;
  html = html.replace(/<svg[\s\S]*?<\/svg>/g, drawing => {
    svg++;
    for (const [, id] of drawing.matchAll(/\bid="([^"]+)"/g)) {
      drawing = drawing.split(`id="${id}"`).join(`id="s${svg}-${id}"`).split(`url(#${id})`).join(`url(#s${svg}-${id})`)
        .split(`href="#${id}"`).join(`href="#s${svg}-${id}"`);
    }
    return drawing;
  });

  const text = html.replace(/<[^>]+>/g, ' ');
  const label = text.match(BANNED) || (board !== 'edexcel' && text.match(/\bEdexcel\b|\b1SC0\b|Core Practical|\bTopic \d/i));
  if (label) fail(`still mentions "${text.slice(Math.max(0, label.index - 70), label.index + 70).replace(/\s+/g, ' ')}"`);

  const katex = /\\\(|\\\[|class="katex/.test(html);
  const doc = `<!DOCTYPE html>
<html lang="en">
<head>
  <link rel="icon" type="image/svg+xml" href="../favicon.svg">
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>RAG Learning — ${course.short} — ${page.id} ${page.title}</title>
<style>
${CSS}
</style>
</head>
<body>
<div class="container">

<div style="background:#fff;border-bottom:1px solid #B8D0E8;padding:10px 20px;margin:-40px -20px 30px -20px;display:flex;align-items:center;gap:10px;"><a href="../Dashboard.html" style="display:flex;align-items:center;gap:8px;text-decoration:none;color:#0B1E3F;font-family:system-ui,sans-serif;font-size:14px;font-weight:500;"><span style="width:8px;height:8px;border-radius:50%;background:#2563EB;display:inline-block;"></span> RAG Learning</a></div>

<h1>${page.id} ${page.title}</h1>
<p class="spec-ref">${course.title} &mdash; ${page.paper}</p>

${html}

</div>
</body>
</html>
`;
  if (katex) fail('uses KaTeX, which this template does not load');
  const dir = path.join(ROOT, `notes-combined-science-${board}-gcse`);
  fs.mkdirSync(dir, { recursive: true });
  fs.writeFileSync(path.join(dir, `${page.id}_${page.file}.html`), doc);
  return text.split(/\s+/).length;
}

const [, , onlyBoard, onlyId] = process.argv;
const boards = fs.readdirSync(DIR).filter(f => f.endsWith('-notes.js')).map(f => f.replace('-notes.js', ''));
let failed = false;
for (const board of onlyBoard ? [onlyBoard] : boards) {
  const course = require(`./combined-science-boards/${board}-notes.js`);
  for (const page of course.pages) {
    if (onlyId && page.id !== onlyId) continue;
    try { console.log(`${board} ${page.id} ${page.title}: ${build(board, course, page)} words`); }
    catch (e) { failed = true; console.error(e.message); }
  }
}
if (failed) process.exit(1);
