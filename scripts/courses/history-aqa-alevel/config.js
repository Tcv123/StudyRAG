/* AQA A-level History (7042). Topic ids are AQA's option codes plus the number
   of the section in the specification: 2O.3 is Component 2, option O, section 3.
   The questions follow the styles of AQA's papers; the level descriptors are in
   our own words. Extracts and sources were written for this site.
     O4   rest of "Outline two ..."     O6  rest of "Outline three ..."   (recall checks)
     P10  full "Explain why ..." question (paragraph practice)
     E25  a statement                   "... Assess the validity of this view."
     X30  topic ~ Extract A ~ Extract B ~ Extract C          (Component 1)
     V30  topic ~ Source A ~ Source B ~ Source C             (Component 2)
   The OCR and Edexcel A-level courses reuse these rows in their own styles. */
const make = (bands, tops, note) => tops.map((t, i) => `Level ${5 - i} (${bands[i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${note}`;
const levels = {
  P10: 'Level 3 (8 to 10 marks): two or more reasons, each explained with exact evidence, and linked or weighed against each other.\nLevel 2 (4 to 7): reasons with some detail, but the explanation is thin or uneven.\nLevel 1 (1 to 3): general points or a description of events.\nThis is paragraph practice: the real papers set 25 and 30 mark questions.',
  E25: make(['21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'], [
    'a sharp, balanced argument from start to finish, with exact and well-chosen evidence. The judgement is fully supported.',
    'a clear, balanced answer with a good range of accurate evidence. The judgement has some support.',
    'understands the question and has relevant evidence, but is partly descriptive or one-sided.',
    'mostly description, or claims with little evidence. Only partly about the question.',
    'a few general or inaccurate points.'], 'All 25 marks are for AO1: knowledge used to argue and judge.'),
  X30: make(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], [
    'understands all three arguments very well and tests each one with exact knowledge. Each judgement is convincing.',
    'understands all three arguments and tests them with good knowledge, reaching supported judgements.',
    'explains the extracts with some knowledge, but the judgements are thin or uneven.',
    'picks out points from the extracts with only general comment.',
    'copies or rewords parts of the extracts.'], 'All 30 marks are for AO3. Take the extracts one at a time. There is no need to compare them.'),
  V30: make(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], [
    'weighs provenance, tone and content of all three sources with exact knowledge, and judges the value of each.',
    'covers provenance and content of all three with good knowledge, and judges their value.',
    'covers all three, but provenance or knowledge is thin, or the judgements are uneven.',
    'comments on one or two sources, or stays general.',
    'describes or copies the sources.'], 'All 30 marks are for AO2. Judge the value of each source in turn. There is no need to compare them.'),
};
const letters = 'ABC';
function practice(c, id) {
  if (c.length !== 3) return c;
  const [code, text, points] = c;
  if (/^O[46]$/.test(code)) return [code[1], 'Outline', `Outline ${code === 'O6' ? 'three' : 'two'} ${text}`, `${points}; Total ${code[1]}; This is a recall check: the real papers set essays`];
  const out = q => [code.slice(1), { P10: 'Explain', E25: 'Assess the validity', X30: 'How convincing are the extracts?', V30: 'Assess the value of the sources' }[code], q, `${points} @@ ${code}`];
  if (code === 'P10') return out(text);
  if (code === 'E25') return out(`"${text}" Assess the validity of this view.`);
  const [topic, ...parts] = text.split(' ~ ');
  if (parts.length !== 3) throw new Error(`${id}: ${code} needs a topic and three parts`);
  if ((code === 'X30') !== (id[0] === '1')) throw new Error(`${id}: ${code} belongs to the other component`);
  if (code === 'X30') return out(`${parts.map((p, i) => `Extract ${letters[i]}: ${p}`).join('\n')}\n(The extracts were written for this question.)\nUsing your understanding of the historical context, assess how convincing the arguments in these three extracts are in relation to ${topic}.`);
  if (code === 'V30') return out(`${parts.map((p, i) => `Source ${letters[i]}: ${p}`).join('\n')}\n(Written or adapted for practice, so do not quote these as real sources.)\nWith reference to these sources and your understanding of the historical context, assess the value of these three sources to an historian studying ${topic}.`);
  throw new Error(`${id}: no style ${code}`);
}
function written(c, id) {
  if (c.length !== 3) return c;
  const [marks, , q, ms] = practice(c, id);
  return [marks, q, c[2], ms.split(' @@ ')[1] || `1 mark for identifying each one and 1 more for exact detail. Total ${marks}. This is a recall check: the real papers set essays.`];
}
const list = (code, name, parts) => Object.fromEntries(parts.map((p, i) => [`${code}.${i + 1}`, `${name}: ${p}`]));
module.exports = {
  practice, written, levels, practiceCount: 20,
  subject: 'History', board: 'AQA', level: 'alevel', levelName: 'A-level', code: '7042',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    ...list('1A', 'The Crusades', ['The First Crusade, c1071–99', 'The Crusader States and the Second Crusade, c1099–1149', 'The Muslim Counter-Crusade, 1149–87', 'The Third and Fourth Crusades, 1187–1204']),
    ...list('1B', 'Golden Age Spain', ['The Forging of a New State, 1469–1516', 'The Drive to “Great Power” Status, 1516–56', 'Philip II: the “Golden Age”, 1556–98', 'Philip II: Spain the “Great Power”, 1556–98']),
    ...list('1C', 'Tudors', ['Henry VII, 1485–1509', 'Henry VIII, 1509–47', 'Mid-Tudor Crisis, 1547–63', 'Triumph of Elizabeth, 1563–1603']),
    ...list('1D', 'Stuart Britain', ['Monarchs and Parliaments, 1603–29', 'Revolution, 1629–49', 'Republic to Restored Monarchy, 1649–78', 'Constitutional Monarchy, 1678–1702']),
    ...list('1E', 'Russia 1682–1796', ['Establishing Authority, 1682–1707', 'Increasing the Glory of Russia, 1707–25', 'The Era of Palace Coups, 1725–62', 'Catherine the Great, 1762–96']),
    ...list('1F', 'Industrial Britain', ['Pressure for Change, 1783–1812', 'Government and a Changing Society, 1812–32', 'Political Change and Social Reform, 1832–46', 'Economy, Society and Politics, 1846–85']),
    ...list('1G', 'Challenge and Transformation', ['Reform and Challenge, 1851–86', 'Challenges to the Status Quo, 1886–1914', 'The Great War and its Impact, 1914–39', 'Transformation and Change, 1939–64']),
    ...list('1H', 'Tsarist and Communist Russia', ['Preserving Autocracy, 1855–94', 'Collapse of Autocracy, 1894–1917', 'Communist Dictatorship, 1917–41', 'Stalinism and Reaction, 1941–64']),
    ...list('1J', 'British Empire', ['The Development of Imperialism, 1857–90', 'Imperial Consolidation, 1890–1914', 'Imperialism Challenged, 1914–47', 'The Winds of Change, 1947–67']),
    ...list('1K', 'USA', ['The Gilded Age, 1865–90', 'Populism, Progressivism and Imperialism, 1890–1920', 'Crisis of Identity, 1920–45', 'The Superpower, 1945–75']),
    ...list('1L', 'Quest for Stability: Germany', ['The Kaiserreich, 1871–1914', 'Empire to Democracy, 1914–29', 'The Nazi Experiment, 1929–49', 'Division to Unity, 1949–91']),
    ...list('2A', 'The Angevin Kings', ['The Restoration of Royal Authority, 1154–66', 'The Crisis of Royal Authority, 1166–74', 'The Struggle for Royal Authority, 1174–89', 'Richard I, 1189–99', 'King John, 1199–1214', 'The End of John’s Reign, 1214–16']),
    ...list('2B', 'Wars of the Roses', ['Origins of the Conflict, 1450–59', 'War of the Barons, 1459–61', 'Triumph of the Yorkists, 1461–71', 'Edward IV, 1471–83', 'Downfall of the Yorkist Monarchy, 1483–86', 'End of the Yorkist Dynasty, 1486–99']),
    ...list('2C', 'Reformation in Europe', ['The Condition of the Church, c1500–17', 'The Challenge of Luther, 1517–21', 'The Protestant Challenge, 1521–31', 'The Expansion of the Reformation, 1531–41', 'The Second Wave of Protestant Reform, 1541–64', 'The Catholic Reformation, 1531–64']),
    ...list('2D', 'Religious Conflict', ['The Church in c1529', 'The Break from Rome, c1529–36', 'Change and Reaction, 1536–47', 'A More Protestant Nation, 1547–53', 'Papal Authority Restored, 1553–58', 'The Church of England, 1558–c1570']),
    ...list('2E', 'English Revolution', ['The Emergence of Conflict, 1625–29', 'An Experiment in Absolutism, 1629–40', 'The Crisis of Parliament, 1640–42', 'War and Radicalism, 1642–46', 'Disintegration, 1646–49', 'Experiments in Government, 1648–60']),
    ...list('2H', 'France in Revolution', ['The Origins of the Revolution, 1774–89', 'Constitutional Monarchy, 1789–92', 'The Terror, 1792–95', 'The Directory and Napoleon’s Rise, 1795–99', 'Napoleon’s Impact on France, 1799–1815', 'Napoleon’s Impact on Europe, 1799–1815']),
    ...list('2J', 'America: A Nation Divided', ['North and South, c1845', 'Expansion and Compromise, 1845–54', 'The Outbreak of the Civil War, 1854–61', 'The Civil War, 1861–65', 'The Aftermath of War, 1865–67', 'Radical Reconstruction, 1867–77']),
    ...list('2L', 'Italy and Fascism', ['The Crisis of Liberal Italy, 1900–15', 'Collapse of Liberal Italy, 1915–22', 'Establishment of Fascist Italy, 1922–26', 'Fascist Society, 1926–40', 'Fascist Foreign Policy, 1926–40', 'Fascist Italy and War, 1940–45']),
    ...list('2M', 'Wars and Welfare', ['The Liberal Crisis, 1906–14', 'The Impact of War, 1914–22', 'The Search for Stability, 1922–29', 'The Hungry Thirties, 1929–39', 'The People’s War and Peace, 1939–51', 'Never Had It So Good? 1951–57']),
    ...list('2N', 'Revolution and Dictatorship', ['Dissent and Revolution, 1917', 'Bolshevik Consolidation, 1918–24', 'Stalin’s Rise to Power, 1924–29', 'Economy and Society, 1929–41', 'Stalinism, Politics and Control, 1929–41', 'War and Dictatorship, 1941–53']),
    ...list('2O', 'Democracy and Nazism', ['Early Years of Weimar, 1918–24', 'The Golden Age of Weimar, 1924–28', 'The Collapse of Democracy, 1928–33', 'The Nazi Dictatorship, 1933–39', 'The Racial State, 1933–41', 'The Impact of War, 1939–45']),
    ...list('2P', 'Transformation of China', ['Origins of the Civil War, 1936–46', 'Communist Victory and Consolidation, 1946–52', 'The Transition to Socialism, 1952–62', 'Reform and Control, 1962–66', 'The Cultural Revolution, 1966–76', 'China under Deng, 1976–97']),
    ...list('2Q', 'The American Dream', ['Truman, 1945–52', 'Eisenhower, 1952–60', 'Kennedy, 1960–63', 'Johnson, 1963–68', 'Nixon, 1968–74', 'The USA after Nixon, 1974–80']),
    ...list('2R', 'The Cold War', ['Origins, 1945–49', 'The Widening Cold War, 1949–55', 'The Global War, 1955–63', 'Confrontation and Co-operation, 1963–72', 'The Brezhnev Era, 1972–85', 'The Ending, 1985–91']),
    ...list('2S', 'Making of Modern Britain', ['The Affluent Society, 1951–64', 'The Sixties, 1964–70', 'The End of Post-War Consensus, 1970–79', 'The Impact of Thatcherism, 1979–87', 'Towards a New Consensus, 1987–97', 'The Era of New Labour, 1997–2007']),
    ...list('2F', 'The Sun King', ['The Regency, 1643–61', 'Absolutism at Home, 1661–85', 'Louis XIV and Europe, 1661–85', 'Challenges at Home, 1685–1715', 'Challenges in Europe, 1685–97', 'France Defeated, 1697–1715']),
    ...list('2G', 'Birth of the USA', ['Britain and the Colonies, 1760–63', 'Enforcing the Colonial Relationship, 1763–74', 'Ending the Colonial Relationship, 1774–76', 'The War of Independence, 1776–83', 'Founding the Republic, 1776–89', 'Washington and Adams, 1789–1801']),
    ...list('2K', 'International Relations', ['The Great Powers, c1890–1900', 'The Great Powers and Crises, 1900–11', 'The Coming of War, 1911–17', 'The End of War and the Peace Settlement, 1917–23', 'Attempts at Maintaining Peace, 1923–35', 'The Coming of War, 1935–41']),
    ...list('2T', 'Crisis of Communism', ['De-Stalinisation, 1953–64', 'Years of Stagnation, 1964–85', 'The Gorbachev Revolution, 1985–2000', 'Soviet Satellites, 1953–68', '‘Real Existing Socialism’, 1968–80', 'Collapse of the Soviet Empire, 1980–2000']),
  },
  diagrams: require('./diagrams.js'),
};
