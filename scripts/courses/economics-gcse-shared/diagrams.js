/* Diagrams for the GCSE Economics notes, drawn for the site as inline SVG. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const INK = '#1f2937', BLUE = '#1d4ed8', RED = '#b91c1c', GREY = '#6b7280';
const say = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.at || 'middle'}" font-size="${o.size || 13}" font-weight="${o.bold ? 700 : 400}" fill="${o.fill || INK}">${s}</text>`;
const seg = (x1, y1, x2, y2, c, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${dash ? 1.2 : 2.4}"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
/* One panel: axes, straight lines [x1, y1, x2, y2, label, colour] and points [x, y, price label, quantity label]. Units are 0 to 100. */
const panel = (ox, name, yName, xName, lines, points = []) => {
  const X = v => ox + 58 + v * 2.4, Y = v => 262 - v * 2.1;
  return say(ox + 178, 22, name, { bold: 1 }) + seg(X(0), Y(0), X(0), Y(104), INK) + seg(X(0), Y(0), X(104), Y(0), INK) +
    say(X(0) - 8, Y(104) + 2, yName, { at: 'end', size: 12 }) + say(X(100), Y(0) + 34, xName, { at: 'end', size: 12 }) +
    points.map(([x, y, p, q]) => seg(X(0), Y(y), X(x), Y(y), GREY, 1) + seg(X(x), Y(y), X(x), Y(0), GREY, 1) + say(X(0) - 7, Y(y) + 4, p, { at: 'end', size: 12 }) + say(X(x), Y(0) + 16, q, { size: 12 })).join('') +
    lines.map(([a, b, c, d, l, col]) => seg(X(a), Y(b), X(c), Y(d), col) + say(X(c) + 6, Y(d) + 4, l, { at: 'start', bold: 1, fill: col })).join('');
};
const graph = (title, panels) => { const w = 350 * panels.length; return `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} 305" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
${panels.map((p, i) => panel(i * 350, ...p)).join('\n')}
</svg></div>`; };
const D = [10, 90, 90, 10, 'D', BLUE], S = [10, 10, 90, 90, 'S', RED];
module.exports = {
  groups: chain('eg_grp', 'How the three economic groups depend on each other', [['Consumers', 'buy goods,', 'supply labour'], ['Producers', 'make goods,', 'pay wages'], ['Government', 'taxes both,', 'provides services']]),
  factors: grid('eg_fac', 'The four factors of production and their rewards', 4, [['Land', 'Natural resources', 'Reward: rent'], ['Labour', 'Human work', 'Reward: wages'], ['Capital', 'Machines, buildings', 'Reward: interest'], ['Enterprise', 'Ideas and risk', 'Reward: profit']]),
  problem: chain('eg_prob', 'The basic economic problem', [['Unlimited wants', 'We always', 'want more'], ['Scarce resources', 'There is not', 'enough'], ['Choice', 'What, how and', 'for whom?'], ['Opportunity cost', 'The next best', 'thing given up']]),
  sectors: chain('eg_sec', 'The three sectors in making and selling bread', [['Primary', 'A farmer', 'grows wheat'], ['Secondary', 'A factory', 'bakes bread'], ['Tertiary', 'A shop', 'sells it']]),
  demand: graph('A movement along the demand curve and a shift of the demand curve', [['Movement: the price falls', 'Price', 'Quantity', [D], [[30, 70, 'P1', 'Q1'], [70, 30, 'P2', 'Q2']]], ['Shift: demand increases', 'Price', 'Quantity', [[5, 80, 70, 15, 'D1', BLUE], [30, 90, 95, 25, 'D2', BLUE]], [[35, 50, 'P', 'Q1'], [70, 50, '', 'Q2']]]]),
  supply: graph('A movement along the supply curve and a shift of the supply curve', [['Movement: the price rises', 'Price', 'Quantity', [S], [[30, 30, 'P1', 'Q1'], [70, 70, 'P2', 'Q2']]], ['Shift: supply increases', 'Price', 'Quantity', [[5, 25, 70, 90, 'S1', RED], [30, 15, 95, 80, 'S2', RED]], [[30, 50, 'P', 'Q1'], [65, 50, '', 'Q2']]]]),
  equilibrium: graph('Equilibrium price and quantity, and an increase in demand', [['Equilibrium', 'Price', 'Quantity', [D, S], [[50, 50, 'Pe', 'Qe']]], ['Demand increases', 'Price', 'Quantity', [[5, 75, 72, 8, 'D1', BLUE], [30, 95, 95, 33, 'D2', BLUE], S], [[40.8, 40.8, 'P1', 'Q1'], [62, 62, 'P2', 'Q2']]]]),
  elastic: graph('Inelastic and elastic demand', [['Inelastic: quantity changes little', 'Price', 'Quantity', [[38, 92, 66, 8, 'D', BLUE]], [[45, 71, 'P2', 'Q2'], [55, 41, 'P1', 'Q1']]], ['Elastic: quantity changes a lot', 'Price', 'Quantity', [[6, 68, 94, 32, 'D', BLUE]], [[23, 61, 'P2', 'Q2'], [72, 41, 'P1', 'Q1']]]]),
  profit: chain('eg_pro', 'From price to profit', [['Total revenue', 'price ×', 'quantity sold'], ['Total cost', 'fixed costs +', 'variable costs'], ['Profit', 'revenue −', 'total cost']]),
  scale: chain('eg_eos', 'Economies of scale', [['Output rises', 'The firm', 'grows'], ['Savings', 'Bulk buying,', 'better machines'], ['Average cost', 'falls for', 'each unit'], ['Too large?', 'Diseconomies:', 'it rises again']]),
  structures: chain('eg_str', 'From competitive to concentrated markets', [['Competitive', 'Many sellers,', 'low prices'], ['Oligopoly', 'A few large', 'firms'], ['Monopoly', 'One firm', 'dominates']]),
  labour: graph('Wages are set by the demand for and the supply of labour', [['The labour market', 'Wage', 'Workers', [D, S], [[50, 50, 'W', 'Q']]], ['Demand for workers rises', 'Wage', 'Workers', [[5, 75, 72, 8, 'D1', BLUE], [30, 95, 95, 33, 'D2', BLUE], S], [[40.8, 40.8, 'W1', 'Q1'], [62, 62, 'W2', 'Q2']]]]),
  external: chain('eg_ext', 'Social cost is private cost plus external cost', [['Private cost', 'paid by the buyer', 'or the seller'], ['External cost', 'paid by third', 'parties'], ['Social cost', 'the full cost', 'to society']]),
  objectives: grid('eg_obj', 'The main economic objectives', 4, [['Growth', 'Output rises', 'steadily'], ['Jobs', 'Low', 'unemployment'], ['Stable prices', 'Inflation near', 'the 2% target'], ['Trade', 'A healthy balance', 'of payments']]),
  rates: chain('eg_rat', 'How a rise in Bank Rate can slow inflation', [['Bank Rate rises', 'Banks raise', 'their rates'], ['Less borrowing', 'and more', 'saving'], ['Less spending', 'Demand', 'falls'], ['Lower inflation', 'Prices rise', 'more slowly']]),
  growth: chain('eg_gro', 'How investment can lead to growth', [['Investment', 'New machines,', 'training'], ['Productivity', 'More output', 'per worker'], ['Growth', 'Real GDP', 'rises'], ['Incomes', 'More jobs and', 'tax revenue']]),
  unemployment: grid('eg_une', 'Four types of unemployment', 4, [['Cyclical', 'Low demand', 'in a recession'], ['Structural', 'An industry', 'declines'], ['Frictional', 'Between', 'two jobs'], ['Seasonal', 'Work only at', 'some times']]),
  inflation: grid('eg_inf', 'Two causes of inflation', 2, [['Demand-pull', 'Too much spending', 'for the goods available'], ['Cost-push', 'Higher costs, such as', 'energy or wages']]),
  redistribution: chain('eg_red', 'How the government redistributes income', [['High incomes', 'pay more', 'tax'], ['Government', 'collects and', 'spends'], ['Low incomes', 'get benefits', 'and services']]),
  current: grid('eg_cur', 'The current account', 2, [['Money in', 'Exports of goods and', 'services, income from abroad'], ['Money out', 'Imports of goods and', 'services, income sent abroad']]),
  budget: grid('eg_bud', 'Three budget positions', 3, [['Surplus', 'Revenue is more', 'than spending'], ['Balanced', 'Revenue equals', 'spending'], ['Deficit', 'Spending is more', 'than revenue']]),
  supplyside: grid('eg_ssp', 'Examples of supply-side policies', 4, [['Skills', 'Education and', 'training'], ['Incentives', 'Lower taxes on', 'work and profit'], ['Free markets', 'Privatisation,', 'deregulation'], ['Labour market', 'Trade union', 'reform']]),
  trade: chain('eg_tra', 'Why countries trade', [['Differences', 'in climate,', 'skills, resources'], ['Specialisation', 'Each makes what', 'it does best'], ['Trade', 'Exports pay', 'for imports'], ['Gains', 'More choice,', 'lower prices']]),
  exchange: graph('The exchange rate is set by demand and supply', [['The market for pounds', '$ per £', 'Pounds', [D, S], [[50, 50, 'e', 'Q']]], ['More demand for pounds', '$ per £', 'Pounds', [[5, 75, 72, 8, 'D1', BLUE], [30, 95, 95, 33, 'D2', BLUE], S], [[40.8, 40.8, 'e1', 'Q1'], [62, 62, 'e2', 'Q2']]]]),
  global: grid('eg_glo', 'What drives globalisation?', 4, [['Technology', 'Internet and', 'phones'], ['Transport', 'Cheap container', 'ships, air travel'], ['Free trade', 'Fewer tariffs', 'and quotas'], ['Multinationals', 'Produce in many', 'countries']]),
  money: grid('eg_mon', 'The four functions of money', 4, [['Exchange', 'We pay', 'with it'], ['Unit of account', 'We compare', 'prices'], ['Store of value', 'We save it', 'for later'], ['Deferred payment', 'We buy now and', 'pay later']]),
};
