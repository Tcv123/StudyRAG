/* WJEC Eduqas GCSE (9-1) History (C100). Topic ids are Eduqas's option codes plus
   a part number. Eduqas lists seven key questions for each depth and period study;
   here they are grouped into three topics. Each thematic study has four time
   periods and then the named historic site (.5), which is the 2026 and 2027 one.
   Level descriptors are in our own words. */
const levels = (bands, tops, note) => [...tops.map((t, i) => `Band ${tops.length - i} (${bands[i]} marks): ${t}`), note].filter(Boolean).join('\n');
/* Practice and written rows are "CODE | question | points":
   British depth (1A to 1D)
     L4   Source A ~ Source B ~ topic
     R8   Source C ~ issue
     G12  the whole question ("Why was ... significant in ...?")
     K10  topic ~ first ~ second ~ third ~ fourth
     V16  Interpretation ~ topic     (or a one-line statement)
   Non-British depth (1E to 1H)
     T5   Source A ~ topic
     P8   Source B ~ where it was made
     N10  view ~ Interpretation 1 ~ Interpretation 2
     M11  Source C ~ Source D ~ topic
     V16  statement
   Period (2A to 2D)
     D5   rest of "Describe ..."
     X6   the whole question ("How far did ... change ...?")
     O9   context ~ first ~ second ~ third
     Y8   rest of "Explain why ..."
     Q12  the whole question ("How important was ...?")
   Thematic (2E to 2H)
     Z4   Source A ~ Source B ~ Source C ~ topic
     B6   Source D ~ Source E ~ topic
     D5   rest of "Describe ..."
     Y9   rest of "Explain why ..."
     C16  rest of "Outline how ..."
     F8   rest of "Describe two main features of ..."       (site)
     H12  rest of "Explain why ..."                         (site) */
const commands = { L4: 'What can be learnt?', R8: 'How accurate is the source?', G12: 'Why was it significant?', K10: 'Explain the connections', V16: 'How far do you agree?',
  T5: 'Describe, using the source', P8: 'What was the purpose?', N10: 'Do the interpretations support the view?', M11: 'Which source is more useful?',
  D5: 'Describe', X6: 'How far did it change?', O9: 'Arrange in order of significance', Y8: 'Explain why', Q12: 'How important?',
  Z4: 'One similarity, one difference', B6: 'Which source is more reliable?', Y9: 'Explain why', C16: 'Outline the changes', F8: 'Describe two features', H12: 'Explain the significance' };
const kind = id => (/^1[A-D]/.test(id) ? 'british' : /^1/.test(id) ? 'world' : /^2[A-D]/.test(id) ? 'period' : /\.5$/.test(id) ? 'site' : 'theme');
/* Rows reused from the other boards are turned into Eduqas question types, so they
   always show C100 wording and marks. A type with no match here stops the build. */
const why = (t, id) => { const s = t.split(' ~ ')[0]; return { period: ['Y8', s], theme: ['Y9', s], site: ['Y9', s] }[kind(id)]; };
const stop = t => t.replace(/\.$/, '');
const depth = (t, id) => (/british|world/.test(kind(id)) ? ['V16', t.split(' ~ ')[0]] : null);
const noWhy = t => t.replace(/^why /, '');
const like = {
  W12: why, W10: (t, id) => (/^why /.test(t) ? why(noWhy(t), id) : null), E10: (t, id) => (/^why /.test(t) ? why(noWhy(t), id) : null), E8: (t, id) => (/^why /.test(t) ? why(noWhy(t), id) : null),
  J16: depth, J18: depth, J24: depth, E16: depth, H18: depth, F25: depth, H8: (t, id) => (kind(id) === 'british' ? ['V16', t] : depth(t, id)), H16: depth, J20: depth,
  G8: (t, id) => (kind(id) === 'british' ? ['G12', `Explain the significance of ${stop(t)}.`] : null), I8: (t, id) => (kind(id) === 'british' ? ['G12', `Explain the significance of ${stop(t)}.`] : kind(id) === 'period' && t.includes(' for ') ? ['Y8', t.replace(' for ', ' was important for ')] : null),
  S9: (t, id) => (/period|theme/.test(kind(id)) ? ['D5', t] : null),
  P4: (t, id) => (kind(id) === 'world' ? ['T5', t] : null),
  U8: (t, id) => (kind(id) === 'world' && t.split(' ~ ').length === 3 ? ['M11', t] : null), S10: (t, id) => (kind(id) === 'world' ? ['M11', t] : null),
};
const made = n => `(Written for practice, so ${n > 1 ? 'they may not be real historical sources' : 'it may not be a real historical source'}.)`;
function ask(code, text) {
  const p = text.split(' ~ ');
  switch (code) {
    case 'L4': return `Source A: ${p[0]}\nSource B: ${p[1]}\n${made(2)}\nWhat can be learnt from Sources A and B about ${stop(p[2])}?`;
    case 'R8': return `Source C: ${p[0]}\n${made(1)}\nTo what extent does this source accurately reflect ${stop(p[1])}? In your answer, refer to the strengths and limitations of the source and use your own knowledge.`;
    case 'G12': case 'X6': case 'Q12': return text;
    case 'K10': return `Explain the connections between TWO of the following that are to do with ${p[0]}.\n${p.slice(1).map(x => `• ${x}`).join('\n')}`;
    case 'V16': return p[1] ? `Interpretation (written for this question): ${p[0]}\nHow far do you agree with this interpretation of ${stop(p[1])}? Use your own knowledge of how and why interpretations of this issue differ.`
      : `"${p[0]}" To what extent do you agree with this interpretation? Use your own knowledge of how and why interpretations of this issue differ.`;
    case 'T5': return `Source A: ${p[0]}\n${made(1)}\nUse Source A and your own knowledge to describe ${stop(p[1])}.`;
    case 'P8': return `Source B: ${p[0]}\n${made(1)}\nWhat was the purpose of Source B? Use details from the source and your own knowledge of the historical context.`;
    case 'N10': return `Interpretation 1 (written for this question): ${p[1]}\nInterpretation 2 (written for this question): ${p[2]}\nDo the interpretations support the view that ${stop(p[0])}? In your answer, refer to how and why the interpretations differ.`;
    case 'M11': return `Source C: ${p[0]}\nSource D: ${p[1]}\n${made(2)}\nWhich of the sources is more useful to a historian studying ${stop(p[2])}? Refer to the content and authorship of the sources and use your own knowledge.`;
    case 'D5': return `Describe ${stop(text)}.`;
    case 'O9': return `These three are to do with ${p[0]}:\n${p.slice(1).map(x => `• ${x}`).join('\n')}\nArrange them in order of their significance. Explain your choices.`;
    case 'Y8': case 'Y9': case 'H12': return `Explain why ${stop(text)}.`;
    case 'Z4': return `Source A: ${p[0]}\nSource B: ${p[1]}\nSource C: ${p[2]}\n${made(3)}\nUse Sources A, B and C to identify one similarity and one difference in ${stop(p[3])}.`;
    case 'B6': return `Source D: ${p[0]}\nSource E: ${p[1]}\n${made(2)}\nWhich of the two sources is more reliable to a historian studying ${stop(p[2])}? Refer to the content and authorship of the sources and use your own knowledge.`;
    case 'C16': return `Outline how ${stop(text)}. In your answer, write a structured account that covers three historical eras and shows change and continuity.`;
    case 'F8': return `Describe two main features of ${stop(text)}.`;
  }
}
const short = { Z4: '2 marks for a clear similarity and 2 marks for a clear difference, each taken from the sources. Total 4.' };
function row(c, id) {
  let [code, text, points] = c;
  if (c.length !== 3) return null;
  if (like[code]) { const r = like[code](text, id); if (!r) return null; [code, text] = r; }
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
const part = (id, name, parts) => Object.fromEntries(parts.map((p, i) => [`${id}.${i + 1}`, `${name}: ${p}`]));
const source = ['a full judgement that uses the content, the author and the context, with detailed knowledge.', 'a partial judgement that uses content and some context or authorship.', 'mostly repeats the source, with general comments.'];
module.exports = {
  practice, written, practiceCount: 20,
  subject: 'History', board: 'Eduqas', level: 'gcse', levelName: 'GCSE', code: 'C100',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    ...part('1A', 'Conflict and Upheaval', ['The Hundred Years’ War', 'The Black Death', 'The Peasants’ Revolt']),
    ...part('1B', 'The Elizabethan Age', ['Government and Religion', 'Rich, Poor and Entertainment', 'The Catholic Threat and the Armada']),
    ...part('1C', 'Empire, Reform and War', ['The Boer War and Politics', 'Social Reform, Suffrage and Culture', 'The First World War']),
    ...part('1D', 'Austerity, Affluence and Discontent', ['The Economy, 1951–70', 'A Changing Society', 'Immigration and the 1970s']),
    ...part('1E', 'The Crusades', ['The Papacy and the Call to Crusade', 'The First Crusade and the Crusader States', 'The Second Crusade and its Effects']),
    ...part('1F', 'Voyages of Discovery', ['Columbus and the Explorers', 'The Aztecs and Cortés', 'Conquest and its Effects']),
    ...part('1G', 'Germany in Transition', ['Weimar Germany, 1919–29', 'The End of Weimar and Nazi Control', 'Nazi Policy, Terror and the Road to War']),
    ...part('1H', 'USA, A Nation of Contrasts', ['Immigration, Religion and Race', 'Crime, Boom and Crash', 'Entertainment and Women']),
    ...part('2A', 'Development of the USA', ['Depression to Affluence', 'Civil Rights, Politics and Society', 'The Cold War and World Peace']),
    ...part('2B', 'Development of Germany', ['Weimar and the Rise of the Nazis', 'Life under the Nazis and War', 'Divided and Reunited, 1945–91']),
    ...part('2C', 'Development of the USSR', ['Stalin’s Rule', 'War and Cold War', 'Khrushchev to Collapse']),
    ...part('2D', 'Development of the UK', ['The Twenties and the Depression', 'The Home Front and Post-war Britain', 'The Sixties to Thatcher']),
    ...part('2E', 'Crime and Punishment', ['c500–c1500', 'c1500–c1700', 'c1700–c1900', 'c1900–present', 'Policing in Liverpool (2027 site)']),
    ...part('2F', 'Health and Medicine', ['c500–c1500', 'c1500–c1700', 'c1700–c1900', 'c1900–present', 'Letchworth Garden City (2027 site)']),
    ...part('2G', 'Warfare', ['c500–c1500', 'c1500–c1700', 'c1700–c1900', 'c1900–present', 'Chatham Dockyard (2027 site)']),
    ...part('2H', 'Entertainment and Leisure', ['c500–c1500', 'c1500–c1700', 'c1700–c1900', 'c1900–present', 'Glastonbury Festival (2027 site)']),
  },
  levels: {
    L4: levels(['3 to 4', '1 to 2'], ['uses both sources to say what can be learnt about the topic.', 'picks out details, or uses only one source.'], 'You do not need your own knowledge for this question.'),
    R8: levels(['6 to 8', '3 to 5', '1 to 2'], ['weighs the strengths and limits of the source against detailed knowledge, with a clear judgement on its accuracy.', 'tests parts of the source against knowledge.', 'mostly repeats the source.']),
    G12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['explains fully why it mattered, with detailed knowledge and a well-supported judgement.', 'explains why it mattered, with good knowledge.', 'some explanation, but parts only describe.', 'mostly describes, with simple comments.']),
    K10: levels(['8 to 10', '5 to 7', '3 to 4', '1 to 2'], ['explains fully how the two affected each other, with detailed knowledge.', 'explains some links between the two.', 'knows about both, but the links are simple.', 'describes one or both with no link.']),
    V16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['weighs the interpretation against other views in detail, explains why views differ, and reaches a well-supported judgement.', 'discusses the interpretation and another view, with a judgement.', 'some support or challenge with knowledge, but one-sided.', 'simple comments about the interpretation.'], 'In the exam this question has 3 more marks for spelling, punctuation, grammar and use of specialist terms.'),
    T5: levels(['4 to 5', '2 to 3', '1'], ['uses the source and detailed knowledge to describe the topic fully.', 'uses the source or knowledge for a partial description.', 'copies a detail from the source.']),
    P8: levels(['6 to 8', '3 to 5', '1 to 2'], ['explains fully why it was made, by whom and for whom, using details and the context.', 'explains the message, with some purpose or context.', 'describes the source.']),
    N10: levels(['8 to 10', '5 to 7', '3 to 4', '1 to 2'], ['compares both with the view, explains how and why they differ, and reaches a clear judgement.', 'compares both with the view and says something about why they differ.', 'uses the content of the interpretations simply.', 'copies or makes general comments.']),
    M11: levels(['9 to 11', '6 to 8', '3 to 5', '1 to 2'], ['weighs both sources by content, author and context, and reaches a well-supported judgement.', 'weighs both sources, with some context or authorship, and a judgement.', 'uses the content of the sources to say how they are useful.', 'simple comments about one or both.']),
    D5: levels(['4 to 5', '2 to 3', '1'], ['a full description with accurate detail.', 'a partial description with some detail.', 'a simple comment.']),
    X6: levels(['5 to 6', '3 to 4', '1 to 2'], ['analyses how much changed, with detail and a clear judgement.', 'explains some change, with a simple judgement.', 'describes, with little about change.']),
    O9: levels(['7 to 9', '4 to 6', '1 to 3'], ['explains the significance of all three, and gives reasons for the order by comparing them.', 'explains the significance of some, with some reasons for the order.', 'mostly describes them.']),
    Y8: levels(['6 to 8', '3 to 5', '1 to 2'], ['explains several reasons in detail, always linked to the question.', 'explains some reasons, with accurate knowledge.', 'describes, with little explanation.']),
    Q12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['weighs the named issue against other factors in detail, with a well-supported judgement.', 'explains the named issue and other factors, with a judgement.', 'explains the named issue or other factors simply.', 'simple comments.']),
    B6: levels(['5 to 6', '3 to 4', '1 to 2'], source),
    Y9: levels(['7 to 9', '4 to 6', '1 to 3'], ['explains several reasons fully, with detailed knowledge.', 'explains some reasons, with accurate knowledge.', 'describes, with little explanation.']),
    C16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['a detailed, well-ordered account of all three eras, with clear explanation of change and continuity.', 'an ordered account of the three eras that shows change.', 'a partial account, or one era is missing.', 'a few points with little sense of time.'], 'In the exam this question has 4 more marks for spelling, punctuation, grammar and use of specialist terms.'),
    F8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['two clear features, both described in accurate detail.', 'two features with some detail.', 'one feature in detail, or two simply.', 'a simple comment about the site.']),
    H12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['explains fully what the site shows about change over time, with detailed knowledge and a clear judgement.', 'explains why the site matters, with good knowledge.', 'some explanation, but parts only describe.', 'simple comments about the site.']),
  },
};
