// Wording that belongs to one board, changed when a section is used for another.
module.exports = [
  [/ \((?:Biology only, )?Higher(?: Tier)?\)<\/h2>/g, '</h2>'],
  [/ \((?:Biology only|Biology only, )(?:Paper [12])?\)/g, ''],
  ['&mdash; Edexcel does not require the full Calvin cycle or detailed biochemistry', '&mdash; you do not need the full Calvin cycle'],
];
