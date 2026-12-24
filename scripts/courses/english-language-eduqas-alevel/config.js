/* Eduqas A-level English Language A700. Content: Eduqas's specification.
 * How Eduqas asks each question: ../english-language-alevel-shared/boards.js */
module.exports = require('../english-language-alevel-shared/boards.js')({
  name: 'Eduqas', code: 'A700',
  use: ['LT.1', 'LT.2', 'LT.3', 'LT.4', 'LT.5', 'TX.1', 'TX.2', 'DV.9', 'DV.1', 'DV.4', 'DV.6', 'DV.3', 'DV.2', 'CL.1', 'CL.2', 'CL.3', 'CH.1', 'CH.2', 'CH.3', 'DV.7', 'DV.5', 'WR.2', 'IN.1'],
  papers: { LT: 'Components 1 and 2: language levels', TX: 'Component 1, Section A: analysis of spoken language', 'TX.1': 'Components 1, 2 and 3: analysing texts', DV: 'Component 1, Section B: language issues', CL: 'Component 1, Section B: language issues', CH: 'Component 2, Section A: language change over time', 'DV.7': 'Component 2, Section B: English in the twenty-first century', 'DV.5': 'Component 2, Section B: English in the twenty-first century', WR: 'Component 3: creative and critical use of language', IN: 'Component 4: language and identity (coursework)' },
});
