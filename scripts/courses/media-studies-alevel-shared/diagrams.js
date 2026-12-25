/* Diagrams for the A-level Media Studies notes, drawn for the site as inline SVG. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const pink = s => s.replace(/#115e59/g, '#9d174d').replace(/#ccfbf1/g, '#fce7f3').replace(/#f0fdfa/g, '#fdf2f8').replace(/#0f766e/g, '#be185d');
const c = (id, title, items) => pink(chain(id, title, items));
const g = (id, title, n, items) => pink(grid(id, title, n, items));
module.exports = {
  sign: c('sign', 'From sign to myth', [['Signifier', 'What we see or hear'], ['Denotation', 'Its literal meaning'], ['Connotation', 'Ideas we link to it'], ['Myth', 'It seems natural']]),
  todorov: c('todorov', 'Todorov: how a narrative moves', [['Equilibrium', 'Life in balance'], ['Disruption', 'A force breaks it'], ['Recognition', 'Someone sees it'], ['Repair', 'They try to fix it'], ['New equilibrium', 'Changed balance']]),
  coding: c('coding', 'Encoding and decoding', [['Producers', 'Encode a meaning'], ['Media product', 'Carries the codes'], ['Audience', 'Decodes the meaning'], ['Reading', 'One of three positions']]),
  integration: c('integration', 'Vertical integration: one company owns each stage', [['Production', 'Makes the product'], ['Distribution', 'Markets and releases it'], ['Circulation', 'Shows, streams or sells it']]),
  gratify: g('gratify', 'Uses and gratifications', 2, [['Information', 'Finding out about the world'], ['Personal identity', 'Seeing yourself, finding role models'], ['Social interaction', 'Talking about it, feeling part of a group'], ['Entertainment', 'Relaxing and escaping']]),
  contexts: g('contexts', 'The contexts of the media', 3, [['Social', 'How groups live and are treated'], ['Cultural', 'Tastes, arts, beliefs'], ['Historical', 'When it was made'], ['Political', 'Power, parties, laws'], ['Economic', 'Money, funding, risk']]),
};
