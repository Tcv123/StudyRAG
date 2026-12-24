/* Edexcel A-level History (9HI0). Ids are Pearson's option codes plus a part:
   1X.1 to .4 are the breadth themes and 1X.5 the historical interpretations;
   2X.n.1 to .4 are the key topics; Paper 3 options have .1 and .2 for the two
   breadth themes and .3 to .7 for the five aspects in depth.
   Extracts and sources were written for this site, and the level descriptors are
   in our own words. Many rows come from the AQA and OCR A-level courses and are
   turned into Edexcel's question styles here.
     O4 O6  rest of "Outline two/three ..."  (recall checks)
     P10    full "Explain why ..." question  (paragraph practice)
     E25    a statement                      "... How far do you agree?" (20)
     I20    view ~ 1 ~ 2                     Paper 1 Section C, two extracts
     S20    enquiry ~ 1 ~ 2                  Paper 2 Section A, two sources
     V20    enquiry ~ 1                      Paper 3 Section A, one source
     S30    OCR row (four sources, about a view): the first two are used on Paper 2, the first on Paper 3
     V30    AQA row (three sources): the first two are used on Paper 2, the first on Paper 3 */
const make = (tops, note) => tops.map((t, i) => `Level ${5 - i} (${['17 to 20', '13 to 16', '8 to 12', '4 to 7', '1 to 3'][i]}${i ? '' : ' marks'}): ${t}`).join('\n') + `\n${note}`;
const levels = {
  P10: 'Level 3 (8 to 10 marks): two or more reasons, each explained with exact evidence, and linked or weighed against each other.\nLevel 2 (4 to 7): reasons with some detail, but the explanation is thin or uneven.\nLevel 1 (1 to 3): general points or a description of events.\nThis is paragraph practice: the real papers set 20 mark questions.',
  E20: make([
    'keeps to the exact question throughout and explores how the main issues are linked. Exact evidence supports a judgement reached by clear standards.',
    'explores the main issues with good evidence and covers the whole question. The judgement is supported.',
    'explains the main issues with mostly accurate evidence, but parts are descriptive or the judgement is thin.',
    'some points about the question, with limited evidence and a judgement that is only stated.',
    'a few general or simple points.'], 'All 20 marks are for AO1.'),
  B20: make([
    'keeps to the exact question across the whole period and shows how the main issues are linked. Exact evidence supports a judgement reached by clear standards.',
    'covers most of the period and explores the main issues with good evidence. The judgement is supported.',
    'explains the main issues with mostly accurate evidence, but parts of the period are missing or only described.',
    'some points about the question, with narrow coverage and a judgement that is only stated.',
    'a few general or simple points.'], 'All 20 marks are for AO1. This is a breadth question, so use examples from the start, middle and end of the period.'),
  I20: make([
    'explains both views and the basis of each argument, tests them with exact knowledge, and reaches a convincing judgement on the view in the question.',
    'explains both views and compares them, using good knowledge. The judgement on the view is supported.',
    'explains the key points of both extracts and links them to some knowledge. The judgement has limited support.',
    'picks out points from the extracts and adds knowledge that is not well linked.',
    'copies or rewords parts of the extracts.'], 'All 20 marks are for AO3. Work with both extracts and your own knowledge, and answer the view in the question.'),
  S20: make([
    'draws well-reasoned conclusions from both sources together, weighs their limits in context, and separates fact from claim or opinion.',
    'makes supported deductions from both sources, sets them in context and weighs their reliability with good reasons.',
    'makes some deductions, adds context, and judges the usefulness of the sources with some reasons.',
    'picks out information and makes simple comments on where the sources come from.',
    'copies or rewords the sources.'], 'All 20 marks are for AO2. Use the two sources together for the enquiry in the question.'),
  V20: make([
    'draws well-reasoned conclusions about both parts of the enquiry, weighs the limits of the source in context, and separates fact from claim or opinion.',
    'makes supported deductions about both parts, sets the source in context and weighs its reliability with good reasons.',
    'makes some deductions about both parts, adds context and gives some reasons for its value.',
    'picks out information and makes simple comments on where the source comes from.',
    'copies or rewords the source.'], 'All 20 marks are for AO2. Cover both parts of the enquiry in the question.'),
};
const zone = id => (/^1/.test(id) ? (/\.5$/.test(id) ? 'interpret' : 'breadth') : /^2/.test(id) ? 'paper2' : /\.[12]$/.test(id) ? 'breadth' : 'paper3');
const words = t => t.replace(/\.$/, '');
const two = (first, a, b, pts) => ['20', 'How far could the historian use the sources?', `Source 1: ${a}\nSource 2: ${b}\n(Written or adapted for practice, so do not quote these as real sources.)\nHow far could the historian make use of Sources 1 and 2 together to investigate ${words(first)}? Explain your answer, using both sources, the information given about them and your own knowledge of the historical context.`, `${pts} @@ S20`];
const one = (first, a, pts) => ['20', 'Assess the value of the source', `Source 1: ${a}\n(Written or adapted for practice, so do not quote this as a real source.)\nAssess the value of the source for revealing ${words(first)}. Explain your answer, using the source, the information given about its origin and your own knowledge about the historical context.`, `${pts} @@ V20`];
/* AQA points run "A: ...; ...; B: ...; C: ...; Knowledge: ...; Judge each". */
function trim(points, keep, id) {
  let on = 'x'; const out = [];
  for (const p of points.split('; ')) {
    const m = p.match(/^([ABCD]): (.*)$/s);
    if (m) on = m[1]; else if (/^(Knowledge|Judge|Context)/.test(p)) on = 'x';
    if (on === 'x') out.push(p.replace(/Judge(ment)?( on the value of)? (each|all|the value of each).*/, 'Judgement on the enquiry'));
    else if (keep.includes(on)) out.push(m ? `Source ${keep.indexOf(on) + 1}: ${m[2]}` : p);
  }
  if (!out.some(p => p.startsWith('Source'))) throw new Error(`${id}: V30 points have no A and B`);
  return out.join('; ');
}
function practice(c, id) {
  if (c.length !== 3) return c;
  const [code, text, points] = c;
  const z = zone(id);
  if (/^O[46]$/.test(code)) return [code[1], 'Outline', `Outline ${code === 'O6' ? 'three' : 'two'} ${text}`, `${points}; Total ${code[1]}; This is a recall check: the real papers set 20 mark questions`];
  if (code === 'P10') return ['10', 'Explain', text, `${points} @@ P10`];
  if (code === 'E25') return ['20', 'How far do you agree?', `"${text}" How far do you agree with this statement?`, `${points} @@ ${z === 'breadth' ? 'B20' : 'E20'}`];
  const [first, ...parts] = text.split(' ~ ');
  if (code === 'V30' && parts.length === 3) {
    if (z === 'paper2') return two(first, parts[0], parts[1], trim(points, 'AB', id));
    if (z === 'paper3') return one(first, parts[0], trim(points, 'A', id));
  }
  if (code === 'S30' && parts.length === 4) {
    if (z === 'paper2') return two(`whether ${first}`, parts[0], parts[1], trim(points, 'AB', id));
    if (z === 'paper3') return one(`whether ${first}`, parts[0], trim(points, 'A', id));
  }
  if (code === 'S20' && z === 'paper2' && parts.length === 2) return two(first, ...parts, points);
  if (code === 'V20' && z === 'paper3' && parts.length === 1) return one(first, parts[0], points);
  if (code === 'I20' && z === 'interpret' && parts.length === 2) return ['20', 'How convincing is this view?', `Extract 1: ${parts[0]}\nExtract 2: ${parts[1]}\n(The extracts were written for this question.)\nIn the light of differing interpretations, how convincing do you find the view that ${words(first)}? To explain your answer, analyse and evaluate the material in both extracts, using your own knowledge of the issues.`, `${points} @@ I20`];
  throw new Error(`${id}: ${code} does not belong here`);
}
function written(c, id) {
  if (c.length !== 3) return c;
  const [marks, , q, ms] = practice(c, id);
  return [marks, q, /^[VS]30$/.test(c[0]) ? ms.split(' @@ ')[0] : c[2], ms.split(' @@ ')[1] || `1 mark for identifying each one and 1 more for exact detail. Total ${marks}. This is a recall check: the real papers set 20 mark questions.`];
}
/* Shared notes carry other boards' exam tips: leave those out. Each page has its own Edexcel tip. */
const fix = s => s.split('\n').filter(l => !(/^! /.test(l) && /AQA|OCR|H505|7042|25 mark|30 mark/.test(l))).join('\n');
const list = (code, name, parts) => Object.fromEntries(parts.map((p, i) => [`${code}.${i + 1}`, `${name}: ${p}`]));
module.exports = {
  practice, written, levels, fix, practiceCount: 20,
  subject: 'History', board: 'Edexcel', level: 'alevel', levelName: 'A-level', code: '9HI0',
  colours: ['#b45309', '#92400e', '#78350f', '#fef3c7', '#fffbeb'],
  topics: {
    ...list('2G.2', 'Spain, 1930–78', ['The Second Republic, 1930–36', 'The Civil War, 1936–39', 'Franco’s Dictatorship, 1938–56', 'Dictatorship and Democracy, 1956–78']),
    ...list('2E.2', 'The German Democratic Republic', ['Communist Rule, 1949–61', 'The East German State, 1961–85', 'Life in East Germany, 1949–85', 'Collapse and Unity, 1985–90']),
    ...list('39.2', 'Mass Media and Social Change in Britain', ['The Changing Role and Status of Women', 'Changing Leisure and Mobility', 'The Influence of the Press Barons, 1914–36', 'The Importance of Wireless, 1939–45', 'The Influence of the Media in the Sixties', 'The Thatcher Years, 1979–90', 'The Iraq Dossiers, 2002–04']),
    ...list('38.2', 'The Making of Modern China', ['Industry and Communications', 'Ideologies and Individuals', 'The Opening Up of China, 1860–70', 'Foreigners and Resentment, 1894–1901', 'Japanese Intervention, 1931–41', 'The Sino-Soviet Split, 1958–69', 'China and the Wider World, 1978–97']),
    ...list('37.1', 'Changing Warfare', ['Reporting and Portraying War', 'Influencing the Public', 'Fire and Steam Power, 1859–70', 'Defence, c1900–16', 'Mobile Warfare, 1917–40', 'Sea Warfare, 1917–45', 'Air and Nuclear Warfare, 1943–91']),
    ...list('32', 'The Golden Age of Spain', ['The Reach of Spanish Power', 'Military and Financial Power', 'The Inquisition and the Jews, 1478–92', 'Charles I and the Comuneros, 1516–29', 'The Price Revolution, c1500–70', 'Enforcing Orthodoxy, 1558–70', 'The Revolt of Aragon, 1590–93']),
    ...list('36.2', 'Ireland and the Union', ['Irish Nationalism', 'The British Reaction', 'Towards Emancipation, 1774–1830', 'Industrial Ulster, 1825–55', 'The Irish Famine, 1843–51', 'The Land Issue, 1870–82', 'Union Militancy, 1907–14']),
    ...list('35.2', 'The British at War', ['Organising the Military', 'Weapons, Money and the People', 'Britain and the French Wars, 1793–1815', 'The Crimean War, 1854–56', 'The Second Boer War, 1899–1902', 'Trench Warfare, 1914–18', 'The War in the Air, 1914–18']),
    ...list('37.2', 'Germany 1871–1990', ['Social Change', 'Economic Change', 'Ruling the Second Reich, 1871–79', 'The Birth of Democratic Germany, 1917–19', 'Building the Nazi Dictatorship, 1933–35', 'Establishing Democracy in the FRG, 1949–60', 'Reunification, 1989–90']),
    ...list('38.1', 'Russia 1855–1991', ['The Changing Status of the Peasantry', 'Farming Output and Feeding the People', 'Alexander II and Reform, 1855–70', 'The Challenge to Autocracy, 1904–06', 'The Bolshevik Revolution, 1916–18', 'Khrushchev and De-Stalinisation, 1956–61', 'Gorbachev and the End of the USSR, 1985–91']),
    ...list('34.1', 'Industry and Society', ['Adult Working Lives', 'The Changing Nature of Childhood', 'Josiah Wedgwood, 1759–87', 'Samuel Greg, 1784–1816', 'Isambard Kingdom Brunel, 1833–59', 'John Kemp Starley, 1885–1901', 'Herbert Austin, 1905–28']),
    ...list('33', 'The Witch Craze', ['Changing Attitudes in Britain', 'Science, Reason and Witchcraft', 'North Berwick, 1590–97', 'The Lancashire Witches, 1604–13', 'The Bamberg Hunt, 1623–32', 'Matthew Hopkins, 1645–47', 'Cotton Mather and Salem, 1692–93']),
    ...list('30', 'Lancastrians to Henry VII', ['The Crown and the Nobility', 'The Sinews of Power', 'The Crisis of 1399–1405', 'Henry V and France, 1413–21', 'Losing France and Civil War, c1449–61', 'The Yorkists Divided, 1478–85', 'Henry VII and the Yorkist Threat, 1485–97']),
    ...list('34.2', 'Poverty and Health', ['The Impetus for Public Health', 'Changes in Public Health', 'Paupers and Pauperism, 1780–1832', 'The Poor Law Amendment Act, 1832–47', 'Less Eligibility Reinforced, 1847–80', 'Paupers and Pauperism, 1880–1914', 'Depression and the Dole, 1920–39']),
    ...list('35.1', 'Gaining an Empire', ['The Changing Nature of Trade', 'The Changing Royal Navy', 'Loss of the American Colonies, 1770–83', 'British Australia, 1788–1829', 'Canada and the Durham Report, 1837–40', 'Learning to Rule India, 1829–58', 'The Nile Valley, 1882–98']),
    ...list('36.1', 'Protest and Reform', ['Reform of Parliament', 'Changing Influences on Parliament', 'Radical Reformers, c1790–1819', 'Chartism, c1838–c1850', 'Contagious Diseases Acts, 1862–86', 'The WSPU, 1903–14', 'Trades Union Militancy, 1915–27']),
    ...list('2B.2', 'The Dutch Revolt', ['Origins, c1563–67', 'Alva and Orange, 1567–73', 'Spain and the Reconquest, 1573–85', 'Securing Independence, 1585–1609']),
    ...list('2A.2', 'Henry II', ['Royal Authority Restored, 1154–72', 'Reforms in England, 1154–89', 'The English Church, 1154–74', 'Crises of the Angevin Empire, 1170–89']),
    ...list('2A.1', 'Conquest England', ['Late Anglo-Saxon England, c1053–66', 'Conquest and Control, 1066–93', 'State, Church and Society, 1066–1106', 'Normandy, 1066–1106']),
    ...list('1A', 'The Crusades c1095–1204', ['Reasons for the Crusades', 'Leadership of the Crusades', 'The Crusader States of Outremer', 'The Changing Muslim Response', 'Why did the Fourth Crusade Fail?']),
    ...list('1B', 'England 1509–1603', ['Monarchy and Government', 'Religious Changes', 'State Control and Popular Resistance', 'Economic, Social and Cultural Change', 'A General Crisis of Government, 1589–1603?']),
    ...list('1C', 'Britain 1625–1701', ['Political Stability', 'Religion', 'Society and Ideas', 'Economy, Trade and Empire', 'How Revolutionary was 1688–89?']),
    ...list('1D', 'Britain 1785–1870', ['Parliamentary Democracy', 'Industrialisation and Protest', 'Unionism and Cooperation', 'Poverty and Pauperism', 'Why Was the Slave Trade Abolished?']),
    ...list('1E', 'Russia 1917–91', ['Communist Government', 'Industry and Agriculture', 'Control of the People', 'Social Developments', 'Why did the USSR Fall?']),
    ...list('1F', 'USA 1917–96', ['The Political Environment', 'The Quest for Civil Rights', 'Society and Culture in Change', 'Quality of Life', 'The Impact of the Reagan Presidency']),
    ...list('1G', 'Germany 1918–89', ['Government', 'Opposition, Control and Consent', 'Economy', 'Life in Germany', 'Hitler and the Second World War']),
    ...list('1H', 'Britain 1918–97', ['Politics and Economy', 'The Welfare State', 'Society in Transition', 'Quality of Life', 'The Impact of Thatcher']),
    ...list('2F.1', 'India', ['The First World War and Its Impact, 1914–20', 'Changing Political Relationships, 1920–30', 'Consultation and Confrontation, 1930–42', 'The Road to Independence, 1942–48']),
    ...list('2F.2', 'South Africa', ['The Response to Apartheid, 1948–59', 'Radicalisation and National Party Power, 1960–68', 'Redefining Resistance, 1968–83', 'The End of Apartheid, 1984–94']),
    ...list('2B.1', 'Luther and Germany', ['Germany before the Reformation', 'Luther’s Early Challenge, 1517–21', 'Lutheran Beliefs and Leadership, 1521–46', 'Spread and Survival, 1521–55']),
    ...list('2C.1', 'France in Revolution', ['Origins and Onset, 1774–89', 'The Failure of Constitutional Monarchy, 1789–93', 'The Convention, Jacobins and Terror, 1793–94', 'From the Directory to Brumaire, 1795–99']),
    ...list('2C.2', 'Russia in Revolution', ['The Rule of Nicholas II, 1894–1905', 'The End of Romanov Rule, 1906–17', 'The Provisional Government, 1917', 'Defending the Revolution, 1917–24']),
    ...list('2D.1', 'Unification of Italy', ['Challenges to the Restored Order, 1830–49', 'The Rise of Piedmont, 1849–56', 'Creating the Kingdom, 1856–61', 'Unifying the Kingdom, 1861–70']),
    ...list('2D.2', 'Unification of Germany', ['Causes of Revolution, 1840–48', 'Failure of Revolution, 1848–51', 'Austria and Prussia, 1852–66', 'The Kleindeutschland Solution, 1866–71']),
    ...list('2E.1', 'Mao’s China', ['Establishing Communist Rule', 'Agriculture and Industry, 1949–65', 'The Cultural Revolution, 1966–76', 'Social and Cultural Changes']),
    ...list('2G.1', 'Fascism in Italy', ['The Liberal State, c1911–18', 'The Rise of Mussolini, 1919–26', 'The Fascist State, 1925–40', 'The Fall of Fascism, c1935–46']),
    ...list('2H.1', 'USA c1920–55', ['Boom and Crash, 1920–29', 'Depression and New Deal, 1929–38', 'New Deal and War, to 1945', 'Transformation, 1945–55']),
    ...list('2H.2', 'USA 1955–92', ['Affluence and Conformity, 1955–63', 'Protest and Reaction, 1963–72', 'Social and Political Change, 1973–80', 'Republican Dominance, 1981–92']),
    ...list('31', 'Tudor Rebellion', ['Governance at the Centre', 'Crown and Localities', 'Challenging the Succession, 1485–99', 'Challenging Religious Changes, 1533–37', 'Kett’s Rebellion, 1549', 'The Northern Earls, 1569–70', 'Tyrone’s Rebellion, 1594–1603']),
    ...list('39.1', 'Civil Rights USA', ['The Geography of Civil Rights', 'Fiction and Film', '‘Free at Last’, 1865–77', 'The Triumph of Jim Crow, 1883–c1900', 'The New Deal and Race, 1933–41', '‘I Have a Dream’, 1954–68', 'Obama’s Campaign, 2004–09']),
  },
  diagrams: { ...require('../history-aqa-alevel/diagrams.js'), ...require('../history-ocr-alevel/diagrams.js'), ...require('./diagrams.js') },
};
