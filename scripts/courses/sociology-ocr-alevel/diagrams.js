/* Diagrams used only in OCR (and Eduqas) A-level Sociology. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
module.exports = {
  agents: grid('soc_agents', 'Six agencies of socialisation', 3, [['Family', 'First norms,', 'language, gender'], ['Peers', 'Fitting in,', 'fear of being left out'], ['Education', 'Formal and', 'hidden curriculum'], ['Media', 'Role models', 'and stereotypes'], ['Religion', 'Moral rules', 'and ritual'], ['Workplace', 'Codes of conduct,', 'canteen culture']]),
  youth: grid('soc_youth', 'Four views of youth subcultures', 4, [['Functionalist', 'A bridge to', 'adult life'], ['Neo-Marxist', 'Resistance', 'through style'], ['Feminist', 'Girls are active', 'but unseen'], ['Postmodernist', 'Fluid groups', 'based on taste']]),
  amplify: chain('soc_amplify', 'Deviance amplification', [['Event', 'A small', 'clash'], ['Media', 'Exaggerate', 'and label'], ['Reaction', 'Public fear,', 'more police'], ['Effect', 'More arrests,', 'more deviance']]),
  effects: grid('soc_effects', 'How strong are media effects?', 3, [['Direct', 'Hypodermic syringe:', 'passive audience'], ['Indirect', 'Two-step flow,', 'cultural effects'], ['Active audience', 'Uses and gratifications,', 'reception']]),
  ineq: grid('soc_ineq', 'Four areas of inequality', 4, [['Class', 'Wealth, health,', 'mobility'], ['Gender', 'Pay gap,', 'glass ceiling'], ['Ethnicity', 'Ethnic penalty,', 'stop and search'], ['Age', 'Youth jobs,', 'pensions']]),
  explain: grid('soc_explain', 'Five explanations of inequality', 5, [['Functionalist', 'Rewards for', 'talent'], ['Marxist', 'Exploitation', 'by class'], ['Weberian', 'Class, status', 'and party'], ['Feminist', 'Patriarchy'], ['New Right', 'Choice', 'and effort']]),
  digital: grid('soc_digital', 'Who gains from digital media?', 3, [['Functionalist', 'Everyone: new', 'links and support'], ['Marxist', 'Owners: profit', 'from our data'], ['Postmodernist', 'Users: choice', 'and identity']]),
  protest: chain('soc_protest', 'From post to protest', [['Event', 'Filmed on', 'a phone'], ['Share', 'Seen by', 'millions'], ['Organise', 'Time and place', 'spread online'], ['Action', 'Protest,', 'or just clicks?']]),
};
