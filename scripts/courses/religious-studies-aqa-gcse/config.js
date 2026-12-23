/* AQA GCSE Religious Studies A 8062: two religions (Paper 1) and four themes (Paper 2).
 * How AQA asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'AQA', code: '8062',
  use: [['CH.1', 'C1'], ['CH.2', 'C2'], ['CH.3', 'C3'], ['CH.4', 'C4'], ['CC.1', 'K1'], ['CC.2', 'K2'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['BU.1', 'B1'], ['BU.2', 'B2'], ['HI.1', 'H1'], ['HI.2', 'H2'], ['JU.1', 'J1'], ['JU.2', 'J2'], ['SI.1', 'S1'], ['SI.2', 'S2'],
    ['A.1', 'R1'], ['A.2', 'R2'], ['B.1', 'L1'], ['B.2', 'L2'], ['C.1', 'X1'], ['C.2', 'X2'], ['D.1', 'P1'], ['D.2', 'P2'], ['E.1', 'Q1'], ['E.2', 'Q2'], ['F.1', 'Y1'], ['F.2', 'Y2'], ['GH.1', 'M1'], ['GH.2', 'M2']],
  papers: k => (/^[CKIBHJS]/.test(k) ? 'Paper 1: The study of religions' : 'Paper 2: Thematic studies'),
});
