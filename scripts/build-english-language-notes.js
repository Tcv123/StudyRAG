#!/usr/bin/env node
/*
 * Builds the notes for AQA GCSE English Language (8700) from the text in
 * scripts/english-language/notes/ and the passages in passages.txt.
 * The text format is described in notes-markdown.js.
 *
 *   node scripts/build-english-language-notes.js
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'english-language');
const OUT = path.join(__dirname, '..', 'notes-english-language-aqa-gcse');
const stylePage = fs.readFileSync(path.join(__dirname, '..', 'notes-combined-science-aqa-gcse', '4.3_infection_and_response.html'), 'utf8');

const css = `
        .passage { background: #f8fafc; border: 1px solid #cbd5e1; padding: 16px 20px; margin: 16px 0; border-radius: 8px; font-family: Georgia, serif; break-inside: avoid; }
        .passage-label { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; font-size: 0.85rem; font-weight: 700; color: #6b7280; margin-bottom: 6px; }
        .answer { background: #eff6ff; border-left: 4px solid #2563eb; padding: 16px 20px 4px; margin: 16px 0; border-radius: 0 8px 8px 0; }
        .answer::before { content: "Model answer"; display: block; font-weight: 700; color: #1d4ed8; margin-bottom: 6px; }
    </style>`;
// The style page is green for science. English Language is red on the site.
const top = stylePage.slice(0, stylePage.indexOf('<h1>'))
  .replace(/#16a34a/g, '#dc2626').replace(/#166534/g, '#991b1b').replace(/#14532d/g, '#7f1d1d')
  .replace(/#dcfce7/g, '#fee2e2').replace(/#f0fdf4/g, '#fef2f2')
  .replace('</style>', css.trimStart());

const passages = {};
for (const block of fs.readFileSync(path.join(SRC, 'passages.txt'), 'utf8').split(/^@/m).slice(1)) {
  const [id, ...rest] = block.trim().split('\n');
  passages[id.trim()] = rest;
}
function passage(id, inline) {
  const p = passages[id];
  if (!p) throw new Error(`no passage "${id}"`);
  const from = p.length > 1 ? `: ${p[0].replace(/\.$/, '')}` : '';
  const label = id[0] === 'F' ? 'Practice passage (fiction)' : `Source ${id.slice(-1).toUpperCase()}${from}`;
  return `<div class="passage">\n    <div class="passage-label">${inline(label)}</div>\n    ${inline(p[p.length - 1])}\n</div>`;
}
const render = require('./notes-markdown.js')({}, passage);

fs.mkdirSync(OUT, { recursive: true });
for (const name of fs.readdirSync(path.join(SRC, 'notes')).filter(f => f.endsWith('.md')).sort()) {
  const [title, file, paper, ...rest] = fs.readFileSync(path.join(SRC, 'notes', name), 'utf8').split('\n');
  const heading = title.replace(/^# /, '');
  const [, num, words] = heading.match(/^(\S+) (.*)$/);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — AQA ${num} — ${words}</title>`) +
    `<h1>${heading}</h1>\n<p class="spec-ref">AQA GCSE English Language (8700) &mdash; ${paper.replace('paper: ', '')}</p>\n\n` +
    render(rest.join('\n'), name) + '\n\n</div>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT, `${file.replace('file: ', '')}.html`), html);
  console.log(`${file.replace('file: ', '')}  ${rest.join(' ').split(/\s+/).length} words`);
}
