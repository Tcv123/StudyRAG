/* Eduqas GCSE Religious Studies C120, Route A: themes (Component 1), Christianity (Component 2) and a world faith (Component 3).
 * How Eduqas asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'Eduqas', code: 'C120',
  use: [['1.1', 'R1'], ['1.2', 'R2'], ['2.1', 'L1'], ['2.2', 'L2'], ['3.1', 'Q1'], ['3.2', 'Q2'], ['3.3', 'G1'], ['4.1', 'Y1'], ['4.2', 'Y2'],
    ['CH.1', 'C1'], ['CH.2', 'C2'], ['CH.3', 'C3'], ['CH.4', 'C4'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['BU.1', 'B1'], ['BU.2', 'B2'], ['HI.1', 'H1'], ['HI.2', 'H2'], ['JU.1', 'J1'], ['JU.2', 'J2'], ['SI.1', 'S1'], ['SI.2', 'S2']],
  papers: k => (/^C/.test(k) ? 'Component 2: The study of Christianity' : /^[IBHJS]/.test(k) ? 'Component 3: The study of a world faith' : 'Component 1: Religious, philosophical and ethical studies'),
});
