/* AQA GCSE English Literature 8702, texts for exams in 2027.
 * Text list: AQA's specification pages. How AQA asks each question: ../english-literature-shared/boards.js */
module.exports = require('../english-literature-shared/boards.js')({
  name: 'AQA', code: '8702',
  use: ['MAC', 'RJ', 'TEM', 'MV', 'MA', 'JC', 'JH', 'ACC', 'GE', 'JE', 'FR', 'PP', 'SF', 'AIC', 'BB', 'DNA', 'TOH', 'PH', 'LT', 'LF', 'TT', 'AF', 'AM', 'PE', 'LEO'],
  clusters: ['PC', 'LR', 'WL'],
  papers: { shakespeare: 'Paper 1, Section A: Shakespeare', novel: 'Paper 1, Section B: the 19th-century novel', modern: 'Paper 2, Section A: modern texts', poetry: 'Paper 2, Section B: poetry anthology', unseen: 'Paper 2, Section C: unseen poetry' },
});
