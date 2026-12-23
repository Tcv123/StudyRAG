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
]);
