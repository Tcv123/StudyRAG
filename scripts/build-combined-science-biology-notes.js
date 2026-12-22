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

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

function render(md, name) {
  const out = [];
  const lines = md.split('\n');
  const take = re => { const got = []; while (i < lines.length && re.test(lines[i])) got.push(lines[i++].replace(re, '')); return got; };
  const items = (tag, got) => `<${tag}>\n${got.map(t => `    <li>${inline(t)}</li>`).join('\n')}\n</${tag}>`;
  let i = 0;
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) i++;
    else if (/^##+ /.test(line)) { const n = line.indexOf(' '); out.push(`<h${n}>${inline(line.slice(n + 1))}</h${n}>`); i++; }
    else if (line.startsWith('```')) { i++; const code = []; while (!lines[i].startsWith('```')) code.push(lines[i++]); i++; out.push(`<pre>\n${esc(code.join('\n'))}\n</pre>`); }
    else if (line.startsWith('> ')) { out.push(`<div class="definition">\n    ${inline(line.slice(2))}\n</div>`); i++; }
    else if (line.startsWith('! ')) { out.push(`<div class="exam-tip">${inline(line.slice(2))}</div>`); i++; }
    else if (line.startsWith('- ')) out.push(items('ul', take(/^- /)));
    else if (/^\d+\. /.test(line)) out.push(items('ol', take(/^\d+\. /)));
    else if (line.startsWith('|')) {
      const rows = take(/^\|/).map(r => r.replace(/\|\s*$/, '').split('|').map(c => inline(c.trim())));
      rows.forEach(r => { if (r.length !== rows[0].length) throw new Error(`${name}: uneven table row: ${r.join(' | ')}`); });
      out.push(`<table>\n${rows.map((r, n) => `    <tr>${r.map(c => (n ? `<td>${c}</td>` : `<th>${c}</th>`)).join('')}</tr>`).join('\n')}\n</table>`);
    } else if (/^\{\{\w+\}\}$/.test(line)) {
      const key = line.slice(2, -2);
      if (typeof diagrams[key] !== 'string') throw new Error(`${name}: no diagram called ${key}`);
      out.push(diagrams[key]); i++;
    } else { out.push(`<p>${inline(line)}</p>`); i++; }
  }
  return out.join('\n\n');
}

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
