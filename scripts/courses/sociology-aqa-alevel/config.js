/* AQA A-level Sociology (7192). Topic ids are AQA's section numbers. The big
   compulsory sections are split by AQA's bullet points and given a letter
   (3.1.1A to D). Theory and Methods is set for Papers 1 and 3 with the same
   content (3.1.3 and 3.3.2), so it appears once, as 3.1.3A and B. The level
   descriptors are in our own words.
   Practice and written rows can be written in short form as "CODE | question | points":
     O4   rest of "Outline two ..."             (short question, 2 marks for each)
     O6   rest of "Outline three ..."           (2 marks for each)
     T10  Item ~ rest of "Applying material from Item A, analyse two ..."
     X10  rest of "Outline and explain two ..."
     E30 / V20  Item ~ rest of "Applying material from Item B and your knowledge, evaluate ..."
     M20  Item ~ rest of "... evaluate the strengths and limitations of using ..." */
const levels = (bands, tops, note) => tops.map((t, i) => `Level ${tops.length - i} (${bands[i]}${i ? '' : ' marks'}): ${t}`).concat(note || []).join('\n');
const essay = ['sound, detailed knowledge from several sources, applied closely to the question and the Item. Evaluation is explicit and leads to a clear conclusion.',
  'accurate, broad or deep knowledge, though not complete. Most of it is applied to the question, with some explicit evaluation.',
  'mostly accurate knowledge with limited range or depth. The Item is used in a simple way, and evaluation is brief.',
  'a few relevant points with little understanding and very little evaluation.',
  'one or two undeveloped points, with serious errors or little that answers the question.'];
const ten = ['8 to 10', '4 to 7', '1 to 3'];
const names = { O4: 'Outline', O6: 'Outline', T10: 'Analyse', X10: 'Outline and explain', E30: 'Evaluate', V20: 'Evaluate', M20: 'Evaluate' };
const item = s => s + '\n(The Item was written for this question.)\n';
function practice(c, id) {
  const [code, text, points] = c;
  if (c.length !== 3 || !names[code]) return c;
  const [a, b] = text.split(' ~ ');
  const q = { O4: () => `Outline two ${text}`, O6: () => `Outline three ${text}`, X10: () => `Outline and explain two ${text}`,
    T10: () => `Item A: ${item(a)}Applying material from Item A, analyse two ${b}`,
    E30: () => `Item B: ${item(a)}Applying material from Item B and your knowledge, evaluate ${b}`,
    V20: () => `Item: ${item(a)}Applying material from the Item and your knowledge, evaluate ${b}`,
    M20: () => `Item: ${item(a)}Applying material from the Item and your knowledge of research methods, evaluate the strengths and limitations of using ${b}` }[code]();
  return [code.replace(/\D/g, ''), names[code], q, code[0] === 'O' && !/^3\.[13]\.1/.test(id) ? `${points}; ${({ O4: 'Total 4', O6: 'Total 6' })[code]}; This is a recall check: the real paper has no short questions on this topic` : `${points} @@ ${code}`];
}
function written(c, id) {
  if (c.length !== 3 || !names[c[0]]) return c;
  const [marks, , q] = practice(c, id);
  return [marks, q, c[2], c[0]];
}
module.exports = {
  practice, written, practiceCount: 20,
  subject: 'Sociology', board: 'AQA', level: 'alevel', levelName: 'A-level', code: '7192',
  colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'],
  topics: {
    '3.1.1A': 'Education: Role and Purpose', '3.1.1B': 'Education: Differences in Achievement', '3.1.1C': 'Education: Processes within Schools', '3.1.1D': 'Education: Policy',
    '3.1.2': 'Methods in Context', '3.1.3A': 'Research Methods', '3.1.3B': 'Sociological Theory',
    '3.2.1': 'Culture and Identity', '3.2.2': 'Families and Households', '3.2.3': 'Health', '3.2.4': 'Work, Poverty and Welfare',
    '3.2.5': 'Beliefs in Society', '3.2.6': 'Global Development', '3.2.7': 'The Media', '3.2.8': 'Stratification and Differentiation',
    '3.3.1A': 'Crime: Theories and Social Control', '3.3.1B': 'Crime: Class, Gender and Ethnicity', '3.3.1C': 'Crime: Globalisation, Media, Green and State Crime', '3.3.1D': 'Crime: Control, Prevention and Victims',
  },
  levels: {
    O4: 'For each of the two: 1 mark for identifying it and 1 more for explaining it. Total 4.',
    O6: 'For each of the three: 1 mark for identifying it and 1 more for explaining it. Total 6.',
    T10: levels(ten, ['two points taken from the Item, each developed with good knowledge and some analysis or evaluation.', 'one or two points linked to the Item, with some explanation but limited analysis.', 'basic points with little use of the Item.']),
    X10: levels(ten, ['two clearly separate points, each explained in detail with relevant concepts, studies or examples and some analysis.', 'one or two points with some explanation, but not fully developed.', 'basic points with little explanation.'], 'There is no Item, and separate evaluation is not needed.'),
    E30: levels(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], essay),
    V20: levels(['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], essay),
    M20: levels(['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['accurate knowledge of the method, applied to the particular topic in education named in the question. Strengths and limitations are evaluated.', 'the method is applied to researching education, and some points are about the topic in the question.', 'the method is linked to education in a general way.', 'mostly about the method in general, with little link to education.', 'one or two basic points about research.']),
  },
};
module.exports.diagrams = require('./diagrams.js');
