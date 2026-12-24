/* GCSE Psychology, one source for three courses (see scripts/shared-course.js for the format).
     a = AQA 8182    p = Edexcel 1PS0    o = OCR J203
   Row codes, with " ~ " between the parts:
     D   a term
     X   rest of "Explain ..." for 2 marks: "one strength of ..."
     K   rest of "Describe ..."
     A   context ~ rest of "Explain ...": use psychology to explain the case
     C2  a full calculation or data question (the number is the marks)
     E   what is to be described and evaluated, as a noun phrase: "Piaget's theory of ..." */
const { levels, cards } = require('../../shared-course.js');
const know = ['accurate and detailed, with the right psychological terms.', 'some correct points, but with detail missing.'];
const judge = ['accurate, detailed knowledge, with well-explained strengths and weaknesses that use evidence. The answer ends in a clear judgement.', 'mostly accurate knowledge, with some evaluation. Points may not be fully explained.', 'basic knowledge, with little or no evaluation.'];
const CTX = '(The situation was written for this question.)';
const make = ({ D, K, A, E, end = '' }) => ({
  D: { marks: 2, command: D[0], ask: t => `${D[1].replace('X', t)}`, note: '1 mark for a basic definition and 2 for a full one, or a basic one with an example.', card: cards.define },
  X: { marks: 2, command: 'Explain', ask: t => `Explain ${t}`, note: '1 mark for the point and 1 for explaining it.' },
  K: { marks: K, command: 'Describe', ask: t => `Describe ${t}`, ...(end ? { note: 'One mark for each correct, relevant point.' } : { level: 'K' }) },
  A: { marks: A, command: 'Explain', ask: (c, t) => `${c}\n${CTX}\nExplain ${t}`, ...(end ? { note: 'Marks are for psychology that is linked to the situation.' } : { level: 'K' }) },
  C: { marks: 2, command: 'Calculate', ask: t => t, note: 'Show your working: a correct method earns marks even when the final answer is wrong.' },
  E: { marks: E[0], command: E[1], ask: t => E[2].replace('X', t), level: 'E' },
});
const subs = {
  MSM: 'Encoding, storage, sensory, short and long-term stores', REC: 'Schemas, Bartlett, accuracy of memory', CUE: 'Depth cues, constancies, illusions', PTH: 'Gibson, Gregory, perceptual set',
  PIA: 'Early brain, stages, conservation, egocentrism', LRN: 'Fixed and growth mindsets, praise, Willingham', RMP: 'Hypotheses, variables, sampling, designs, ethics', RMM: 'Experiments, interviews, observations, correlations', RMD: 'Averages, graphs, reliability, validity',
  CON: 'Majority influence, authority, Milgram', CRO: 'Helping, deindividuation, crowds', LAN: 'Piaget, Sapir-Whorf, animal communication', NVC: 'Eye contact, body language, personal space', NEU: 'Neurons, synapses, fight or flight', BRA: 'Lobes, localisation, scans, damage',
  DEP: 'Mental health, symptoms, causes, CBT', ADD: 'Dependence, causes, treatments', SCZ: 'Symptoms, dopamine, social drift, treatment', CRL: 'Social learning, conditioning, Eysenck', CRP: 'Prison, community sentences, rehabilitation',
  SLF: 'Self-concept, self-esteem, Rogers, Erikson', TRT: 'Temperament, trait theory, measuring personality', SLP: 'Sleep cycle, body clock, insomnia', DRM: 'Freud, activation-synthesis',
};
const list = (paper, rows) => rows.map(([id, u, n, s]) => [id, [u, n, paper, s]]);
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Psychology', level: 'gcse', levelName: 'GCSE', colours: ['#c2410c', '#9a3412', '#7c2d12', '#ffedd5', '#fff7ed'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '8182',
      rows: make({ D: ['Define', 'What is meant by X?'], K: 4, A: 4, E: [9, 'Describe and evaluate', 'Describe and evaluate X.'] }),
      levels: { K: levels(['3 to 4', '1 to 2'], know), E: levels(['7 to 9', '4 to 6', '1 to 3'], judge) },
      call: { X: '2-mark "explain" question', K: '4-mark "describe" question', A: '4-mark application question', E: '9-mark "describe and evaluate" question' },
      topics: Object.fromEntries([
        ...list('Paper 1: Memory', [['1.1', 'MSM', 'Memory Processes and the Multi-Store Model'], ['1.2', 'REC', 'Reconstructive Memory']]),
        ...list('Paper 1: Perception', [['2.1', 'CUE', 'Depth Cues, Constancies and Illusions'], ['2.2', 'PTH', 'Theories of Perception and Perceptual Set']]),
        ...list('Paper 1: Development', [['3.1', 'PIA', 'Early Brain Development and Piaget'], ['3.2', 'LRN', 'Mindset, Praise and Learning Styles']]),
        ...list('Paper 1: Research methods (also tested on Paper 2)', [['4.1', 'RMP', 'Planning Research'], ['4.2', 'RMM', 'Research Methods and Techniques'], ['4.3', 'RMD', 'Data, Graphs and Maths']]),
        ...list('Paper 2: Social influence', [['5.1', 'CON', 'Conformity and Obedience'], ['5.2', 'CRO', 'Prosocial Behaviour and Crowds']]),
        ...list('Paper 2: Language, thought and communication', [['6.1', 'LAN', 'Language, Thought and Animal Communication'], ['6.2', 'NVC', 'Non-verbal Communication']]),
        ...list('Paper 2: Brain and neuropsychology', [['7.1', 'NEU', 'The Nervous System, Neurons and Emotion'], ['7.2', 'BRA', 'Brain Structure and Neuropsychology']]),
        ...list('Paper 2: Psychological problems', [['8.1', 'DEP', 'Mental Health and Depression'], ['8.2', 'ADD', 'Addiction']]),
      ]) },
    p: { board: 'Edexcel', code: '1PS0',
      rows: make({ D: ['Define', 'Define what is meant by X.'], K: 4, A: 4, E: [9, 'Assess', 'Assess X.'], end: 1 }),
      levels: { E: levels(['7 to 9', '4 to 6', '1 to 3'], judge) },
      call: { X: '2-mark "explain" question', K: '4-mark "describe" question', A: '4-mark scenario question', E: '9-mark "assess" question' },
      topics: Object.fromEntries([
        ...list('Paper 1, Topic 1: Development', [['1.1', 'PIA', 'Early Brain Development and Piaget'], ['1.2', 'LRN', 'Mindset, Learning and Morality', 'Dweck, Willingham, Gunderson, moral stages']]),
        ...list('Paper 1, Topic 2: Memory', [['2.1', 'MSM', 'Memory Processes and the Multi-Store Model', 'Capacity, duration, amnesia, Peterson and Peterson'], ['2.2', 'REC', 'Reconstructive Memory']]),
        ...list('Paper 1, Topic 3: Psychological problems', [['3.1', 'DEP', 'Depression'], ['3.2', 'ADD', 'Addiction', 'Genes, learning theory, CBT, Young']]),
        ...list('Paper 1, Topic 4: The brain and neuropsychology', [['4.1', 'NEU', 'Neurons, Synapses and the Nervous System', 'Neurotransmitters, synapses, central nervous system'], ['4.2', 'BRA', 'Brain Structure, Lateralisation and Damage', 'Lobes, Sperry, Phineas Gage, agnosia']]),
        ...list('Paper 1, Topic 5: Social influence', [['5.1', 'CON', 'Conformity and Obedience', 'Majority influence, authority, Zimbardo'], ['5.2', 'CRO', 'Bystanders and Crowds', 'Piliavin, deindividuation, collective behaviour']]),
        ...list('Paper 2, Topic 6: Criminal psychology (option)', [['6.1', 'CRL', 'Learning and Personality Theories of Crime', 'Skinner, Bandura, Eysenck'], ['6.2', 'CRP', 'Punishment and Rehabilitation', 'Prison, restorative justice, token economies']]),
        ...list('Paper 2, Topic 7: The self (option)', [['7.1', 'SLF', 'Self-concept and Identity'], ['7.2', 'TRT', 'Personality and Trait Theory']]),
        ...list('Paper 2, Topic 8: Perception (option)', [['8.1', 'CUE', 'Depth Cues, Constancies and Illusions'], ['8.2', 'PTH', 'Theories of Perception and Perceptual Set']]),
        ...list('Paper 2, Topic 9: Sleep and dreaming (option)', [['9.1', 'SLP', 'Sleep and Bodily Rhythms'], ['9.2', 'DRM', 'Theories of Dreaming']]),
        ...list('Paper 2, Topic 10: Language, thought and communication (option)', [['10.1', 'LAN', 'Language, Thought and Animal Communication', 'Vygotsky, relativism, Aitchison, Boroditsky'], ['10.2', 'NVC', 'Non-verbal Communication']]),
        ...list('Paper 2, Topic 11: Research methods', [['11.1', 'RMP', 'Planning Research'], ['11.2', 'RMM', 'Research Methods'], ['11.3', 'RMD', 'Data, Graphs and Maths']]),
      ]) },
    o: { board: 'OCR', code: 'J203',
      rows: make({ D: ['State', 'State what is meant by X.'], K: 4, A: 3, E: [13, 'Evaluate', 'Using your knowledge of psychology, evaluate X. Refer to at least one other area of psychology in your answer.'], end: 1 }),
      levels: { E: levels(['10 to 13', '6 to 9', '1 to 5'], judge) },
      call: { X: '2-mark "explain" question', K: '4-mark "describe" question', A: '3-mark application question', E: '13-mark essay' },
      topics: Object.fromEntries([
        ...list('Component 01, Section A: Criminal psychology', [['1.1', 'CRL', 'Theories of Criminal Behaviour', 'Types of crime, social learning, Eysenck'], ['1.2', 'CRP', 'Changing Criminal Behaviour', 'Prison, fines, rehabilitation, role models']]),
        ...list('Component 01, Section B: Development', [['2.1', 'PIA', 'Stages of Development and Piaget', 'Brain, IQ, stages, conservation of number'], ['2.2', 'LRN', 'Learning Theories and Education', 'Dweck, Willingham, Blackwell, schools']]),
        ...list('Component 01, Section C: Psychological problems', [['3.1', 'SCZ', 'Schizophrenia'], ['3.2', 'DEP', 'Mental Health and Depression', 'Stigma, social rank, ABC model, treatments']]),
        ...list('Component 02, Section A: Social influence', [['4.1', 'CON', 'Conformity and Obedience', 'Majority influence, Bickman, minority influence'], ['4.2', 'CRO', 'Crowds and Collective Behaviour', 'Deindividuation, locus of control, 2011 riots']]),
        ...list('Component 02, Section B: Memory', [['5.1', 'MSM', 'Memory, Forgetting and the Multi-Store Model', 'Stores, forgetting, amnesia, Clive Wearing'], ['5.2', 'REC', 'Reconstructive Memory and Advertising', 'Schemas, confabulation, Braun, adverts']]),
        ...list('Component 02, Section C: Sleep and dreaming', [['6.1', 'SLP', 'Sleep and Insomnia'], ['6.2', 'DRM', 'Theories of Dreaming']]),
        ...list('Both components, Section D: Research methods', [['7.1', 'RMP', 'Planning Research'], ['7.2', 'RMM', 'Doing Research', 'Experiments, interviews, observations, case studies'], ['7.3', 'RMD', 'Analysing Research', 'Averages, graphs, reliability, validity, bias']]),
      ]) },
  },
});
