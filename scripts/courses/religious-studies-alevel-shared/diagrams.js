/* Diagrams for the A-level Religious Studies notes. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const tint = s => s.replace(/#115e59/g, '#5b21b6').replace(/#ccfbf1/g, '#ede9fe').replace(/#f0fdfa/g, '#f5f3ff');
const c = (...a) => tint(chain(...a)), g = (...a) => tint(grid(...a));
module.exports = {
  cave: c('rs_cave', 'The journey in Plato’s cave', [['Shadows', 'What the', 'senses show'], ['Leaving', 'The hard path', 'of philosophy'], ['Outside', 'The world of', 'the Forms'], ['The sun', 'The Form of', 'the Good']]),
  causes: g('rs_causes', 'Aristotle’s four causes of a statue', 4, [['Material', 'Bronze'], ['Formal', 'Its shape'], ['Efficient', 'The sculptor'], ['Final', 'To honour a hero']]),
  design: c('rs_design', 'Paley’s argument', [['A watch', 'Parts work', 'together'], ['A maker', 'It must have', 'a designer'], ['The world', 'Also has order', 'and purpose'], ['God', 'So the world', 'has a designer']]),
  contingent: c('rs_contingent', 'Aquinas’ Third Way', [['Contingent things', 'Everything can', 'fail to exist'], ['Once nothing', 'If all were', 'contingent'], ['Nothing now', 'From nothing', 'comes nothing'], ['Necessary being', 'This we', 'call God']]),
  triad: g('rs_triad', 'The inconsistent triad', 3, [['All-powerful', 'God could', 'stop evil'], ['All-loving', 'God would want', 'to stop evil'], ['Evil exists', 'So can all three', 'be true?']]),
  mystic: g('rs_mystic', 'James’ four marks of mystical experience', 4, [['Ineffable', 'Beyond words'], ['Noetic', 'Gives knowledge'], ['Transient', 'Soon over'], ['Passive', 'Not controlled']]),
  tiers: c('rs_tiers', 'Aquinas’ four tiers of law', [['Eternal law', 'The mind', 'of God'], ['Divine law', 'Revealed in', 'the Bible'], ['Natural law', 'Found by', 'human reason'], ['Human law', 'Made by', 'governments']]),
  fletcher: g('rs_fletcher', 'Fletcher’s four working principles', 4, [['Pragmatism', 'It must work'], ['Relativism', 'No fixed rules'], ['Positivism', 'Start from love'], ['Personalism', 'People first']]),
  mean: g('rs_mean', 'The golden mean: courage', 3, [['Too little', 'Cowardice'], ['The mean', 'Courage'], ['Too much', 'Rashness']]),
  imperative: g('rs_imperative', 'Kant’s categorical imperative', 3, [['Universal law', 'Could everyone', 'do this?'], ['Ends', 'Never use people', 'only as a means'], ['Kingdom of ends', 'Act as if making', 'laws for all']]),
  meta: g('rs_meta', 'What does “good” mean?', 3, [['Naturalism', 'A natural fact,', 'such as happiness'], ['Intuitionism', 'Known directly,', 'not defined'], ['Emotivism', 'A feeling of', 'approval']]),
  freewill: g('rs_freewill', 'Are we free?', 3, [['Hard determinism', 'No: every choice', 'is caused'], ['Compatibilism', 'Yes, if we do', 'what we want'], ['Libertarianism', 'Yes: we could have', 'chosen otherwise']]),
  trinity: g('rs_trinity', 'The Trinity: one God, three persons', 3, [['Father', 'Creator'], ['Son', 'Saviour, Jesus'], ['Holy Spirit', 'Active in believers']]),
  atonement: g('rs_atonement', 'Models of atonement', 4, [['Victory', 'Over evil'], ['Satisfaction', 'A debt is paid'], ['Substitution', 'Takes our place'], ['Example', 'Shows love']]),
  plural: g('rs_plural', 'Can people of other faiths be saved?', 3, [['Exclusivism', 'Only through', 'faith in Christ'], ['Inclusivism', 'Through Christ, but', 'also outside the Church'], ['Pluralism', 'Many paths to', 'the same reality']]),
  source: c('rs_source', 'The two-source theory', [['Mark', 'Written first,', 'c. AD 65 to 70'], ['Q', 'Lost sayings', 'of Jesus'], ['Matthew', 'Mark, Q and', 'own material'], ['Luke', 'Mark, Q and', 'own material']]),
};
