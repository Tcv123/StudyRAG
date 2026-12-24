/* GCSE Sociology, one source for two courses (see scripts/shared-course.js for the format).
     a = AQA 8192    e = Eduqas C200
   Row codes, with " ~ " between the parts:
     D   a term
     R   "reason(s) why ...", "way(s) in which ...": AQA asks for one (4 marks), Eduqas for two (8 marks)
     X   rest of "Identify and explain ...": one point, developed
     K   rest of "Describe ..." / "Outline ..."
     A   context ~ rest of "Explain ..."
     C2  a data question (the number is the marks)
     E   the view to discuss, as a clause: "the family is good for society" */
const { levels, cards } = require('../../shared-course.js');
const CTX = '(The item was written for this question.)';
const judge = ['detailed knowledge of sociologists and ideas, applied to the question. Both sides are weighed up, and the conclusion is well supported.', 'good knowledge with some detail missing. There is some evaluation and a conclusion.', 'limited knowledge and a partial argument, often on one side only.', 'a few basic points, with little explanation.'];
const make = o => ({
  D: { marks: o.D, command: 'Describe', ask: t => `Describe what ${o.D === 3 ? 'sociologists mean by' : 'is meant by'} ${t}.`, note: 'A full answer gives a clear definition and an example or a further detail.', card: cards.define },
  R: { marks: o.R, command: o.R === 4 ? 'Identify and explain' : 'Explain', ask: t => (o.R === 4 ? `Identify and explain one ${t.replace(/\(s\)/g, '')}` : `Explain two ${t.replace(/\(s\)/g, 's')}`), ...(o.R === 4 ? { note: '1 mark for a relevant point, and up to 3 more for explaining it in detail.' } : { level: 'R' }) },
  X: { marks: 4, command: 'Identify and explain', ask: t => `Identify and explain ${t}`, note: '1 mark for a relevant point, and up to 3 more for explaining it in detail.' },
  K: { marks: o.K, command: o.K === 4 ? 'Describe' : 'Outline', ask: t => `${o.K === 4 ? 'Describe' : 'Outline'} ${t}`, note: 'Marks are for accurate detail and the right sociological terms.' },
  A: { marks: 4, command: 'Explain', ask: (c, t) => `${c}\n${CTX}\nExplain ${t}`, note: 'Use the item and your own knowledge of sociology.' },
  C: { marks: 2, command: 'Use the data', ask: t => t, note: 'Quote figures from the data in your answer.' },
  E: { marks: o.E, command: o.E === 12 ? 'Discuss' : 'Evaluate', ask: t => (o.E === 12 ? `Discuss how far sociologists would agree that ${t}.` : `Do you agree that ${t}? Give reasons for your answer and consider more than one point of view.`), level: 'E' },
});
const subs = {
  CUL: 'Culture, norms, values, socialisation, identity', THE: 'Functionalism, Marxism, feminism, Weber, interactionism', FAM: 'Family types, Rapoports, global diversity', FTH: 'Parsons, Zaretsky, feminists, New Right',
  CNJ: 'Symmetrical family, domestic labour, child-rearing', DIV: 'Divorce, marriage, cohabitation, family size', EDT: 'Durkheim, Parsons, Bowles and Gintis', EDA: 'Class, gender and ethnic group differences', EDP: 'Labelling, streaming, counter-school cultures',
  RMD: 'Aims, hypotheses, sampling, ethics', RMM: 'Questionnaires, interviews, observation', RMS: 'Official statistics, documents, reading data', CRD: 'Crime, deviance, formal and informal control', CRT: 'Merton, Cohen, Becker, Marxism',
  CRG: 'Class, gender, ethnicity, age and crime', CRS: 'Police figures, victim surveys, the dark figure', STR: 'Davis and Moore, Marx, Weber, Walby', STL: 'Class, gender, ethnicity, age, disability', STP: 'Townsend, Murray, culture of poverty', STW: 'Weber, authority, the state, patriarchy',
};
const list = (paper, rows) => rows.map(([id, u, n]) => [id, [u, n, paper]]);
const fam = [['FAM', 'Types of Family and Family Diversity'], ['FTH', 'Theories and Criticisms of the Family'], ['CNJ', 'Roles and Relationships in Families'], ['DIV', 'Divorce, Marriage and Changing Families']];
const edu = [['EDT', 'The Role of Education'], ['EDP', 'Processes inside Schools'], ['EDA', 'Differences in Achievement']];
const rm = [['RMD', 'Research Design, Sampling and Ethics'], ['RMM', 'Questionnaires, Interviews and Observation'], ['RMS', 'Secondary Data and Interpreting Data']];
const cr = [['CRD', 'Crime, Deviance and Social Control'], ['CRT', 'Theories of Crime and Deviance'], ['CRG', 'Who Commits Crime? Class, Gender, Ethnicity and Age'], ['CRS', 'Data on Crime']];
const st = [['STR', 'Theories of Stratification'], ['STL', 'Life Chances and Inequality'], ['STP', 'Poverty'], ['STW', 'Power and Authority']];
const num = (n, rows) => rows.map(([u, name], i) => [`${n}.${i + 1}`, u, name]);
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Sociology', level: 'gcse', levelName: 'GCSE', colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '8192', rows: make({ D: 3, R: 4, K: 4, E: 12 }),
      levels: { E: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], judge) },
      call: { D: '3-mark "describe" question', X: '4-mark "identify and explain" question', R: '4-mark "identify and explain" question', A: '4-mark question on an item', E: '12-mark "discuss how far" question' },
      topics: Object.fromEntries([
        ...list('Both papers: The sociological approach', num(1, [['CUL', 'Culture, Socialisation and Identity'], ['THE', 'Sociological Perspectives']])),
        ...list('Paper 1: Families', num(2, fam)), ...list('Paper 1: Education', num(3, edu)),
        ...list('Paper 2: Crime and deviance', num(4, cr)), ...list('Paper 2: Social stratification', num(5, st)),
        ...list('Both papers: Research methods', num(6, rm)),
      ]) },
    e: { board: 'Eduqas', code: 'C200', rows: make({ D: 2, R: 8, K: 5, E: 15 }),
      levels: { R: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['two points, both explained in detail with accurate sociological terms.', 'two points, with one explained less fully.', 'two brief points, or one that is well explained.', 'basic points with little sociological language.']), E: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], judge) },
      call: { D: '2-mark "describe" question', X: '4-mark "identify and explain" question', R: '8-mark "explain two" question', A: '4-mark question on an item', E: '15-mark "do you agree" question' },
      topics: Object.fromEntries([
        ...list('Component 1: Key concepts and cultural transmission', num(1, [['CUL', 'Culture, Socialisation and Identity'], ['THE', 'Sociological Perspectives']])),
        ...list('Component 1: Families', num(2, fam)), ...list('Component 1: Education', num(3, edu)),
        ...list('Both components: Research methods', num(4, rm)),
        ...list('Component 2: Social differentiation and stratification', num(5, st)), ...list('Component 2: Crime and deviance', num(6, cr)),
      ]) },
  },
});
