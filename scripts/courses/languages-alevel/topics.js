/* Which topics each board gets, in the board's own order: [file, name, kind, paper line]. */
const language = require('./lang.js');
const colours = {
  fr: ['#2563eb', '#1e40af', '#1e3a8a', '#dbeafe', '#eff6ff'],
  es: ['#d97706', '#b45309', '#78350f', '#fef3c7', '#fffbeb'],
  de: ['#dc2626', '#991b1b', '#7f1d1d', '#fee2e2', '#fef2f2'],
};
const themes = {
  fr: {
    AQA: { 1.1: ['FAM', 'The Changing Nature of Family'], 1.2: ['CYB', 'The Cyber-society'], 1.3: ['BEN', 'The Place of Voluntary Work'],
      2.1: ['DIV', 'Positive Features of a Diverse Society'], 2.2: ['MAR', 'Life for the Marginalised'], 2.3: ['CRI', 'How Criminals Are Treated'],
      3.1: ['PAT', 'A Culture Proud of its Heritage'], 3.2: ['MUS', 'Contemporary Francophone Music'], 3.3: ['CIN', 'Cinema: the Seventh Art Form'],
      4.1: ['VOT', 'Teenagers, the Right to Vote and Political Commitment'], 4.2: ['GRE', 'Demonstrations and Strikes: Who Holds the Power?'], 4.3: ['POL', 'Politics and Immigration'] },
    Edexcel: { 1.1: ['FAM', 'Changes in Family Structures'], 1.2: ['EDU', 'Education'], 1.3: ['TRA', 'The World of Work'],
      2.1: ['MUS', 'Music'], 2.2: ['MED', 'The Media'], 2.3: ['FET', 'Festivals and Traditions'],
      3.1: ['DIV', 'The Positive Impact of Immigration'], 3.2: ['MAR', 'The Challenges of Immigration and Integration'], 3.3: ['POL', 'The Extreme Right'],
      4.1: ['OCC', 'Occupied France'], 4.2: ['VIC', 'The Vichy Regime'], 4.3: ['RES', 'The Resistance'] },
  },
  es: {
    AQA: { 1.1: ['VAL', 'Modern and Traditional Values'], 1.2: ['CIB', 'Cyberspace'], 1.3: ['IGU', 'Equal Rights'],
      2.1: ['IDO', 'The Influence of Idols Today'], 2.2: ['REG', 'Regional Identity in Spain'], 2.3: ['PAT', 'Cultural Heritage'],
      3.1: ['INM', 'Immigration'], 3.2: ['RAC', 'Racism'], 3.3: ['CON', 'Living Together'],
      4.1: ['JOV', 'Today’s Youth, Tomorrow’s Citizens'], 4.2: ['DIC', 'Monarchies and Dictatorships'], 4.3: ['MOV', 'Popular Movements'] },
    Edexcel: { 1.1: ['VAL', 'Changes in Family Structure'], 1.2: ['TRA', 'The World of Work'], 1.3: ['TUR', 'The Impact of Tourism in Spain'],
      2.1: ['MUS', 'Music'], 2.2: ['MED', 'The Media'], 2.3: ['FES', 'Festivals and Traditions'],
      3.1: ['CON', 'The Positive Impact of Immigration in Spain'], 3.2: ['INM', 'The Challenges of Immigration and Integration'], 3.3: ['RAC', 'The Social and Public Response to Immigration'],
      4.1: ['GUE', 'The Civil War and the Rise of Franco'], 4.2: ['FRA', 'Franco’s Dictatorship'], 4.3: ['TRN', 'The Transition from Dictatorship to Democracy'] },
  },
  de: {
    AQA: { 1.1: ['FAM', 'The Changing State of the Family'], 1.2: ['DIG', 'The Digital World'], 1.3: ['JUG', 'Youth Culture: Fashion, Music and Television'],
      2.1: ['FES', 'Festivals and Traditions'], 2.2: ['KUN', 'Art and Architecture'], 2.3: ['BER', 'Cultural Life in Berlin, Past and Present'],
      3.1: ['EIN', 'Immigration'], 3.2: ['ITG', 'Integration'], 3.3: ['RAS', 'Racism'],
      4.1: ['EUR', 'Germany and the European Union'], 4.2: ['POL', 'Politics and Youth'], 4.3: ['WIE', 'German Reunification and its Consequences'] },
    Edexcel: { 1.1: ['UMW', 'Nature and the Environment'], 1.2: ['BIL', 'Education'], 1.3: ['ARB', 'The World of Work'],
      2.1: ['MUS', 'Music'], 2.2: ['MED', 'The Media'], 2.3: ['FES', 'The Role of Festivals and Traditions'],
      3.1: ['EIN', 'The Positive Impact of Immigration'], 3.2: ['ITG', 'The Challenges of Immigration and Integration'], 3.3: ['RAS', 'The State and Social Response to Immigration'],
      4.1: ['DDR', 'Society in the GDR before Reunification'], 4.2: ['VOR', 'The Events Leading Up to Reunification'], 4.3: ['WIE', 'Germany since Reunification'] },
  },
};
const grammar = {
  fr: { 'G.1': ['G1', 'Grammar: Nouns, Adjectives and Pronouns'], 'G.2': ['G2', 'Grammar: All the Tenses'], 'G.3': ['G3', 'Grammar: The Subjunctive, the Conditional and Commands'], 'G.4': ['G4', 'Grammar: The Passive and Complex Sentences'] },
  es: { 'G.1': ['G1', 'Grammar: Nouns, Adjectives and Pronouns'], 'G.2': ['G2', 'Grammar: All the Tenses'], 'G.3': ['G3', 'Grammar: The Subjunctive, the Conditional and Commands'], 'G.4': ['G4', 'Grammar: Ser and Estar, the Passive and Complex Sentences'] },
  de: { 'G.1': ['G1', 'Grammar: Nouns, Cases and Adjectives'], 'G.2': ['G2', 'Grammar: All the Tenses'], 'G.3': ['G3', 'Grammar: The Subjunctive, the Conditional and Commands'], 'G.4': ['G4', 'Grammar: The Passive and Word Order'] },
};
/* The set works that are on both boards' lists: texts T.1 on, films F.1 on. */
const works = {
  fr: { 'T.1': ['ETR', 'L’Étranger'], 'T.2': ['NEM', 'No et moi'], 'T.3': ['SAC', 'Un sac de billes'], 'T.4': ['BDS', 'Boule de Suif'], 'T.5': ['TAR', 'Le Tartuffe'],
    'F.1': ['HAI', 'La Haine'], 'F.2': ['AUR', 'Au revoir les enfants'], 'F.3': ['ELM', 'Entre les murs'], 'F.4': ['QCC', 'Les 400 coups'], 'F.5': ['ULD', 'Un long dimanche de fiançailles'] },
  es: { 'T.1': ['CBA', 'La casa de Bernarda Alba'], 'T.2': ['CMA', 'Crónica de una muerte anunciada'], 'T.3': ['CHO', 'Como agua para chocolate'], 'T.4': ['REQ', 'Réquiem por un campesino español'], 'T.5': ['ESP', 'La casa de los espíritus'], 'T.6': ['COR', 'El coronel no tiene quien le escriba'],
    'F.1': ['LAB', 'El laberinto del fauno'], 'F.2': ['VOL', 'Volver'], 'F.3': ['ROS', 'Las 13 rosas'] },
  de: { 'T.1': ['KAT', 'Die verlorene Ehre der Katharina Blum'], 'T.2': ['BES', 'Der Besuch der alten Dame'], 'T.3': ['AND', 'Andorra'], 'T.4': ['VWA', 'Die Verwandlung'], 'T.5': ['VOL', 'Der Vorleser'],
    'F.1': ['GBL', 'Good Bye, Lenin!'], 'F.2': ['LEB', 'Das Leben der Anderen'], 'F.3': ['FET', 'Die fetten Jahre sind vorbei'], 'F.4': ['ALM', 'Almanya – Willkommen in Deutschland'], 'F.5': ['SOP', 'Sophie Scholl – Die letzten Tage'], 'F.6': ['LOL', 'Lola rennt'] },
};
const skills = { 'E.1': ['E1', 'Exam Skills: Listening, Reading and Summaries'], 'E.2': ['E2', 'Exam Skills: Translation'], 'E.3': ['E3', 'Exam Skills: Essays on Set Works'], 'E.4': ['E4', 'Exam Skills: Speaking and Research'] };
module.exports = (lang, board, code) => {
  const AQA = board === 'AQA';
  const as = (o, kind, paper) => Object.fromEntries(Object.entries(o).map(([id, t]) => [id, [...t, kind, typeof paper === 'function' ? paper(id) : paper]]));
  const all = {
    ...as(themes[lang][board], 'theme', AQA ? 'Paper 1 (listening, reading and writing) and Paper 3 (speaking)' : 'Paper 1 (listening, reading and translation), Paper 2 translation and Paper 3 (speaking)'),
    ...as(works[lang], 'work', 'Paper 2: written response to works'),
    ...as(grammar[lang], 'grammar', 'used in every paper'),
    ...as(skills, 'skill', id => ({ 'E.1': 'Paper 1', 'E.2': AQA ? 'Paper 1' : 'Paper 1 and Paper 2', 'E.3': 'Paper 2', 'E.4': 'Paper 3' }[id])),
  };
  const only = process.env.TOPICS; // e.g. TOPICS=1.1,1.2 while writing
  const topics = only ? Object.fromEntries(Object.entries(all).filter(([k]) => only.split(',').includes(k))) : all;
  return language({ lang, board, code, topics, colours: colours[lang] });
};
