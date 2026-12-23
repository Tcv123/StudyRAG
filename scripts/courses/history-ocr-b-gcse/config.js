/* OCR GCSE (9-1) History B: Schools History Project (J411). OCR gives each depth
   and period study five sections; here they are grouped into three topics. Ids are
   short codes for the option plus a part number. Level descriptors are in our own
   words. Rows reused from the other boards are turned into OCR B question types by
   `like` below, so they always show J411 wording and marks. */
const levels = (bands, tops, note) => [...tops.map((t, i) => `Level ${tops.length - i} (${bands[i]} marks): ${t}`), note].filter(Boolean).join('\n');
/* Practice and written rows are "CODE | question | points":
     Q3   three short questions
     S9   rest of "Write a clear and organised summary that analyses ..."
     W10  rest of "Explain ..."
     H18  statement                                             (thematic, period, world depth)
     I3   Interpretation A ~ the impression it gives            (British depth)
     F5   Interpretation A ~ topic
     D12  topic ~ Interpretation B ~ Interpretation C
     J20  statement
     U7   Source A ~ topic                                      (world depth)
     V15  Source B ~ Source C ~ Interpretation D ~ topic
     A20  the whole question                                    (History Around Us) */
const commands = { Q3: 'Short answers', S9: 'Write a clear summary', W10: 'Explain', H18: 'How far do you agree?', I3: 'Explain one way', F5: 'What would you research?', D12: 'How far do they differ?',
  J20: 'How far do you agree?', U7: 'What can the source tell us?', V15: 'How useful are they?', A20: 'Use your site' };
const british = id => /^(NC|EL|BW)/.test(id);
const like = {
  W12: t => ['W10', t.split(' ~ ')[0].replace(/^/, 'why ')], E10: t => ['W10', t], E8: t => ['W10', t],
  J16: t => ['H18', t.split(' ~ ')[0]], J18: t => ['H18', t], J24: t => ['H18', t], E16: t => ['H18', t],
  N8: t => ['S9', t.split(' ~ ')[0]], A8: t => ['S9', `how ${t}`], G8: t => ['S9', `the importance of ${t}`], I8: t => ['S9', `the importance of ${t}`],
  P4: t => ['U7', t], I4: t => ['D12', t],
};
const made = n => `(Written for practice, so ${n > 1 ? 'they may not be real historical sources' : 'it may not be a real historical source'}.)`;
function ask(code, text) {
  const p = text.split(' ~ ');
  switch (code) {
    case 'Q3': case 'A20': return text;
    case 'S9': return `Write a clear and organised summary that analyses ${text.replace(/\.$/, '')}. Support your summary with examples.`;
    case 'W10': return `Explain ${text.replace(/\.$/, '')}. Support your answer with examples.`;
    case 'H18': case 'J20': return `"${text}" How far do you agree with this view?`;
    case 'I3': return `Interpretation A (written for this question): ${p[0]}\nIdentify and explain one way in which Interpretation A gives the impression that ${p[1]}`;
    case 'F5': return `Interpretation A (written for this question): ${p[0]}\nIf you were asked to do further research on one aspect of Interpretation A, what would you choose to investigate? Explain how this would help us to analyse and understand ${p[1]}`;
    case 'D12': return `Interpretation B (written for this question): ${p[1]}\nInterpretation C (written for this question): ${p[2]}\nBoth interpretations are about ${p[0]}. How far do they differ, and what might explain any differences?`;
    case 'U7': return `Source A: ${p[0]}\n${made(1)}\nWhat can Source A tell us about ${p[1].replace(/\.$/, '')}? Use the source and your own knowledge to support your answer.`;
    case 'V15': return `Source B: ${p[0]}\nSource C: ${p[1]}\nInterpretation D: ${p[2]}\n${made(2)}\nHow useful are Sources B and C and Interpretation D for a historian studying ${p[3]}? Use the sources, the interpretation and your own knowledge to support your answer.`;
  }
}
const short = { Q3: '1 mark for each correct answer. Total 3.', I3: '1 mark for a way, 1 mark for a detail from the interpretation, and 1 mark for explaining how it gives this impression. Total 3.' };
/* IF makes an I3 and an F5 on one interpretation, as the real paper does:
   "IF | Interpretation A ~ the impression ~ topic for F5 | I3 points || F5 points". */
/* An Edexcel SET (difference, reason, judgement on one pair) becomes one D12. */
const expand = c => (c[0] === 'IF' ? (([a, b, t], [x, y]) => [['I3', `${a} ~ ${b}`, x], ['F5', `${a} ~ ${t}`, y]])(c[1].split(' ~ '), c[2].split(' || ')) : c[0] === 'SET' ? [['D12', c[1], c[2].split(' || ').slice(0, 2).join('; ')]] : [c]);
function row(c, id) {
  let [code, text, points] = c;
  if (c.length !== 3) return null;
  if (like[code]) [code, text] = like[code](text);
  if (code === 'H18' && british(id)) code = 'J20';
  if (!commands[code]) return null;
  return [code.replace(/\D/g, ''), ask(code, text), points, code];
}
function practice(c, id) {
  const r = row(c, id);
  if (!r) return c;
  const [marks, q, points, code] = r;
  return [marks, commands[code], q, short[code] ? `${points}; ${short[code]}` : `${points} @@ ${code}`];
}
function written(c, id) {
  const r = row(c, id);
  if (!r) return c;
  const [marks, q, points, code] = r;
  return [marks, q, points, short[code] || code];
}
const four = { b18: ['15 to 18', '11 to 14', '7 to 10', '4 to 6', '1 to 3'], b20: ['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'] };
const essay = ['weighs both sides in detail, with a clear line of argument and a judgement that is well supported.', 'explains both sides, with good knowledge and a judgement.', 'explains one side well, or both sides more simply.', 'relevant knowledge with little explanation.', 'simple comments.'];
module.exports = {
  practice, written, expand, practiceCount: 20,
  subject: 'History', board: 'OCR B', level: 'gcse', levelName: 'GCSE', code: 'J411',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    'PH.1': 'The People’s Health: Medieval Britain, c1250–c1500', 'PH.2': 'The People’s Health: Early Modern Britain, c1500–c1750', 'PH.3': 'The People’s Health: Industrial Britain, c1750–c1900', 'PH.4': 'The People’s Health: Britain since c1900',
    'CP.1': 'Crime and Punishment: Medieval Britain, c1250–c1500', 'CP.2': 'Crime and Punishment: Early Modern Britain, c1500–c1750', 'CP.3': 'Crime and Punishment: Industrial Britain, c1750–c1900', 'CP.4': 'Crime and Punishment: Britain since c1900',
    'MB.1': 'Migrants to Britain: Medieval Britain, c1250–c1500', 'MB.2': 'Migrants to Britain: Early Modern Britain, c1500–c1750', 'MB.3': 'Migrants to Britain: Industrial Britain, c1750–c1900', 'MB.4': 'Migrants to Britain: Britain since c1900',
    'NC.1': 'The Norman Conquest: England before 1066 and the Invasion', 'NC.2': 'The Norman Conquest: Resistance and Castles', 'NC.3': 'The Norman Conquest: Conquest and Control',
    'EL.1': 'The Elizabethans: The Queen, Parliament and Catholics', 'EL.2': 'The Elizabethans: Daily Lives and Popular Culture', 'EL.3': 'The Elizabethans: The Wider World',
    'BW.1': 'Britain in Peace and War: Wealth and Politics', 'BW.2': 'Britain in Peace and War: Women and Empire', 'BW.3': 'Britain in Peace and War: The First World War',
    'VE.1': 'Viking Expansion: Homelands and the Volga', 'VE.2': 'Viking Expansion: Raiders, Invaders and Settlers', 'VE.3': 'Viking Expansion: Kings',
    'ME.1': 'The Mughal Empire: Babur, Humayun and Akbar', 'ME.2': 'The Mughal Empire: Jahangir and Shah Jahan', 'ME.3': 'The Mughal Empire: Aurangzeb',
    'MA.1': 'The Making of America: Expansion, 1789–1860', 'MA.2': 'The Making of America: Civil War and the Plains, 1861–77', 'MA.3': 'The Making of America: American Cultures, 1877–1900',
    'FC.1': 'The First Crusade: Origins and Responses', 'FC.2': 'The First Crusade: Asia Minor and Antioch', 'FC.3': 'The First Crusade: Jerusalem',
    'AZ.1': 'Aztecs and Spaniards: The Aztec Empire', 'AZ.2': 'Aztecs and Spaniards: Encounter and Conquest', 'AZ.3': 'Aztecs and Spaniards: The Birth of New Spain',
    'LN.1': 'Living under Nazi Rule: Dictatorship and Control', 'LN.2': 'Living under Nazi Rule: Changing Lives', 'LN.3': 'Living under Nazi Rule: War and Occupation',
    'HA.1': 'History Around Us: Knowing Your Site', 'HA.2': 'History Around Us: Answering the Questions',
  },
  levels: {
    S9: levels(['7 to 9', '4 to 6', '1 to 3'], ['a clear, organised summary with detailed knowledge that explains how the points are linked, for example by cause, change or difference.', 'an organised summary with relevant knowledge and some links.', 'some relevant points with little organisation.']),
    W10: levels(['9 to 10', '7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['a full explanation of more than one point, with detailed knowledge that is always linked to the question.', 'explains more than one point, with accurate detail.', 'explains one point well, or several more simply.', 'relevant points with little explanation.', 'simple or general comments.']),
    H18: levels(four.b18, essay), J20: levels(four.b20, essay),
    F5: levels(['4 to 5', '2 to 3', '1'], ['chooses a clear line of research that comes from the interpretation, and explains how it would help with a historian’s question such as change, cause, impact or how typical something was.', 'chooses a line of research and says what it would show.', 'a simple suggestion, or a detail with no reason.']),
    D12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['compares the overall messages in detail, and explains the differences by looking at purpose, audience and what each writer chose to include.', 'compares the messages, with details from both, and gives a sensible reason for the differences.', 'finds some differences or similarities with details.', 'simple comments about one or both.']),
    U7: levels(['6 to 7', '3 to 5', '1 to 2'], ['makes several inferences, and uses the source, its context and its purpose to support them.', 'makes at least one inference and supports it with details and knowledge.', 'picks out details from the source.']),
    V15: levels(['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['weighs all three in detail for this enquiry, using content, purpose and context, and reaches a clear judgement.', 'explains how each is useful, with content, origin and knowledge.', 'explains how at least two are useful, or all three more simply.', 'uses details from the material with little explanation.', 'simple comments.']),
    A20: levels(four.b20, ['a full answer with detailed knowledge of the site’s physical remains, always linked to the question, and a clear judgement.', 'a good explanation that uses several features of the site.', 'explains some points and uses features of the site.', 'relevant points about the site with little explanation.', 'simple comments that could be about any site.'], 'In the exam this question has 5 more marks for spelling, punctuation, grammar and use of specialist terms.'),
  },
};
