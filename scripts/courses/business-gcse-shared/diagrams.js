/* Diagrams for the GCSE Business notes that the A-level set does not have. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const blue = s => s.replace(/#115e59/g, '#1e40af').replace(/#ccfbf1/g, '#dbeafe').replace(/#f0fdfa/g, '#eff6ff');
const svg = (w, h, title, body) => `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
${body}
</svg></div>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 13}" font-weight="${o.b ? 700 : 400}" fill="${o.c || '#1f2937'}">${s}</text>`;
/* stock bar graph: closing stock each week, with a minimum level */
const bars = [['Wk 1', 80], ['Wk 2', 55], ['Wk 3', 30], ['Wk 4', 90], ['Wk 5', 60], ['Wk 6', 15]];
module.exports = {
  stages: blue(chain('gb_sectors', 'The three sectors of business activity', [['Primary', 'Takes raw materials', 'from land or sea'], ['Secondary', 'Makes or builds', 'products'], ['Tertiary', 'Provides', 'services']])),
  recruit: blue(chain('gb_recruit', 'The stages of recruitment', [['Job analysis', 'What is', 'needed?'], ['Documents', 'Description and', 'specification'], ['Advertise', 'Inside or', 'outside'], ['Shortlist', 'Compare with', 'specification'], ['Select', 'Interview,', 'tests']])),
  channels: blue(chain('gb_channels', 'A channel of distribution from producer to customer', [['Producer', 'Makes the', 'product'], ['Wholesaler', 'Buys in bulk,', 'sells smaller lots'], ['Retailer', 'Shop or', 'website'], ['Customer', 'Buys the', 'product']])),
  sales: blue(chain('gb_sales', 'The sales process', [['Know the product', 'Answer', 'questions'], ['Engage', 'Find out what', 'they need'], ['Close the sale', 'Quick, easy', 'payment'], ['After the sale', 'Delivery, help,', 'repairs']])),
  cashcycle: blue(chain('gb_cash', 'How a cash-flow forecast works', [['Opening balance', 'Cash at', 'the start'], ['Net cash flow', 'Inflows minus', 'outflows'], ['Closing balance', 'Opening plus', 'net cash flow'], ['Next month', 'Closing becomes', 'opening']])),
  mix: blue(grid('gb_mix', 'The four parts of the marketing mix', 4, [['Product', 'What is sold'], ['Price', 'What it costs'], ['Promotion', 'How people hear'], ['Place', 'Where it is sold']])),
  functions: blue(grid('gb_functions', 'The four functions of a business', 4, [['Operations', 'Makes and', 'delivers'], ['Finance', 'Pays for it and', 'counts the cost'], ['Marketing', 'Finds and keeps', 'customers'], ['Human resources', 'Finds, trains and', 'motivates staff']])),
  stockbars: svg(520, 280, 'A bar graph of closing stock over six weeks with a minimum stock level', bars.map(([n, v], i) => `<rect x="${85 + i * 68}" y="${230 - v * 2}" width="42" height="${v * 2}" fill="#2563eb"/>` + t(106 + i * 68, 248, n, { s: 12 }) + t(106 + i * 68, 224 - v * 2, v, { s: 12, b: 1 })).join('') +
    '<line x1="60" y1="20" x2="60" y2="230" stroke="#1f2937" stroke-width="2"/><line x1="60" y1="230" x2="500" y2="230" stroke="#1f2937" stroke-width="2"/><line x1="60" y1="180" x2="500" y2="180" stroke="#b91c1c" stroke-width="2" stroke-dasharray="7 5"/>' + t(496, 32, 'Red line: minimum stock, 25', { a: 'end', s: 12, b: 1, c: '#b91c1c' }) + t(280, 270, 'Closing stock at the end of each week (units)', { b: 1 })),
};
