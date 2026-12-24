/* OCR A-level History A (H505). Ids are OCR's unit codes plus a part:
   Y1xx British period study and enquiry, Y2xx non-British period study,
   Y3xx thematic study (.1 to .4 themes, .5 to .7 depth studies).
   EQ is the Mid Tudor enquiry, which Y106 and Y107 share.
   The level descriptors are in our own words. Passages and sources were written
   for this site. Many rows come from the AQA A-level course and are turned into
   OCR's question styles here.
     O4 O6  rest of "Outline two/three ..."  (recall checks)
     P10    full "Explain why ..." question  (paragraph practice)
     E25    a statement                      "... How far do you agree?" (20 or 25)
     W10    question ~ (i) ~ (ii)            Y2xx short question (10)
     S30    view ~ A ~ B ~ C ~ D             Y1xx enquiry, four sources (30)
     C30    topic ~ A ~ B                    Y3xx depth study, two passages (30) */
const make = (bands, tops, note) => tops.map((t, i) => `Level ${tops.length - i} (${bands[i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${note}`;
const essay = [
  'answers the exact question throughout, with detailed and accurate evidence. Analysis leads to a fully supported judgement.',
  'keeps to the question, with accurate evidence and good analysis. The judgement is supported.',
  'mostly answers the question. Evidence is relevant and there is some analysis and a fair judgement.',
  'partly answers the question, with some evidence and simple explanation.',
  'limited focus. Mostly description, with a judgement that is not explained.',
  'a few general points about the topic.'];
const theme = [
  'answers the exact question across the whole period. It compares different parts of the period throughout, with accurate detail, and reaches a fully supported judgement.',
  'covers most of the period and makes several developed comparisons. The judgement is supported.',
  'covers a good part of the period. Some points are compared, and there is a fair judgement.',
  'uses examples from different times, but mostly one after another with little comparison.',
  'narrow coverage or mostly description, with a judgement that is not explained.',
  'a few general points about the topic.'];
const thirty = ['26 to 30', '21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'];
const levels = {
  P10: 'Level 3 (8 to 10 marks): two or more reasons, each explained with exact evidence, and linked or weighed against each other.\nLevel 2 (4 to 7): reasons with some detail, but the explanation is thin or uneven.\nLevel 1 (1 to 3): general points or a description of events.\nThis is paragraph practice: the real papers set longer questions.',
  W10: make(['9 to 10', '7 to 8', '5 to 6', '3 to 4', '2', '1'], [
    'analyses both options with exact evidence, compares them and reaches a well-supported judgement.',
    'analyses both options with good evidence and reaches a supported judgement.',
    'explains both options and gives a judgement with some support.',
    'explains one well or both thinly, with a simple judgement.',
    'describes one or both, with little explanation.',
    'a general point about one of them.'], 'All 10 marks are for AO1. A choice with no comparison cannot reach the top.'),
  E20: make(['17 to 20', '13 to 16', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], essay, 'All 20 marks are for AO1.'),
  E25: make(['21 to 25', '17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], theme, 'All 25 marks are for AO1. Compare across the period: do not work through it one ruler or decade at a time.'),
  D25: make(['21 to 25', '17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], essay, 'This is planning practice. The real paper examines this depth study with two passages.'),
  S30: make(thirty, [
    'tests the view with all four sources, using their provenance and exact knowledge throughout, and reaches a convincing judgement.',
    'uses all four sources with good context and provenance, and reaches a supported judgement.',
    'uses the sources to answer the question, with some context or provenance, and gives a fair judgement.',
    'partly tests the view. The sources are used mostly for what they say.',
    'describes the sources, with a weak link to the view.',
    'a few points taken from the sources.'], 'All 30 marks are for AO2. The question is about how far the sources, as a set, support the view.'),
  C30: make(thirty, [
    'judges both interpretations in depth with exact knowledge and awareness of the wider debate, and explains convincingly which is stronger.',
    'judges both interpretations with good knowledge and reaches a supported choice.',
    'judges both with generally relevant knowledge and makes a fair choice.',
    'explains the interpretations with some knowledge, but the judgement is thin.',
    'mostly describes the passages, or tests one only by using the other.',
    'copies or rewords parts of the passages.'], 'All 30 marks are for AO3. Judge the argument, not who might have written it.'),
};
const LETTERS = 'ABCD';
const zone = id => (/^(EQ|Y1(01|03|04|05|09|12|13)\.[123]$|Y1(02|08|10|11)\.[567]$)/.test(id) ? 'enquiry' : /^Y3/.test(id) ? (/\.[1-4]$/.test(id) ? 'theme' : 'depth') : 'period');
function practice(c, id) {
  if (c.length !== 3) return c;
  const [code, text, points] = c;
  const z = zone(id);
  if (/^O[46]$/.test(code)) return [code[1], 'Outline', `Outline ${code === 'O6' ? 'three' : 'two'} ${text}`, `${points}; Total ${code[1]}; This is a recall check: the real papers set longer questions`];
  if (code === 'P10') return ['10', 'Explain', text, `${points} @@ P10`];
  if (code === 'E25') {
    const [n, level] = { theme: ['25', 'E25'], depth: ['25', 'D25'], period: ['20', 'E20'], enquiry: ['20', 'E20'] }[z];
    return [n, 'How far do you agree?', `"${text}" How far do you agree?`, `${points} @@ ${level}`];
  }
  const [first, ...parts] = text.split(' ~ ');
  const want = { W10: ['period', 2], S30: ['enquiry', 4], C30: ['depth', 2] }[code];
  if (!want) throw new Error(`${id}: no style ${code}`);
  if (parts.length !== want[1]) throw new Error(`${id}: ${code} needs ${want[1]} parts`);
  if (z !== want[0] || (code === 'W10' && !/^Y2/.test(id))) throw new Error(`${id}: ${code} does not belong to this unit`);
  if (code === 'W10') return ['10', 'Which of the following?', `${first}\n(i) ${parts[0]}\n(ii) ${parts[1]}\nExplain your answer with reference to both (i) and (ii).`, `${points} @@ W10`];
  if (code === 'S30') return ['30', 'How far do the sources support the view?', `${parts.map((p, i) => `Source ${LETTERS[i]}: ${p}`).join('\n')}\n(Written or adapted for practice, so do not quote these as real sources.)\nUsing these four sources in their historical context, assess how far they support the view that ${first}`, `${points} @@ S30`];
  return ['30', 'Which interpretation is more convincing?', `${parts.map((p, i) => `Passage ${LETTERS[i]}: ${p}`).join('\n')}\n(The passages were written for this question.)\nEvaluate the interpretations in both of the passages and explain which you think is more convincing as an explanation of ${first}`, `${points} @@ C30`];
}
function written(c, id) {
  if (c.length !== 3) return c;
  const [marks, , q, ms] = practice(c, id);
  return [marks, q, c[2], ms.split(' @@ ')[1] || `1 mark for identifying each one and 1 more for exact detail. Total ${marks}. This is a recall check: the real papers set longer questions.`];
}
/* Shared notes carry AQA exam tips: leave those out. Each page has its own OCR tip. */
const fix = s => s.split('\n').filter(l => !(/^! /.test(l) && /AQA/.test(l))).join('\n');
const list = (code, name, parts) => Object.fromEntries(parts.map((p, i) => [`${code}.${i + 1}`, `${name}: ${p}`]));
module.exports = {
  practice, written, levels, fix, practiceCount: 20,
  subject: 'History', board: 'OCR', level: 'alevel', levelName: 'A-level', code: 'H505',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    ...list('Y101', 'England 871–1016', ['Alfred and the Vikings, 871–99', 'Alfred and the governance of England', 'The Alfredian Renaissance', 'Edward the Elder, 899–924', 'Athelstan, 924–39', 'Edmund, Eadred and Edgar, 939–75', 'Aethelred and the Danish conquest, 975–1016']),
    ...list('Y102', 'England 1035–1107', ['Anglo-Saxon England, 1035–66', 'William’s invasion and the Battle of Hastings, 1066', 'William I and the consolidation of power, 1066–87', 'William I’s government and administration, 1066–87', 'William II (Rufus): power and government, 1087–1100', 'William II and the Church', 'The death of William II and the succession of Henry I, 1099–1107']),
    ...list('Y103', 'England 1199–1272', ['John and the Loss of Normandy', 'The Baronial Rebellion of 1215', 'John and the Church', 'The Minority of Henry III, 1216–32', 'Henry III’s Rule, 1232–58', 'Reform and Crisis, 1258–63', 'Simon de Montfort and Recovery, 1263–72']),
    ...list('Y104', 'England 1377–1455', ['Richard II’s minority and the Peasants’ Revolt, 1377–81', 'Richard II, his favourites and the Lords Appellant, 1381–88', 'Richard II’s personal rule and fall, 1389–99', 'Henry IV, 1399–1413', 'Henry V, 1413–22', 'The English war with France, 1422–53', 'Henry VI: from minority to the brink of civil war, 1422–55']),
    ...list('Y105', 'England 1445–1509', ['The Outbreak of the Wars of the Roses', 'The Early Actions of Richard, Duke of York', 'War and the Defeat of York, 1455–61', 'Edward IV’s First Rule and the Crisis of 1470–71', 'Edward IV and Richard III, 1471–85', 'Henry VII’s Rule in England', 'Henry VII’s Foreign Policy']),
    ...list('Y106', 'Early Tudors', ['Henry VII’s Government', 'Henry VII’s Foreign Policy', 'Henry VIII and Wolsey', 'Henry VIII after 1529']),
    ...list('Y107', 'Later Tudors', ['Elizabeth and Religion', 'Monarchy, Government and Parliament', 'Finance, Trade and Social Policy', 'The Later Years, 1588–1603']),
    ...list('EQ', 'Mid Tudor Crises', ['The Stability of the Monarchy', 'Religious Changes', 'Rebellion and Unrest']),
    ...list('Y108', 'Early Stuarts', ['James I and Parliament', 'James I and Religion', 'Charles I, 1625–40', 'Charles I and Parliament’s Victory, 1640–46', 'The Execution of Charles I, 1646–49', 'The Commonwealth and Protectorate, 1649–58', 'The Restoration, 1658–60']),
    ...list('Y109', 'The Making of Georgian Britain', ['The Last Years of Charles II, 1678–85', 'James II, 1685–88', 'The Glorious Revolution, 1688–89', 'The Revolutionary Settlement, 1689–1714', 'Politics, 1714–60', 'Society and the Economy, 1714–60', 'Foreign Policy, 1689–1763']),
    ...list('Y110', 'Pitt to Peel', ['Pitt the Younger, 1783–1801', 'Lord Liverpool and the Tories, 1812–30', 'British Foreign Policy, 1783–1830', 'Parliamentary Reform, 1785–1832', 'Peel and the Conservative Party, 1832–46', 'Peel and Social Reform, 1832–46', 'Peel and Pressure Groups, 1832–48']),
    ...list('Y111', 'Britain 1846–1918', ['From Whigs to Liberals, 1846–68', 'Gladstonian Liberalism, 1868–74', 'Disraelian Conservatism, 1846–80', 'Late Victorian Politics, 1880–1902', 'Political Issues, c1900–14', 'Social Issues, 1900–18', 'Britain at War, 1914–18']),
    ...list('Y112', 'Britain 1900–1951', ['Political Issues, c1900–14', 'Social Issues, 1900–18', 'Britain at War, 1914–18', 'British Politics, 1918–29', 'British Domestic Politics, 1929–39', 'Economic Issues, 1918–39', 'Domestic Politics, 1940–51']),
    ...list('Y113', 'Britain 1930–1997', ['Churchill’s View of Events, 1929–40', 'Churchill as Wartime Prime Minister', 'Churchill and International Diplomacy, 1939–51', 'Conservative Domination, 1951–64', 'Labour and Conservative Governments, 1964–79', 'Thatcher and the End of Consensus, 1979–97', 'Britain’s Position in the World, 1951–97']),
    ...list('Y201', 'The Rise of Islam c.550–750', ['The Middle East, c.550–620', 'The establishment of Islam, c.620–32', 'The Rightly Guided Caliphs, 632–61', 'The Umayyad Empire, 661–750']),
    ...list('Y202', 'Charlemagne 768–814', ['Charlemagne: war and conquest', 'Charlemagne: administration and internal affairs', 'The Carolingian Renaissance', 'Charlemagne: later kingship and imperial rule']),
    ...list('Y203', 'The Crusades', ['The First Crusade', 'The Crusader States in the 12th Century', 'The Second Crusade', 'The Third Crusade']),
    ...list('Y204', 'Genghis Khan and the Mongols c.1167–1405', ['Genghis Khan and the creation of the Mongol Empire, c.1167–1264', 'The reign of Khubilai Khan, 1264–94', 'The khanates, 1294–1405', 'The impact of the Mongols and contact between East and West']),
    ...list('Y205', 'Exploration, Encounters and Empire 1445–1570', ['Exploration', 'Encounters and conquest', 'Settlement and its consequences', 'The impact of empire on Europe']),
    ...list('Y206', 'Spain 1469–1556', ['Isabella and Ferdinand: Government', 'Isabella and Ferdinand: Religion', 'Charles I: Government and Religion', 'Overseas Policies and the Economy']),
    ...list('Y207', 'Charles V and the Reformation', ['The German Reformation, 1517–29', 'The Spread of Lutheranism, 1530–55', 'Charles V and the Ottoman Empire', 'Charles V and the Wars with France']),
    ...list('Y208', 'Philip II', ['Political Authority', 'Religion', 'Foreign Policy', 'The Netherlands']),
    ...list('Y209', 'African Kingdoms c.1400–c.1800', ['The Songhay Empire, c.1450–1591', 'The Kingdom of Kongo, c.1400–c.1709', 'The Kingdom of Benin, c.1500–c.1750', 'Oyo and Dahomey, 1608–c.1800']),
    ...list('Y210', 'Russia 1645–1741', ['Russia 1645–1698', 'The Reforms of Peter the Great', 'Foreign Relations, 1645–1725', 'Opposition and Reaction, 1645–1741']),
    ...list('Y211', 'The Mughal Empire 1526–1739', ['The foundation of the Mughal Empire, 1526–56', 'Akbar the Great, 1556–1605', 'Jahangir and Shah Jahan, 1605–58', 'Rule and decline, 1658–1739']),
    ...list('Y212', 'American Revolution', ['British Hegemony in America', 'The Causes of the American Revolution', 'The Revolution, 1774–83', 'The Early Republic, 1783–96']),
    ...list('Y213', 'French Revolution and Napoleon', ['Causes and the Events of 1789', 'October 1789 to the Directory, 1795', 'Napoleon Bonaparte to 1807', 'Decline and Fall, 1807–15']),
    ...list('Y214', 'France', ['The Reigns of Louis XVIII and Charles X, 1814–30', 'Louis Philippe and the 1848 Revolution', 'Domestic Policy under Napoleon III', 'Foreign and Imperial Policy, 1848–70']),
    ...list('Y215', 'Italy and Unification', ['Italy, 1789–1847', 'The Revolutions of 1848–49 and their Aftermath', 'The Kingdom of Italy, 1850–61', 'Italy, 1861–96']),
    ...list('Y216', 'USA in the 19th Century', ['Westward Expansion, 1803–c.1890', 'Native Americans', 'Sectional Tension, 1850–61', 'The Civil War, 1861–65']),
    ...list('Y217', 'Japan', ['Foreign Intrusion and Tokugawa Japan, 1853–68', 'Westernisation and Nationalism in Meiji Japan, 1868–1912', 'Foreign Relations and Overseas Expansion, 1868–1920', 'The Growth of Nationalism, 1920–37']),
    ...list('Y218', 'International Relations', ['The Causes and Nature of the First World War', 'The Paris Peace Conference and the League, 1919–35', 'Dictators and Appeasers, 1929–41', 'The Far East, 1918–41']),
    ...list('Y219', 'Russia', ['The Rule of Nicholas II', 'The 1917 Revolutions', 'The Civil War and Lenin', 'The Rule of Stalin']),
    ...list('Y220', 'Italy', ['Italy, 1896–1915', 'Italy, 1915–25', 'Fascist Domestic Policy, 1925–43', 'Fascist Foreign Policy, 1922–43']),
    ...list('Y221', 'Germany', ['The Weimar Republic, 1919–33', 'The Nazi Dictatorship, 1933–39', 'War and Defeat, 1939–49', 'Divided Germany, 1949–63']),
    ...list('Y222', 'The Cold War in Asia', ['Western Policies in Post-War Asia, 1945–79', 'The Korean War, 1950–53, and its Impact', 'Indochina, 1945–67', 'Wars in Vietnam and Cambodia, 1968–93']),
    ...list('Y223', 'Cold War in Europe', ['Origins to 1945', 'Development, 1946–55', 'The Cold War, 1956–84', 'The End, 1984–95']),
    ...list('Y224', 'Apartheid and Reconciliation', ['Establishing Apartheid, 1948–54', 'Apartheid and Growing Resistance, 1955–78', 'The Collapse of Apartheid, 1978–89', 'A New South Africa, 1989–99']),
    ...list('Y301', 'The Early Anglo-Saxons c.400–800', ['Kingship and kingdoms, c.400–800', 'Religion and the Christian Church, c.400–800', 'Economic and social life, c.400–800', 'Cultural change, c.400–800', 'Athelbald, Offa and the Mercian supremacy', 'Augustine and the process of Christianisation', 'Communities and kinship']),
    ...list('Y302', 'The Viking Age c.790–1066', ['Viking society, administration and livelihood, c.790–1066', 'Warfare and raids, c.790–1066', 'Settlements, c.790–1066', 'Culture and religion, c.790–1066', 'Raids on England in the late eighth and ninth centuries', 'The Danelaw', 'The Vikings in Ireland']),
    ...list('Y303', 'English Government and the Church 1066–1216', ['Main features of central government, 1066–1216', 'Local government and the Common Law, 1066–1216', 'The government of the Church, 1066–1216', 'The archbishops of Canterbury, 1066–1216', 'The reign of Henry I', 'The Civil War 1139–1154', 'The reign of Richard I in England']),
    ...list('Y304', 'The Church and Medieval Heresy c.1100–1437', ['The causes and nature of heretical movements, c.1100–1437', 'Support for heretical movements, c.1100–1437', 'The impact of heresy on the Church, c.1100–1437', 'Maintaining the authority of the Church, c.1100–1437', 'John Wycliffe and the Lollards to c.1420', 'The Mendicant Orders', 'Huss and the Hussites 1400–1436']),
    ...list('Y305', 'The Renaissance c.1400–c.1600', ['Artistic and cultural development, c.1400–c.1600', 'The role of the individual, c.1400–c.1600', 'Religion and religious change, c.1400–c.1600', 'The impact of war, c.1400–c.1600', 'The Venetian Renaissance', 'Savonarola', 'The French Renaissance']),
    ...list('Y306', 'Tudor Rebellions', ['Causes', 'Frequency and Nature', 'Impact on Government', 'Maintaining Stability', 'Depth Study: Pilgrimage of Grace', 'Depth Study: Western Rebellion', 'Depth Study: Tyrone’s Rebellion']),
    ...list('Y307', 'Tudor Foreign Policy', ['Aims and Methods, 1485–1603', 'Scotland and France, 1485–1603', 'Burgundy, the Netherlands and Spain, 1485–1603', 'The Impact on England, 1485–1603', 'Henry VIII’s Foreign Policy, 1509–20', 'The Loss of Calais, 1557–59', 'The Armada, 1588']),
    ...list('Y308', 'The Catholic Reformation 1492–1610', ['The nature of the Catholic Reformation, 1492–1610', 'Institutional reform: papacy, councils and orders', 'The role of individuals in the Catholic Reformation', 'The impact of the Catholic Reformation', 'The Council of Trent, 1545–1563', 'Philip II and Catholicism in Spain', 'The St Bartholomew\'s Day Massacre']),
    ...list('Y309', 'The Ascendancy of the Ottoman Empire 1453–1606', ['Sultans and the organisation of the state, 1453–1606', 'Imperial expansion, 1453–1606', 'Provinces, consolidation and society, 1453–1606', 'The impact on European rulers, 1453–1606', 'The fall of Constantinople, 1453', 'The Battle of Mohács, 1526', 'The Battle of Lepanto, 1571']),
    ...list('Y310', 'The Development of the Nation State: France 1498–1610', ['The French monarchy and central government, 1498–1610', 'Law, provincial government and society, 1498–1610', 'Religion, the Church and the state, 1498–1610', 'The impact of war on stability and unity, 1498–1610', 'Francis I and Renaissance Monarchy', 'The Massacre of St Bartholomew, 1572', 'Henry IV, 1589–1610']),
    ...list('Y311', 'The Origins and Growth of the British Empire 1558–1783', ['Drivers of imperial expansion, 1558–1783', 'The nature of colonial rule, 1558–1783', 'The impact of empire on Britain and its colonies, 1558–1783', 'The British Empire and European relations, 1558–1783', 'Elizabethan privateers, 1558–1603', 'Britain and its American colonies, 1660–1713', 'Clive and the East India Company: India, c.1730–1773']),
    ...list('Y312', 'Popular Culture and the Witchcraze', ['Popular culture', 'The growth and decline of persecution', 'The persecuted', 'The authorities and witchcraft', 'Southern Germany, c.1590–1630', 'Hopkins and the hunt of 1645–47', 'The Salem witch trials']),
    ...list('Y313', 'The Ascendancy of France', ['Absolute Monarchy and Ministers', 'Religion', 'Society and Opposition', 'France as an International Power', 'Depth Study: Richelieu, Court and Nobility', 'Depth Study: The Fronde', 'Depth Study: Versailles and Image-Making']),
    ...list('Y314', 'German Nationalism', ['Social and Intellectual Forces, 1789–1919', 'Economic Forces, 1789–1919', 'Political and Military Forces, 1789–1919', 'The Extent of Unification, 1789–1919', 'The 1848–49 Revolutions in Germany', 'Nationalism and Unification, 1867–71', 'Wilhelmine Germany and the Growth of Nationalism, 1884–1914']),
    ...list('Y315', 'The Changing Nature of Warfare', ['The Conduct of War, 1792–1945', 'Technological Change, 1792–1945', 'Planning, Preparation and Command, 1792–1945', 'War and the Home Front, 1792–1945', 'The French Revolutionary Wars, 1792–1802', 'The American Civil War, 1861–65', 'The Western Front, 1914–18']),
    ...list('Y316', 'Britain and Ireland', ['Opposition to the Union, 1791–1921', 'Support for the Union, 1791–1921', 'The Union and Reform, 1791–1921', 'The Irish Economy and Nationalism, 1791–1921', 'Rebellions and British Responses, 1791–1803', 'O’Connell and British Governments, 1823–41', 'The Crisis over Home Rule, 1908–14']),
    ...list('Y317', 'China and its Rulers', ['Government and Rulers', 'The Economy', 'Society', 'China and the Wider World', 'Depth Study: First Opium War', 'Depth Study: Boxer Uprising', 'Depth Study: Cultural Revolution']),
    ...list('Y318', 'Russia and its Rulers', ['The Nature of Government', 'Economy and Society', 'War and Revolution', 'Empire and Nationalities', 'Depth Study: Alexander II', 'Depth Study: Provisional Government', 'Depth Study: Khrushchev']),
    ...list('Y319', 'Civil Rights in the USA', ['African Americans', 'Trade Unions and Workers', 'Native Americans', 'Women', 'Depth Study: Gilded Age', 'Depth Study: New Deal', 'Depth Study: Black Power']),
    ...list('Y320', 'The British Empire', ['Governance and Administration', 'Opposition to British Rule', 'The Impact of Imperial Power', 'The Empire and International Relations', 'Depth Study: The War of 1857', 'Depth Study: Palestine 1914–48', 'Depth Study: Kenya 1945–65']),
    ...list('Y321', 'The Middle East', ['The Great Powers, 1908–2011', 'Zionism, Israel and the Palestinians, 1908–2011', 'Statehood and Pan-Arabism, 1908–2011', 'Religion, Ethnicity and Minorities, 1908–2011', 'British Policy, 1908–48', 'The Arab-Israeli Conflict, 1948–56', 'Nasserism, 1952–70']),
  },
  diagrams: { ...require('../history-aqa-alevel/diagrams.js'), ...require('./diagrams.js') },
};
