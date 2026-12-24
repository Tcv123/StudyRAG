/* Eduqas A-level English Literature A720. Text list: Eduqas's specification and its 2022 amendment.
 * How Eduqas asks each question: ../english-literature-alevel-shared/boards.js */
module.exports = require('../english-literature-alevel-shared/boards.js')({
  name: 'Eduqas', code: 'A720',
  use: ['LEA', 'HAM', 'TEM', 'ANT', 'DOM', 'SCD', 'FAU', 'ENR', 'DON', 'PLO', 'BLA', 'ROS', 'MER', 'LAR', 'DMT', 'HAR', 'TSE', 'HUG', 'PLA', 'FWK', 'SKI', 'UN'],
  papers: { shakespeare: 'Component 2, Section A: Shakespeare', drama: 'Component 2, Section B: drama pre- and post-1900', pre: 'Component 1, Section A: poetry pre-1900', post: 'Component 1, Section B: poetry post-1900', unseen: 'Component 3: unseen texts' },
});
