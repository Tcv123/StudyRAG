/* GCSE Physical Education, one source for four courses (see scripts/shared-course.js for the format).
     a = AQA 8582    p = Edexcel 1PE0    o = OCR J587    e = Eduqas C550
   Row codes, with " ~ " between the parts. S, X and C give one mark for each point in the row.
     D   a term
     S   rest of "State ..."
     X   rest of "Explain ..."
     C   a full question on data, a calculation or a diagram
     N   context ~ rest of "Analyse ..." (AQA, OCR and Eduqas 6 marks, Edexcel a 4-mark "explain")
     E   context ~ rest of "Evaluate ..." (AQA and Edexcel 9 marks, OCR 6, Eduqas 10) */
const { levels, cards } = require('../../shared-course.js');
const CTX = '(The example was written for this question.)';
const make = ({ N, E, D = 1 }) => ({
  D: { marks: D, command: D > 1 ? 'Describe' : 'Define', ask: t => `What is meant by ${t}?`, note: D > 1 ? 'One mark for the basic idea and one for a further detail or an example.' : 'The mark is for a clear definition in your own words.', card: cards.define },
  S: { marks: 'points', command: 'State', ask: t => `State ${t}` },
  X: { marks: 'points', command: 'Explain', ask: t => `Explain ${t}` },
  C: { marks: 'points', command: 'Use the data', ask: t => t },
  N: { marks: N, command: N === 4 ? 'Explain' : 'Analyse', ask: (c, t) => `${c}\n${CTX}\n${N === 4 ? 'Explain' : 'Analyse'} ${t}`, ...(N === 4 ? { note: 'One mark for each linked point that is applied to the example.' } : { level: 'N' }) },
  E: { marks: E, command: 'Evaluate', ask: (c, t) => `${c}\n${CTX}\nEvaluate ${t}`, level: 'E' },
});
const N = levels(['5 to 6', '3 to 4', '1 to 2'], ['detailed knowledge, applied to the example all the way through, with clear links between cause and effect.', 'mostly correct knowledge, with some links to the example.', 'basic points with little or no use of the example.']);
const top = ['accurate knowledge that is always applied to the example. Points for and against are developed and lead to a justified conclusion.', 'mostly accurate knowledge with some application. Both sides are mentioned, but not all points are developed.', 'a few simple points, mostly without application or a judgement.'];
const subs = {
  SKE: 'Bones, functions, types of bone', JNT: 'Synovial joints, ligaments, joint actions', MUS: 'Named muscles, pairs, contractions', CVS: 'Heart, blood vessels, cardiac output', RES: 'Air pathway, gas exchange, lung volumes',
  AER: 'Energy, lactic acid, oxygen debt, recovery', EFF: 'Immediate changes and long-term adaptations', LEV: 'Three classes of lever, planes and axes', COF: 'Health, fitness and the components', TST: 'Protocols, reasons, limits, normative data',
  PRI: 'Overload, FITT, thresholds, seasons', MET: 'Continuous, interval, circuit, weights and more', INJ: 'Warm-up, cool-down, avoiding injury', DAT: 'Tables, graphs, qualitative and quantitative', SKL: 'Skill continua and practice',
  GOA: 'SMART targets, mental rehearsal', GUI: 'Guidance, feedback, processing information', ARO: 'Inverted U, aggression, personality, motivation', ENG: 'Who takes part, barriers and strategies', COM: 'Media, sponsorship, golden triangle',
  ETH: 'Sportsmanship, gamesmanship, banned drugs', HEA: 'Physical, mental, social benefits, inactivity', DIE: 'Balanced diet, energy balance, hydration',
};
const T = {
  SKE: 'The Skeletal System', JNT: 'Joints and Movement', MUS: 'The Muscular System', CVS: 'The Heart and Circulation', RES: 'The Respiratory System', AER: 'Aerobic and Anaerobic Exercise', EFF: 'Effects of Exercise on the Body',
  LEV: 'Levers, Planes and Axes', COF: 'Health, Fitness and Components of Fitness', TST: 'Fitness Testing', PRI: 'Principles of Training', MET: 'Training Methods', INJ: 'Warming Up, Cooling Down and Preventing Injury', DAT: 'Using Data',
  SKL: 'Skill and Skill Classification', GOA: 'Goal Setting and Mental Preparation', GUI: 'Guidance, Feedback and Information Processing', ARO: 'Arousal, Aggression, Personality and Motivation', ENG: 'Participation in Sport',
  COM: 'Commercialisation, Media and Technology', ETH: 'Conduct, Ethics and Drugs in Sport', HEA: 'Health and Well-being', DIE: 'Diet, Energy and Hydration',
};
const list = (paper, n, units) => units.split(' ').map((u, i) => [`${n}.${i + 1}`, [u, T[u], paper]]);
const topics = (...l) => Object.fromEntries(l.flat());
const call = (n, e) => ({ S: '"state" question', X: '"explain" question', C: 'question on data', N: `${n}-mark "${n === 4 ? 'explain' : 'analyse'}" question`, E: `${e}-mark "evaluate" question` });
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Physical Education', level: 'gcse', levelName: 'GCSE', colours: ['#15803d', '#166534', '#14532d', '#dcfce7', '#f0fdf4'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '8582', rows: make({ N: 6, E: 9 }), levels: { N, E: levels(['7 to 9', '4 to 6', '1 to 3'], top) }, call: call(6, 9),
      topics: topics(list('Paper 1: Applied anatomy and physiology', 1, 'SKE JNT MUS CVS RES AER EFF'), list('Paper 1: Movement analysis', 2, 'LEV'), list('Paper 1: Physical training', 3, 'COF TST PRI MET INJ'), list('Papers 1 and 2: Use of data', 4, 'DAT'),
        list('Paper 2: Sports psychology', 5, 'SKL GOA GUI ARO'), list('Paper 2: Socio-cultural influences', 6, 'ENG COM ETH'), list('Paper 2: Health, fitness and well-being', 7, 'HEA DIE')) },
    p: { board: 'Edexcel', code: '1PE0', rows: make({ N: 4, E: 9 }), levels: { E: levels(['7 to 9', '4 to 6', '1 to 3'], top) }, call: call(4, 9),
      topics: topics(list('Component 1: Applied anatomy and physiology', 1, 'SKE JNT MUS CVS RES AER EFF'), list('Component 1: Movement analysis', 2, 'LEV'), list('Component 1: Physical training', 3, 'COF TST PRI MET INJ'), list('Components 1 and 2: Use of data', 4, 'DAT'),
        list('Component 2: Health, fitness and well-being', 5, 'HEA DIE'), list('Component 2: Sport psychology', 6, 'SKL GOA GUI'), list('Component 2: Socio-cultural influences', 7, 'ENG COM ETH')) },
    o: { board: 'OCR', code: 'J587', rows: make({ N: 6, E: 6 }), levels: { N, E: levels(['5 to 6', '3 to 4', '1 to 2'], top) }, call: call(6, 6),
      topics: topics(list('Component 01: Applied anatomy and physiology', 1, 'SKE JNT MUS LEV CVS RES AER EFF'), list('Component 01: Physical training', 2, 'COF TST PRI MET INJ'), list('Component 02: Socio-cultural influences', 3, 'ENG COM ETH'),
        list('Component 02: Sports psychology', 4, 'SKL GOA GUI'), list('Component 02: Health, fitness and well-being', 5, 'HEA DIE'), list('Both components: Use of data', 6, 'DAT')) },
    e: { board: 'Eduqas', code: 'C550', rows: make({ N: 6, E: 10, D: 2 }), levels: { N, E: levels(['8 to 10', '4 to 7', '1 to 3'], top) }, call: call(6, 10),
      topics: topics(list('Component 1: Health, training and exercise', 1, 'HEA DIE COF TST PRI MET INJ'), list('Component 1: Exercise physiology', 2, 'SKE JNT MUS CVS RES AER EFF'), list('Component 1: Movement analysis', 3, 'LEV'),
        list('Component 1: Psychology of sport and physical activity', 4, 'SKL GOA GUI'), list('Component 1: Socio-cultural issues', 5, 'ENG COM ETH'), list('Component 1: Use of data', 6, 'DAT')) },
  },
});
