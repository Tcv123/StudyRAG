/* Edexcel GCSE Religious Studies B 1RB0: two areas of study, each with a different religion.
 * How Edexcel asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'Edexcel', code: '1RB0',
  use: [['CH.1', 'C1'], ['CH.2', 'C2'], ['CH.3', 'C3'], ['CH.4', 'C4'], ['CC.1', 'K1'], ['CC.2', 'K2'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['BU.1', 'B1'], ['BU.2', 'B2'], ['HI.1', 'H1'], ['HI.2', 'H2'], ['JU.1', 'J1'], ['JU.2', 'J2'], ['SI.1', 'S1'], ['SI.2', 'S2'],
    ['1.1', 'R1'], ['1.2', 'R2'], ['1.3', 'L1'], ['1.4', 'L2'], ['2.1', 'Q1'], ['2.2', 'Q2'], ['2.3', 'P1'], ['2.4', 'P2'], ['3.1', 'X1'], ['3.2', 'X2'], ['3.3', 'Y1'], ['3.4', 'Y2']],
  papers: k => (/^[CKIBHJS]/.test(k) ? 'Beliefs and Living the Religious Life, in every paper' : /^[RL]/.test(k) ? 'Area of Study 1: Religion and Ethics' : /^[QP]/.test(k) ? 'Area of Study 2: Religion, Peace and Conflict' : 'Area of Study 3: Religion, Philosophy and Social Justice'),
});
