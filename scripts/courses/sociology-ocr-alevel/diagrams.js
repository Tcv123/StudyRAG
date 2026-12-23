/* Diagrams used only in OCR (and Eduqas) A-level Sociology. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
module.exports = {
  agents: grid('soc_agents', 'Six agencies of socialisation', 3, [['Family', 'First norms,', 'language, gender'], ['Peers', 'Fitting in,', 'fear of being left out'], ['Education', 'Formal and', 'hidden curriculum'], ['Media', 'Role models', 'and stereotypes'], ['Religion', 'Moral rules', 'and ritual'], ['Workplace', 'Codes of conduct,', 'canteen culture']]),
  youth: grid('soc_youth', 'Four views of youth subcultures', 4, [['Functionalist', 'A bridge to', 'adult life'], ['Neo-Marxist', 'Resistance', 'through style'], ['Feminist', 'Girls are active', 'but unseen'], ['Postmodernist', 'Fluid groups', 'based on taste']]),
  amplify: chain('soc_amplify', 'Deviance amplification', [['Event', 'A small', 'clash'], ['Media', 'Exaggerate', 'and label'], ['Reaction', 'Public fear,', 'more police'], ['Effect', 'More arrests,', 'more deviance']]),
};
