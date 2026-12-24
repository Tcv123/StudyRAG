/* GCSE Business, one source for four courses (see scripts/shared-course.js for the format).
     a = AQA 8132    p = Edexcel 1BS0    o = OCR J204    e = Eduqas C510
   Row codes, with " ~ " between the parts:
     D   a term
     L   two things to name                    X   rest of "Explain one ..."
     C2  a full calculation question
     T   rest of "Discuss / Analyse ..." with no context; starts "the benefits / effects ..."
     A   context ~ rest of "Analyse ..."; starts "the benefits / drawbacks / effects ..." (plural)
     S   context ~ the business ~ option 1 ~ option 2
     E   context ~ rest of "Evaluate ..." */
const { levels, cards } = require('../../shared-course.js');
const analyse = ['accurate knowledge, closely applied to the business, with linked steps that explain why each effect happens.', 'mostly accurate knowledge and some use of the context, but steps in the reasoning are missing.', 'one or two simple points with little explanation or context.'];
const judge = ['detailed, applied analysis of both sides or both options, and a clear judgement that is backed up by the evidence.', 'some developed and applied points, and a judgement with some support, though one side may be thin.', 'simple points. Any judgement is stated without much reason.'];
const judge4 = [judge[0], judge[1], 'some explanation and application, mostly of one side, with a weak judgement.', 'one or two basic statements about the topic.'];
const CTX = '(The context was written for this question.)';
const cap = s => s[0].toUpperCase() + s.slice(1);
const make = ({ D, X, L, A, T, S, E }) => ({
  D: { marks: D.m, command: D.c, ask: t => D.q(t), note: D.n, card: cards.define },
  L: { marks: 2, command: L, ask: t => `${L} ${t}`, note: 'One mark for each, up to 2. Other correct answers are accepted.' },
  X: { marks: X.m, command: X.c, ask: t => `${X.c} ${t}`, note: X.n, card: cards.give },
  C: { marks: 2, command: 'Calculate', ask: t => t, note: 'Show your working: a correct method earns marks even when the final answer is wrong.' },
  A: { marks: 6, command: 'Analyse', ask: (c, t) => `${c}\n${CTX}\nAnalyse ${A.two ? t.replace(/^the /, 'two ') : t}`, ...(A.note ? { note: A.note } : { level: 'A' }) },
  T: { marks: 6, command: T, ask: t => `${T} ${A.two ? t.replace(/^the /, 'two ') : t}`, ...(A.note ? { note: A.note } : { level: 'A' }) },
  S: { marks: S.m, command: S.c, ask: (c, who, a, b) => `${c}\n${who} is considering two options:\n• Option 1: ${a}\n• Option 2: ${b}\n${CTX}\n${S.q(who)}`, level: 'S' },
  E: { marks: E, command: 'Evaluate', ask: (c, t) => `${c}\n${CTX}\nEvaluate ${t}`, level: 'E' },
});
const two = '1 mark for the point and 1 for developing it.';
const subs = {
  ENT: 'Enterprise, goods and services, risk and reward', OWN: 'Sole traders, partnerships, companies, liability', AIM: 'Survival, profit, growth, conflicts of interest',
  PLN: 'The business plan, choosing where to locate', GRO: 'Organic growth, mergers, takeovers', TEC: 'E-commerce, social media, digital payment',
  ETH: 'Fair treatment, sustainability, trade-offs with profit', ECO: 'Interest rates, unemployment, incomes', GLO: 'Imports, exports, exchange rates, multinationals',
  LAW: 'Employment law, consumer law, health and safety', MKT: 'Customer needs, segments, rivals', RES: 'Surveys, focus groups, secondary data',
  PRD: 'Design, life cycle, pricing methods', PRM: 'Advertising, sales promotion, channels', PRC: 'Job, batch and flow, stock, procurement',
  QUA: 'Quality control and assurance, the sales process', FIN: 'Internal and external, short and long term', REV: 'Fixed and variable costs, break-even charts',
  CSH: 'Inflows, outflows, forecasts, solving problems', PER: 'Gross and net profit, margins, rate of return', ORG: 'Tall and flat, communication, ways of working',
  REC: 'Internal and external, documents, selection', TRM: 'Induction, on and off the job, pay and praise',
};
const p1 = 'Paper 1', p2 = 'Paper 2', both = 'Papers 1 and 2';
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Business Studies', level: 'gcse', levelName: 'GCSE', colours: ['#2563eb', '#1e40af', '#1e3a5f', '#dbeafe', '#eff6ff'], subs,
  diagrams: { ...require('../business-alevel-shared/diagrams.js'), ...require('./diagrams.js') },
  courses: {
    a: { board: 'AQA', code: '8132',
      rows: make({ D: { m: 2, c: 'Explain', q: t => `Explain what is meant by ${t}.`, n: '1 mark for a basic definition and 2 for a full one, or a basic one with an example.' }, X: { m: 2, c: 'Explain', n: two }, L: 'State', A: {}, T: 'Analyse',
        S: { m: 9, c: 'Recommend', q: w => `Recommend which option ${w} should choose. Give reasons for your advice.` }, E: 12 }),
      levels: { A: levels(['5 to 6', '3 to 4', '1 to 2'], analyse), S: levels(['7 to 9', '4 to 6', '1 to 3'], judge), E: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], judge4) },
      call: { X: '2-mark "explain" question', A: '6-mark "analyse" question', S: '9-mark "recommend" question', E: '12-mark "evaluate" question' },
      topics: {
        '3.1.1': ['ENT', 'Enterprise and the Purpose of Business', `${both} (spec section 3.1.1)`], '3.1.2': ['OWN', 'Business Ownership', `${both} (spec section 3.1.2)`],
        '3.1.3': ['AIM', 'Aims, Objectives and Stakeholders', `${both} (spec sections 3.1.3 and 3.1.4)`], '3.1.5': ['PLN', 'Location and Business Planning', `${both} (spec sections 3.1.5 and 3.1.6)`],
        '3.1.7': ['GRO', 'Expanding a Business', `${both} (spec section 3.1.7)`, 'Organic growth, takeovers, economies of scale'],
        '3.2.1': ['TEC', 'Technology', `${both} (spec section 3.2.1)`], '3.2.2': ['ETH', 'Ethics and the Environment', `${both} (spec section 3.2.2)`], '3.2.3': ['ECO', 'The Economic Climate', `${both} (spec section 3.2.3)`],
        '3.2.4': ['GLO', 'Globalisation', `${both} (spec section 3.2.4)`], '3.2.5': ['LAW', 'Legislation', `${both} (spec section 3.2.5)`], '3.2.6': ['MKT', 'Customers, Segments and Competition', `${both} (spec sections 3.2.6, 3.5.1 and 3.5.2)`],
        '3.3.1': ['PRC', 'Production and Procurement', `${p1} (spec sections 3.3.1 and 3.3.2)`], '3.3.3': ['QUA', 'Quality and Customer Service', `${p1} (spec sections 3.3.3 and 3.3.4)`, 'TQM, inspection, good service, sales process'],
        '3.4.1': ['ORG', 'Organisational Structures', `${p1} (spec section 3.4.1)`, 'Tall and flat, span of control, delegation'], '3.4.2': ['REC', 'Recruitment and Selection', `${p1} (spec section 3.4.2)`], '3.4.3': ['TRM', 'Motivation and Training', `${p1} (spec sections 3.4.3 and 3.4.4)`],
        '3.5.3': ['RES', 'Market Research', `${p2} (spec section 3.5.3)`], '3.5.4A': ['PRD', 'Marketing Mix: Product and Price', `${p2} (spec section 3.5.4)`, 'Life cycle, Boston Matrix, pricing methods'], '3.5.4B': ['PRM', 'Marketing Mix: Promotion and Place', `${p2} (spec section 3.5.4)`],
        '3.6.1': ['FIN', 'Sources of Finance', `${p2} (spec section 3.6.1)`], '3.6.2': ['CSH', 'Cash Flow', `${p2} (spec section 3.6.2)`], '3.6.3': ['REV', 'Costs, Revenue and Break-even', `${p2} (spec section 3.6.3)`], '3.6.4': ['PER', 'Financial Performance', `${p2} (spec sections 3.6.3 and 3.6.4)`, 'Statements, margins, average rate of return'] } },
    p: { board: 'Edexcel', code: '1BS0',
      rows: make({ D: { m: 1, c: 'Define', q: t => `Define the term ‘${t.replace(/^(a|an|the) /, '')}’.`, n: 'One mark for any clear, correct definition.' }, X: { m: 3, c: 'Explain', n: '1 mark for the point and up to 2 more for linked development of the same point.' }, L: 'Give', A: {}, T: 'Discuss',
        S: { m: 9, c: 'Justify', q: w => `Justify which one of these two options ${w} should choose.` }, E: 12 }),
      levels: { A: levels(['5 to 6', '3 to 4', '1 to 2'], analyse), S: levels(['7 to 9', '4 to 6', '1 to 3'], judge), E: levels(['9 to 12', '5 to 8', '1 to 4'], judge) },
      call: { X: '3-mark "explain" question', A: '6-mark "analyse" or "discuss" question', S: '9-mark "justify" question', E: '12-mark "evaluate" question' },
      topics: {
        '1.1': ['ENT', 'Enterprise and Entrepreneurship', `${p1} (spec section 1.1)`], '1.2.1': ['MKT', 'Customer Needs, Segmentation and Competition', `${p1} (spec sections 1.2.1, 1.2.3 and 1.2.4)`, 'Needs, market maps, comparing competitors'], '1.2.2': ['RES', 'Market Research', `${p1} (spec section 1.2.2)`],
        '1.3.1': ['AIM', 'Aims, Objectives and Stakeholders', `${both} (spec sections 1.3.1, 1.5.1 and 2.1.2)`], '1.3.2': ['REV', 'Revenue, Costs, Profit and Break-even', `${p1} (spec section 1.3.2)`], '1.3.3': ['CSH', 'Cash and Cash Flow', `${p1} (spec section 1.3.3)`], '1.3.4': ['FIN', 'Sources of Finance', `${both} (spec sections 1.3.4 and 2.1.1)`],
        '1.4.1': ['OWN', 'Business Ownership and Franchising', `${both} (spec sections 1.4.1 and 2.1.1)`], '1.4.2': ['PLN', 'Location and Business Plans', `${p1} (spec sections 1.4.2 and 1.4.4)`],
        '1.5.2': ['TEC', 'Technology and Business', `${p1} (spec sections 1.5.2 and 1.5.5)`], '1.5.3': ['LAW', 'Legislation and Business', `${p1} (spec sections 1.5.3 and 1.5.5)`], '1.5.4': ['ECO', 'The Economy and Business', `${p1} (spec sections 1.5.4 and 1.5.5)`, 'Interest, inflation, tax, exchange rates'],
        '2.1.1': ['GRO', 'Business Growth', `${p2} (spec section 2.1.1)`], '2.1.3': ['GLO', 'Business and Globalisation', `${p2} (spec section 2.1.3), with exchange rates from Paper 1`, 'Imports, tariffs, trade blocs, multinationals'], '2.1.4': ['ETH', 'Ethics and the Environment', `${p2} (spec section 2.1.4)`, 'Trade-offs with profit, pressure groups'],
        '2.2.1': ['PRD', 'Product and Price', `${p2} (spec sections 2.2.1 and 2.2.2)`, 'Design mix, life cycle, pricing strategies'], '2.2.3': ['PRM', 'Promotion, Place and the Marketing Mix', `${both} (spec sections 1.4.3, 2.2.3, 2.2.4 and 2.2.5)`],
        '2.3.1': ['PRC', 'Operations and Working with Suppliers', `${p2} (spec sections 2.3.1 and 2.3.2)`, 'Job, batch and flow, stock graphs, JIT'], '2.3.3': ['QUA', 'Managing Quality and the Sales Process', `${p2} (spec sections 2.3.3 and 2.3.4)`],
        '2.4.1': ['PER', 'Business Calculations and Performance', `${p2} (spec sections 2.4.1 and 2.4.2)`], '2.5.1': ['ORG', 'Organisational Structures', `${p2} (spec section 2.5.1)`], '2.5.2': ['REC', 'Effective Recruitment', `${p2} (spec section 2.5.2)`, 'Job roles, documents, internal and external'], '2.5.3': ['TRM', 'Training, Development and Motivation', `${p2} (spec sections 2.5.3 and 2.5.4)`] } },
    o: { board: 'OCR', code: 'J204',
      rows: make({ D: { m: 2, c: 'Explain', q: t => `Explain what is meant by ${t}.`, n: '1 mark for a basic definition and 2 for a full one, or a basic one with an example.' }, X: { m: 2, c: 'Explain', n: two }, L: 'State', A: { two: true, note: 'For each of the two: 1 mark for a correct point, 1 for applying it to the business and 1 for analysing its effect. Total 6.' }, T: 'Analyse',
        S: { m: 9, c: 'Evaluate', q: w => `Evaluate which option would be better for ${w}.` }, E: 9 }),
      levels: { S: levels(['7 to 9', '4 to 6', '1 to 3'], judge), E: levels(['7 to 9', '4 to 6', '1 to 3'], judge) },
      call: { X: '2-mark "explain" question', A: '3-mark or 6-mark "analyse" question', S: '9-mark "evaluate" question', E: '9-mark "evaluate" question' },
      topics: {
        '1.1': ['ENT', 'The Role of Business Enterprise', `${p1} (spec section 1.1)`], '1.2': ['PLN', 'Business Planning and Location', `${p1} (spec section 1.2) and ${p2} (4.5)`], '1.3': ['OWN', 'Business Ownership', `${p1} (spec section 1.3)`], '1.4': ['AIM', 'Aims, Objectives and Stakeholders', `${p1} (spec sections 1.4 and 1.5)`], '1.6': ['GRO', 'Business Growth', `${p1} (spec section 1.6)`],
        '2.1': ['MKT', 'Customers and Market Segmentation', `${p1} (spec sections 2.1 and 2.3)`, 'The role of marketing, segments, rivals'], '2.2': ['RES', 'Market Research', `${p1} (spec section 2.2)`], '2.4A': ['PRD', 'Marketing Mix: Product and Price', `${p1} (spec section 2.4)`], '2.4B': ['PRM', 'Marketing Mix: Promotion and Place', `${p1} (spec section 2.4)`],
        '3.2': ['ORG', 'Structures, Communication and Ways of Working', `${p1} (spec sections 3.1 to 3.3)`], '3.4': ['REC', 'Recruitment and Selection', `${p1} (spec section 3.4)`], '3.5': ['TRM', 'Motivation, Retention and Training', `${p1} (spec sections 3.5 and 3.6)`], '3.7': ['LAW', 'Employment and Consumer Law', `${p1} (spec section 3.7) and ${p2} (4.4)`, 'Discrimination, contracts, consumer rights'],
        '4.1': ['PRC', 'Production and Working with Suppliers', `${p2} (spec sections 4.1 and 4.6)`, 'Job, batch, flow, procurement, logistics'], '4.2': ['QUA', 'Quality, Sales and Customer Service', `${p2} (spec sections 4.2 and 4.3)`], '4.3': ['TEC', 'Digital Technology and E-commerce', `${p1} (spec section 3.3) and ${p2} (4.1 and 4.3)`],
        '5.2': ['FIN', 'Sources of Finance', `${p2} (spec sections 5.1 and 5.2)`], '5.3': ['REV', 'Revenue, Costs and Break-even', `${p2} (spec sections 5.3 and 5.4)`], '5.4': ['PER', 'Profitability and Performance', `${p2} (spec sections 5.3 and 7)`, 'Margins, rate of return, linked functions'], '5.5': ['CSH', 'Cash and Cash Flow', `${p2} (spec section 5.5)`],
        '6.1': ['ETH', 'Ethical and Environmental Considerations', `${p2} (spec section 6.1)`], '6.2': ['ECO', 'The Economic Climate', `${p2} (spec section 6.2)`, 'Consumer incomes, unemployment'], '6.3': ['GLO', 'Globalisation', `${p2} (spec section 6.3)`, 'Multinationals, location, branding'] } },
    e: { board: 'Eduqas', code: 'C510',
      rows: make({ D: { m: 2, c: 'Describe', q: t => `Describe what is meant by ${t}.`, n: '1 mark for a basic definition and 2 for a full one, or a basic one with an example.' }, X: { m: 2, c: 'Describe', n: two }, L: 'Identify', A: {}, T: 'Analyse',
        S: { m: 8, c: 'Advise', q: w => `Advise ${w} on which option to choose. Give reasons.` }, E: 10 }),
      levels: { A: levels(['5 to 6', '3 to 4', '1 to 2'], analyse), S: levels(['6 to 8', '3 to 5', '1 to 2'], judge), E: levels(['8 to 10', '4 to 7', '1 to 3'], judge) },
      call: { X: '2-mark "describe" question', A: '6-mark "analyse" question', S: '8-mark "advise" question', E: '10-mark "evaluate" question' },
      topics: Object.fromEntries(Object.entries({
        1.1: ['ENT', 'Business Activity and Enterprise'], 1.2: ['PLN', 'Business Planning and Location'], 1.3: ['AIM', 'Aims, Objectives and Stakeholders'], 1.4: ['OWN', 'Business Ownership'], 1.5: ['GRO', 'Business Growth'],
        2.1: ['TEC', 'Technological Influence'], 2.2: ['ETH', 'Ethical and Environmental Influence'], 2.3: ['ECO', 'Economic Influence'], 2.4: ['GLO', 'The Impact of Globalisation'], 2.5: ['LAW', 'The Impact of Legislation'],
        3.1: ['PRC', 'Production and the Supply Chain'], 3.2: ['QUA', 'Quality and the Sales Process'], 4.1: ['FIN', 'Sources of Finance'], 4.2: ['REV', 'Revenue, Costs and Break-even'], 4.3: ['PER', 'Profit and Financial Performance'], 4.4: ['CSH', 'Cash Flow'],
        5.1: ['MKT', 'Customers and Segmentation'], 5.2: ['RES', 'Market Research'], 5.3: ['PRD', 'Marketing Mix: Product and Price'], 5.4: ['PRM', 'Marketing Mix: Promotion and Place'],
        6.1: ['REC', 'Recruitment'], 6.2: ['TRM', 'Training and Motivation'], 6.3: ['ORG', 'Organisational Structures'],
      }).map(([id, t]) => [id, [...t, `Components 1 and 2 (${['', 'Business activity', 'Influences on business', 'Business operations', 'Finance', 'Marketing', 'Human resources'][id[0]]})`]])) },
  },
});
