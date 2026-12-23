/* Edexcel GCSE English Literature 1ET0, texts for exams in 2027.
 * Text list: Pearson's specification. How Edexcel asks each question: ../english-literature-shared/boards.js */
module.exports = require('../english-literature-shared/boards.js')({
  name: 'Edexcel', code: '1ET0',
  use: ['MAC', 'TEM', 'RJ', 'MA', 'TN', 'MV', 'JE', 'GE', 'JH', 'ACC', 'SM', 'PP', 'FR', 'AIC', 'HC', 'BB', 'JNE', 'EMP', 'RB', 'AF', 'LF', 'AM', 'WB', 'CB', 'BDC'],
  clusters: ['ER', 'EC', 'EP', 'EB'],
  papers: { shakespeare: 'Paper 1, Section A: Shakespeare', novel: 'Paper 2, Section A: the 19th-century novel', modern: 'Paper 1, Section B: post-1914 British play or novel', poetry: 'Paper 2, Section B, Part 1: poetry anthology', unseen: 'Paper 2, Section B, Part 2: unseen poetry' },
});
