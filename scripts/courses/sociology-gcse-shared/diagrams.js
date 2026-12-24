/* Diagrams for the GCSE Sociology notes, drawn for the site as inline SVG. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
module.exports = {
  social: chain('sg_soc', 'How culture is passed on', [['Primary', 'Family,', 'early years'], ['Secondary', 'School, friends,', 'media, work'], ['Identity', 'Who we think', 'we are']]),
  views: grid('sg_view', 'Consensus and conflict', 2, [['Consensus', 'Functionalists:', 'society works together'], ['Conflict', 'Marxists, feminists:', 'groups compete']]),
  family: grid('sg_fam', 'Types of family', 3, [['Nuclear', 'Two parents', 'and children'], ['Extended', 'Wider kin', 'as well'], ['Reconstituted', 'Step-parents', 'and children'], ['Lone parent', 'One parent', 'and children'], ['Same-sex', 'Two women or', 'two men'], ['Beanpole', 'Many generations,', 'few in each']]),
  symmetrical: chain('sg_sym', 'Willmott and Young: stages of the family', [['Pre-industrial', 'Family works', 'together'], ['Early industrial', 'Men at work,', 'women with kin'], ['Symmetrical', 'Shared roles,', 'home-centred']]),
  prophecy: chain('sg_sfp', 'The self-fulfilling prophecy', [['Label', 'Teacher makes', 'a judgement'], ['Treatment', 'Pupil is treated', 'differently'], ['Self-image', 'Pupil accepts', 'the label'], ['Result', 'The label', 'comes true']]),
  career: chain('sg_car', 'A deviant career', [['Label', 'Police stop and', 'arrest a person'], ['Master status', 'Others see only', 'a criminal'], ['Shut out', 'No job, and', 'old friends leave'], ['Result', 'More crime: the', 'label comes true']]),
  correspondence: grid('sg_cor', 'The correspondence principle', 2, [['At school', 'Obey teachers,', 'work for grades'], ['At work', 'Obey managers,', 'work for wages']]),
  research: chain('sg_res', 'The research process', [['Aim', 'What do we', 'want to know?'], ['Pilot', 'Try it out', 'on a few'], ['Collect', 'Use the', 'method'], ['Analyse', 'Look for', 'patterns']]),
  methods: grid('sg_met', 'Two kinds of data', 2, [['Quantitative', 'Numbers:', 'how many?'], ['Qualitative', 'Words:', 'why, and how?']]),
  deviant: chain('sg_dev', 'A deviant career', [['Act', 'A rule is', 'broken'], ['Label', 'Others say', '“criminal”'], ['Master status', 'Only the label', 'is seen'], ['Career', 'More crime', 'follows']]),
  merton: grid('sg_mer', 'Merton: five responses to strain', 5, [['Conformity', 'Accepts goals', 'and means'], ['Innovation', 'New means,', 'such as crime'], ['Ritualism', 'Gives up goals,', 'keeps rules'], ['Retreatism', 'Drops', 'out'], ['Rebellion', 'New goals', 'and means']]),
  figure: chain('sg_fig', 'How crimes disappear from the figures', [['Committed', 'All crimes'], ['Noticed', 'Some are', 'never seen'], ['Reported', 'Many are not', 'reported'], ['Recorded', 'Police may not', 'record them']]),
  weber: grid('sg_web', 'Weber’s three types of authority', 3, [['Traditional', 'Custom:', 'a king'], ['Charismatic', 'Personal qualities:', 'a great leader'], ['Rational-legal', 'Rules and position:', 'a judge']]),
  strat: grid('sg_str', 'Four views of stratification', 4, [['Functionalist', 'Needed and', 'fair'], ['Marxist', 'Owners exploit', 'workers'], ['Weberian', 'Class, status', 'and party'], ['Feminist', 'Men dominate', 'women']]),
  cycle: chain('sg_cyc', 'The cycle of deprivation', [['Born poor', 'Few', 'resources'], ['School', 'Falls behind,', 'few grades'], ['Work', 'Low pay or', 'no job'], ['Next', 'Children', 'born poor']]),
};
