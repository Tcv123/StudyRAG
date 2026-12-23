/* Eduqas A-level Psychology (A290). Level descriptors are in our own words. */
const levels = (bands, note) => [
  `Level 4 (${bands[0]} marks): thorough and accurate, with well-chosen detail or a well-developed argument that fits the question all the way through.`,
  `Level 3 (${bands[1]}): reasonable and mostly accurate, with some detail. Some points are not fully developed.`,
  `Level 2 (${bands[2]}): basic, with some relevant points. Detail is limited or the link to the question is not always clear.`,
  `Level 1 (${bands[3]}): a few simple points, with little detail or evidence.`, note].join('\n');
const three = (bands, note) => [
  `Level 3 (${bands[0]} marks): accurate and detailed, and clearly linked to the question.`,
  `Level 2 (${bands[1]}): mostly accurate, with some detail and some link to the question.`,
  `Level 1 (${bands[2]}): basic points with little detail.`, note].join('\n');
module.exports = {
  name: 'Eduqas',
  code: 'A290',
  topics: {
    1.1: 'The Biological Approach', 1.2: 'The Psychodynamic Approach', 1.3: 'The Behaviourist Approach',
    1.4: 'The Cognitive Approach', 1.5: 'The Positive Approach',
    2.1: 'Classic Research: Milgram and Kohlberg', 2.2: 'Research Methods',
    3.1: 'Addictive Behaviours', 3.2: 'Autistic Spectrum Behaviours', 3.3: 'Bullying Behaviours',
    3.4: 'Criminal Behaviours', 3.5: 'Schizophrenia', 3.6: 'Stress', 3.7: 'Controversies',
  },
  levels: {
    D6: three(['5 to 6', '3 to 4', '1 to 2'], 'If the question asks for two things, each is worth up to 3 marks.'),
    E8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], 'Balance what you know with what you think of it. Back each point with evidence.'),
    D8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], 'All 8 marks are for description. Cover each part that the question names.'),
    P8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], 'Marks are for using psychology to explain the behaviour in the question, so every point must be linked to it.'),
    D10: levels(['9 to 10', '6 to 8', '3 to 5', '1 to 2'], 'All 10 marks are for description. If two things are asked for, cover both, or the mark is limited to about half.'),
    E10: levels(['9 to 10', '6 to 8', '3 to 5', '1 to 2'], 'All 10 marks are for evaluation. Generic points, such as "it is reductionist" with no reason, earn very little.'),
    D12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], 'All 12 marks are for description. Cover each part that the question names.'),
    E12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], '6 marks are for knowledge and 6 are for evaluation.'),
    C12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], 'Give both similarities and differences, and compare point by point.'),
    A15: levels(['13 to 15', '9 to 12', '5 to 8', '1 to 4'], '5 marks are for using the statement or case in the question. 10 are for evaluation.'),
    R15: levels(['13 to 15', '9 to 12', '5 to 8', '1 to 4'], 'Cover each part of the design. Each choice must be justified and must fit the scenario.'),
    E16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], 'Back each point with evidence, look at more than one side and finish with a clear conclusion.'),
    S16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], 'Use the material in the question as well as evidence, and finish with a clear conclusion.'),
    E20: levels(['16 to 20', '11 to 15', '6 to 10', '1 to 5'], 'All 20 marks are for analysis and evaluation, so do not spend time on description.'),
    D24: levels(['19 to 24', '13 to 18', '7 to 12', '1 to 6'], '12 marks are for knowledge and 12 are for analysis and evaluation. Look at both sides, with research and not only common sense.'),
    V25: levels(['20 to 25', '13 to 19', '7 to 12', '1 to 6'], 'Marks are for knowledge, for using it on the statement, and for a balanced argument with a conclusion.'),
  },
  // The two t-tests and Pearson's r are not on the Eduqas specification.
  fix: s => s.replace(/Classic study: /g, 'Classic research: ').replace(/Key research: /g, 'Classic research: ')
    .replace(/^Unrelated t-test$/, "Spearman's rho").replace(/^Related t-test$/, 'Chi-square').replace(/^Pearson's r$/, 'Mann-Whitney U')
    .replace(/^Briefly outline/, 'Outline').replace(/^Briefly evaluate/, 'Evaluate').replace(/^Briefly discuss/, 'Discuss')
    .replace(/[Ff]or an? (8|16)-mark question/g, 'For a long question').replace(/(8|16)-mark (question|answer)/g, 'long $2')
    .replace(/Chi-[Ss]quared/g, 'Chi-square').replace(/chi-squared/g, 'chi-square').replace(/van Ijzendoorn/g, 'van IJzendoorn'),
};
