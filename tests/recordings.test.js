/* Every recording that a language page or question plays must be in audio/.
   Run: node tests/recordings.test.js */
const fs = require('fs');
const path = require('path');
const ROOT = path.join(__dirname, '..');
const LANG = /^(notes-)?(french|german|spanish)-/;
let passed = 0, failed = 0;

const dirs = [...fs.readdirSync(ROOT).filter(d => LANG.test(d)), ...fs.readdirSync(path.join(ROOT, 'questions')).filter(d => LANG.test(d)).map(d => `questions/${d}`)];
for (const dir of dirs) {
  const missing = new Set();
  for (const file of fs.readdirSync(path.join(ROOT, dir))) {
    if (!/\.(js|html)$/.test(file)) continue;
    for (const clip of fs.readFileSync(path.join(ROOT, dir, file), 'utf8').match(/audio\/\w+\/\w+\.mp3/g) || []) {
      if (!fs.existsSync(path.join(ROOT, clip))) missing.add(clip);
    }
  }
  if (missing.size) { failed++; console.log(`✗ ${dir}: ${missing.size} missing, such as ${[...missing][0]}`); } else { passed++; console.log(`✓ ${dir}`); }
}

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed ? 1 : 0);
