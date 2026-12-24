/* GCSE Statistics, one source for two courses (see scripts/shared-course.js for the format).
     a = AQA 8382    e = Edexcel 1ST0
   Row codes. Each point in a row is worth one mark, so a row with three points is a 3-mark question:
     C  a calculation    X  an explanation or a comment in context    W  a short fact    K  a comparison    P  planning or criticising an investigation
   Work that is only on the Higher tier is marked "(Higher)" in the notes. */
const make = () => {
  const row = command => ({ marks: 'points', command, ask: t => t });
  return { C: row('Calculate'), X: row('Explain'), W: row('Write down'), K: row('Compare'), P: row('Plan') };
};
const subs = {
  PLA: 'Hypotheses, constraints, the statistical enquiry cycle', TYP: 'Qualitative, discrete, continuous, primary, secondary', SAM: 'Population, sample frame, random and other samples', STR: 'Random numbers, sizes of strata',
  COL: 'Questionnaires, experiments, bias, cleaning data', TAB: 'Two-way tables, bar charts, stem and leaf', PIE: 'Angles, comparative pie charts, choropleth maps', CUM: 'Quartiles, percentiles, box plots',
  HIS: 'Equal and unequal classes, frequency density', MIS: 'Choosing a diagram, spotting errors', AVE: 'Mean, median, mode, weighted and geometric mean', SPR: 'Range, IQR, percentiles, standard deviation',
  OUT: 'Outliers, skewness, comparing data sets', IND: 'Price index, CPI, birth and death rates', SCA: 'Correlation, line of best fit, regression line', SPE: 'Ranks, Spearman and Pearson coefficients',
  TIM: 'Moving averages, trend, seasonal variation', PRO: 'Relative frequency, expected frequency, risk', COM: 'Venn diagrams, trees, conditional probability', BIN: 'B(n, p), when it fits, checking for bias',
  NOR: 'The bell curve, 68 and 95 per cent, z-scores', QUA: 'Control charts, estimates, capture-recapture',
};
const T = {
  PLA: 'Planning an Investigation', TYP: 'Types of Data', SAM: 'Populations and Sampling', STR: 'Random and Stratified Samples', COL: 'Collecting Good Data',
  TAB: 'Tables, Charts and Stem-and-Leaf Diagrams', PIE: 'Pie Charts, Population Pyramids and Choropleth Maps', CUM: 'Cumulative Frequency and Box Plots', HIS: 'Histograms and Frequency Polygons', MIS: 'Choosing Diagrams and Spotting Misleading Ones',
  AVE: 'Averages', SPR: 'Measures of Spread', OUT: 'Outliers, Skewness and Comparing Data', IND: 'Index Numbers and Rates of Change',
  SCA: 'Scatter Diagrams and Correlation', SPE: 'Correlation Coefficients', TIM: 'Time Series', PRO: 'Probability and Risk', COM: 'Combined and Conditional Probability', BIN: 'The Binomial Distribution', NOR: 'The Normal Distribution', QUA: 'Quality Assurance and Estimation',
};
const groups = [['Collecting data', 'PLA TYP SAM STR COL'], ['Representing data', 'TAB PIE CUM HIS MIS'], ['Summarising data', 'AVE SPR OUT IND'], ['Relationships and time', 'SCA SPE TIM'], ['Probability and estimation', 'PRO COM BIN NOR QUA']];
const topics = Object.fromEntries(groups.flatMap(([name, units], g) => units.split(' ').map((u, i) => [`${g + 1}.${i + 1}`, [u, T[u], `Papers 1 and 2: ${name}`]])));
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Statistics', level: 'gcse', levelName: 'GCSE', colours: ['#7e22ce', '#6b21a8', '#581c87', '#f3e8ff', '#faf5ff'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '8382', rows: make(), levels: {}, topics, call: { C: 'calculation', X: '"explain" question', K: '"compare" question', P: 'statistical enquiry cycle question' } },
    e: { board: 'Edexcel', code: '1ST0', rows: make(), levels: {}, topics, call: { C: 'calculation', X: '"explain" question', K: '"compare" question', P: 'investigation question' } },
  },
});
