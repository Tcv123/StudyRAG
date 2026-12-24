/* GCSE Economics, one source for two courses (see scripts/shared-course.js for the format).
     a = AQA 8136    o = OCR J205
   Row codes, with " ~ " between the parts:
     D   a term
     S   rest of "State two ..."
     P   rest of "Explain one ..."
     C2  a calculation or a question on data (the number is the marks)
     N   context ~ rest of "Analyse ..."
     E   context ~ rest of "Assess ..." / "Evaluate ..." (AQA 9 marks, OCR 6)
     J   context ~ a question that asks for a decision, "Do you think that ...?" (AQA 15 marks, OCR 6) */
const { levels, cards } = require('../../shared-course.js');
const CTX = '(The case was written for this question.)';
const make = o => ({
  D: { marks: 2, command: o.a ? 'Define' : 'Explain', ask: t => (o.a ? `Define the term "${t.replace(/^(an?|the) /, '')}".` : `Explain what is meant by ${t}.`), note: 'One mark for the basic idea and one for a further detail or an example.', card: cards.define },
  S: { marks: 2, command: 'State', ask: t => `State two ${t}`, note: 'One mark for each correct point.' },
  P: { marks: 2, command: 'Explain', ask: t => `Explain one ${t}`, note: 'One mark for the point and one for developing it.' },
  C: { marks: 2, command: 'Calculate', ask: t => t, note: 'Show your working. A correct method can earn a mark even if the final answer is wrong.' },
  N: { marks: 6, command: 'Analyse', ask: (c, t) => `${c}\n${CTX}\nAnalyse ${t}`, level: 'N' },
  E: { marks: o.a ? 9 : 6, command: o.a ? 'Assess' : 'Evaluate', ask: (c, t) => `${c}\n${CTX}\n${o.a ? 'Assess' : 'Evaluate'} ${t}`, level: 'E' },
  J: { marks: o.a ? 15 : 6, command: o.a ? 'Justify your view' : 'Evaluate', ask: (c, t) => `${c}\n${CTX}\n${t} Use ${o.a ? 'the information and your own knowledge of economics to justify your view' : 'economic analysis and give reasons for your decision'}.`, level: 'J' },
});
const N = levels(['5 to 6', '3 to 4', '1 to 2'], ['a clear chain of reasoning, applied to the case and with accurate economic terms.', 'some reasoning with links missing, or little use of the case.', 'basic knowledge, with little or no analysis.']);
const E6 = levels(['5 to 6', '3 to 4', '1 to 2'], ['balanced analysis of more than one side, applied to the case, with a judgement that is supported.', 'some analysis and a judgement that is only partly supported.', 'simple points with little explanation and no real judgement.']);
const subs = {
  EAF: 'Needs and wants, land, labour, capital, enterprise', CHO: 'Scarcity, what, how and for whom, opportunity cost', MKT: 'Sectors, product and factor markets, specialisation', DEM: 'Demand curves, shifts and movements',
  SUP: 'Supply curves, shifts and movements', EQU: 'Equilibrium, shortages, surpluses, linked markets', ELA: 'PED and PES: calculating and using them', COS: 'Fixed, variable, total and average, profit',
  PRO: 'Productivity, economies of scale', COM: 'Competition, monopoly, oligopoly', LAB: 'Wages, gross and net pay', EXT: 'External costs and benefits, taxes, subsidies, rules',
  OBJ: 'The main aims and how they clash', MON: 'Bank Rate, saving, borrowing, inflation control', GRO: 'GDP, real GDP, GDP per head', UNE: 'Types, causes, costs, unemployment rate', INF: 'CPI, demand-pull, cost-push',
  DIS: 'Income, wealth, redistribution', BOP: 'Exports, imports, current account', FIS: 'Tax, spending, budget deficit and surplus', SSP: 'Training, tax cuts, deregulation, privatisation',
  TRA: 'Why countries trade, free trade, the EU', EXC: 'Changing money, strong and weak pound', GLO: 'Multinationals, development, sustainability', MOF: 'Functions of money, banks, the Bank of England',
};
const list = (paper, n, rows) => rows.map(([u, name], i) => [`${n}.${i + 1}`, [u, name, paper]]);
const T = {
  EAF: 'Economic Activity and Factors of Production', CHO: 'Making Choices and Opportunity Cost', MKT: 'Markets, Sectors and Specialisation', DEM: 'Demand', SUP: 'Supply', EQU: 'Equilibrium Price', ELA: 'Price Elasticity of Demand and Supply',
  COS: 'Costs, Revenue and Profit', PRO: 'Productivity and Economies of Scale', COM: 'Competition, Monopoly and Oligopoly', LAB: 'The Labour Market', EXT: 'Market Failure and Externalities', OBJ: 'Economic Objectives of the Government',
  MON: 'Interest Rates and Monetary Policy', GRO: 'Economic Growth', UNE: 'Employment and Unemployment', INF: 'Inflation and Price Stability', DIS: 'Distribution of Income and Wealth', BOP: 'The Balance of Payments', FIS: 'Government Spending, Taxation and Fiscal Policy',
  SSP: 'Supply-Side Policies', TRA: 'International Trade and Free Trade Agreements', EXC: 'Exchange Rates', GLO: 'Globalisation', MOF: 'Money and the Financial Sector',
};
const pick = s => s.split(' ').map(u => [u, T[u]]);
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Economics', level: 'gcse', levelName: 'GCSE', colours: ['#1d4ed8', '#1e40af', '#1e3a8a', '#dbeafe', '#eff6ff'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '8136', rows: make({ a: 1 }),
      levels: { N, E: levels(['7 to 9', '4 to 6', '1 to 3'], ['developed analysis of both sides, applied to the case, with a judgement that is well supported.', 'reasonable analysis, some application and a judgement with limited support.', 'basic points with little development.']),
        J: levels(['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['excellent chains of reasoning on both sides, full use of the case and a justified decision.', 'good analysis and application, with a supported decision.', 'reasonable analysis, some application and a simple decision.', 'limited analysis, mostly general points.', 'a few basic points of knowledge.']) },
      call: { D: '2-mark "define" question', P: '2-mark "explain" question', C: 'calculation', N: '6-mark "analyse" question', E: '9-mark "assess" question', J: '15-mark question that asks for your view' },
      topics: Object.fromEntries([
        ...list('Paper 1: Economic foundations and markets', 1, pick('EAF CHO MKT')), ...list('Paper 1: How prices are determined', 2, pick('DEM SUP EQU ELA')),
        ...list('Paper 1: Production, competition and labour', 3, pick('COS PRO COM LAB')), ...list('Paper 1: Market failure', 4, pick('EXT')),
        ...list('Paper 2: Government objectives', 5, pick('OBJ GRO UNE INF BOP DIS')), ...list('Paper 2: How the government manages the economy', 6, pick('MON FIS SSP')),
        ...list('Paper 2: International trade and the global economy', 7, pick('TRA EXC GLO')), ...list('Paper 2: Money and financial markets', 8, pick('MOF')),
      ]) },
    o: { board: 'OCR', code: 'J205', rows: make({}),
      levels: { N, E: E6, J: E6 },
      call: { D: '2-mark "explain" question', P: '2-mark "explain" question', C: 'calculation', N: '6-mark "analyse" question', E: '6-mark "evaluate" question', J: '6-mark "evaluate" question' },
      topics: Object.fromEntries([
        ...list('Component 01: Introduction to economics', 1, pick('EAF CHO')), ...list('Component 01: The role of markets and money', 2, pick('MKT DEM SUP EQU ELA COM COS PRO LAB MOF')),
        ...list('Component 02: Economic objectives and the role of government', 3, pick('OBJ GRO UNE DIS INF FIS MON SSP EXT')),
        ...list('Component 02: International trade and the global economy', 4, pick('TRA BOP EXC GLO')),
      ]) },
  },
});
