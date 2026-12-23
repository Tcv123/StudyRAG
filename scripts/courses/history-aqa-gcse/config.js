/* AQA GCSE History (8145). Topic ids are AQA's option codes plus the part number:
   1AB.2 is Paper 1, Section A, option B (Germany), part two. The level
   descriptors are in our own words, following AQA's four levels. */
const levels = (bands, tops, note) => [
  `Level 4 (${bands[0]} marks): ${tops[0]}`, `Level 3 (${bands[1]}): ${tops[1]}`,
  `Level 2 (${bands[2]}): ${tops[2]}`, `Level 1 (${bands[3]}): ${tops[3]}`, note].filter(Boolean).join('\n');
const four = ['7 to 8', '5 to 6', '3 to 4', '1 to 2'];
const spag = 'The full exam question has 4 more marks for spelling, punctuation, grammar and use of specialist terms.';
/* Practice rows can be written in short form as "CODE | question | points":
     D4   question                          "Describe two ..."
     W8           question as it is
     A8           rest of "Write an account of how ..."
     E16          statement                 "'...' How far do you agree ..."
     H16          statement ~ site
     S4           Source A described ~ what it shows ("Source A is critical of ...")
     U12          Source B ~ Source C ~ topic      U8  Source A ~ topic
     F16          full factor question ("Has war been the main factor in ...")
     G8           rest of "Explain the significance of ..."
     M8           first ~ second ~ 'similar' or 'different'
     H8           Interpretation A ~ topic
     B12  stem ~ first bullet ~ second bullet
     I4 R4 C8   subject ~ interpretation A ~ interpretation B */
const commands = { D4: 'Describe', W8: 'In what ways?', B12: 'Which was more important?', I4: 'How do they differ?', R4: 'Why might they differ?', C8: 'Which is more convincing?',
  S4: 'How do you know?', U12: 'How useful are the sources?', U8: 'How useful is the source?', A8: 'Write an account', G8: 'Explain the significance', M8: 'Compare', H8: 'How convincing?', E16: 'How far do you agree?', F16: 'Has it been the main factor?', H16: 'How far do you agree?' };
const asks = { I4: s => `How does Interpretation B differ from Interpretation A about ${s}? Explain your answer using Interpretations A and B.`,
  R4: s => `Why might the authors of Interpretations A and B have a different view about ${s}?`,
  C8: s => `Which interpretation do you find more convincing about ${s}? Explain your answer using Interpretations A and B and your contextual knowledge.` };
const recall = 'This is a recall check, not an exam-style question.';
function practice(c, id) {
  const [code, text, points] = c;
  if (c.length !== 3 || !commands[code]) return c;
  let q = text;
  if (code === 'B12') { const [stem, a, b] = text.split(' ~ '); q = `${stem}\n• ${a}\n• ${b}\nExplain your answer with reference to both.`; }
  if (asks[code]) { const [s, a, b] = text.split(' ~ '); q = `Interpretation A (written for this question): ${a}\nInterpretation B (written for this question): ${b}\n${asks[code](s)}`; }
  if (code === 'D4') q = `Describe two ${text}`;
  const know = 'and your contextual knowledge.';
  const parts = text.split(' ~ ');
  if (code === 'A8') q = `Write an account of how ${text}`;
  if (code === 'E16') q = `"${text}" How far do you agree with this statement? Explain your answer.`;
  if (code === 'F16') q = text;
  if (code === 'H16') q = `"${parts[0]}" How far does a study of ${parts[1]} support this statement? Explain your answer.`;
  if (code === 'G8') q = `Explain the significance of ${text}`;
  if (code === 'M8') q = `Explain two ways in which ${parts[0]} and ${parts[1]} were ${parts[2]}.`;
  if (code === 'S4') q = `Source A: ${parts[0]}\n(Written for practice, so it may not be a real historical source.)\n${parts[1]} How do you know? Explain your answer using Source A ${know}`;
  if (code === 'U8') q = `Source A: ${parts[0]}\n(Written for practice, so it may not be a real historical source.)\nHow useful is Source A to a historian studying ${parts[1]}? Explain your answer using Source A ${know}`;
  if (code === 'U12') q = `Source B: ${parts[0]}\nSource C: ${parts[1]}\n(Written for practice, so they may not be real historical sources.)\nHow useful are Sources B and C to a historian studying ${parts[2]}? Explain your answer using Sources B and C ${know}`;
  if (code === 'H8') q = `Interpretation A (written for this question): ${parts[0]}\nHow convincing is Interpretation A about ${parts[1]}? Explain your answer using Interpretation A ${know}`;
  return [code.replace(/\D/g, ''), commands[code], q, code === 'D4' ? points + (id.startsWith('1A') ? '' : `; ${recall}`) : `${points} @@ ${code}`];
}
/* Written diagnostic rows can be "CODE | question | model points" too. */
function written(c, id) {
  if (c.length !== 3 || !commands[c[0]]) return c;
  const [marks, , q] = practice(c, id);
  return [marks, q, c[2], c[0] === 'D4' ? `For each one: 1 mark for identifying it and 1 mark for adding detail. Total 4.${id.startsWith('1A') ? '' : ` ${recall}`}` : c[0]];
}
module.exports = {
  practice, written, practiceCount: 20,
  subject: 'History', board: 'AQA', level: 'gcse', levelName: 'GCSE', code: '8145',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    '1AA.1': 'America 1840–1895: Expansion', '1AA.2': 'America 1840–1895: Conflict across America', '1AA.3': 'America 1840–1895: Consolidation',
    '1AB.1': 'Germany 1890–1945: Growth of Democracy', '1AB.2': 'Germany 1890–1945: The Depression', '1AB.3': 'Germany 1890–1945: Life under the Nazis',
    '1AC.1': 'Russia 1894–1945: The End of Tsardom', '1AC.2': 'Russia 1894–1945: Lenin’s New Society', '1AC.3': 'Russia 1894–1945: Stalin’s USSR',
    '1AD.1': 'America 1920–1973: The Boom', '1AD.2': 'America 1920–1973: Bust and New Deal', '1AD.3': 'America 1920–1973: Post-war America',
    '1BA.1': 'First World War: Causes', '1BA.2': 'First World War: Stalemate', '1BA.3': 'First World War: Ending the War',
    '1BB.1': 'Inter-war Years: Peacemaking', '1BB.2': 'Inter-war Years: League of Nations', '1BB.3': 'Inter-war Years: Origins of War',
    '1BC.1': 'East and West: Origins of the Cold War', '1BC.2': 'East and West: Development of the Cold War', '1BC.3': 'East and West: Transformation of the Cold War',
    '1BD.1': 'Asia: Conflict in Korea', '1BD.2': 'Asia: Escalation in Vietnam', '1BD.3': 'Asia: Ending of Conflict in Vietnam',
    '1BE.1': 'Gulf and Afghanistan: Tension in the Gulf', '1BE.2': 'Gulf and Afghanistan: War on Al-Qaeda', '1BE.3': 'Gulf and Afghanistan: Iraq War',
    '2AA.1': 'Health: Medicine Stands Still', '2AA.2': 'Health: Beginnings of Change', '2AA.3': 'Health: Revolution in Medicine', '2AA.4': 'Health: Modern Medicine',
    '2AB.1': 'Power: Challenging Feudalism', '2AB.2': 'Power: Challenging Royal Authority', '2AB.3': 'Power: Reform and Reformers', '2AB.4': 'Power: Equality and Rights',
    '2AC.1': 'Migration: Conquered and Conquerors', '2AC.2': 'Migration: Looking West', '2AC.3': 'Migration: Expansion and Empire', '2AC.4': 'Migration: Twentieth Century',
    '2BA.1': 'Normans: Conquest and Control', '2BA.2': 'Normans: Life under the Normans', '2BA.3': 'Normans: Church and Monasticism', '2BA.4': 'Normans: Battle of Hastings (2027 site)',
    '2BB.1': 'Edward I: Government and Rights', '2BB.2': 'Edward I: Life in Medieval England', '2BB.3': 'Edward I: Military Campaigns', '2BB.4': 'Edward I: Stirling Bridge (2027 site)',
    '2BC.1': 'Elizabeth: Court and Parliament', '2BC.2': 'Elizabeth: Life in Elizabethan Times', '2BC.3': 'Elizabeth: Troubles at Home and Abroad', '2BC.4': 'Elizabeth: Spanish Armada (2027 site)',
    '2BD.1': 'Restoration: Crown, Parliament and Plots', '2BD.2': 'Restoration: Life in Restoration England', '2BD.3': 'Restoration: Land, Trade and War', '2BD.4': 'Restoration: Raid on the Medway (2027 site)',
  },
  levels: {
    I4: 'Level 2 (3 to 4 marks): explains the difference by using details from both interpretations.\nLevel 1 (1 to 2): picks out simple details from one or both.',
    R4: 'Level 2 (3 to 4 marks): explains why the authors differ, using what is said about who they were, when they wrote or what they saw.\nLevel 1 (1 to 2): simple comments on who wrote them.',
    C8: levels(four, ['judges how convincing the interpretations are by using detailed knowledge that supports or challenges both.', 'uses knowledge to explain how convincing at least one of them is, with a simple judgement.', 'a simple reason linked to basic knowledge.', 'repeats what they say, or gives an opinion only.']),
    W8: levels(four, ['a complex explanation of more than one change, with detailed knowledge and links between groups or over time.', 'a developed explanation of more than one change, with accurate knowledge.', 'simple explanation of one or more changes.', 'general points with little knowledge.']),
    B12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['explains both bullet points in detail and reaches a judgement that weighs one against the other.', 'developed explanation of both bullet points.', 'simple explanation of one or both.', 'basic points about one or both.']),
    S4: 'Level 2 (3 to 4 marks): explains the view of the source, using its details and your own knowledge.\nLevel 1 (1 to 2): picks out a simple detail from the source.',
    U12: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], ['a judgement about both sources together, using what they say, where they come from and detailed knowledge.', 'developed explanation of how useful one or both are, using content and provenance.', 'simple comments on usefulness.', 'basic points taken from the sources.']),
    U8: levels(four, ['a judgement about how useful it is, using what it shows, where it comes from and detailed knowledge.', 'developed explanation of its usefulness, from its content and provenance.', 'simple comments on usefulness.', 'basic points taken from the source.']),
    A8: levels(four, ['a clear, ordered account in which each step is linked to the next and to the question, with detailed knowledge.', 'a developed account with some links between events.', 'a simple account of events.', 'a few basic facts.']),
    G8: levels(four, ['explains more than one way it mattered, both at the time and later, with detailed knowledge.', 'a developed explanation of why it mattered, with accurate knowledge.', 'a simple reason why it mattered.', 'basic facts only.']),
    M8: levels(four, ['explains two similarities or differences in depth, with detailed knowledge of both events.', 'a developed explanation of a similarity or difference, using both events.', 'a simple point of comparison.', 'basic facts about one or both events.']),
    H8: levels(four, ['judges how convincing the interpretation is, using detailed knowledge on several of its points.', 'a developed explanation that tests it against accurate knowledge.', 'a simple reason linked to basic knowledge.', 'repeats what it says.']),
    E16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['a sustained argument that explains the named factor and others in detail and reaches a supported judgement.', 'developed explanation of the named factor and at least one other.', 'simple explanation of one or more factors.', 'basic points.'], spag),
    F16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['a sustained argument that explains the named factor and others across time and reaches a supported judgement.', 'developed explanation of the named factor and at least one other, with examples from different times.', 'simple explanation of one or more factors.', 'basic points.'], spag),
    H16: levels(['13 to 16', '9 to 12', '5 to 8', '1 to 4'], ['a sustained argument that uses detailed knowledge of the site and of the wider period to reach a supported judgement.', 'developed explanation using the site and at least one other factor.', 'simple explanation with some knowledge of the site.', 'basic points about the site.']),
  },
};
