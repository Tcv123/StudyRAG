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
]);
