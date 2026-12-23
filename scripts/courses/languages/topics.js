/* Which topics each board gets, in the board's own theme order, and what each course looks like. */
const language = require('./lang.js');
const colours = {
  fr: ['#2563eb', '#1e40af', '#1e3a8a', '#dbeafe', '#eff6ff'],
  es: ['#d97706', '#b45309', '#78350f', '#fef3c7', '#fffbeb'],
  de: ['#dc2626', '#991b1b', '#7f1d1d', '#fee2e2', '#fef2f2'],
};
const themes = {
  AQA: {
    '1.1': ['S1', 'Identity and Relationships'], '1.2': ['S2', 'Healthy Living and Lifestyle'], '1.3': ['S3', 'Education and Work'],
    '2.1': ['S4', 'Free-time Activities'], '2.2': ['S5', 'Customs, Festivals and Celebrations'], '2.3': ['S6', 'Celebrity Culture'],
    '3.1': ['S7', 'Travel and Tourism'], '3.2': ['S8', 'Media and Technology'], '3.3': ['S9', 'The Environment and Where People Live'],
  },
  Edexcel: {
    '1.1': ['S1', 'My Personal World: Family and Friends'], '1.2': ['S5', 'My Personal World: Festivals and Celebrations'],
    '2.1': ['S2', 'Lifestyle and Wellbeing: Food and Health'], '2.2': ['S4', 'Lifestyle and Wellbeing: Free Time'],
    '3.1': ['S9', 'My Neighbourhood and the Environment'],
    '4.1': ['S8', 'Media and Technology: Life Online'], '4.2': ['S6', 'Media and Technology: Famous People'],
    '5.1': ['S3', 'Studying and My Future'], '6.1': ['S7', 'Travel and Tourism'],
  },
};
const rest = {
  'G.1': ['G1', 'Grammar: Nouns, Articles and Adjectives'], 'G.2': ['G2', 'Grammar: The Present Tense'], 'G.3': ['G3', 'Grammar: Talking About the Past'],
  'G.4': ['G4', 'Grammar: The Future and Would'], 'G.5': ['G5', 'Grammar: Questions, Negatives and Pronouns'],
  'E.1': ['E1', 'Exam Skills: Listening and Dictation'], 'E.2': ['E2', 'Exam Skills: Speaking'], 'E.3': ['E3', 'Exam Skills: Reading and Translation'], 'E.4': ['E4', 'Exam Skills: Writing'],
};
module.exports = (lang, board, code) => {
  let topics = { ...themes[board], ...rest };
  const only = process.env.TOPICS; // e.g. TOPICS=1.1,1.2 while writing
  if (only) topics = Object.fromEntries(Object.entries(topics).filter(([k]) => only.split(',').includes(k)));
  return language({ lang, board, code, topics, colours: colours[lang] });
};
