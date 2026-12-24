/* OCR A-level English Literature H472. Text list: OCR's specification, texts examined until 2028.
 * How OCR asks each question: ../english-literature-alevel-shared/boards.js */
const C2 = 'Component 02: ';
const WL = C2 + 'Women in Literature';
module.exports = require('../english-literature-alevel-shared/boards.js')({
  name: 'OCR', code: 'H472',
  use: ['HAM', 'LEA', 'OTH', 'RIC', 'SHR', 'TEM', 'DOM', 'DOL', 'PLO', 'ROS', 'MER', 'GAT', 'GOW', 'DRA', 'BCH', 'FRA', 'DOR', 'BEL', 'HMT', 'NEF', 'SEN', 'MRS', 'JEY', 'TES', 'REL', 'LON', 'UN'],
  papers: { shakespeare: 'Component 01, Section 1: Shakespeare', drama: 'Component 01, Section 2: drama and poetry pre-1900', pre: 'Component 01, Section 2: drama and poetry pre-1900', GAT: C2 + 'American Literature 1880 to 1940', GOW: C2 + 'American Literature 1880 to 1940', DRA: C2 + 'The Gothic', BCH: C2 + 'The Gothic', FRA: C2 + 'The Gothic', DOR: C2 + 'The Gothic', BEL: C2 + 'The Gothic', HMT: C2 + 'Dystopia', NEF: C2 + 'Dystopia', SEN: WL, MRS: WL, JEY: WL, TES: WL, REL: C2 + 'The Immigrant Experience', LON: C2 + 'The Immigrant Experience', unseen: C2 + 'the unseen passage' },
});
