#!/usr/bin/env node
/*
 * Builds the Biology notes for AQA GCSE Combined Science: Trilogy (8464) from
 * the text in scripts/combined-science-biology/. 4.3 is a hand-made page and
 * also supplies the page style.
 *
 * In the text files: `> ` is a definition box, `! ` an exam tip, `| a | b |` a
 * table (first row is the heading) and `{{name}}` a diagram.
 *
 *   node scripts/build-combined-science-biology-notes.js
 */
const fs = require('fs');
const path = require('path');
const diagrams = require('./combined-science-diagrams-biology.js');

const SRC = path.join(__dirname, 'combined-science-biology');
const OUT = path.join(__dirname, '..', 'notes-combined-science-aqa-gcse');
const page43 = fs.readFileSync(path.join(OUT, '4.3_infection_and_response.html'), 'utf8');
const top = page43.slice(0, page43.indexOf('<h1>'));

const render = require('./notes-markdown.js')(diagrams);

for (const name of fs.readdirSync(SRC).filter(f => f.endsWith('.md')).sort()) {
  const [title, file, paper, ...rest] = fs.readFileSync(path.join(SRC, name), 'utf8').split('\n');
  const heading = title.replace(/^# /, '');
  const [, num, words] = heading.match(/^(\S+) (.*)$/);
  const html = top.replace(/<title>.*?<\/title>/, `<title>RAG Learning — AQA ${num} — ${words}</title>`) +
    `<h1>${heading}</h1>\n<p class="spec-ref">AQA GCSE Combined Science: Trilogy (8464) &mdash; ${paper.replace('paper: ', '')}</p>\n\n` +
    render(rest.join('\n'), name) + '\n\n</div>\n</body>\n</html>\n';
  fs.writeFileSync(path.join(OUT, `${file.replace('file: ', '')}.html`), html);
  console.log(`${file.replace('file: ', '')}  ${rest.join(' ').split(/\s+/).length} words`);
}
