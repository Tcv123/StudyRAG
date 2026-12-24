/* AQA A-level English Literature A 7712. Text list: AQA's specification pages (exams in 2027).
 * How AQA asks each question: ../english-literature-alevel-shared/boards.js */
const modern = 'Paper 2, Option 2B: Modern times, 1945 to the present';
const ww1 = 'Paper 2, Option 2A: WW1 and its aftermath';
module.exports = require('../english-literature-alevel-shared/boards.js')({
  name: 'AQA A', code: '7712',
  use: ['OTH', 'SHR', 'MEA', 'WIN', 'APR', 'APO', 'GAT', 'TES', 'WUT', 'JEY', 'ATO', 'HMT', 'PUR', 'SCD', 'FEM', 'SKI', 'PLA', 'JNE', 'REG', 'BIR', 'WAR', 'UN'],
  papers: { shakespeare: 'Paper 1, Section A: Shakespeare', anthology: 'Paper 1, Section C: comparing texts', prose: 'Paper 1, Section C: comparing texts', HMT: modern, PUR: modern, SCD: modern, FEM: modern, SKI: modern, PLA: modern, JNE: ww1, REG: ww1, BIR: ww1, WAR: ww1, unseen: 'Paper 1, Section B (poetry) and Paper 2, Section B (prose)' },
});
