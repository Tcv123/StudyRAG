#!/usr/bin/env node
/*
 * Builds the Chemistry and Physics notes for AQA GCSE Combined Science:
 * Trilogy (8464) from the separate-science notes.
 *
 * Whole sections that are not in Trilogy are dropped by heading, section
 * numbers move to the Trilogy numbering (Chemistry 5.x, Physics 6.x), and the
 * few sentences that mention separate-science content are swapped. Biology
 * pages (4.x) are written by hand and are not touched.
 *
 * The script stops if a listed heading or sentence is no longer in the source
 * page, or if a "Chemistry only" / "Triple" label is left in the result.
 *
 *   node scripts/build-combined-science-notes.js
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'notes-combined-science-aqa-gcse');
const PAGES = [
  ...require('./combined-science-notes-config.js'),
  ...require('./combined-science-notes-physics.js'),
];
const LABELS = /(chemistry|physics) only|separate (biology|chemistry|physics|science)|\btriple\b(?! bond)/i;

function build(page) {
  const fail = msg => { throw new Error(`${page.out}: ${msg}`); };
  let html = fs.readFileSync(path.join(ROOT, page.from), 'utf8');

  for (const [level, heading] of page.drop || []) {
    const start = html.indexOf(`<${level}>${heading}</${level}>`);
    if (start === -1) fail(`heading not found: ${heading}`);
    // A section ends at the next heading of the same or a higher level.
    const ends = level === 'h2' ? ['<h2'] : level === 'h3' ? ['<h2', '<h3'] : ['<h2', '<h3', '<h4'];
    const next = ends.map(e => html.indexOf(e, start + 4)).concat(html.search(/<\/div>\s*<\/body>/)).filter(i => i > -1);
    html = html.slice(0, start) + html.slice(Math.min(...next));
  }
  // Everything from one piece of text up to (not including) another.
  for (const [from, to] of page.cut || []) {
    const start = html.indexOf(from);
    const end = html.indexOf(to, start);
    if (start === -1 || end === -1) fail(`cut not found: ${from.slice(0, 80)}`);
    html = html.slice(0, start) + html.slice(end);
  }
  // Single list items and table rows.
  for (const [tag, texts] of [['li', page.dropItems], ['tr', page.dropRows]]) {
    for (const text of texts || []) {
      const at = html.indexOf(text);
      if (at === -1) fail(`${tag} not found: ${text}`);
      const start = html.lastIndexOf(`<${tag}`, at);
      html = html.slice(0, start) + html.slice(html.indexOf(`</${tag}>`, at) + tag.length + 3).trimStart();
    }
  }
  for (const [from, to] of page.swap || []) {
    if (!html.includes(from)) fail(`text not found: ${from.slice(0, 80)}`);
    html = html.split(from).join(to);
  }

  // Whole elements, found by some plain text inside them ('' deletes one).
  for (const [tag, text, to] of page.replace || []) {
    const at = html.indexOf(text);
    if (at === -1) fail(`<${tag}> not found: ${text}`);
    const start = html.lastIndexOf(`<${tag}`, at);
    html = html.slice(0, start) + to + html.slice(html.indexOf(`</${tag}>`, at) + tag.length + 3);
  }
  // Extra sections, added just before a piece of text; `end` goes at the foot.
  for (const [before, extra] of page.insert || []) {
    if (!html.includes(before)) fail(`insert point not found: ${before}`);
    html = html.replace(before, () => `${extra.trim()}\n\n${before}`);
  }
  // Whole h2 sections that belong earlier in the Trilogy order.
  for (const [heading, before] of page.move || []) {
    const start = html.indexOf(`<h2>${heading}</h2>`);
    if (start === -1 || !html.includes(`<h2>${before}</h2>`)) fail(`cannot move: ${heading}`);
    const section = html.slice(start, html.indexOf('<h2', start + 4));
    html = html.replace(section, () => '').replace(`<h2>${before}</h2>`, h => section + h);
  }
  if (page.end) html = html.replace(/\s*<\/div>\s*<\/body>/, () => `\n\n${page.end.trim()}\n\n</div>\n</body>`);

  // HTML tags inside an <svg> end the drawing early in browsers.
  html = html.replace(/<svg[\s\S]*?<\/svg>/g, svg => svg
    .replace(/<sub>(.*?)<\/sub>/g, (m, t) => t.replace(/\d/g, d => '₀₁₂₃₄₅₆₇₈₉'[d]))
    .replace(/<\/?(?:strong|b|em|i|sub|sup)>/g, ''));

  // Dropping and moving sections leaves gaps, so count the examples again.
  let example = 0;
  html = html.replace(/<h3>Worked Example \d+/g, () => `<h3>Worked Example ${++example}`);

  // Section numbers: 4.7.1.2 -> 5.7.1.2 in headings and the title. Where the
  // source page has its own numbering, `renumber` gives the spec's number.
  html = html.replace(/<(h[1-4]|title)>([\s\S]*?)<\/\1>/g, (m, tag, text) =>
    `<${tag}>${text.replace(/(?<![\d.])4\.(\d+(?:\.\d+)*)/g, (num, rest) =>
      (page.renumber || {})[num] || `${page.section}.${rest}`)}</${tag}>`);
  html = html.replace(/<p class="spec-ref">[\s\S]*?<\/p>/,
    `<p class="spec-ref">AQA GCSE Combined Science: Trilogy (8464) &mdash; ${page.paper}</p>`);

  // Keep tables, worked examples and diagrams whole when printed to PDF.
  html = html.replace('.exam-tip, .definition { break-inside: avoid; } h2 { break-after: avoid; }',
    '.exam-tip, .definition, table, pre, svg { break-inside: avoid; } h2, h3 { break-after: avoid; }');

  const text = html.replace(/<style[\s\S]*?<\/style>/g, '').replace(/<[^>]+>/g, '');
  const label = text.match(LABELS);
  if (label) fail(`still mentions "${text.slice(Math.max(0, label.index - 60), label.index + 60).replace(/\s+/g, ' ')}"`);
  if (/\(846[123]\)/.test(text)) fail('still names a separate-science course code');

  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, page.out), html);
  console.log(`${page.out}  ${text.split(/\s+/).length} words`);
}

PAGES.forEach(build);
