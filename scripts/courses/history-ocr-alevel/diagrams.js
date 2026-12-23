/* Timelines for the OCR topics that do not share one with the AQA course. */
const { chain } = require('../sociology-aqa-alevel/diagrams.js');
const recolour = svg => svg.replace(/#115e59/g, '#92400e').replace(/#ccfbf1/g, '#fef3c7');
const line = (key, title, items) => [key, recolour(chain(`hist_${key}`, `Timeline: ${title}`, items))];
module.exports = Object.fromEntries([
  line('Y2194', 'Stalin’s rule to 1941', [['1924', 'Lenin dies'], ['1928–29', 'Rivals beaten;', 'first plan'], ['1932–33', 'Famine'], ['1936–38', 'Great Terror'], ['1941', 'German', 'invasion']]),
  line('Y2211', 'the Weimar Republic', [['1919', 'Constitution,', 'Versailles'], ['1923', 'Ruhr crisis'], ['1924–29', 'Stresemann'], ['1930', 'Rule by', 'decree'], ['Jan 1933', 'Hitler', 'Chancellor']]),
  line('Y2213', 'Germany, 1939 to 1949', [['1939', 'War'], ['1942', 'Wannsee;', 'Speer'], ['1945', 'Defeat, four', 'zones'], ['1948', 'Berlin', 'Blockade'], ['1949', 'Two German', 'states']]),
  line('Y2214', 'divided Germany', [['1949', 'FRG and GDR'], ['June 1953', 'Rising in', 'the GDR'], ['1955', 'FRG in', 'NATO'], ['Aug 1961', 'Berlin Wall'], ['Oct 1963', 'Adenauer', 'resigns']]),
  line('Y2231', 'the Grand Alliance', [['Aug 1941', 'Atlantic', 'Charter'], ['Nov 1943', 'Tehran'], ['June 1944', 'Second front', 'in France'], ['Feb 1945', 'Yalta'], ['July 1945', 'Potsdam']]),
  line('Y2232', 'Europe divides', [['1947', 'Truman Doctrine,', 'Marshall Plan'], ['1948', 'Prague coup;', 'Blockade'], ['1949', 'NATO, two', 'Germanies'], ['1953', 'Stalin dies'], ['1955', 'Warsaw Pact']]),
  line('Y2233', 'the Cold War, 1956 to 1984', [['1956', 'Hungary'], ['1961', 'Berlin Wall'], ['1968', 'Prague Spring'], ['1975', 'Helsinki'], ['1981', 'Martial law', 'in Poland']]),
  line('Y2234', 'the end of the Cold War', [['1985', 'Gorbachev'], ['1989', 'Wall opens'], ['1990', 'Germany', 'united'], ['1991', 'USSR ends;', 'Yugoslav wars'], ['1995', 'Dayton']]),
  line('Y1062', 'Henry VII and Europe', [['1489', 'Medina', 'del Campo'], ['1492', 'Etaples'], ['1496', 'Magnus', 'Intercursus'], ['1503', 'Scottish', 'marriage'], ['1506', 'Philip in', 'England']]),
  line('Y1063', 'Henry VIII and Wolsey', [['1513', 'France and', 'Flodden'], ['1515', 'Wolsey', 'Chancellor'], ['1518', 'Treaty of', 'London'], ['1525', 'Amicable', 'Grant'], ['1529', 'Wolsey falls']]),
  line('EQ2', 'religious change, 1547 to 1558', [['1547', 'Chantries', 'closed'], ['1549', 'First', 'Prayer Book'], ['1552', 'Second', 'Prayer Book'], ['1554', 'Return to', 'Rome'], ['1555', 'Burnings', 'begin']]),
  line('EQ3', 'rebellion and unrest', [['June 1549', 'Western', 'Rebellion'], ['July 1549', 'Kett takes', 'Norwich'], ['1551', 'Cloth trade', 'falls'], ['Feb 1554', 'Wyatt at', 'Ludgate'], ['1555–56', 'Bad harvests']]),
  line('Y1071', 'Elizabeth and religion', [['1559', 'Settlement'], ['1570', 'Papal bull'], ['1577', 'Grindal', 'suspended'], ['1580', 'Jesuits', 'arrive'], ['1583', 'Whitgift’s', 'articles']]),
  line('Y1072', 'queen, Council and Parliament', [['1558', 'Cecil made', 'Secretary'], ['1562', 'Smallpox'], ['1576', 'Wentworth', 'in the Tower'], ['1581', 'Anjou match', 'ends'], ['1601', 'Golden Speech']]),
  line('Y1073', 'money, trade and the poor', [['1560–61', 'Recoinage'], ['1563', 'Statute of', 'Artificers'], ['1572', 'Vagrancy Act'], ['1600', 'East India', 'Company'], ['1601', 'Poor Law']]),
  line('Y1074', 'the last years', [['1588', 'Armada'], ['1594–97', 'Bad harvests'], ['1598', 'Yellow Ford'], ['1601', 'Essex rebels;', 'Kinsale'], ['1603', 'James I']]),
  line('Y1131', 'Churchill, 1929 to 1940', [['1931', 'Breaks with', 'Baldwin on India'], ['1936', 'Abdication'], ['1938', 'Munich'], ['Sept 1939', 'Admiralty'], ['May 1940', 'Prime Minister']]),
  line('Y1132', 'Churchill at war', [['May 1940', 'Decision to', 'fight on'], ['1941', 'Greece'], ['1942', 'Singapore;', 'El Alamein'], ['1944', 'D-Day'], ['July 1945', 'Election lost']]),
  line('Y1133', 'Churchill and the world', [['Aug 1941', 'Atlantic', 'Charter'], ['Oct 1944', 'Percentages'], ['Feb 1945', 'Yalta'], ['Mar 1946', 'Fulton'], ['Sept 1946', 'Zurich']]),
  line('Y1135', 'Britain, 1964 to 1979', [['1964', 'Wilson'], ['1967', 'Devaluation'], ['1970', 'Heath'], ['1974', 'Three-day', 'week; Wilson'], ['1976', 'IMF loan'], ['1979', 'Labour loses']]),
  line('Y1136', 'Britain, 1979 to 1997', [['1979', 'Thatcher'], ['1984–85', 'Miners’', 'strike'], ['1990', 'Poll tax;', 'Major'], ['1992', 'Black', 'Wednesday'], ['1997', 'Blair']]),
  line('Y1137', 'Britain and the world', [['1956', 'Suez'], ['1960', 'Wind of', 'change'], ['1973', 'EEC'], ['1982', 'Falklands'], ['1991', 'Gulf War'], ['1997', 'Hong Kong']]),
]);
