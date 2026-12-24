/* ═══════════════════════════════════════════════════════════════════════
   QUESTION TEXT TESTS
   Run with:  node tests/question-text.test.js
   A "<" in a question or option (−5 < x < −2) must reach the page as text.
   Put into innerHTML as it is, the browser reads "<x" as a tag and hides the
   rest of the option, so every diagnostic page passes bank text through
   qText() from diagnostic-next.js.
═══════════════════════════════════════════════════════════════════════ */
const fs = require('fs');
const path = require('path');
const root = path.join(__dirname, '..');
require(path.join(root, 'diagnostic-next.js'));
const { qText } = globalThis;

let passed = 0;
const failures = [];
const check = (name, ok) => { if (ok) passed++; else failures.push(name); };

check('inequality', qText('−5<x<−2') === '−5&lt;x&lt;−2');
check('BNF rule', qText('<digit> ::= 0') === '&lt;digit> ::= 0');
check('letter that is also a tag', qText('a<b and <p class="x">') === 'a&lt;b and &lt;p class="x">');
check('formatting kept', qText('<em>E. coli</em> H<sub>2</sub>O<br>') === '<em>E. coli</em> H<sub>2</sub>O<br>');
check('missing text', qText(undefined) === '');

const dir = path.join(root, 'diagnostics');
for (const file of fs.readdirSync(dir).filter(f => f.endsWith('-diagnostic.html'))) {
  const html = fs.readFileSync(path.join(dir, file), 'utf8');
  const raw = html.match(/\$\{(?:q\.q|opt|q\.options\[[^\]]+\]|q\.explanation|q\.modelAnswer[^}]*|q\.marks_scheme|text)\}/g);
  check(`${file} puts bank text in the page unescaped: ${raw}`, !raw && html.includes('qText('));
}

failures.forEach(f => console.log('FAIL', f));
console.log(`${passed} passed, ${failures.length} failed`);
process.exit(failures.length ? 1 : 0);
