/* OCR GCSE (9-1) History A: Explaining the Modern World (J410), specification
   version 1.9 (January 2026). Topic ids are OCR's unit codes plus a part number.
   IR is the period study, which everyone takes. OCR says that thematic study 08
   must go with British depth study 11, 09 with 12 and 10 with 13, so each of
   those pairs shares one code here: 08.1-3 thematic, 08.4-6 depth, 08.7 site.
   Level descriptors are in our own words. */
const levels = (bands, tops, note) => [...tops.map((t, i) => `Level ${tops.length - i} (${bands[i]} marks): ${t}`), note].filter(Boolean).join('\n');
const spag = 'In the exam this question has 5 more marks for spelling, punctuation, grammar and use of specialist terms.';
/* Practice rows can be written in short form as "CODE | question | points":
     O5   rest of "Outline ..."                                (IR)
     E10  rest of "Explain ..."                                (IR, depth and site)
     F25  Interpretation A ~ topic                             (IR)
     N20  Interpretation B                                     (IR)
     SET  Interpretation ~ topic, with F25 points || N20 points: makes both
     D2   one ...                                              (depth study)
     S10  Source A ~ Source B ~ topic                          (depth and site)
     J18  statement                                            (depth study)
     D4   two ...                                              (thematic)
     E8   rest of "Explain ..."                                (thematic)
     I14  the whole question                                   (thematic)
     J24  statement                                            (thematic)
     Q20  Source A ~ Source B ~ Source C ~ statement           (British depth) */
const commands = { O5: 'Outline', E10: 'Explain', F25: 'Is this a fair comment?', N20: 'Explain why not all historians agree', D2: 'Describe', S10: 'Which source is more useful?',
  J18: 'How far do you agree?', D4: 'Describe', E8: 'Explain', I14: 'Make a judgement', J24: 'How far do you agree?', Q20: 'How far do the sources convince you?' };
const made2 = '(Written for practice, so they may not be real historical sources.)';
function ask(code, text) {
  const p = text.split(' ~ ');
  switch (code) {
    case 'O5': return `Outline ${text}`;
    case 'E10': case 'E8': return `Explain ${text}`;
    case 'F25': return `Interpretation A (written for this question): ${p[0]}\nDo you think that this interpretation is a fair comment on ${p[1]}? Use your knowledge and other interpretations of the topic to support your answer.`;
    case 'N20': return `Interpretation B (written for this question): ${p[0]}\nExplain why not all historians and commentators have agreed with this interpretation. Use other interpretations and your knowledge to support your answer.`;
    case 'D2': return `Describe ${text}`;
    case 'D4': return `Describe ${text}`;
    case 'S10': return `Source A: ${p[0]}\nSource B: ${p[1]}\n${made2}\nWhich of these sources is more useful to a historian studying ${p[2]}?`;
    case 'I14': return text;
    case 'J18': case 'J24': return `"${text}" How far do you agree?`;
    case 'Q20': return `Source A: ${p[0]}\nSource B: ${p[1]}\nSource C: ${p[2]}\n${made2}\n"${p[3]}" How far do Sources A to C convince you that this statement is correct? Use the sources and your knowledge to explain your answer.`;
  }
}
const short = { D2: '1 mark for a valid point and 1 mark for a detail that supports it. Total 2.', D4: 'For each of the two: 1 mark for a valid example and 1 mark for a detail that supports it. Total 4.' };
const expand = c => (c[0] === 'SET' ? c[2].split(' || ').map((p, i) => (i ? ['N20', c[1].split(' ~ ')[0], p] : ['F25', c[1], p])) : [c]);
function practice(c) {
  const [code, text, points] = c;
  if (c.length !== 3 || !commands[code]) return c;
  return [code.replace(/\D/g, ''), commands[code], ask(code, text), short[code] ? `${points}; ${short[code]}` : `${points} @@ ${code}`];
}
function written(c) {
  const [code, text, points] = c;
  if (c.length !== 3 || !commands[code]) return c;
  return [code.replace(/\D/g, ''), ask(code, text), points, short[code] || code];
}
const route = (n, thematic, depth, site) => ({ ...Object.fromEntries(thematic.map((t, i) => [`${n}.${i + 1}`, t])), ...Object.fromEntries(depth.map((t, i) => [`${n}.${i + 4}`, t])), [`${n}.7`]: site });
module.exports = {
  practice, written, expand, practiceCount: 20,
  subject: 'History', board: 'OCR A', level: 'gcse', levelName: 'GCSE', code: 'J410',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    'IR.1': 'International Relations: Conflict and Co-operation, 1918–39', 'IR.2': 'International Relations: Cold War in Europe, 1945–61', 'IR.3': 'International Relations: Cold War Confrontations, 1954–75',
    'IR.4': 'Interpretations: Appeasement', 'IR.5': 'Interpretations: Who Caused the Cold War?',
    '01.1': 'China: Establishing Communism, 1950–65', '01.2': 'China: The Cultural Revolution, 1966–76', '01.3': 'China: After Mao, 1976–81',
    '02.1': 'Germany: The Rise of the Nazis, 1925–34', '02.2': 'Germany: The Nazis and the People, 1933–39', '02.3': 'Germany: War and its Legacy, 1939–55',
    '05.1': 'South Africa: Opposition to Apartheid, 1960s', '05.2': 'South Africa: Resistance and Repression, 1970s', '05.3': 'South Africa: The Collapse of Apartheid, 1980–94',
    '06.1': 'USA: The Roaring Twenties', '06.2': 'USA: The 1930s and the New Deal', '06.3': 'USA: The Impact of the Second World War',
    '07.1': 'USA: Post-war Challenges, 1945–54', '07.2': 'USA: Civil Rights, 1954–64', '07.3': 'USA: Government and Dissent, 1964–74',
    ...route('08', ['Migration: c1000–c1500', 'Migration: c1500–1900', 'Migration: 1900–c2010'], ['Impact of Empire: The British Isles', 'Impact of Empire: The Economy', 'Impact of Empire: Politics and Society'], 'Historic Environment: Spitalfields'),
    ...route('09', ['Power: c1000–c1485', 'Power: c1485–c1800', 'Power: c1800–2014'], ['English Reformation: The Break with Rome', 'English Reformation: The Monasteries', 'English Reformation: The Parishes'], 'Historic Environment: Kenilworth Castle'),
    ...route('10', ['War and Society: c790–c1500', 'War and Society: c1500–c1750', 'War and Society: c1750–c2010'], ['Personal Rule to Restoration: Charles and Parliament', 'Personal Rule to Restoration: War, 1642–49', 'Personal Rule to Restoration: Republic, 1649–60'], 'Historic Environment: Kenilworth Castle and War'),
  },
  levels: {
    O5: levels(['4 to 5', '2 to 3', '1'], ['a clear, organised outline with accurate detail and some explanation of how the points fit together.', 'relevant points with some detail.', 'a simple point.']),
    E10: levels(['9 to 10', '7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['a full explanation of more than one point, with detailed knowledge that is always linked to the question.', 'explains more than one point, with accurate detail.', 'explains one point well, or several more simply.', 'relevant points with little explanation.', 'simple or general comments.']),
    F25: levels(['21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'], ['uses the interpretation, detailed knowledge and other interpretations to weigh how fair it is, and reaches a clear judgement.', 'explains how it is fair and unfair, with good knowledge and some use of other interpretations.', 'explains one side well, or both sides more simply.', 'some relevant knowledge, linked loosely to the interpretation.', 'simple comments, or details copied from the interpretation.']),
    N20: levels(['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['explains in detail how and why other historians have disagreed, linking their views to when they wrote and what they could know.', 'explains other interpretations and at least one reason why they differ.', 'describes other interpretations and challenges this one with knowledge.', 'uses knowledge to challenge the interpretation.', 'simple comments.'], spag),
    S10: levels(['9 to 10', '7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['compares both sources in detail, using content, purpose and context, and reaches a clear judgement about this enquiry.', 'explains how both are useful, using content, origin and knowledge.', 'explains how one is useful, or both more simply.', 'uses details of the sources with little explanation.', 'simple comments.']),
    J18: levels(['15 to 18', '11 to 14', '7 to 10', '4 to 6', '1 to 3'], ['weighs both sides in detail and reaches a judgement that is well supported.', 'explains both sides, with good knowledge and a judgement.', 'explains one side well, or both sides more simply.', 'relevant knowledge with little explanation.', 'simple comments.']),
    E8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['a full explanation of more than one point, with accurate detail.', 'explains one point well, or two more simply.', 'relevant points with little explanation.', 'simple comments.']),
    I14: levels(['12 to 14', '9 to 11', '6 to 8', '3 to 5', '1 to 2'], ['a sustained argument with detailed knowledge and a clear judgement.', 'explains more than one side or aspect and gives a judgement.', 'explains one aspect well, or several more simply.', 'relevant knowledge with little explanation.', 'simple comments.']),
    J24: levels(['20 to 24', '15 to 19', '10 to 14', '5 to 9', '1 to 4'], ['weighs both sides with detailed knowledge from across the period and reaches a judgement that is well supported.', 'explains both sides, with good knowledge and a judgement.', 'explains one side well, or both sides more simply.', 'relevant knowledge with little explanation.', 'simple comments.']),
    Q20: levels(['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['uses all three sources and detailed knowledge to weigh the statement, and judges how far each source can be trusted.', 'uses the sources to support and challenge the statement, with knowledge.', 'uses the sources to support or challenge the statement.', 'picks out relevant details from the sources.', 'simple comments.'], spag),
  },
};
