/* A-level Physical Education, one source for four courses (see scripts/shared-course.js for the format).
     a = AQA 7582    p = Edexcel 9PE0    o = OCR H555    e = Eduqas A550
   Row codes, with " ~ " between the parts. D, S, X and C give one mark for each point in the row.
     D   a term
     S   rest of "Outline ..."
     X   rest of "Explain ..."
     C   a full question on data, a calculation or a graph
     N   context ~ rest of "Analyse ..." (8 marks, OCR 5)
     E   context ~ rest of "Evaluate ..." on physiology, training or biomechanics (15 marks, OCR 20)
     G   the same on skill, psychology or society (15 marks, OCR 10) */
const { levels, cards } = require('../../shared-course.js');
const CTX = '(The example was written for this question.)';
const make = ({ N, E, G }) => {
  const long = (marks, command, level) => ({ marks, command, ask: (c, t) => `${c}\n${CTX}\n${command} ${t}`, level });
  return {
    D: { marks: 'points', command: 'Define', ask: t => `What is meant by ${t}?`, card: cards.define },
    S: { marks: 'points', command: 'Outline', ask: t => `Outline ${t}` },
    X: { marks: 'points', command: 'Explain', ask: t => `Explain ${t}` },
    C: { marks: 'points', command: 'Use the data', ask: t => t },
    N: N === 5 ? { marks: 5, command: 'Analyse', ask: (c, t) => `${c}\n${CTX}\nAnalyse ${t}`, note: 'One mark for each developed point that is applied to the example, up to 5.' } : long(N, 'Analyse', 'N'),
    E: long(E, 'Evaluate', 'E'), G: long(G, 'Evaluate', 'G'),
  };
};
const know = ['accurate and detailed knowledge with the correct technical terms, applied to the example all the way through, with clear links between cause and effect.', 'mostly accurate knowledge with some technical terms and good application.', 'some correct points, but the links to the example are thin.', 'a few basic points with little or no application.'];
const top = ['comprehensive, accurate knowledge with precise technical terms. Theory is applied to practice throughout, arguments are weighed against each other and lead to a fully supported judgement.', 'detailed knowledge and good application. Analysis is clear, and there is a judgement with some support.', 'sound knowledge with some application and analysis. One side may be much stronger than the other.', 'some correct knowledge, mostly described, with limited analysis.', 'a few basic points with hardly any analysis or judgement.'];
const four = [top[0], top[1], top[2], top[3]], three = [top[0], top[1], top[3]], five = levels(['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], top);
const subs = {
  CAR: 'Cardiac cycle, regulation, venous return, transport', RSP: 'Volumes, gas exchange, control of breathing', NEU: 'Fibre types, motor units, sliding filaments, PNF', MOV: 'Joints, planes, muscle roles, contractions', ENE: 'ATP-PC, glycolytic, aerobic, energy continuum',
  REC: 'EPOC, OBLA, DOMS, altitude and heat', NUT: 'Nutrients, loading, supplements, ergogenic aids', FIT: 'Tests, validity, principles, periodisation', MTH: 'Aerobic, strength, power, flexibility, adaptations', INJ: 'Acute and chronic injuries, prevention, rehab',
  BIO: 'Newton, stability, levers, force diagrams', MTN: 'Vectors, impulse, moment of inertia', PRJ: 'Flight paths, drag, Bernoulli, Magnus', SKC: 'Continua, transfer, practice structure', LRN: 'Behaviourist, cognitive, social; stages', GUI: 'Types of guidance and feedback by stage',
  MEM: 'Processing models, memory, reaction, schema', PER: 'Trait, interactionist, triadic model', ARA: 'Drive, inverted U, catastrophe, stress control', AGG: 'Theories of aggression, audience effects', MOT: 'Achievement motivation, NACH, NAF, SMARTER', GRP: 'Tuckman, Steiner, Chelladurai',
  ATT: 'Weiner, Bandura, Vealey, learned helplessness', PRE: 'Popular recreation to rational recreation', MOD: 'Golden triangle, media, globalisation', OLY: 'Coubertin, politics, 1936 to 1984, hosting', SOC: 'Socialisation, barriers, underrepresented groups', ETH: 'Deviance, doping, violence, law', EXC: 'Talent identification, UK Sport, NGBs', TEC: 'Video, GPS, officials, equipment, fair play',
};
const T = {
  CAR: 'The Cardiovascular System', RSP: 'The Respiratory System', NEU: 'The Neuromuscular System', MOV: 'Joints, Muscles and Movement Analysis', ENE: 'Energy Systems', REC: 'Fatigue, Recovery and the Environment', NUT: 'Diet, Nutrition and Ergogenic Aids',
  FIT: 'Fitness Testing, Training Principles and Periodisation', MTH: 'Training Methods and Adaptations', INJ: 'Injury Prevention and Rehabilitation', BIO: 'Newton’s Laws, Stability and Levers', MTN: 'Linear and Angular Motion', PRJ: 'Projectile Motion and Fluid Mechanics',
  SKC: 'Skill Classification, Transfer and Practice', LRN: 'Theories and Stages of Learning', GUI: 'Guidance and Feedback', MEM: 'Information Processing and Memory', PER: 'Personality and Attitudes', ARA: 'Arousal, Anxiety and Stress Management', AGG: 'Aggression and Social Facilitation',
  MOT: 'Motivation and Goal Setting', GRP: 'Group Dynamics and Leadership', ATT: 'Attribution, Self-efficacy and Confidence', PRE: 'The Emergence of Modern Sport', MOD: 'Commercialisation, Media and Globalisation', OLY: 'The Olympic Games, Politics and Global Events',
  SOC: 'Sport, Society and Equal Opportunities', ETH: 'Ethics and Deviance in Sport', EXC: 'Talent Development and Elite Sport', TEC: 'Technology in Sport',
};
const list = (paper, n, units) => units.split(' ').map((u, i) => [`${n}.${i + 1}`, [u, T[u], paper]]);
const topics = (...l) => Object.fromEntries(l.flat());
const call = (n, e, g) => ({ S: '"outline" question', X: '"explain" question', C: 'question on data', N: `${n}-mark "analyse" question`, E: `${e}-mark "evaluate" question`, G: `${g}-mark "evaluate" question` });
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Physical Education', level: 'alevel', levelName: 'A-level', colours: ['#15803d', '#166534', '#14532d', '#dcfce7', '#f0fdf4'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '7582', rows: make({ N: 8, E: 15, G: 15 }), levels: { N: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], know), E: five, G: five }, call: call(8, 15, 15),
      topics: topics(list('Paper 1: Applied anatomy and physiology', 1, 'CAR RSP NEU MOV ENE REC'), list('Paper 1: Skill acquisition', 2, 'SKC LRN GUI MEM'), list('Paper 1: Sport and society', 3, 'PRE MOD SOC'), list('Paper 2: Exercise physiology', 4, 'NUT FIT MTH INJ'),
        list('Paper 2: Biomechanical movement', 5, 'BIO MTN PRJ'), list('Paper 2: Sport psychology', 6, 'PER ARA AGG MOT GRP ATT'), list('Paper 2: Sport and society and technology', 7, 'EXC ETH TEC')) },
    p: { board: 'Edexcel', code: '9PE0', rows: make({ N: 8, E: 15, G: 15 }), levels: { N: levels(['6 to 8', '3 to 5', '1 to 2'], [know[0], know[1], know[3]]), E: five, G: five }, call: call(8, 15, 15),
      topics: topics(list('Component 1: Applied anatomy and physiology', 1, 'MOV BIO CAR RSP NEU ENE REC'), list('Component 1: Exercise physiology and applied movement analysis', 2, 'NUT FIT MTH INJ MTN PRJ'), list('Component 2: Skill acquisition', 3, 'SKC LRN GUI MEM'),
        list('Component 2: Sport psychology', 4, 'PER ARA AGG MOT GRP ATT'), list('Component 2: Sport and society', 5, 'PRE MOD OLY ETH EXC SOC')) },
    o: { board: 'OCR', code: 'H555', rows: make({ N: 5, E: 20, G: 10 }), levels: { E: levels(['17 to 20', '12 to 16', '7 to 11', '1 to 6'], four), G: levels(['8 to 10', '5 to 7', '1 to 4'], three) }, call: call(5, 20, 10),
      topics: topics(list('Component 01: Applied anatomy and physiology', 1, 'MOV NEU CAR RSP ENE REC'), list('Component 01: Exercise physiology', 2, 'NUT FIT MTH INJ'), list('Component 01: Biomechanics', 3, 'BIO MTN PRJ'), list('Component 02: Skill acquisition', 4, 'SKC LRN GUI MEM'),
        list('Component 02: Sports psychology', 5, 'PER ARA AGG MOT GRP ATT'), list('Component 03: Sport and society', 6, 'PRE OLY'), list('Component 03: Contemporary issues', 7, 'ETH MOD EXC TEC')) },
    e: { board: 'Eduqas', code: 'A550', rows: make({ N: 8, E: 15, G: 15 }), levels: { N: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], know), E: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], four), G: levels(['12 to 15', '8 to 11', '4 to 7', '1 to 3'], four) }, call: call(8, 15, 15),
      topics: topics(list('Exercise physiology, performance analysis and training', 1, 'CAR RSP NEU ENE REC NUT FIT MTH INJ TEC'), list('Movement analysis and biomechanics', 2, 'MOV BIO MTN PRJ'), list('Sport psychology', 3, 'PER ARA AGG MOT GRP ATT'), list('Skill acquisition', 4, 'SKC LRN GUI MEM'), list('Sport and society', 5, 'PRE MOD OLY ETH SOC EXC')) },
  },
});
