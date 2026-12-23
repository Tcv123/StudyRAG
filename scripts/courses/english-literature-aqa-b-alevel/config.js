/* AQA A-level English Literature B 7717. Text list: AQA's specification pages (exams in 2027).
 * How AQA asks each question: ../english-literature-alevel-shared/boards.js */
const tragedy = 'Paper 1A: aspects of tragedy', comedy = 'Paper 1B: aspects of comedy', crime = 'Paper 2A: elements of crime writing', protest = 'Paper 2B: elements of political and social protest writing';
module.exports = require('../english-literature-alevel-shared/boards.js')({
  name: 'AQA B', code: '7717',
  use: ['OTH', 'LEA', 'SAL', 'GAT', 'TES', 'KEA', 'SHR', 'TN', 'EAR', 'HAM', 'ATO', 'HMT', 'KIT', 'DOL', 'BLA', 'UN'],
  papers: { OTH: tragedy, LEA: tragedy, SAL: tragedy, GAT: tragedy, TES: tragedy, KEA: tragedy, SHR: comedy, TN: comedy, EAR: comedy, HAM: crime, ATO: crime, HMT: protest, KIT: protest, DOL: protest, BLA: protest, UN: 'Paper 2, Section A: the unseen passage' },
});
