/* OCR A-level Psychology (H567). Level descriptors are in our own words. */
const levels = (bands, note) => [
  `Level 4 (${bands[0]} marks): accurate, detailed knowledge or a well-developed argument, with clear evidence and a clear link to the question all the way through.`,
  `Level 3 (${bands[1]}): mostly accurate and relevant, with some evidence. Some points are not fully developed.`,
  `Level 2 (${bands[2]}): some relevant points, but they are basic and the link to the question is not always clear.`,
  `Level 1 (${bands[3]}): a few simple points with little or no evidence.`, note].join('\n');
module.exports = {
  name: 'OCR',
  code: 'H567',
  topics: {
    1: 'Research Methods',
    2.1: 'Social Core Studies', 2.2: 'Cognitive Core Studies', 2.3: 'Developmental Core Studies',
    2.4: 'Biological Core Studies', 2.5: 'Individual Differences Core Studies', 2.6: 'Areas, Perspectives and Debates',
    3.1: 'Issues in Mental Health', 3.2: 'Child Psychology', 3.3: 'Criminal Psychology',
    3.4: 'Environmental Psychology', 3.5: 'Sport and Exercise Psychology',
  },
  levels: {
    P8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], 'Marks are for the psychology and for linking it to the article or situation in the question.'),
    C10: levels(['9 to 10', '6 to 8', '3 to 5', '1 to 2'], '5 marks are for knowledge and 5 are for comparing or evaluating.'),
    K10: levels(['9 to 10', '6 to 8', '3 to 5', '1 to 2'], '5 marks are for knowledge of the research and 5 are for linking it to the question.'),
    S10: levels(['9 to 10', '6 to 8', '3 to 5', '1 to 2'], 'All 10 marks are for using psychology in the situation, so every point must be linked to it.'),
    A14: levels(['11 to 14', '7 to 10', '4 to 6', '1 to 3'], '2 marks are for linking to the situation and 12 are for evaluation.'),
    A15: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], '2 marks are for knowledge and 13 are for evaluation.'),
    R15: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], 'Every required feature must be covered. Each choice must be justified, and you should link to practical work you have done.'),
    E20: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], 'These bands are for the 16 marks of discussion. The other 4 marks are for naming four points, 1 mark each.'),
  },
  // The two parametric tests and Pearson's r are not on the OCR specification.
  fix: s => s.replace(/Classic study: /g, 'Key research: ').replace(/^Unrelated t-test$/, "Spearman's rho").replace(/^Related t-test$/, 'Chi-square').replace(/^Pearson's r$/, 'Mann-Whitney U')
    .replace(/^Briefly outline/, 'Outline').replace(/^Briefly evaluate/, 'Evaluate').replace(/^Briefly discuss/, 'Discuss')
    .replace(/Chi-[Ss]quared/g, 'Chi-square').replace(/chi-squared/g, 'chi-square').replace(/van Ijzendoorn/g, 'van IJzendoorn'),
};
