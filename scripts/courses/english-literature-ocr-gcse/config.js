/* OCR GCSE English Literature J352, texts for exams in 2027.
 * Text list: OCR's specification. Poems: the revised anthology (first exam 2024), checked against OCR's 2024 and 2025 mark schemes.
 * How OCR asks each question: ../english-literature-shared/boards.js */
module.exports = require('../english-literature-shared/boards.js')({
  name: 'OCR', code: 'J352',
  use: ['AM', 'NLG', 'AF', 'AIC', 'DNA', 'LT', 'GE', 'PP', 'WW', 'JH', 'JE', 'ACC', 'RJ', 'MV', 'MAC', 'MA'],
  clusters: ['OL', 'OC', 'OY'],
  papers: { modern: 'Component 01, Section A: modern prose or drama', novel: 'Component 01, Section B: the 19th-century novel', poetry: 'Component 02, Section A: poetry across time', unseen: 'Component 02, Section A: the unseen poem', shakespeare: 'Component 02, Section B: Shakespeare' },
});
