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
const PAGES = require('./combined-science-notes-config.js');
const LABELS = /(chemistry|physics) only|separate (biology|chemistry|physics|science)|\btriple\b/i;

function build(page) {
  const fail = msg => { throw new Error(`${page.out}: ${msg}`); };
  let html = fs.readFileSync(path.join(ROOT, page.from), 'utf8');

  for (const [level, heading] of page.drop || []) {
    const start = html.indexOf(`<${level}>${heading}</${level}>`);
    if (start === -1) fail(`heading not found: ${heading}`);
    // A section ends at the next heading of the same or a higher level.
    const ends = level === 'h2' ? ['<h2'] : level === 'h3' ? ['<h2', '<h3'] : ['<h2', '<h3', '<h4'];
    const next = ends.map(e => html.indexOf(e, start + 4)).concat(html.indexOf('</body>')).filter(i => i > -1);
    html = html.slice(0, start) + html.slice(Math.min(...next));
  }
  for (const text of page.dropItems || []) {
    const at = html.indexOf(text);
    if (at === -1) fail(`list item not found: ${text}`);
    const start = html.lastIndexOf('<li', at);
    html = html.slice(0, start) + html.slice(html.indexOf('</li>', at) + 5).replace(/^\s*\n/, '\n').trimStart();
  }
  for (const [from, to] of page.swap || []) {
    if (!html.includes(from)) fail(`text not found: ${from.slice(0, 80)}`);
    html = html.split(from).join(to);
  }

  // Section numbers: 4.7.1.2 -> 5.7.1.2, in headings, title and cross-references.
  html = html.replace(/<(h[1-4]|title)>([\s\S]*?)<\/\1>/g, (m, tag, text) =>
    `<${tag}>${text.replace(/\b4\.(\d+(?:\.\d+)*)/g, `${page.section}.$1`)}</${tag}>`);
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
