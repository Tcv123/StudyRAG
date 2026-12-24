/* Geography's "OCR" is the B course (J384) and "OCR A" is J383. Everywhere
   else a bare "OCR" is read as "OCR A". Every page that matches a student's
   board to its papers has its own copy of the rule, so check them all.
   Run: node tests/geography-boards.test.js */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
let passed = 0, failed = 0;
const check = (name, ok) => { if (ok) { passed++; console.log(`✓ ${name}`); } else { failed++; console.log(`✗ ${name}`); } };

for (const file of ['past-papers.html', 'ai-feedback.html', 'mark-schemes.html', 'breakdown.html', 'coverage.js']) {
  const src = fs.readFileSync(path.join(ROOT, file), 'utf8');
  const fn = src.match(/function normBoard\(b, subject\) \{[\s\S]*?\n  \}/);
  check(`${file} has normBoard(b, subject)`, !!fn);
  if (!fn) continue;
  const norm = new Function(`${fn[0]}; return normBoard;`)();
  check(`${file}: Geography OCR is not OCR A`, norm('OCR', 'Geography') !== norm('OCR A', 'Geography'));
  check(`${file}: other subjects read OCR as OCR A`, norm('OCR', 'Biology') === norm('OCR A', 'Biology'));
  check(`${file}: brackets are ignored`, norm('Edexcel A (Pearson)', 'Geography') === norm('Edexcel A', 'Geography'));
  const calls = src.match(/normBoard\([^()]*\)/g).filter(c => !c.includes('b, subject') || c !== 'normBoard(b, subject)');
  check(`${file}: every call passes the subject`, calls.every(c => c.includes(',')));
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
