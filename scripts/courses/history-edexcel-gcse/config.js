/* Edexcel GCSE (9-1) History (1HI0). Topic ids are Edexcel's option codes plus
   the key topic number: 31.2 is Paper 3, option 31 (Germany), key topic 2. On
   Paper 1 the fifth part of each option is the historic environment. Question
   types follow the model used since June 2025, and content follows Issue 6 of
   the specification (first exams 2026). Level descriptors are in our own words. */
const levels = (bands, tops, note) => [...tops.map((t, i) => `Level ${tops.length - i} (${bands[i]} marks): ${t}`), note].filter(Boolean).join('\n');
const spag = 'On this paper the full exam question has 4 more marks for spelling, punctuation, grammar and use of specialist terms.';
/* Practice rows can be written in short form as "CODE | question | points":
     D2   one feature of ...
     S4   first ~ second ~ 'similar' or 'different'       (Paper 1)
     W12  rest of "Explain why ..." ~ stimulus 1 ~ stimulus 2
     J16  statement ~ stimulus 1 ~ stimulus 2
     C4   one consequence of ...                          (Paper 2 period study)
     N8   narrative account analysing ... ~ stimulus 1 ~ stimulus 2
     I8   the importance of ... (write "X for Y")
     P4   Source A ~ topic                                (Paper 3 inferences)
     U8   Source B ~ Source C ~ topic
     F4   Source ~ enquiry                                (Paper 1 follow-up)
     M4 R4 H16  subject ~ Interpretation 1 ~ Interpretation 2
     SET  the same, with three lots of points split by " || ": makes an M4, an
          R4 and an H16 on one pair, as the real paper does */
const commands = { D2: 'Describe', S4: 'Compare', W12: 'Explain why', J16: 'How far do you agree?', C4: 'Explain one consequence', N8: 'Write a narrative account',
  I8: 'Explain the importance', P4: 'Give two things you can infer', U8: 'How useful are the sources?', F4: 'How could you follow up?', M4: 'What is the main difference?', R4: 'Suggest one reason', H16: 'How far do you agree?' };
const made = '(Written for practice, so it may not be a real historical source.)';
const made2 = '(Written for practice, so they may not be real historical sources.)';
const own = 'You must also use information of your own.';
function ask(code, text) {
  const p = text.split(' ~ ');
  const stim = p.length > 1 ? `\nYou may use the following in your answer:\n• ${p[1]}\n• ${p[2]}\n${own}` : '';
  const interps = `Interpretation 1 (written for this question): ${p[1]}\nInterpretation 2 (written for this question): ${p[2]}\n`;
  switch (code) {
    case 'D2': return `Describe one feature of ${text}`;
    case 'S4': return `Explain one way in which ${p[0]} ${/s$/.test(p[0].split(' ')[0]) || / and /.test(p[0]) ? 'were' : 'was'} ${p[2]} ${p[2] === 'similar' ? 'to' : 'from'} ${p[1]}.`;
    case 'W12': return `Explain why ${p[0]}${stim}`;
    case 'J16': return `"${p[0]}" How far do you agree? Explain your answer.${stim}`;
    case 'C4': return `Explain one consequence of ${text}`;
    case 'N8': return `Write a narrative account analysing ${p[0]}${stim}`;
    case 'I8': return `Explain the importance of ${text}`;
    case 'P4': return `Source A: ${p[0]}\n${made}\nGive two things you can infer from Source A about ${p[1]}. For each one, give the details in the source that tell you this.`;
    case 'U8': return `Source B: ${p[0]}\nSource C: ${p[1]}\n${made2}\nHow useful are Sources B and C for an enquiry into ${p[2]}? Explain your answer, using Sources B and C and your knowledge of the historical context.`;
    case 'F4': return `Source A: ${p[0]}\n${made}\nHow could you follow up Source A to find out more about ${p[1]}? In your answer, give: the detail in Source A that you would follow up, the question you would ask, the type of source you could use, and how this might help to answer your question.`;
    case 'M4': return `${interps}What is the main difference between these views about ${p[0]}? Explain your answer, using details from both interpretations.`;
    case 'R4': return `${interps}Suggest one reason why Interpretations 1 and 2 give different views about ${p[0]}.`;
    case 'H16': return `${interps}How far do you agree with Interpretation 2 about ${p[0]}? Explain your answer, using both interpretations and your knowledge of the historical context.`;
  }
}
const short = { D2: '1 mark for a valid feature and 1 mark for a detail that supports it. Total 2.',
  F4: '1 mark for each part: a detail from the source, a question linked to it, a suitable type of source, and how that source would help. Total 4.' };
function row(c) {
  const [code, text, points] = c;
  if (c.length !== 3 || !commands[code]) return null;
  return [code.replace(/\D/g, ''), ask(code, text), points, code];
}
const expand = c => (c[0] === 'SET' ? c[2].split(' || ').map((p, i) => [['M4', 'R4', 'H16'][i], c[1], p]) : [c]);
/* On Paper 1 the 16-mark question also has marks for spelling and grammar. */
const level = (code, id) => (code === 'J16' && id.startsWith('1') ? 'J20' : code);
function practice(c, id) {
  const r = row(c);
  if (!r) return c;
  const [marks, q, points, code] = r;
  return [marks, commands[code], q, short[code] ? `${points}; ${short[code]}` : `${points} @@ ${level(code, id)}`];
}
function written(c, id) {
  const r = row(c);
  if (!r) return c;
  const [marks, q, points, code] = r;
  return [marks, q, points, short[code] || level(code, id)];
}
/* This course names the 1917 revolutions by the old Russian calendar, and
   follows the specification in saying Indigenous peoples. */
const fix = t => t.replace(/the revolution of March 1917/g, 'the February Revolution of 1917').replace(/revolution in March 1917/g, 'February Revolution of 1917')
  .replace(/the revolution of October\/November 1917/g, 'the October Revolution of 1917').replace(/October\/November Revolution/g, 'October Revolution').replace(/Plains Indians/g, 'Indigenous peoples of the Plains').replace(/\| March 1917 \| November 1917/g, '| March 1917 | October 1917');
module.exports = {
  fix,
  practice, written, expand, practiceCount: 20,
  subject: 'History', board: 'Edexcel', level: 'gcse', levelName: 'GCSE', code: '1HI0',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    '10.1': 'Crime and Punishment: c1000–c1500', '10.2': 'Crime and Punishment: c1500–c1700', '10.3': 'Crime and Punishment: c1700–c1900', '10.4': 'Crime and Punishment: c1900–present', '10.5': 'Whitechapel, c1870–c1900',
    '11.1': 'Medicine: c1250–c1500', '11.2': 'Medicine: c1500–c1700', '11.3': 'Medicine: c1700–c1900', '11.4': 'Medicine: c1900–present', '11.5': 'The Western Front, 1914–18',
    '12.1': 'Warfare: c1250–c1500', '12.2': 'Warfare: c1500–c1700', '12.3': 'Warfare: c1700–c1900', '12.4': 'Warfare: c1900–present', '12.5': 'London and the Second World War',
    '13.1': 'Migrants: c800–c1500', '13.2': 'Migrants: c1500–c1700', '13.3': 'Migrants: c1700–c1900', '13.4': 'Migrants: c1900–present', '13.5': 'Notting Hill, c1948–c1970',
    'B1.1': 'Anglo-Saxons and Normans: The Conquest, 1060–66', 'B1.2': 'Anglo-Saxons and Normans: William in Power', 'B1.3': 'Anglo-Saxons and Normans: Norman England',
    'B2.1': 'Richard I and John: Life and Government', 'B2.2': 'Richard I and John: Involvements Overseas', 'B2.3': 'Richard I and John: King John’s Downfall',
    'B3.1': 'Henry VIII: Henry and Wolsey', 'B3.2': 'Henry VIII: Henry and Cromwell', 'B3.3': 'Henry VIII: The Reformation',
    'B4.1': 'Elizabeth: Queen, Government and Religion', 'B4.2': 'Elizabeth: Challenges at Home and Abroad', 'B4.3': 'Elizabeth: Society and Exploration',
    'P1.1': 'Spain: Reaching the Americas, c1490–1512', 'P1.2': 'Spain: The Conquistadors, 1513–c1528', 'P1.3': 'Spain: The Empire, c1528–c1555',
    'P2.1': 'British America: Settlement, 1713–41', 'P2.2': 'British America: A Disrupted Society, 1742–64', 'P2.3': 'British America: Loss of an Empire, 1765–83',
    'P3.1': 'American West: Early Settlement', 'P3.2': 'American West: Development of the Plains', 'P3.3': 'American West: Conflicts and Conquest',
    'P4.1': 'Cold War: Origins, 1941–58', 'P4.2': 'Cold War: Crises, 1958–70', 'P4.3': 'Cold War: The End, 1970–91',
    'P5.1': 'Middle East: Birth of Israel, 1945–63', 'P5.2': 'Middle East: Escalating Conflict, 1964–73', 'P5.3': 'Middle East: Attempts at a Solution, 1974–95',
    '30.1': 'Russia: The Revolutions of 1917', '30.2': 'Russia: The Bolsheviks in Power', '30.3': 'Russia: Stalin’s Rise and Dictatorship', '30.4': 'Russia: Economic and Social Changes',
    '31.1': 'Germany: The Weimar Republic', '31.2': 'Germany: Hitler’s Rise to Power', '31.3': 'Germany: Nazi Control and Dictatorship', '31.4': 'Germany: Life in Nazi Germany',
    '32.1': 'China: Establishing Communist Rule', '32.2': 'China: Economic Policy', '32.3': 'China: The Cultural Revolution', '32.4': 'China: Life under Mao',
    '33.1': 'USA: Civil Rights, 1954–60', '33.2': 'USA: Protest and Radicalism, 1960–75', '33.3': 'USA: The Vietnam War, 1954–75', '33.4': 'USA: Reactions to the War',
  },
  levels: {
    S4: 'Level 2 (3 to 4 marks): explains the similarity or difference with specific knowledge of both periods.\nLevel 1 (1 to 2): a simple comment about one or both.',
    C4: 'Level 2 (3 to 4 marks): explains how the event led to the consequence, with accurate detail.\nLevel 1 (1 to 2): a simple or general consequence.',
    P4: 'For each of the two: 1 mark for a valid inference and 1 mark for the detail in the source that supports it. Total 4.',
    M4: 'Level 2 (3 to 4 marks): explains the main difference and supports it with details from both.\nLevel 1 (1 to 2): picks out simple details or a general difference.',
    R4: 'Level 2 (3 to 4 marks): explains one reason, such as different evidence, different emphasis or a different aim, and supports it from the interpretations.\nLevel 1 (1 to 2): a simple reason with little support.',
    U8: levels(['6 to 8', '3 to 5', '1 to 2'], ['judges how useful both are for the enquiry, using what they say, who made them and why, and knowledge of the context.', 'explains usefulness with some support from content, provenance and context.', 'simple comments about usefulness, or details copied from the sources.']),
    N8: levels(['6 to 8', '3 to 5', '1 to 2'], ['a clear sequence that explains how each event led to the next, with accurate detail.', 'an ordered account with some links between events.', 'simple points about one or more events, with few links.'], 'You cannot reach the top marks without adding information of your own.'),
    I8: levels(['6 to 8', '3 to 5', '1 to 2'], ['explains in detail what difference it made to the thing named in the question.', 'explains some importance, with accurate detail.', 'simple or general comments.']),
    W12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['analyses several reasons, always linked to the question, with wide and accurate knowledge.', 'explains reasons with some analysis and good knowledge.', 'some explanation, with limited knowledge.', 'simple comments.'], 'You cannot reach the top marks without adding information of your own.'),
    J16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['weighs both sides in detail and reaches a judgement with clear criteria.', 'explains both sides and gives a judgement with some support.', 'some explanation, but the judgement is weak.', 'simple comments or an opinion with no support.'], 'You cannot reach the top marks without adding information of your own.'),
    H16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['weighs both interpretations precisely against detailed knowledge and reaches a clear overall judgement.', 'uses both interpretations and good knowledge to support an evaluation.', 'some support or challenge, using one or both interpretations.', 'a simple comment that agrees or disagrees.'], spag),
  },
};
module.exports.levels.J20 = `${module.exports.levels.J16}\n${spag}`;
