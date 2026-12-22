#!/usr/bin/env node
/*
 * Builds the notes for AQA A-level Psychology (7182) from the text in
 * scripts/psychology/notes/. The text format is described in notes-markdown.js.
 *
 *   node scripts/build-psychology-notes.js
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, 'psychology', 'notes');
const OUT = path.join(__dirname, '..', 'notes-psychology-aqa-alevel');
const stylePage = fs.readFileSync(path.join(__dirname, '..', 'notes-combined-science-aqa-gcse', '4.3_infection_and_response.html'), 'utf8');

const css = `
        .answer { background: #eff6ff; border-left: 4px solid #2563eb; padding: 16px 20px 4px; margin: 16px 0; border-radius: 0 8px 8px 0; }
        .answer::before { content: "Model answer"; display: block; font-weight: 700; color: #1d4ed8; margin-bottom: 6px; }
    </style>`;
// The style page is green for science. Psychology is orange on the site.
const top = stylePage.slice(0, stylePage.indexOf('<h1>'))
  .replace(/#16a34a/g, '#ea580c').replace(/#166534/g, '#9a3412').replace(/#14532d/g, '#7c2d12')
  .replace(/#dcfce7/g, '#ffedd5').replace(/#f0fdf4/g, '#fff7ed')
  .replace('</style>', css.trimStart());
const render = require('./notes-markdown.js')(require('./psychology-diagrams.js'));

fs.mkdirSync(OUT, { recursive: true });
for (const name of fs.readdirSync(SRC).filter(f => f.endsWith('.md')).sort()) {
  const [title, file, paper, ...rest] = fs.readFileSync(path.join(SRC, name), 'utf8').split('\n');
  const heading = title.replace(/^# /, '');
  const [, num, words] = heading.match(/^(\S+) (.*)$/);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — AQA ${num} — ${words}</title>`) +
    `<h1>${heading}</h1>\n<p class="spec-ref">AQA A-level Psychology (7182) &mdash; ${paper.replace('paper: ', '')}</p>\n\n` +
    render(rest.join('\n'), name) + '\n\n</div>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT, `${file.replace('file: ', '')}.html`), html);
  console.log(`${file.replace('file: ', '')}  ${rest.join(' ').split(/\s+/).length} words`);
}
