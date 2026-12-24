/* Edexcel GCSE Religious Studies A 1RA0, Catholic route: Paper 1A, a second religion, then Paper 3A or Paper 4A.
 * How each board asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'Edexcel Catholic', code: '1RA0',
  use: [['1.1', 'KT'], ['1.2', 'KA'], ['1.3', 'KI'], ['1.4', 'KR'], ['1.5', 'KE'], ['2.1', 'KS'], ['2.2', 'KP'], ['2.3', 'KM'], ['3.1', 'KB'], ['3.2', 'KC'], ['4.1', 'KF'], ['4.2', 'KG'],
    ['JU.1', 'J1'], ['JU.2', 'J2'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['BU.1', 'B1'], ['BU.2', 'B2'], ['HI.1', 'H1'], ['HI.2', 'H2'], ['SI.1', 'S1'], ['SI.2', 'S2'],
    ['PE.1', 'X1'], ['PE.2', 'X2'], ['PE.3', 'KV'], ['PE.4', 'R1'], ['PE.5', 'R2'], ['MK.1', 'M1'], ['MK.2', 'M2']],
  papers: k => (/^K[^V]/.test(k) ? 'Paper 1: Catholic Christianity' : /^[IBHJS]/.test(k) ? 'Paper 2: Second religion' : /^M/.test(k) ? 'Paper 4: Textual Studies (Mark’s Gospel)' : 'Paper 3: Philosophy and Ethics'),
});
