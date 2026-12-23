/* Eduqas A-level Sociology (A200). Ids: 1.1 and 1.2 are Component 1 Section A;
   FH and YC are the Section B options; ED, ME and RE the Section C options;
   2.1 to 2.3 are Component 2; 3.1 and 3.2 are Component 3 Section A; CD, HD, PO
   and WS are the Section B options.
   Question styles and mark splits follow Eduqas's 2022 and 2023 mark schemes; the
   level descriptors are in our own words. Items were written for this site.
     K6   "Explain the meaning of ..." (5)      Q5  "Give one reason why ..." (5)
     W12  Item ~ explain rest (15)              M20 rest of "strengths and weaknesses of ..." (20)
     D30  a research brief (30)                 X10 "... explain reasons for/ways in which ..." (15 or 20)
     Y20  rest of "Explain why some sociologists argue that ..." (20)
     I20  rest of "Identify two ... and illustrate" (20)
     V40  "Evaluate ..." (35 or 40)             D40 rest of "Discuss whether ..." (35 or 40)
   Rows reused from the AQA and OCR courses are turned into the Eduqas style for
   the part of the exam that the topic belongs to. */
const split = { A5: ['AO1 3, AO2 2', ['a full definition, with developed examples or use of the item.', 'a clear definition with one simple example.', 'a basic or partial definition.'], ['4 to 5', '2 to 3', '1']],
  B5: ['AO1 2, AO2 3', ['one clear reason, explained and tied closely to the item.', 'one reason with some explanation or link to the item.', 'a reason that is only stated.'], ['4 to 5', '2 to 3', '1']] };
const explain = ['detailed, accurate knowledge with a range of evidence, all applied clearly to the question.', 'good knowledge with some evidence. Most of it is applied.', 'basic knowledge with little evidence, or only partly about the question.', 'one or two simple points.'];
const judge = ['wide, detailed knowledge and evidence applied throughout, with developed evaluation that leads to a judgement.', 'good knowledge, mostly applied, with some developed evaluation.', 'basic knowledge, partly applied. Evaluation is thin or only listed.', 'very limited knowledge, with little or no evaluation.'];
const design = ['every stage is outlined and justified for this brief, and problems are linked to the quality of the data.', 'most stages are outlined and justified, with some links to the quality of the data.', 'some stages are covered, but the reasons are general.', 'one or two simple ideas for a study.'];
const bands = { 15: ['13 to 15', '9 to 12', '4 to 8', '1 to 3'], 20: ['16 to 20', '11 to 15', '6 to 10', '1 to 5'], 30: ['24 to 30', '16 to 23', '8 to 15', '1 to 7'], 35: ['28 to 35', '19 to 27', '10 to 18', '1 to 9'], 40: ['31 to 40', '21 to 30', '11 to 20', '1 to 10'] };
const make = (n, tops, ao) => tops.map((t, i) => `Band ${4 - i} (${bands[n][i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${ao}`;
const short = ([ao, tops, m]) => tops.map((t, i) => `Band ${3 - i} (${m[i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${ao}.`;
const levels = {
  A5: short(split.A5), B5: short(split.B5),
  E15: make(15, explain, 'AO1 9, AO2 6. Evaluation is not needed.'),
  V35: make(35, judge, 'AO1 12, AO2 11, AO3 12. A third of the marks are for evaluation.'),
  P35: make(35, judge, 'AO1 12, AO2 11, AO3 12. Section A has no essay, but this idea can be used in the essays in Sections B and C.'),
  M20: make(20, explain, 'AO1 14, AO2 6. Cover several strengths and several weaknesses, and use at least two real studies.'),
  D30: make(30, design, 'AO1 8 for the design, AO2 10 for reasons, AO3 12 for problems and their effect on the data.'),
  I20: make(20, explain, 'AO1 14, AO2 6. Evaluation is not needed.'),
  E20: make(20, explain, 'AO1 12, AO2 8. Evaluation is not needed.'),
  V40: make(40, judge, 'AO1 14, AO2 14, AO3 12. Reach a clear conclusion.'),
};
const zone = id => (/^1/.test(id) ? 'a' : /^(FH|YC|ED|ME|RE)/.test(id) ? 'b' : /^2/.test(id) ? 'm' : /^3/.test(id) ? 'i' : 'c');
const cap = s => s[0].toUpperCase() + s.slice(1);
const withItem = (t, stem) => { const [a, b] = t.split(' ~ '); return b ? `Item: ${a}\n(The item was written for this question.)\n${stem(b)}` : stem(t); };
const item = s => s.replace(/Source A/g, 'the item').replace(/\bThe source\b/g, 'The item').replace(/\bthe source\b/g, 'the item').replace(/(^|; )Source: ?/g, '$1Item: ').replace(/(^|; )Source (?=[a-z])/g, '$1Item ');
const noQuote = s => s.replace(/; [^;]*Item [AB][^;]*/g, '');
const STAGES = 'You should outline and justify each stage of your research design, identify any problems you may face, and consider how they may affect the quality of the data. Refer to: how you will define and measure the key terms; the sample; the method; ethical issues; and practical issues.';
function turn(c, id) {
  let [code, text, points] = c;
  const z = zone(id);
  if (/^O[46]$/.test(code)) {
    const three = code === 'O6';
    return [code[1], 'Outline', `Outline ${three ? 'three' : 'two'} ${text}`, `${points}; Total ${code[1]}; This is a recall check: the real paper asks longer questions`, ''];
  }
  points = item(points);
  if (code === 'S4') return ['4', 'Summarise', withItem(text, b => `Summarise two conclusions that could be drawn about ${b}`), `${points}; Total 4; This is a data skills check: the real paper asks longer questions`, ''];
  const out = (marks, command, q, level) => [String(marks), command, q, points, level];
  if (code === 'K6') return out(5, 'Explain', `Explain, using examples, the meaning of ${text}`, 'A5');
  if (code === 'Q5') return out(5, 'Give', withItem(text, b => `Using the item and sociological knowledge, give one reason ${b}`), 'B5');
  if (/^S(6|10)$/.test(code)) return out(5, 'Explain', withItem(text, b => `With reference to the item, explain one of the ${b}`), 'B5');
  if (code === 'W12') return out(15, 'Explain', withItem(text, b => `Using material from the item and sociological knowledge, explain ${b}`), 'E15');
  if (code === 'M25' || code === 'M20') return out(20, 'Explain', withItem(text, b => (/^the view/.test(b) ? `Using sociological knowledge, explain arguments for and against ${b}` : `Using ${/ ~ /.test(text) ? 'the item and ' : ''}sociological knowledge, explain the strengths and weaknesses of ${b}`)), 'M20');
  if (code === 'D30') return out(30, 'Design', `You have been asked to design a research project to ${text}\n${STAGES}`, 'D30');
  if (code === 'I20') return out(20, 'Identify', `Identify two ${text} Illustrate your answer with sociological evidence.`, 'I20');
  if (code === 'Y20') return out(20, 'Explain', `Using sociological evidence and examples, explain why some sociologists argue that ${text}`, 'E20');
  const essay = z === 'c' || z === 'i' ? ['40', 'V40'] : z === 'a' ? ['35', 'P35'] : ['35', 'V35'];
  if (code === 'D40') return out(essay[0], 'Discuss', `Discuss whether ${text}`, essay[1]);
  if (/^(V20|E30|V40|B20|E16|F24|A20|F40|G16)$/.test(code)) {
    if (/^(V20|E30)$/.test(code)) { text = text.split(' ~ ')[1]; points = noQuote(points); }
    if (z === 'm') return out(20, 'Explain', `Using sociological knowledge, explain arguments for and against ${text}`, 'M20');
    return out(essay[0], 'Evaluate', `Evaluate ${text}`, essay[1]);
  }
  const long = z === 'c' ? ['20', 'E20'] : z === 'i' ? ['20', 'I20'] : z === 'm' ? ['20', 'M20'] : ['15', 'E15'];
  if (code === 'N10') return out(long[0], 'Explain', `Using sociological evidence and examples, answer this question: in what ways ${text}`, long[1]);
  if (code === 'L20') return out(long[0], 'Explain', `Using sociological evidence and examples, explain ways in which ${text}`, long[1]);
  if (code === 'T10') { text = text.split(' ~ ')[1] || text; points = noQuote(points); }
  if (/^(X10|D12|T10)$/.test(code)) return out(long[0], 'Explain', `Using sociological evidence and examples, explain ${text}`, long[1]);
  throw new Error(`${id}: no style ${code}`);
}
module.exports = {
  practice(c, id) { if (c.length !== 3) return c; const [m, cmd, q, p, l] = turn(c, id); return [m, cmd, q, l ? `${p} @@ ${l}` : p]; },
  written(c, id) { if (c.length !== 3) return c; const [m, , q, p, l] = turn(c, id); return [m, q, l ? p : c[2], l || `1 mark for identifying each one and 1 more for explaining it. Total ${m}.`]; },
  // Shared notes keep their facts, but not the other board's marks or worked answers.
  fix: s => (/^## /.test(s) ? s.split('\n').filter(l => !/^- Can you say how the marks/.test(l) && !/^= /.test(l) && !/^\*\*(Worked example|Planning)/.test(l) && !(/^! /.test(l) && /mark|Source|Item|source question/.test(l)) && !/^\*.*\(\d+ marks\)/.test(l)).join('\n').replace(/\n{3,}/g, '\n\n') : s),
  levels, practiceCount: 20,
  subject: 'Sociology', board: 'Eduqas', level: 'alevel', levelName: 'A-level', code: 'A200',
  colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'],
  topics: {
    1.1: 'Culture and Socialisation', 1.2: 'Identity',
    'FH.1': 'Families: Diversity and Theories', 'FH.2': 'Families: Roles and Relationships',
    'YC.1': 'Youth Cultures and Subcultures', 'YC.2': 'Deviant Youth Subcultures',
    'ED.1': 'Education: Role in Society', 'ED.2': 'Education: Differences in Attainment', 'ED.3': 'Education: Policy',
    'ME.1': 'Media: Ownership, Control and News', 'ME.2': 'Media: Representations', 'ME.3': 'Media: Audiences and Effects',
    'RE.1': 'Religion: Role and Organisations', 'RE.2': 'Religion: Participation and Trends', 'RE.3': 'Religion: The Secularisation Debate',
    2.1: 'Research: Concepts, Theories and Sampling', 2.2: 'Research: Methods', 2.3: 'Research: Designing a Study',
    3.1: 'Patterns of Social Inequality', 3.2: 'Theories of Social Inequality',
    'CD.1': 'Crime: Definitions, Measurement and Patterns', 'CD.2': 'Crime: Explanations', 'CD.3': 'Crime: Reducing Crime',
    'HD.1': 'Health: Patterns and Explanations', 'HD.2': 'Health: Illness, Disability and Medicine',
    'PO.1': 'Politics: Voting and Participation', 'PO.2': 'Politics: Power, Parties and Movements',
    'WS.1': 'World Sociology: Inequality and Theories', 'WS.2': 'World Sociology: Trade, Aid and Change',
  },
  diagrams: { ...require('../sociology-aqa-alevel/diagrams.js'), ...require('../sociology-ocr-alevel/diagrams.js'), ...require('./diagrams.js') },
};
