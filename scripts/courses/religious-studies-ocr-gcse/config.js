/* OCR GCSE Religious Studies J625: two religions (1 hour each) and one paper of themes (2 hours).
 * OCR does not offer Sikhism here. How OCR asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'OCR', code: 'J625',
  use: [['CH.1', 'C1'], ['CH.2', 'C2'], ['CH.3', 'C3'], ['CH.4', 'C4'], ['IS.1', 'I1'], ['IS.2', 'I2'], ['IS.3', 'I3'], ['IS.4', 'I4'],
    ['JU.1', 'J1'], ['JU.2', 'J2'], ['BU.1', 'B1'], ['BU.2', 'B2'], ['HI.1', 'H1'], ['HI.2', 'H2'],
    ['T1.1', 'R1'], ['T1.2', 'R2'], ['T2.1', 'X1'], ['T2.2', 'X2'], ['T3.1', 'P1'], ['T3.2', 'P2'], ['T3.3', 'Y2'], ['T4.1', 'N1']],
  papers: k => (/^[CIBHJ]/.test(k) ? 'Component Group 1: Beliefs, teachings and practices' : 'Component Group 2: Religion, philosophy and ethics in the modern world'),
});
