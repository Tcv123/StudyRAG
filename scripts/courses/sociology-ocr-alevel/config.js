/* OCR A-level Sociology (H580). Ids: 1.1 and 1.2 are Component 1 Section A; FR,
   YS and MD are its three options; 2.1 to 2.4 are Component 2; 3.1 and 3.2 are
   Component 3 Section A; CD, ED and RB are its three options.
   Question styles and mark splits follow OCR's 2024 and 2025 mark schemes; the
   level descriptors are in our own words. Sources were written for this site.
     K6   concept                      "Explain, using examples, the concept of ..."
     W12  Source ~ explain rest        B20  rest of "Outline and briefly evaluate ..."
     D12  rest of "Outline two ..."    E16  "Explain and briefly evaluate ..."   F24 "Assess ..."
     S6 / S10  Source ~ explain two    M25  Source ~ rest of "explain and evaluate ..."
     L20  rest of "Outline ways in which ..."          F40  "Evaluate ..."
     G9   Source ~ explain rest        G10  Source ~ evaluate rest               G16 "Evaluate ..."
     N10  rest of "In what ways ..."   A20  "Assess ..."
   Rows reused from the AQA course (O4, O6, X10, V20, E30) are turned into the
   OCR style for the part of the exam that the topic belongs to. */
const bands = { 6: ['5 to 6', '3 to 4', '2', '1'], 9: ['8 to 9', '5 to 7', '3 to 4', '1 to 2'], 10: ['9 to 10', '6 to 8', '3 to 5', '1 to 2'], 12: ['10 to 12', '7 to 9', '4 to 6', '1 to 3'], 16: ['13 to 16', '9 to 12', '5 to 8', '1 to 4'], 20: ['16 to 20', '11 to 15', '6 to 10', '1 to 5'], 24: ['19 to 24', '13 to 18', '7 to 12', '1 to 6'], 25: ['20 to 25', '13 to 19', '7 to 12', '1 to 6'], 40: ['31 to 40', '21 to 30', '11 to 20', '1 to 10'] };
const explain = ['detailed, accurate knowledge with a range of ideas or evidence, all applied clearly to the question.', 'good knowledge, though less full or less well developed. Most of it is applied.', 'basic knowledge with little development, or only partly about the question.', 'one or two simple points.'];
const judge = ['wide, detailed knowledge applied throughout, with developed evaluation that leads to a judgement.', 'good knowledge, mostly applied, with some developed evaluation.', 'basic knowledge, partly applied. Evaluation is thin or only listed.', 'very limited knowledge, with little or no evaluation.'];
const make = (n, tops, ao) => tops.map((t, i) => `Level ${4 - i} (${bands[n][i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${ao}`;
const levels = {
  K6: 'AO1, 2 marks: a clear, developed definition (1 for a basic one).\nAO2, 4 marks: two examples (1 each), each explained (1 each).',
  W12: make(12, explain, 'AO1 4, AO2 8. Use the source as well as your own knowledge.'),
  B20: make(20, judge, 'AO1 8, AO2 8, AO3 4. Evaluation can be brief.'),
  D12: make(12, explain, 'AO1 8, AO2 4. Evaluation is not needed.'),
  E16: make(16, judge, 'AO1 8, AO2 4, AO3 4. Evaluation can be brief.'),
  F24: make(24, judge, 'AO1 8, AO2 8, AO3 8. Evaluation counts for a third of the marks.'),
  S4: 'For each conclusion: 1 mark for a correct pattern and 1 for figures from the source. Total 4.',
  S6: make(6, explain, 'AO1 2, AO2 4. Use the source in both points.'),
  S10: make(10, explain, 'AO2 4, AO3 6. Two clearly separate points, linked to the research.'),
  X10: make(10, explain, 'Two clearly separate points. Real papers ask this kind of question about a source.'),
  M25: make(25, judge, 'AO1 5, AO2 5, AO3 15. Most marks are for evaluation of the method.'),
  L20: make(20, explain, 'AO1 12, AO2 8. Give several ways. Evaluation is not needed.'),
  F40: make(40, judge, 'AO1 16, AO2 8, AO3 16. Reach a clear conclusion.'),
  G9: make(9, explain, 'AO1 5, AO2 4. Use the source as well as your own knowledge.'),
  G10: make(10, judge, 'AO1 4, AO2 2, AO3 4. Use the source as well as your own knowledge.'),
  G16: make(16, judge, 'AO1 4, AO2 4, AO3 8. Half of the marks are for evaluation.'),
  N10: make(10, explain, 'AO1 6, AO2 4. Evaluation is not needed.'),
  A20: make(20, judge, 'AO1 8, AO2 4, AO3 8.'),
};
const src = (t, stem) => { const [a, b] = t.split(' ~ '); if (!b) throw new Error(`no source: ${t}`); return `Source A: ${a}\n(The source was written for this question.)\n${stem(b)}`; };
const own = 'Source A and your wider sociological knowledge';
const style = {
  K6: ['Explain', t => `Explain, using examples, the concept of ${t}`],
  W12: ['Explain', t => src(t, b => `Using ${own}, explain ${b}`)],
  B20: ['Outline and briefly evaluate', t => `Outline and briefly evaluate ${t}`],
  D12: ['Outline', t => `Outline two ${t}`],
  E16: ['Explain and briefly evaluate', t => `Explain and briefly evaluate ${t}`],
  F24: ['Assess', t => `Assess ${t}`],
  S4: ['Summarise', t => src(t, b => `Summarise two conclusions that could be drawn about ${b}`)],
  S6: ['Explain', t => src(t, b => `With reference to Source A, explain two ${b}`)],
  S10: ['Explain', t => src(t, b => `With reference to Source A, explain two ${b}`)],
  X10: ['Explain', t => `Explain two ${t}`],
  M25: ['Explain and evaluate', t => (t.includes(' ~ ') ? src(t, b => `Using ${own}, explain and evaluate ${b}`) : `Explain and evaluate ${t}`)],
  L20: ['Outline', t => `Outline ways in which ${t}`],
  F40: ['Evaluate', t => `Evaluate ${t}`],
  G9: ['Explain', t => src(t, b => `With reference to ${own}, explain ${b}`)],
  G10: ['Evaluate', t => src(t, b => `With reference to ${own}, evaluate ${b}`)],
  G16: ['Evaluate', t => `Evaluate ${t}`],
  N10: ['Explain', t => `In what ways ${t}`],
  A20: ['Assess', t => `Assess ${t}`],
};
const zone = id => (/^1/.test(id) ? 0 : /^(FR|YS|MD)/.test(id) ? 1 : /^2\.[12]/.test(id) ? 2 : /^2/.test(id) ? 3 : /^3/.test(id) ? 4 : 5);
const two = ['X12', 'D12', 'X10', 'P10', 'P10', 'T10'];
const essay = [['B20', 'B20'], ['E16', 'F24'], ['M25', 'M25'], ['F40', 'F40'], ['G16', 'G16'], ['A20', 'F40']];
levels.X12 = levels.D12;
levels.P10 = make(10, explain, 'Two clearly separate points. This is practice for the longer questions.');
levels.T10 = levels.N10;
for (const k of ['X12', 'P10', 'T10']) style[k] = ['Explain', style.X10[1]];
const unquote = s => s.replace(/; [^;]*Item [AB][^;]*/g, '');
function practice(c, id) {
  let [code, text, points] = c;
  if (c.length !== 3) return c;
  if (/^O[46]$/.test(code)) {
    const three = code === 'O6';
    return [code[1], 'Outline', `Outline ${three ? 'three' : 'two'} ${text}`, `${points}; Total ${code[1]}; This is a recall check: the real paper asks longer questions`];
  }
  if (/^(V20|E30)$/.test(code)) { text = text.split(' ~ ')[1]; const e = essay[zone(id)]; code = e[[...text].reduce((n, ch) => n + ch.charCodeAt(0), 0) % 2]; points = unquote(points); }
  if (code === 'T10') throw new Error(`${id}: T10 rows need their item`);
  if (code === 'X10') code = two[zone(id)];
  if (!style[code]) throw new Error(`${id}: no style ${code}`);
  const [command, stem] = style[code];
  return [code.replace(/\D/g, ''), command, stem(text), `${points} @@ ${code}`];
}
function written(c, id) {
  if (c.length !== 3) return c;
  const [marks, , q, ms] = practice(c, id);
  const level = ms.split(' @@ ')[1];
  return [marks, q, c[2], level || `1 mark for identifying each one and 1 more for explaining it. Total ${marks}.`];
}
module.exports = {
  practice, written, levels, practiceCount: 20,
  subject: 'Sociology', board: 'OCR', level: 'alevel', levelName: 'A-level', code: 'H580',
  colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'],
  topics: {
    1.1: 'Culture and Socialisation', 1.2: 'Identity',
    'FR.1': 'Family Diversity', 'FR.2': 'Roles and Relationships in Families',
    'YS.1': 'Youth Cultures and Subcultures', 'YS.2': 'Deviant Youth Subcultures',
    'MD.1': 'Media Representations', 'MD.2': 'Media Effects',
    2.1: 'Theory, Concepts and the Research Process', 2.2: 'Research Methods',
    2.3: 'Patterns of Social Inequality', 2.4: 'Explanations of Social Inequality',
    3.1: 'Globalisation and Digital Communication', 3.2: 'The Impact of Digital Communication',
    'CD.1': 'Crime: Definitions, Measurement and Patterns', 'CD.2': 'Crime: Explanations', 'CD.3': 'Crime: Reducing Crime',
    'ED.1': 'Education: Role in Society', 'ED.2': 'Education: Differences in Achievement', 'ED.3': 'Education: Policy',
    'RB.1': 'Religion: Definitions and Role', 'RB.2': 'Religion: Patterns and Trends', 'RB.3': 'Religion: The Secularisation Debate',
  },
  diagrams: { ...require('../sociology-aqa-alevel/diagrams.js'), ...require('./diagrams.js') },
};
