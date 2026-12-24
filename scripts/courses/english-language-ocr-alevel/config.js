/* OCR A-level English Language H470. Content: OCR's specification.
 * How OCR asks each question: ../english-language-alevel-shared/boards.js */
module.exports = require('../english-language-alevel-shared/boards.js')({
  name: 'OCR', code: 'H470',
  use: ['LT.1', 'LT.2', 'LT.3', 'LT.4', 'LT.5', 'TX.1', 'TX.2', 'WR.1', 'DV.1', 'DV.2', 'DV.4', 'DV.5', 'DV.9', 'CL.1', 'CL.2', 'CL.3', 'DV.3', 'DV.6', 'DV.7', 'DV.8', 'CH.1', 'CH.2', 'CH.3', 'IN.1'],
  papers: { LT: 'Component 01, Section A: language under the microscope', 'TX.1': 'Component 01, Section A: language under the microscope', 'TX.2': 'Component 01, Section C: comparing and contrasting texts', WR: 'Component 01, Section B: a topical language issue', DV: 'Component 01, Section B: a topical language issue', CL: 'Component 02, Section A: child language acquisition', 'DV.3': 'Component 02, Section B: language in the media', 'DV.6': 'Component 02, Section B: language in the media', 'DV.7': 'Component 02, Section B: language in the media', 'DV.8': 'Component 02, Section B: language in the media', CH: 'Component 02, Section C: language change', IN: 'Component 03: independent language research' },
});
