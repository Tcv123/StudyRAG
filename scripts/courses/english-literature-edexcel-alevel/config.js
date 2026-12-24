/* Edexcel A-level English Literature 9ET0. Text list: Pearson's specification.
 * How Edexcel asks each question: ../english-literature-alevel-shared/boards.js */
const P2 = 'Paper 2: Prose, ';
module.exports = require('../english-literature-alevel-shared/boards.js')({
  name: 'Edexcel', code: '9ET0',
  use: ['OTH', 'HAM', 'LEA', 'SHR', 'MEA', 'TN', 'ANT', 'SCD', 'DOM', 'FAU', 'EAR', 'FRA', 'HMT', 'NLG', 'DRA', 'DOR', 'BEL', 'TES', 'WUT', 'MRS', 'ATO', 'PUR', 'HOD', 'LON', 'LAD', 'ICB', 'POD', 'DON', 'KEA', 'ROS', 'TSE', 'UN'],
  papers: { shakespeare: 'Paper 1, Section A: Shakespeare', drama: 'Paper 1, Section B: other drama', FRA: P2 + 'Science and Society', HMT: P2 + 'Science and Society', NLG: P2 + 'Science and Society', DRA: P2 + 'The Supernatural', DOR: P2 + 'The Supernatural', BEL: P2 + 'The Supernatural', TES: P2 + 'Women and Society', WUT: P2 + 'Women and Society', MRS: P2 + 'Women and Society', ATO: P2 + 'Childhood', PUR: P2 + 'Childhood', HOD: P2 + 'Colonisation and its Aftermath', LON: P2 + 'Colonisation and its Aftermath', LAD: P2 + 'Crime and Detection', ICB: P2 + 'Crime and Detection', decade: 'Paper 3, Section A: post-2000 poetry', pre: 'Paper 3, Section B: specified poetry', post: 'Paper 3, Section B: specified poetry', unseen: 'Paper 3, Section A: the unseen poem' },
});
