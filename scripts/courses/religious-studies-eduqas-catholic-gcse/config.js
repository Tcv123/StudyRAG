/* Eduqas GCSE Religious Studies C120, Route B: Foundational and Applied Catholic Theology, and Judaism.
 * How each board asks each question: ../religious-studies-shared/boards.js */
module.exports = require('../religious-studies-shared/boards.js')({
  name: 'Eduqas Catholic', code: 'C120 Route B',
  use: [['1.1', 'KA'], ['1.2', 'L1'], ['1.3', 'KB'], ['1.4', 'KG'], ['1.5', 'KM'], ['2.1', 'KV'], ['2.2', 'KT'], ['2.3', 'KI'], ['3.1', 'L2'], ['3.2', 'KE'], ['3.3', 'KC'], ['3.4', 'KP'],
    ['4.1', 'Q1'], ['4.2', 'Q2'], ['4.3', 'KR'], ['4.4', 'KF'], ['4.5', 'KS'],
    ['JU.1', 'J1'], ['JU.2', 'J2']],
  papers: k => (/^J/.test(k) ? 'Component 3: Study of Judaism' : ['KA', 'L1', 'KB', 'KG', 'KM', 'KV', 'KT', 'KI'].includes(k) ? 'Component 1: Foundational Catholic Theology' : 'Component 2: Applied Catholic Theology'),
});
