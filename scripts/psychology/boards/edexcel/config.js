/* Edexcel A-level Psychology (9PS0). Level descriptors are in our own words. */
const levels = (bands, note) => [
  `Level 4 (${bands[0]} marks): accurate and thorough knowledge, with a well-developed and logical argument that leads to a balanced conclusion.`,
  `Level 3 (${bands[1]}): accurate knowledge, with an argument that is mostly developed and a conclusion that may be a little one-sided.`,
  `Level 2 (${bands[2]}): mostly accurate knowledge, with some points explained but not fully developed.`,
  `Level 1 (${bands[3]}): isolated facts, with little or no argument.`, note].join('\n');
module.exports = {
  name: 'Edexcel',
  code: '9PS0',
  topics: {
    1: 'Social Psychology', 2: 'Cognitive Psychology', 3: 'Biological Psychology', 4: 'Learning Theories',
    5: 'Clinical Psychology', 6: 'Criminological Psychology', 7: 'Child Psychology', 8: 'Health Psychology',
    9.1: 'Research Methods', 9.2: 'Review of Classic Studies', 9.3: 'Issues and Debates',
  },
  levels: {
    E8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], '4 marks are for knowledge and 4 are for evaluation.'),
    S8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], '4 marks are for knowledge and 4 are for applying it to the material in the question.'),
    E12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], '6 marks are for knowledge and 6 are for evaluation.'),
    E16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], '6 marks are for knowledge and 10 are for evaluation.'),
    S16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], '6 marks are for knowledge, 4 for using the material in the question and 6 for evaluation.'),
    E20: levels(['16 to 20', '11 to 15', '6 to 10', '1 to 5'], '8 marks are for knowledge and 12 are for evaluation.'),
    D8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], 'Marks are for a workable design with each part of the question covered and justified.'),
  },
  // Edexcel asks students to "describe" and "evaluate", not to "outline" and "discuss".
  fix: s => s.replace(/^Unrelated t-test$/, "Spearman's rho").replace(/^Related t-test$/, 'Chi-squared').replace(/^Pearson's r$/, 'Mann-Whitney U').replace(/^Outline and evaluate/, 'Evaluate').replace(/^Briefly evaluate/, 'Evaluate').replace(/^Briefly outline/, 'Describe')
    .replace(/^Outline\b/, 'Describe').replace(/^(Briefly )?[Dd]iscuss\b/, 'Evaluate')
    .replace(/Chi-Squared/g, 'chi-squared').replace(/van Ijzendoorn/g, 'van IJzendoorn'),
};
