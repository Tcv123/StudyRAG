/* Eduqas GCSE English Literature C720, texts for exams in 2027.
 * Text list: Eduqas's specification. Poems: the new fifteen-poem anthology, first examined in 2027.
 * How Eduqas asks each question: ../english-literature-shared/boards.js */
module.exports = require('../english-literature-shared/boards.js')({
  name: 'Eduqas', code: 'C720',
  use: ['RJ', 'MAC', 'OTH', 'MA', 'TN', 'MV', 'LF', 'AM', 'BDC', 'WB', 'ORA', 'CI', 'LT', 'AIC', 'HB', 'BB', 'ACC', 'SM', 'WW', 'PP', 'JE', 'JH'],
  clusters: ['WE'],
  papers: { shakespeare: 'Component 1, Section A: Shakespeare', poetry: 'Component 1, Section B: the poetry anthology', modern: 'Component 2, Section A: post-1914 prose or drama', novel: 'Component 2, Section B: 19th-century prose', unseen: 'Component 2, Section C: unseen poetry' },
});
