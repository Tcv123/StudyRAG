/* One timeline for each A-level History topic: '{{2N1}}' in the notes for 2N.1. */
const { chain } = require('../sociology-aqa-alevel/diagrams.js');
const recolour = svg => svg.replace(/#115e59/g, '#92400e').replace(/#ccfbf1/g, '#fef3c7');
const line = (key, title, items) => [key, recolour(chain(`hist_${key}`, `Timeline: ${title}`, items))];
module.exports = Object.fromEntries([
  line('2N1', 'Russia in 1917', [['February', 'Strikes; the', 'Tsar abdicates'], ['April', 'Lenin’s', 'April Theses'], ['July', 'July Days', 'fail'], ['August', 'Kornilov', 'affair'], ['October', 'Bolsheviks', 'take power']]),
  line('2N2', 'Bolshevik consolidation', [['Jan 1918', 'Assembly', 'closed'], ['Mar 1918', 'Brest-Litovsk'], ['1918–20', 'Civil war, War', 'Communism'], ['Mar 1921', 'Kronstadt;', 'the NEP'], ['Jan 1924', 'Lenin dies']]),
  line('2N3', 'Stalin’s rise', [['1922', 'General', 'Secretary'], ['1924', 'Testament', 'kept quiet'], ['1925', 'Trotsky loses', 'army post'], ['1927', 'United Opposition', 'expelled'], ['1929', 'Bukharin', 'defeated']]),
  line('2N4', 'economy and society', [['1928', 'First', 'Five-Year Plan'], ['1929', 'Mass', 'collectivisation'], ['1932–33', 'Famine'], ['1935', 'Stakhanov'], ['1938', 'Third plan:', 'arms first']]),
  line('2N5', 'politics and control', [['1932', 'Ryutin', 'affair'], ['1934', 'Kirov', 'murdered'], ['1936', 'First show trial;', 'constitution'], ['1937–38', 'Great Terror'], ['1940', 'Trotsky', 'murdered']]),
  line('2N6', 'war and dictatorship', [['June 1941', 'Barbarossa'], ['Feb 1943', 'Victory at', 'Stalingrad'], ['May 1945', 'Germany', 'surrenders'], ['1948–50', 'Zhdanovshchina,', 'Leningrad Affair'], ['Mar 1953', 'Stalin dies']]),
  line('1H1', 'Russia, 1855 to 1894', [['1855', 'Alexander II;', 'Crimean War'], ['1861', 'Emancipation'], ['1864', 'Zemstva and', 'law courts'], ['1881', 'Tsar murdered;', 'reaction'], ['1891', 'Famine']]),
  line('1H2', 'Russia, 1894 to 1917', [['1894', 'Nicholas II', 'becomes Tsar'], ['1905', 'Revolution,', 'Manifesto'], ['1906–11', 'Stolypin'], ['1914', 'War'], ['1917', 'Two', 'revolutions']]),
  line('1H3', 'the USSR, 1917 to 1941', [['1918–20', 'Civil war'], ['1921', 'NEP'], ['1928–29', 'Plans and', 'collectives'], ['1932–33', 'Famine'], ['1936–38', 'Great Terror']]),
  line('1H4', 'the USSR, 1941 to 1964', [['1941–45', 'War'], ['1953', 'Stalin dies'], ['1956', 'Secret Speech'], ['1957', 'Rivals', 'defeated'], ['1964', 'Khrushchev', 'removed']]),
  line('2O1', 'Weimar, 1918 to 1924', [['Nov 1918', 'Kaiser goes'], ['June 1919', 'Treaty of', 'Versailles'], ['Mar 1920', 'Kapp Putsch'], ['1923', 'Ruhr and', 'hyperinflation'], ['Nov 1923', 'Munich Putsch']]),
  line('2O2', 'Weimar, 1924 to 1929', [['1924', 'Dawes Plan'], ['1925', 'Locarno;', 'Hindenburg'], ['1926', 'League of', 'Nations'], ['1928', 'Nazis win', '12 seats'], ['1929', 'Young Plan']]),
  line('2O3', 'the end of Weimar', [['Mar 1930', 'Grand Coalition', 'falls'], ['Sept 1930', 'Nazis win', '107 seats'], ['July 1932', 'Nazis win', '230 seats'], ['Nov 1932', 'Nazi vote', 'falls'], ['Jan 1933', 'Hitler is', 'Chancellor']]),
  line('2O4', 'the Nazi dictatorship', [['Feb 1933', 'Reichstag Fire'], ['Mar 1933', 'Enabling Act'], ['June 1934', 'Long Knives'], ['Aug 1934', 'Hitler becomes', 'Führer'], ['1936', 'Four-Year Plan']]),
  line('2O5', 'the racial state', [['1933', 'Boycott;', 'sterilisation law'], ['1935', 'Nuremberg', 'Laws'], ['1938', 'Kristallnacht'], ['1939', 'Ghettos; T4'], ['1941', 'Mass shootings', 'in the USSR']]),
  line('2O6', 'Germany at war', [['June 1940', 'France falls'], ['Jan 1942', 'Wannsee'], ['Feb 1943', 'Stalingrad;', 'total war'], ['July 1944', 'July Plot'], ['May 1945', 'Surrender']]),
  line('1L1', 'the Kaiserreich', [['1871', 'Empire', 'founded'], ['1879', 'Tariffs;', 'new allies'], ['1890', 'Bismarck', 'goes'], ['1897', 'Weltpolitik'], ['1912', 'SPD is the', 'largest party']]),
  line('1L2', 'Germany, 1914 to 1929', [['1914', 'War and', 'truce'], ['1916', 'Generals', 'take control'], ['1918–19', 'Revolution', 'and republic'], ['1923', 'Crisis'], ['1924–29', 'Recovery']]),
  line('1L3', 'Germany, 1929 to 1949', [['1929', 'Depression'], ['1933', 'Hitler in', 'power'], ['1939', 'War'], ['1945', 'Defeat; four', 'zones'], ['1949', 'Two states']]),
  line('1L4', 'Germany, 1949 to 1991', [['1949', 'FRG and GDR'], ['1953', 'Rising in', 'the East'], ['1961', 'Berlin Wall'], ['1969–72', 'Ostpolitik'], ['1989–90', 'Wall opens;', 'unity']]),
]);
