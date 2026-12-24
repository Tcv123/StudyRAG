/* Typed-out maths and science is shown as proper symbols: node tests/pretty-text.test.js */
'use strict';
const assert = require('assert');
require('../pretty-text.js');

const CASES = [
  // [subject, typed, shown]
  ['Mathematics', 'x^2 + 5x', 'x<sup>2</sup> + 5x'],
  ['Mathematics', '(2x+6)/(x^2+3x)', '(2x+6)/(x<sup>2</sup>+3x)'],
  ['Mathematics', 'e^(−λt)', 'e<sup>−λt</sup>'],
  ['Mathematics', 'x_(n+1) = x_n + 1', 'x<sub>n+1</sub> = x<sub>n</sub> + 1'],
  ['Mathematics', '8 sqrt(3)', '8√3'],
  ['Mathematics', '27 pi cm^3', '27π cm<sup>3</sup>'],
  ['Mathematics', '-3 &lt;= x < 2', '-3 ≤ x < 2'],
  ['Mathematics', '$x^2$ and \\(y^2\\)', '$x^2$ and \\(y^2\\)'],
  ['Mathematics', '(pi + qj) N', '(pi + qj) N'],
  ['chemistry-ocr-b-diagnostic.html', '1.74 x 10^-5 mol dm^-3', '1.74 × 10<sup>−5</sup> mol dm<sup>−3</sup>'],
  ['Chemistry', 'Fe^3+ and Fe2+', 'Fe<sup>3+</sup> and Fe<sup>2+</sup>'],
  ['Chemistry', 'SO42-, H+ and MnO4^-', 'SO<sub>4</sub><sup>2−</sup>, H<sup>+</sup> and MnO<sub>4</sub><sup>−</sup>'],
  ['Chemistry', 'N2 + 3H2 <=> 2NH3', 'N<sub>2</sub> + 3H<sub>2</sub> ⇌ 2NH<sub>3</sub>'],
  ['Chemistry', '2I− and S4O62−', '2I<sup>−</sup> and S<sub>4</sub>O<sub>6</sub><sup>2−</sup>'],
  ['Physics', 'Q = Q0 e^-t/(RC)', 'Q = Q0 e<sup>−t/RC</sup>'],
  ['Biology', 'In CP9 and IC2, 2 FADH2', 'In CP9 and IC2, 2 FADH<sub>2</sub>'],
  ['Chemistry', '[Cu(H2O)6]^2+', '[Cu(H<sub>2</sub>O)<sub>6</sub>]<sup>2+</sup>'],
  ['Chemistry', 'an SN2 reaction with a C-H bond', 'an SN2 reaction with a C-H bond'],
  ['Chemistry', '1s2 2s2 2p6', '1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>'],
  ['Chemistry', '25 degrees C', '25 °C'],
  ['Biology', 'CO2 and the H1N1 strain, CD4 cells', 'CO<sub>2</sub> and the H1N1 strain, CD4 cells'],
  ['Biology', 'the F2 generation and VO2 max', 'the F2 generation and VO2 max'],
  ['Biology', '18 degrees of freedom', '18 degrees of freedom'],
  ['Business', '3 x £50', '3 × £50'],
  ['Business', 'an A+ grade', 'an A+ grade'],
  // The content itself in these subjects
  ['Computer Science', 'x <= 5; a->b; 2^8', 'x <= 5; a->b; 2^8'],
  ['cs-ocr-gcse-diagnostic.html', 'x != 5', 'x != 5'],
  ['English Language', 'a -> b', 'a -> b'],
];

let failed = 0;
for (const [subject, typed, shown] of CASES) {
  try {
    assert.strictEqual(prettyText(typed, subject), shown);
  } catch (e) {
    failed++;
    console.log(`FAIL ${subject}: ${typed}\n  want ${shown}\n  got  ${prettyText(typed, subject)}`);
  }
}
console.log(`${CASES.length - failed} passed, ${failed} failed`);
process.exitCode = failed ? 1 : 0;
