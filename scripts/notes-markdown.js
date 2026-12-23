/*
 * Turns the notes text files into HTML. Used by the notes builders.
 *
 * `> ` is a definition box, `! ` an exam tip, `= ` a model answer paragraph,
 * `| a | b |` a table (first row is the heading), `{{name}}` a diagram and
 * `@id` a reading passage. `@audio file label` is a recording.
 */
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const inline = s => esc(s)
  .replace(/`([^`]+)`/g, '<code>$1</code>')
  .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  .replace(/\*([^*]+)\*/g, '<em>$1</em>');

module.exports = (diagrams = {}, passage = null) => function render(md, name) {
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
    else if (line.startsWith('= ')) out.push(`<div class="answer">\n${take(/^= /).map(t => `    <p>${inline(t)}</p>`).join('\n')}\n</div>`);
    else if (passage && /^@\S+$/.test(line)) { out.push(passage(line.slice(1), inline)); i++; }
    else if (line.startsWith('@audio ')) { const [, src, label] = line.match(/^@audio (\S+) (.*)$/); out.push(`<p class="listen"><span>${inline(label)}</span> <audio controls preload="none" src="../${src}"></audio></p>`); i++; }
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
};
