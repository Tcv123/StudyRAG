/* AQA GCSE Religious Studies B 8063: Catholic Christianity, then Islam or Judaism, then two themes.
 * How each board asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'AQA Catholic', code: '8063',
  use: [['1.1', 'KA'], ['1.2', 'KG'], ['2.1', 'KI'], ['2.2', 'KS'], ['3.1', 'KT'], ['3.2', 'KP'], ['4.1', 'KR'], ['4.2', 'KF'], ['5.1', 'KC'], ['5.2', 'KM'], ['6.1', 'KE'],
    ['JU.1', 'J1'], ['JU.2', 'J2'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['A.1', 'R1'], ['A.2', 'R2'], ['B.1', 'P1'], ['B.2', 'P2'], ['C.1', 'Y1'], ['C.2', 'Y2'], ['D.1', 'M1'], ['E.1', 'M2']],
  papers: k => (/^K/.test(k) ? 'Paper 1: Catholic Christianity' : /^[IJ]/.test(k) ? 'Paper 2, Section A: Perspectives on faith' : 'Paper 2, Section B: Themes'),
});
