/* A-level Business, one source for five courses. Each <UNIT>.txt and notes/<UNIT>.md here is
   shared; this file says which unit each course uses for each topic, and gives the board's own
   marks and wording. The level descriptors are in our own words.
     a = AQA 7132 (last exams summer 2027)    n = AQA 7138 (first exams 2028)
     o = OCR H431 (last exams summer 2027)    h = OCR H436 (first exams 2028)
     e = Eduqas A510
   A row, a notes line or a notes heading may start with [letters]: only those courses get it.
   Tagged rows are used first, then the untagged ones until the section is full.
   [!letters] means every course except those.
   Written and practice rows are "CODE | question | points":
     D   a term                                "What is meant by ...?"
     X   rest of "Explain two ..."             two points, each developed
     C3  a full calculation question           marks after the C, steps as points
     A   Context ~ rest of "Analyse ..."
     S   Context ~ rest of "Evaluate ..." (the board's middle-length judgement question)
     E   Context ~ rest of "Evaluate ..." (the board's longest question)
   In notes, <<A>>, <<S>> and <<E>> become the board's name for that question. */
const levels = (bands, tops) => tops.map((t, i) => `Level ${tops.length - i} (${bands[i]}${i ? '' : ' marks'}): ${t}`).join('\n');
const an3 = ['a complete chain of reasoning, with no missing steps, built on accurate knowledge and closely applied to the business.', 'some linked reasoning and some use of the context, but a step is missing or the point is general.', 'knowledge of the topic with little explanation or application.'];
const an2 = ['a developed chain of reasoning applied to this business.', 'a relevant point with limited development or context.'];
const ev = ['a well-supported judgement that answers the question for this business. Arguments on both sides are developed, applied and weighed.',
  'developed analysis in context and a judgement with some support, though it may be one-sided.',
  'some analysis and application. Any judgement is stated more than argued.',
  'a few relevant points with limited explanation and little context.',
  'one or two basic statements about the topic.'];
const four = ev.slice(0, 4);
const COURSES = {
  a: { board: 'AQA', boardKey: 'AQA 2027', code: '7132, exams in 2027', mark: { A: 9, S: 16, E: 25 }, say: { A: 'Analyse', S: 'Evaluate', E: 'Evaluate' },
    levels: { A: levels(['7 to 9', '4 to 6', '1 to 3'], an3), S: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], four), E: levels(['21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'], ev) },
    call: { A: '9-mark "analyse" question', S: '16-mark judgement question', E: '25-mark essay' },
    topics: {
      '3.1.1': ['ENT', 'What Is Business?', 'Papers 1, 2 and 3 (spec sections 3.1.1 and 3.1.3)'], '3.1.2': ['FORM', 'Business Forms and Stakeholders', 'Papers 1, 2 and 3 (spec sections 3.1.2 and 3.2.3)'],
      '3.2': ['DEC', 'Management, Leadership and Decision Making', 'Papers 1, 2 and 3 (spec sections 3.2.1 and 3.2.2)'],
      '3.3.1': ['DEM', 'Marketing Objectives and Demand', 'Papers 1, 2 and 3 (spec sections 3.3.1 and 3.3.2)'], '3.3.2': ['RES', 'Marketing Research and Data', 'Papers 1, 2 and 3 (spec section 3.3.2)'],
      '3.3.3': ['PROD', 'Segmentation, Targeting and Product', 'Papers 1, 2 and 3 (spec sections 3.3.3 and 3.3.4)'], '3.3.4': ['MIX', 'Price, Promotion and Place', 'Papers 1, 2 and 3 (spec section 3.3.4)'],
      '3.4.2': ['OPS', 'Efficiency, Capacity and Quality', 'Papers 1, 2 and 3 (spec sections 3.4.1 to 3.4.4)'], '3.4.5': ['SUP', 'Inventory and Supply Chains', 'Papers 1, 2 and 3 (spec section 3.4.5)'],
      '3.5.1': ['FIN', 'Finance, Costs and Break-even', 'Papers 1, 2 and 3 (spec sections 3.5.1 to 3.5.3)'], '3.5.2': ['CASH', 'Budgets, Cash Flow and Profit', 'Papers 1, 2 and 3 (spec sections 3.5.2 and 3.5.4)'],
      '3.6.1': ['HRP', 'Human Resource Planning and Structure', 'Papers 1, 2 and 3 (spec sections 3.6.1 to 3.6.3)'], '3.6.4': ['MOT', 'Motivation and Employee Relations', 'Papers 1, 2 and 3 (spec sections 3.6.4 and 3.6.5)'],
      '3.7.1': ['STR', 'Mission, SWOT and Strategic Direction', 'Papers 1, 2 and 3 (spec sections 3.7.1 and 3.8)'], '3.7.2': ['ACC', 'Financial Ratio Analysis', 'Papers 1, 2 and 3 (spec section 3.7.2)'],
      '3.7.3': ['CSR', 'Overall Performance and Social Responsibility', 'Papers 1, 2 and 3 (spec sections 3.7.3 and 3.7.6)'], '3.7.4': ['EXT', 'Political, Legal and Economic Change', 'Papers 1, 2 and 3 (spec sections 3.7.4 and 3.7.5)'],
      '3.7.6': ['TEC', 'Social, Technological and Competitive Change', 'Papers 1, 2 and 3 (spec sections 3.7.6, 3.7.7 and 3.9.4)'], '3.7.8': ['INV', 'Investment Appraisal', 'Papers 1, 2 and 3 (spec section 3.7.8)'],
      '3.9.1': ['GRO', 'Growth, Scale and Retrenchment', 'Papers 1, 2 and 3 (spec section 3.9.1)'], '3.9.2': ['PRJ', 'Innovation and Network Analysis', 'Papers 1, 2 and 3 (spec sections 3.9.2 and 3.10.3)'],
      '3.9.3': ['GLO', 'Globalisation and International Business', 'Papers 1, 2 and 3 (spec section 3.9.3)'], '3.10.1': ['CHA', 'Managing Change and Culture', 'Papers 1, 2 and 3 (spec sections 3.10.1 and 3.10.2)'],
      '3.10.3': ['RIS', 'Implementing Strategy and Why It Fails', 'Papers 1, 2 and 3 (spec sections 3.10.3 and 3.10.4)'] } },
  n: { board: 'AQA', boardKey: 'AQA', code: '7138, exams from 2028', mark: { A: 6, S: 9, E: 15 }, say: { A: 'Analyse', S: 'Assess', E: 'Evaluate' },
    short: 'This is a recall check. The A-level papers have no short questions like this, but the longer answers need the same knowledge.',
    levels: { A: levels(['5 to 6', '3 to 4', '1 to 2'], an3), S: levels(['7 to 9', '4 to 6', '1 to 3'], ev.slice(0, 3)), E: levels(['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], ev) },
    call: { A: '6-mark "analyse" question', S: '9-mark "assess" question', E: '15-mark "evaluate" question' },
    topics: {
      '3.1.1': ['ENT', 'Business and Objectives', 'Paper 1 (spec section 3.1.1)'], '3.1.2': ['FORM', 'Forms of Business and Stakeholders', 'Paper 1 (spec section 3.1.2)'],
      '3.1.3A': ['RES', 'Market Research', 'Paper 1 (spec section 3.1.3)'], '3.1.3B': ['DEM', 'Markets, Marketing Data and Demand', 'Paper 1 (spec section 3.1.3)'],
      '3.1.3C': ['PROD', 'Target Markets and Product', 'Paper 1 (spec section 3.1.3)'], '3.1.3D': ['MIX', 'Price, Place, Promotion and Digital Marketing', 'Paper 1 (spec section 3.1.3)'],
      '3.1.4A': ['FIN', 'Sources of Finance and Break-even', 'Paper 1 (spec section 3.1.4)'], '3.1.4B': ['CASH', 'Profit, Budgets and Cash Flow', 'Paper 1 (spec section 3.1.4)'],
      '3.1.4C': ['ACC', 'Financial Reporting and Ratios', 'Paper 1 (spec section 3.1.4)'],
      '3.2.1A': ['HRP', 'People: Planning, Structure and Leadership', 'Paper 2 (spec section 3.2.1)'], '3.2.1B': ['MOT', 'People: Motivation, Wellbeing and Relations', 'Paper 2 (spec section 3.2.1)'],
      '3.2.2A': ['OPS', 'Operations: Efficiency and Quality', 'Paper 2 (spec section 3.2.2)'], '3.2.2B': ['SUP', 'Operations: Inventory and Supply Chains', 'Paper 2 (spec section 3.2.2)'],
      '3.2.2C': ['PRJ', 'Operations: Innovation, Projects and Technology', 'Paper 2 (spec section 3.2.2)'],
      '3.3.1': ['CSR', 'Business and Society', 'Paper 3 (spec section 3.3.1)'], '3.3.2A': ['EXT', 'Political, Legal and Economic Environment', 'Paper 3 (spec section 3.3.2)'],
      '3.3.2B': ['TEC', 'Competition, Society and Technology', 'Paper 3 (spec section 3.3.2)'], '3.3.3A': ['STR', 'Strategy and Positioning', 'Paper 3 (spec section 3.3.3)'],
      '3.3.3B': ['INV', 'Strategic Investment Decisions', 'Paper 3 (spec section 3.3.3)'], '3.3.3C': ['GRO', 'Business Growth and Scale', 'Paper 3 (spec section 3.3.3), and scale from Paper 2'],
      '3.3.3D': ['GLO', 'Global Strategy', 'Paper 3 (spec section 3.3.3)'], '3.3.4A': ['CHA', 'Culture and Change', 'Papers 2 and 3 (spec sections 3.2.3 and 3.3.4)'],
      '3.3.4B': ['RIS', 'Risk, Uncertainty and Implementation', 'Paper 3 (spec sections 3.3.3 and 3.3.4)'] } },
  o: { board: 'OCR', boardKey: 'OCR 2027', code: 'H431, exams in 2027', mark: { A: 9, S: 15, E: 20 }, say: { A: 'Analyse', S: 'Evaluate', E: 'Evaluate' },
    levels: { A: levels(['7 to 9', '4 to 6', '1 to 3'], an3), S: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], four), E: levels(['16 to 20', '11 to 15', '6 to 10', '1 to 5'], four) },
    call: { A: '9-mark "analyse" question', S: '15-mark "evaluate" question', E: '20-mark question on Paper 3' }, all: 'Papers 1, 2 and 3 (all content can be tested on every paper)',
    topics: {
      '1.1': ['ENT', 'Enterprise, Aims and Business Plans'], '1.2': ['FORM', 'Business Ownership and Stakeholders'], '1.3': ['DEC', 'Decision Making, Management and Leadership'], '1.4': ['STR', 'Strategy and Strategic Choice'], '1.5': ['RIS', 'Risk, Uncertainty and Contingency'],
      '2.1': ['DEM', 'Markets, Demand and Supply'], '2.2': ['EXT', 'Political, Legal and Economic Factors'], '2.3': ['TEC', 'Social, Technological and Competitive Factors'], '2.4': ['CSR', 'Ethics, Environment and CSR'], '2.5': ['GLO', 'Globalisation and International Trade'],
      '3.1': ['RES', 'Market Research and Forecasting'], '3.2': ['PROD', 'Customers, Segmentation and Product'], '3.3': ['MIX', 'Price, Promotion, Place and Service'],
      '4.1': ['OPS', 'Production, Efficiency and Quality'], '4.2': ['SUP', 'Stock, Location and Logistics'], '4.3': ['PRJ', 'Innovation and Project Management'], '4.4': ['GRO', 'Growth and Economies of Scale'],
      '5.1': ['HRP', 'Workforce Planning and Organisation'], '5.2': ['MOT', 'Motivation and Employee Relations'],
      '6.1': ['FIN', 'Costs, Break-even and Sources of Finance'], '6.2': ['CASH', 'Budgets, Cash Flow and Working Capital'], '6.3': ['ACC', 'Financial Statements and Ratios'], '6.4': ['INV', 'Investment Appraisal'],
      '7.1': ['CHA', 'Change Management and Culture'] } },
  h: { board: 'OCR', boardKey: 'OCR', code: 'H436, exams from 2028', mark: { A: 8, S: 14, E: 14 }, say: { A: 'Analyse', S: 'Evaluate', E: 'Evaluate' },
    levels: { A: levels(['5 to 8', '1 to 4'], an2), S: levels(['11 to 14', '7 to 10', '4 to 6', '1 to 3'], four), E: levels(['11 to 14', '7 to 10', '4 to 6', '1 to 3'], four) },
    call: { A: '8-mark "analyse" question', S: '14-mark question', E: '14-mark question' },
    topics: {
      '1.1': ['ENT', 'Business Activity and Planning', 'Paper 1 (spec section 1.1), and business planning from Paper 3 (7.1)'], '1.2': ['FORM', 'Business Structure and Stakeholders', 'Paper 1 (spec sections 1.2 and 1.3)'], '1.4': ['GRO', 'Business Size, Growth and Scale', 'Paper 1 (spec sections 1.4 and 1.5)'],
      '2.2': ['RES', 'Market Research and Sales Forecasting', 'Paper 1 (spec sections 2.2, 2.5 and 2.7)'], '2.3': ['PROD', 'Targeting Customers and Product', 'Paper 1 (spec sections 1.6, 2.1, 2.3 and 2.4)'], '2.4': ['MIX', 'Price, Promotion and Place', 'Paper 1 (spec sections 2.4 and 2.6)'],
      '3.2': ['HRP', 'Organisation, Leadership and Recruitment', 'Paper 1 (spec sections 3.1, 3.2, 3.4 and 3.6 to 3.8)'], '3.3': ['MOT', 'Motivation and Employee Relations', 'Paper 1 (spec sections 3.3 and 3.5)'],
      '4.1': ['OPS', 'Productivity, Quality and Capacity', 'Paper 2 (spec sections 4.1 to 4.4)'], '4.5': ['SUP', 'Inventory and Logistics', 'Paper 2 (spec sections 4.5 to 4.7)'],
      '5.2': ['FIN', 'Costs, Break-even and Sources of Finance', 'Paper 2 (spec sections 5.1, 5.2 and 5.5)'], '5.3': ['CASH', 'Budgets, Cash Flow and Profit', 'Paper 2 (spec sections 5.2 to 5.4)'], '5.6': ['ACC', 'Financial Statements and Performance', 'Paper 2 (spec sections 5.6 and 5.7)'],
      '6.1': ['DEM', 'Markets, Demand and Supply', 'Paper 2 (spec section 6.1), with elasticity from Paper 1 (2.4)'], '6.2': ['GLO', 'The Global Market', 'Paper 2 (spec section 6.2)'], '6.3': ['EXT', 'Political and Economic Influences', 'Paper 2 (spec section 6.3), and the law from Paper 3 (7.7)'],
      '7.2': ['STR', 'Business Strategy', 'Paper 3 (spec section 7.2)'], '7.3': ['TEC', 'Competition, Society and Technology', 'Papers 2 and 3 (spec sections 6.3 and 7.2)'], '7.4': ['INV', 'Investment Decisions', 'Paper 3 (spec section 7.4)'], '7.5': ['RIS', 'Managing Risk and Implementing Strategy', 'Paper 3 (spec sections 7.3 and 7.5)'],
      '7.6': ['CHA', 'Change Management and Culture', 'Paper 3 (spec sections 7.3 and 7.6)'], '7.6B': ['PRJ', 'Innovation and Critical Path Analysis', 'Paper 3 (spec section 7.6), and innovation from Paper 1 (2.4)'], '7.7': ['CSR', 'Ethics, Environment and Sustainability', 'Paper 3 (spec section 7.7)'] } },
  e: { board: 'Eduqas', boardKey: 'Eduqas', code: 'A510', mark: { A: 8, S: 12, E: 20 }, say: { A: 'Analyse', S: 'Evaluate', E: 'Evaluate' },
    levels: { A: levels(['6 to 8', '3 to 5', '1 to 2'], an3), S: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], four), E: levels(['16 to 20', '11 to 15', '6 to 10', '1 to 5'], four) },
    call: { A: '8-mark "analyse" question', S: '12-mark "evaluate" question', E: '20-mark essay in Component 3' },
    topics: {
      '1.1': ['ENT', 'Enterprise and Business Plans', 'Component 1 (Enterprise, Business plans)'], '1.2': ['FORM', 'Business Structure and Stakeholders', 'Component 1 (Business structure)'], '1.3': ['DEM', 'Markets, Demand and Supply', 'Component 1 (Markets)'], '1.4': ['RES', 'Market Research and Sales Forecasting', 'Components 1 and 2 (Market research, Sales forecasting)'],
      '1.5': ['PROD', 'Marketing: Product and Segmentation', 'Component 1 (Markets, Marketing)'], '1.6': ['MIX', 'Marketing: Price, Promotion and Place', 'Component 1 (Marketing)'], '1.7': ['FIN', 'Finance, Costs and Break-even', 'Component 1 (Business finance, Revenue and costs)'], '1.8': ['CASH', 'Budgets, Cash Flow and Profit', 'Component 1 (Finance)'],
      '1.9': ['HRP', 'People: Recruitment and Organisation', 'Component 1 (People in organisations)'], '1.10': ['MOT', 'People: Motivation and Relations', 'Component 1 (People in organisations)'], '1.11': ['OPS', 'Operations: Productivity and Quality', 'Component 1 (Operations management)'], '1.12': ['SUP', 'Operations: Stock, Purchasing and Location', 'Component 1 (Operations management, Business location)'],
      '2.1': ['ACC', 'Analysing Performance', 'Component 2 (Financial and non-financial performance)'], '2.2': ['STR', 'Aims, Objectives and Strategy', 'Component 2 (Aims and objectives, Strategy)'], '2.3': ['GRO', 'Growth, Scale and Rationalisation', 'Components 1 and 2 (Economies of scale, Strategy)'], '2.4': ['DEC', 'Decision Trees and Leadership', 'Components 1 and 2 (Decision-making models, Management)'],
      '2.5': ['PRJ', 'Critical Path Analysis and Innovation', 'Components 1 and 2 (Decision-making models, R&D)'], '2.6': ['INV', 'Investment Appraisal', 'Component 2 (Investment appraisal)'],
      '3.1': ['CHA', 'Change', 'Component 3 (Change)'], '3.2': ['RIS', 'Risk Management', 'Component 3 (Risk management)'], '3.3': ['EXT', 'Political, Economic and Legal Factors', 'Component 3 (PEST factors, Legal factors)'], '3.4': ['TEC', 'Social, Technological and Competitive Factors', 'Components 2 and 3 (PEST factors, Five Forces)'], '3.5': ['CSR', 'Ethics and the Environment', 'Component 3 (Ethical and environmental factors)'], '3.6': ['GLO', 'Trade, Globalisation and the EU', 'Component 3 (International trade, Globalisation, the EU)'] } },
};
const TAG = /^\[(!?)([anohe]+)\] ?/;
module.exports = letter => {
  const C = COURSES[letter];
  const { fs, path } = { fs: require('fs'), path: require('path') };
  const has = s => { const m = String(s).match(TAG); return !m || m[2].includes(letter) !== !!m[1]; };
  const own = s => { const m = String(s).match(TAG); return m && !m[1]; };
  const strip = s => s.replace(TAG, '');
  const FULL = { green: 20, amber: 20, red: 10, 'w-green': 4, 'w-amber': 4, 'w-red': 2 };
  const source = (id, read) => {
    const src = read(path.join(__dirname, `${C.topics[id][0]}.txt`)), out = {};
    for (const [section, rows] of Object.entries(src)) {
      const mine = rows.filter(r => has(r[0]));
      const picked = mine.filter(r => own(r[0])).concat(mine.filter(r => !own(r[0]))).slice(0, FULL[section] || 999);
      out[section] = picked.map(r => Object.assign([strip(r[0]), ...r.slice(1)], { at: r.at }));
    }
    return out;
  };
  const row = c => {
    const [code, text, points] = c, k = code[0];
    if (c.length !== 3 || !/^([DXASE]|C\d+)$/.test(code)) throw new Error(`${c.at || ''} bad row: ${c.join(' | ')}`);
    const [ctx, ask] = text.split(' ~ ');
    if ('ASE'.includes(k) && !ask) throw new Error(`no "~" in: ${text}`);
    if (k === 'D') return ['2', 'Define', `What is meant by ${text}?`, points, 'Up to 2 marks: 1 for a basic definition and 2 for a full one, or a basic one with an example.'];
    if (k === 'X') return ['4', 'Explain', `Explain two ${text}`, points, 'For each of the two: 1 mark for the point and 1 more for developing it. Total 4.'];
    if (k === 'C') return [code.slice(1), 'Calculate', text, points, 'Show your working: correct steps earn marks even when the final answer is wrong.'];
    return [String(C.mark[k]), C.say[k], `${ctx}\n(The context was written for this question.)\n${C.say[k]} ${ask}`, points, k];
  };
  const names = Object.fromEntries(Object.entries(C.topics).map(([id, t]) => [id, t[1]]));
  return {
    subject: 'Business Studies', board: C.board, boardKey: C.boardKey, level: 'alevel', levelName: 'A-level', code: C.code,
    colours: ['#2563eb', '#1e40af', '#1e3a5f', '#dbeafe', '#eff6ff'], topics: names, practiceCount: 20, levels: C.levels, source,
    units: C.topics, paper: id => C.all || C.topics[id][2],
    written: c => { const r = row(c); return [r[0], r[2], r[3], r[4]]; },
    practice: c => { const r = row(c); return 'ASE'.includes(r[4]) ? [r[0], r[1], r[2], `${r[3]} @@ ${r[4]}`] : [r[0], r[1], r[2], `${r[3]}; ${r[4]}${C.short ? ` ${C.short}` : ''}`]; },
    noteSource: id => {
      const md = fs.readFileSync(path.join(__dirname, 'notes', `${C.topics[id][0]}.md`), 'utf8');
      const drop = [];   // a heading that this course does not get takes its whole section with it
      const kept = md.split('\n').filter(l => {
        const h = l.match(/^(#+) (.*)$/);
        if (h) { const d = h[1].length; while (drop.length && drop[drop.length - 1] >= d) drop.pop(); if (!has(h[2])) drop.push(d); }
        return !drop.length && has(l);
      }).map(l => strip(l).replace(/^(#+) (.*)$/, (_, a, b) => `${a} ${strip(b)}`).replace(/<<([ASE])>>/g, (_, k) => C.call[k]).replace(/\{([anohe]+)=([^}]*)\}/g, (_, k, t) => (k.includes(letter) ? t : '')));
      return `paper:\n${kept.join('\n')}`;
    },
    diagrams: require('./diagrams.js'),
  };
};
