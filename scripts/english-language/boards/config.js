/*
 * The Edexcel, OCR and Eduqas GCSE English Language courses, and the exam-skills
 * topics of Edexcel International GCSE (its anthology topics are in scripts/courses/).
 *
 * Each topic lists where its questions come from:
 *   own   files in this folder (rows for this topic, or for the section named after ":")
 *   aqa   topics of the AQA course whose rows fit this board too
 * drop    AQA rows that do not fit this board
 * avoid   passages used only if there is nothing better (Edexcel reads two modern texts)
 * marks   what this board gives for the question behind each AQA mark scheme: [marks, scheme]
 * ask     how this board words that question
 */
const strip = q => q.replace(/ You could write about .*$/, '').replace(/ You could include .*$/, '').replace('language here to', 'language to');
const both = q => strip(q).replace('use language to', 'use language and structure to');
const igcse = q => `${both(q)} Support your answer with close reference to the text, including brief quotations.`;
const eduqasWrite = 'You should comment on what is said, the language and tone, and how the text is organised.';

const accuracy = 'Accuracy (16 marks)';
module.exports = {
  edexcel: {
    board: 'Edexcel', code: '1EN0', slug: 'english-language-edexcel-gcse',
    evalQuestion: (clause) => `In this text, ${clause}. Evaluate how successfully this is achieved. Support your views with detailed reference to the text.`,
    evalMarks: [15, 'EVAL15'],
    // Edexcel gives an aim ("an attempt to create tension") and not a statement to agree with.
    noteSwaps: {
      '1.4 | The three things every paragraph needs': [
        ['Do you agree with this part of the statement, and how strongly?', 'How well does this part of the text do what the question says, and why?'],
        ['look back at the statement. If you cannot say which words in the statement your paragraph is about, change it.', 'look back at the question. If your paragraph does not say how well the writer achieves that aim, change it.'],
      ],
    },
    levels: {
      LS6: ['Level 3 (5 to 6 marks): analyses both language and structure and how they create effects, with well-chosen references and terms.', 'Level 2 (3 to 4): explains both language and structure, with suitable references and terms.', 'Level 1 (1 to 2): comments on language or structure, with limited references.', 'An answer about only one of language and structure cannot go above Level 1.'],
      LS15: ['Level 5 (13 to 15 marks): perceptive analysis of language and structure, with precise references.', 'Level 4 (10 to 12): detailed exploration of both, with well-chosen references.', 'Level 3 (7 to 9): clear explanation of both, with suitable references.', 'Level 2 (4 to 6): some comments on both, with some valid references.', 'Level 1 (1 to 3): simple comments, mostly describing the text.', 'An answer about only one of language and structure cannot go above Level 2.'],
      EVAL15: ['Level 5 (13 to 15 marks): a sustained, perceptive judgement of how successful the writer is, with precise references.', 'Level 4 (10 to 12): a well-informed judgement, with analysis and well-chosen references.', 'Level 3 (7 to 9): a clear judgement that is explained, with suitable references.', 'Level 2 (4 to 6): a straightforward opinion with limited support.', 'Level 1 (1 to 3): describes the text and gives a simple opinion.'],
      SYN6: ['Level 3 (5 to 6 marks): detailed similarities, joined together, with well-chosen evidence from both texts.', 'Level 2 (3 to 4): clear similarities, with suitable evidence from both texts.', 'Level 1 (1 to 2): simple similarities, with limited evidence.', 'Differences and comments on techniques do not earn marks in this question.'],
      COMP14: ['Level 5 (12 to 14 marks): a varied, perceptive comparison of ideas, perspectives and how they are shown, with balanced references to both texts.', 'Level 4 (9 to 11): a wide range of comparisons that explore ideas and how they are shown.', 'Level 3 (6 to 8): a range of comparisons that explain the writers\' ideas, with suitable references.', 'Level 2 (3 to 5): obvious comparisons, with some comment on the writers\' ideas.', 'Level 1 (1 to 2): few links between the texts, and mostly description.'],
      WRITING8: ['Content and organisation (5 marks): 5 for compelling and carefully shaped, 3 to 4 for clear and engaging, 1 to 2 for simple.', 'Technical accuracy (3 marks): 3 for varied sentences with very few mistakes, 2 for mostly accurate, 1 for some control.', 'In the exam the full task is worth 40 marks and takes about 45 minutes.'],
      WRITING40: ['Content and organisation (24 marks): 20 to 24 sophisticated and carefully shaped, 15 to 19 well managed and effective, 10 to 14 clear and connected, 5 to 9 straightforward, 1 to 4 basic.', `${accuracy}: 14 to 16 a wide range used precisely, 11 to 13 varied and well controlled, 8 to 10 mostly accurate with some variety, 5 to 7 some control, 1 to 4 basic.`, 'Mark the two parts separately and add them together.'],
    },
    topics: [
      { id: '1.1', name: 'Finding Information in Fiction', own: ['edexcel/rows.txt', 'edexcel/v.txt'], aqa: ['1.1'], drop: /List (four|4)/ },
      { id: '1.2', name: 'Language and Structure in Fiction', own: ['edexcel/rows.txt', 'edexcel/v.txt'], aqa: ['1.2', '1.3'], marks: { LANGUAGE8: [6, 'LS6'] }, ask: both, merge: true },
      { id: '1.3', name: 'Evaluating Fiction', own: ['edexcel/rows.txt', 'edexcel/v.txt'], aqa: ['1.4'], drop: /to what extent do you agree" mean|whether the statement is right/ },
      { id: '1.4', name: 'Imaginative Writing', own: ['edexcel/rows.txt', 'writing.txt:creative'], aqa: ['1.5'], real: true },
      { id: '2.1', name: 'Finding Information in Non-fiction', own: ['edexcel/rows.txt'], aqa: ['2.1'], avoid: /N\db/ },
      { id: '2.2', name: 'Language and Structure in Non-fiction', own: ['edexcel/rows.txt'], aqa: ['2.3'], avoid: /N\db/, marks: { LANGUAGE12: [15, 'LS15'] }, ask: both, merge: true },
      { id: '2.3', name: 'Evaluating Non-fiction', own: ['edexcel/rows.txt', 'eval-nf.txt'], aqa: [], avoid: /N\db/ },
      { id: '2.4', name: 'Similarities Between Two Texts', own: ['edexcel/rows.txt', 'edexcel/pairs.txt'], aqa: ['2.2'], drop: /differen/i, marks: { SYNTHESIS8: [6, 'SYN6'] } },
      { id: '2.5', name: 'Comparing Ideas and Perspectives', own: ['edexcel/rows.txt', 'edexcel/pairs.txt'], aqa: ['2.4'], marks: { COMPARE16: [14, 'COMP14'] } },
      { id: '2.6', name: 'Transactional Writing', own: ['edexcel/rows.txt', 'writing.txt:transactional'], aqa: ['2.5'], could: 'you could' },
    ],
  },
  'edexcel-igcse': {
    board: 'Edexcel IGCSE', code: '4EA1', slug: 'english-language-edexcel-igcse',
    // scripts/courses/english-language-edexcel-igcse/ joins these to the anthology topics.
    part: true,
    levels: {
      LS12: ['Level 5 (11 to 12 marks): perceptive analysis of language and structure, with precisely chosen references.', 'Level 4 (8 to 10): thorough exploration of both, including sentences, with detailed references.', 'Level 3 (5 to 7): clear explanation of how both create effects, with relevant references.', 'Level 2 (3 to 4): some comments on language and structure, not developed.', 'Level 1 (1 to 2): basic points, with little understanding of language or structure.'],
      COMP22: ['Level 5 (19 to 22 marks): a full and varied comparison that analyses how ideas and perspectives are shown, with balanced, precise references.', 'Level 4 (14 to 18): a wide range of comparisons that explore ideas, language and structure in both texts.', 'Level 3 (9 to 13): a range of comparisons that explain the writers\' ideas, with relevant references.', 'Level 2 (5 to 8): obvious comparisons, with limited comment.', 'Level 1 (1 to 4): describes the texts, with no real comparison.', 'An answer about only one text cannot go above Level 2.'],
      WRITING8: ['Content and organisation (5 marks): 5 for compelling and carefully shaped, 3 to 4 for clear and engaging, 1 to 2 for simple.', 'Technical accuracy (3 marks): 3 for varied sentences with very few mistakes, 2 for mostly accurate, 1 for some control.', 'This is a short practice task. The exam task is a full piece of writing that takes about 45 minutes.'],
      WRITING45: ['Communication and organisation (27 marks): 23 to 27 subtle and sophisticated, 18 to 22 effective and secure, 12 to 17 clear, 6 to 11 broadly suitable, 1 to 5 basic.', 'Accuracy (18 marks): 16 to 18 a wide range with very few mistakes, 12 to 15 varied and deliberate, 8 to 11 mostly accurate with some variety, 4 to 7 some control, 1 to 3 limited.', 'Mark the two parts separately and add them together.'],
      WRITING30: ['Communication and organisation (18 marks): 16 to 18 subtle and sophisticated, 12 to 15 effective and secure, 8 to 11 clear, 4 to 7 broadly suitable, 1 to 3 basic.', 'Accuracy (12 marks): 11 to 12 a wide range with very few mistakes, 8 to 10 varied and deliberate, 5 to 7 mostly accurate with some variety, 3 to 4 some control, 1 to 2 limited.', 'Mark the two parts separately and add them together.'],
    },
    topics: [
      { id: '1.1', name: 'Finding and Explaining Information', own: ['edexcel-igcse/rows.txt'], aqa: ['2.1'], avoid: /N\db/, drop: /Choose the four|Choose four|List four|Say whether each|Rewrite these two|A student thinks/ },
      { id: '1.2', name: 'Language and Structure', own: ['edexcel-igcse/rows.txt'], aqa: ['2.3'], avoid: /N\db/, marks: { LANGUAGE12: [12, 'LS12'] }, ask: igcse, merge: true },
      { id: '1.3', name: 'Comparing Two Texts', own: ['edexcel-igcse/rows.txt', 'edexcel/pairs.txt@2.5'], aqa: ['2.4'], drop: /shorter version/, marks: { COMPARE16: [22, 'COMP22'], COMP14: [22, 'COMP22'] } },
      { id: '1.4', name: 'Transactional Writing', own: ['edexcel-igcse/rows.txt', 'writing.txt:transactional'], aqa: ['2.5'], could: 'you may', marks: { WRITING40: [45, 'WRITING45'] } },
      { id: '4.1', name: 'Imaginative Writing', own: ['edexcel-igcse/rows.txt', 'writing.txt:creative'], aqa: ['1.5'], real: true, marks: { WRITING40: [30, 'WRITING30'] } },
    ],
  },
  ocr: {
    board: 'OCR', code: 'J351', slug: 'english-language-ocr-gcse',
    levels: {
      LS6: ['6 marks: a skilled, detailed analysis of both language and structure.', '5: a perceptive analysis of both, fairly well balanced.', '4: a developed explanation of both, though one may get more attention.', '3: a general explanation, with one of them not fully explained.', '2: a straightforward comment, mostly on one of them.', '1: describes the text, with little about effect.', 'An answer that leaves out language or structure cannot reach the higher marks.'],
      LS12: ['Level 6 (11 to 12 marks): a skilled, detailed analysis of both language and structure.', 'Level 5 (9 to 10): a perceptive analysis of both, fairly well balanced, with terms used naturally.', 'Level 4 (7 to 8): a developed explanation of both, though one may get more attention.', 'Level 3 (5 to 6): a general explanation, with one of them not fully explained.', 'Level 2 (3 to 4): straightforward comments, mostly on one of them.', 'Level 1 (1 to 2): describes the text, with little about effect.', 'An answer that leaves out language or structure cannot reach the higher levels.'],
      SYN6: ['Level 3 (5 to 6 marks): perceptive points that bring the two texts together, with well-chosen evidence from both.', 'Level 2 (3 to 4): clear connections, though one text may get more attention.', 'Level 1 (1 to 2): simple connections about surface details.', 'Comments on language techniques do not earn marks in this question.'],
      EVAL18: ['Evaluation (12 marks): 11 to 12 sustained and perceptive, 9 to 10 perceptive, 7 to 8 developed, 5 to 6 clear, 3 to 4 straightforward, 1 to 2 mostly description.', 'Comparison (6 marks): 6 detailed and woven through the answer, 5 perceptive, 4 developed, 3 clear, 2 straightforward, 1 simple.', 'Mark the two parts separately and add them together.', 'Both texts must be quoted.'],
      WRITING8: ['Content and organisation (5 marks): 5 for compelling and carefully shaped, 3 to 4 for clear and engaging, 1 to 2 for simple.', 'Technical accuracy (3 marks): 3 for varied sentences with very few mistakes, 2 for mostly accurate, 1 for some control.', 'In the exam the full task is worth 40 marks and takes about an hour.'],
      WRITING40: ['Content and organisation (24 marks): 21 to 24 skilfully shaped for the reader, 17 to 20 confident and well controlled, 13 to 16 secure and engaging, 9 to 12 clear, 5 to 8 straightforward, 1 to 4 simple.', `${accuracy}: 13 to 16 ambitious sentences and precise words with very few mistakes, 9 to 12 varied and mostly accurate, 5 to 8 some variety and control, 1 to 4 simple.`, 'Mark the two parts separately and add them together.'],
    },
    topics: [
      { id: '1.1', name: 'Finding and Explaining Information', own: ['ocr/rows.txt'], aqa: ['2.1'] },
      { id: '1.2', name: 'Bringing Two Texts Together', own: ['ocr/rows.txt'], aqa: ['2.2'], marks: { SYNTHESIS8: [6, 'SYN6'] } },
      { id: '1.3', name: 'Language and Structure in Non-fiction', own: ['ocr/rows.txt'], aqa: ['2.3'], marks: { LANGUAGE12: [12, 'LS12'] }, ask: both, merge: true },
      { id: '1.4', name: 'Evaluating and Comparing Non-fiction', own: ['ocr/rows.txt', 'ocr/pairs.txt'], aqa: ['2.4'], drop: /shorter version/, extra: ['eval-nf.txt'], extraDrop: /EVAL|N\dc/ },
      { id: '1.5', name: 'Writing to Inform, Argue and Persuade', own: ['ocr/rows.txt', 'writing.txt:transactional'], aqa: ['2.5'], could: 'you should' },
      { id: '2.1', name: 'Finding Information in Prose', own: ['ocr/rows.txt'], aqa: ['1.1'] },
      { id: '2.2', name: 'Language and Structure in Prose', own: ['ocr/rows.txt'], aqa: ['1.2', '1.3'], marks: { LANGUAGE8: [12, 'LS12'], STRUCTURE8: [6, 'LS6'] }, ask: q => both(q).replace(/^How has the writer structured the (text|passage) to/, 'How does the writer use language and structure to'), merge: true },
      { id: '2.3', name: 'Evaluating and Comparing Prose', own: ['ocr/rows.txt', 'ocr/pairs.txt'], aqa: ['1.4'] },
      { id: '2.4', name: 'Creative Writing', own: ['ocr/rows.txt', 'writing.txt:creative'], aqa: ['1.5'], could: 'you should' },
    ],
  },
  eduqas: {
    board: 'Eduqas', code: 'C700', slug: 'english-language-eduqas-gcse',
    evalQuestion: (clause, noun) => `What do you think and feel about ${noun}? You should comment on what is said and how it is said, and refer to the text to support your comments.`,
    evalMarks: [10, 'EVAL10'],
    levels: {
      READ10: ['9 to 10 marks: accurate and perceptive points about a wide range of evidence, with a detailed grasp of the writer\'s methods.', '7 to 8: accurate points about how a range of examples create effects.', '5 to 6: explains how several examples create effects.', '3 to 4: identifies and begins to comment on some examples.', '1 to 2: identifies a little evidence, with simple comments.', 'Naming a technique earns nothing unless its effect is explained.'],
      EVAL10: ['9 to 10 marks: a persuasive, well-considered judgement, with convincing and well-chosen evidence.', '7 to 8: a critical judgement, with well-chosen evidence.', '5 to 6: a clear judgement that is explained, with relevant evidence.', '3 to 4: a personal opinion with some evidence.', '1 to 2: a simple opinion with little evidence.'],
      SYN4: ['1 mark for each clear point that brings the two texts together, up to 4.', 'Full marks need evidence from both texts.', 'Comments on language techniques do not earn marks in this question.'],
      COMP10: ['9 to 10 marks: detailed comparisons that are linked throughout, with perceptive comments on how the views are shown.', '7 to 8: detailed comparisons, with valid comments on how the views are shown.', '5 to 6: similarities and differences are identified, with some comment on how they are shown.', '3 to 4: some similarities and differences are identified.', '1 to 2: a simple point about one or both texts.', 'Every point must make clear which text it is about.'],
      WRITING8: ['Content and organisation (5 marks): 5 for compelling and carefully shaped, 3 to 4 for clear and engaging, 1 to 2 for simple.', 'Technical accuracy (3 marks): 3 for varied sentences with very few mistakes, 2 for mostly accurate, 1 for some control.', 'The full exam task is longer: 40 marks for the story in Component 1, or 20 marks for each task in Component 2.'],
      WRITING40: ['Content and organisation (24 marks): 20 to 24 sophisticated and fully controlled, 15 to 19 clear, controlled and interesting, 10 to 14 mostly controlled, 5 to 9 some control, 1 to 4 basic.', `${accuracy}: 14 to 16 varied, ambitious and almost always correct, 11 to 13 varied and mostly secure, 7 to 10 some variety and mostly correct, 4 to 6 limited, 1 to 3 very limited.`, 'Mark the two parts separately and add them together.'],
      WRITING20: ['Content and organisation (12 marks): 11 to 12 sophisticated and shaped for the reader, 8 to 10 clear and well sustained, 5 to 7 clear with some development, 3 to 4 some awareness of task and reader, 1 to 2 basic.', 'Accuracy (8 marks): 8 varied, ambitious and almost always correct, 6 to 7 varied and mostly secure, 4 to 5 some variety and mostly correct, 2 to 3 limited, 1 very limited.', 'Mark the two parts separately and add them together. In the exam you do two tasks like this.'],
    },
    topics: [
      { id: '1.1', name: 'Finding Information in Fiction', own: ['eduqas/rows.txt', 'eduqas/extra.txt'], aqa: ['1.1'] },
      { id: '1.2', name: 'Impressions and Language', own: ['eduqas/rows.txt', 'eduqas/extra.txt'], aqa: ['1.2'], marks: { LANGUAGE8: [10, 'READ10'] }, ask: q => `${strip(q)} You must refer to the text to support your answer.` },
      { id: '1.3', name: 'Tension, Drama and Structure', own: ['eduqas/rows.txt'], aqa: ['1.3'], marks: { STRUCTURE8: [10, 'READ10'] }, merge: true, ask: q => strip(q).replace(/^How has the writer structured the (text|passage) to/, 'How does the writer').replace(/\?$/, ' in this text? You should write about what happens, the writer\'s use of language and structure, and the effect on the reader.') },
      { id: '1.4', name: 'Evaluating Fiction', own: ['eduqas/rows.txt'], aqa: ['1.4'], marks: { EVALUATE10: [10, 'EVAL10'], EVALUATE20: [10, 'EVAL10'] }, ask: q => q.replace(/ Write about your own impressions.*$/, ' You should write about your own thoughts and feelings, how the writer has created them, and refer to the text to support your answer.') },
      { id: '1.5', name: 'Creative Prose Writing', own: ['eduqas/rows.txt', 'writing.txt:titles'], aqa: ['1.5'], drop: /\bdescribe |description of a|Describe |for a description/ },
      { id: '2.1', name: 'Finding Information in Non-fiction', own: ['eduqas/rows.txt'], aqa: ['2.1'] },
      { id: '2.2', name: 'How Writers Persuade', own: ['eduqas/rows.txt'], aqa: ['2.3'], marks: { LANGUAGE12: [10, 'READ10'] }, merge: true, ask: q => `${q.replace('use language to ', '')} ${eduqasWrite}` },
      { id: '2.3', name: 'Evaluating Non-fiction', own: ['eduqas/rows.txt', 'eval-nf.txt'], aqa: [] },
      { id: '2.4', name: 'Combining Two Texts', own: ['eduqas/rows.txt'], aqa: ['2.2'], marks: { SYNTHESIS8: [4, 'SYN4'] } },
      { id: '2.5', name: 'Comparing Attitudes', own: ['eduqas/rows.txt', 'eduqas/extra.txt'], aqa: ['2.4'], marks: { COMPARE16: [10, 'COMP10'] }, drop: /shorter version/ },
      { id: '2.6', name: 'Transactional Writing', own: ['eduqas/rows.txt', 'writing.txt:transactional'], aqa: ['2.5'], could: 'you could', marks: { WRITING40: [20, 'WRITING20'] } },
    ],
  },
};
