/* A-level Religious Studies, one source for four courses (see scripts/shared-course.js for the format).
     a = AQA 7062    o = OCR H573    d = Edexcel 9RS0    e = Eduqas A120
   They cover philosophy, ethics and Christianity, and New Testament studies for Edexcel. The routes for other religions are not built.
   Row codes:
     K   rest of "Examine / Explain / Explore ...", knowledge and understanding (AO1)
     J   a statement to judge, without quotation marks (AO2)
     L   a statement for the board's longest essay
   OCR only sets 40-mark essays, so its K rows are practice for the 16 marks of AO1 in one. */
const { levels } = require('../../shared-course.js');
const know5 = ['detailed, accurate knowledge that is well chosen for the question, with scholars, examples and technical terms used well.', 'mostly accurate and relevant knowledge with good use of scholars or examples.', 'sound knowledge of the main ideas, with some development.', 'limited knowledge with little development.', 'one or two isolated points.'];
const judge5 = ['a sustained argument that weighs different views, supports each step with reasons and scholars, and reaches a well-supported judgement.', 'a clear argument with more than one view and good support, leading to a judgement.', 'some argument for more than one view, though parts are described and not evaluated.', 'mostly one-sided or asserted, with limited support.', 'one or two basic comments.'];
const pick = (a, n) => (n === 3 ? [a[0], a[2], a[4]] : n === 4 ? [a[0], a[1], a[2], a[4]] : a);
const both = n => pick(judge5, n).map((t, i) => `${t.replace(/\.$/, '')}. Knowledge: ${pick(know5, n)[i]}`);
const make = ({ K, J, L }) => {
  const say = R => ({ marks: R.m, command: R.c, ask: t => R.ask(t), level: R.k });
  return { K: say({ k: 'K', ...K }), J: say({ k: 'J', ...J }), L: say({ k: 'L', ...L }) };
};
const start = c => t => `${c} ${t}.`;
const claim = end => t => `‘${t}.’\n${end}`;
const subs = {
  ANC: 'Plato, Aristotle, the Forms, four causes', DES: 'Paley, Aquinas, Hume, evolution', COS: 'Aquinas, contingency, Hume, Russell', ONT: 'Anselm, Gaunilo, Kant', EXP: 'Mysticism, conversion, James, Otto, Swinburne',
  MIR: 'Hume, Wiles, Swinburne, violations and signs', EVL: 'Logical and evidential problem, Augustine, Hick', ATT: 'Omnipotence, omniscience, eternity, Boethius', LNA: 'Via negativa, analogy, symbol', LNB: 'Ayer, Flew, Hare, Mitchell, Wittgenstein',
  AFT: 'Dualism, materialism, resurrection, rebirth', CRI: 'Freud, Jung, Dawkins, atheism, agnosticism', NML: 'Aquinas, telos, precepts, double effect', SIT: 'Fletcher, agape, working principles', VIR: 'Aristotle, eudaimonia, the golden mean',
  UTL: 'Bentham, Mill, act and rule, preference', KAN: 'Duty, categorical imperative, postulates', MET: 'Naturalism, intuitionism, emotivism', DCT: 'Divine command, autonomy, ethical egoism', FWD: 'Determinism, libertarianism, responsibility',
  CSC: 'Aquinas, Freud, Newman, authority', LIF: 'Abortion, euthanasia, embryos, capital punishment', ANM: 'Stewardship, animals, climate, Singer, Næss', SEX: 'Marriage, premarital sex, homosexuality', BUS: 'CSR, whistle-blowing, globalisation', WAR: 'Just war, pacifism, nuclear weapons', EQU: 'Gender, race, disability, prejudice',
  BIB: 'Inspiration, canon, interpretation, Church', GOD: 'Trinity, Father, suffering, process thought', JES: 'Son of God, teacher, resurrection, liberator', ATO: 'Atonement, grace, faith and works', AFC: 'Resurrection, judgement, heaven, hell', HUM: 'The Fall, original sin, grace', KNO: 'Natural and revealed theology', MOR: 'Love, Bible, Church, reason, sanctity of life',
  BON: 'Bonhoeffer, costly grace, civil disobedience', CHU: 'Baptism, Eucharist, mission, unity', GEN: 'Feminist theology, ordination, family', SCI: 'Creation, evolution, God of the gaps', SEC: 'Secularisation, Dawkins, public life', PLU: 'Exclusivism, inclusivism, pluralism', LIB: 'Marx, Gutiérrez, poverty, wealth',
  NTA: 'First-century world, Messiah, prophecy', NTB: 'Prologue, titles, I am sayings', NTC: 'Signs in the Fourth Gospel, authorship', NTD: 'Synoptic problem, criticism, Barth, Bultmann', NTE: 'Kingdom of God, trial, crucifixion', NTF: 'Resurrection, parables, how to live',
};
const list = (paper, rows) => rows.map(([id, u, n, s]) => [id, [u, n, paper, s]]);
module.exports = require('../../shared-course.js')(__dirname, {
  subject: 'Religious Studies', level: 'alevel', levelName: 'A-level', colours: ['#6d28d9', '#5b21b6', '#4c1d95', '#ede9fe', '#f5f3ff'], subs,
  diagrams: require('./diagrams.js'),
  courses: {
    a: { board: 'AQA', code: '7062',
      rows: make({ K: { m: 10, c: 'Examine', ask: start('Examine') }, J: { m: 15, c: 'Evaluate', ask: claim('Evaluate this claim.') }, L: { m: 25, c: 'Discuss', ask: claim('Critically examine and evaluate this view.') } }),
      levels: { K: levels(['9 to 10', '7 to 8', '5 to 6', '3 to 4', '1 to 2'], know5), J: levels(['13 to 15', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], judge5), L: levels(['21 to 25', '16 to 20', '11 to 15', '6 to 10', '1 to 5'], both(5)) },
      call: { K: '10-mark "examine" question', J: '15-mark "evaluate this claim" question', L: '25-mark dialogue essay' },
      topics: Object.fromEntries([
        ...list('Component 1 Section A: Philosophy of religion', [['1.1', 'DES', 'The Design Argument'], ['1.2', 'ONT', 'The Ontological Argument'], ['1.3', 'COS', 'The Cosmological Argument'], ['1.4', 'EVL', 'Evil and Suffering'], ['1.5', 'EXP', 'Religious Experience'], ['1.6', 'LNB', 'Religious Language: Verification and Falsification'], ['1.7', 'LNA', 'Religious Language: Analogy and Symbol'], ['1.8', 'MIR', 'Miracles'], ['1.9', 'AFT', 'Self, Death and the Afterlife']]),
        ...list('Component 1 Section B: Ethics and religion', [['2.1', 'NML', 'Natural Moral Law'], ['2.2', 'SIT', 'Situation Ethics'], ['2.3', 'VIR', 'Virtue Ethics'], ['2.4', 'LIF', 'Issues of Human Life and Death'], ['2.5', 'ANM', 'Issues of Non-human Life and Death'], ['2.6', 'MET', 'Meta-ethics'], ['2.7', 'FWD', 'Free Will and Moral Responsibility'], ['2.8', 'CSC', 'Conscience'], ['2.9', 'UTL', 'Bentham and Utilitarianism'], ['2.10', 'KAN', 'Kant and Duty']]),
        ...list('Component 2B: Christianity and the dialogues', [['3.1', 'BIB', 'Sources of Wisdom and Authority'], ['3.2', 'GOD', 'The Christian Idea of God'], ['3.3', 'JES', 'Jesus and his Authority'], ['3.4', 'AFC', 'Christian Beliefs about the Afterlife'], ['3.5', 'MOR', 'Good Conduct and Moral Principles'], ['3.6', 'ATO', 'Salvation: Grace, Faith and Works'], ['3.7', 'CHU', 'Expressions of Religious Identity'], ['3.8', 'GEN', 'Christianity and Gender'], ['3.9', 'SEX', 'Christianity and Sexuality'], ['3.10', 'SCI', 'Christianity and Science'], ['3.11', 'SEC', 'Christianity and Secularisation'], ['3.12', 'PLU', 'Migration and Religious Pluralism']]),
      ]) },
    o: { board: 'OCR', code: 'H573',
      rows: make({ K: { m: 16, c: 'Explain', ask: t => `Explain ${t}.\n(This is the knowledge half of a 40-mark essay.)` }, J: { m: 40, c: 'Discuss', ask: claim('Discuss.') }, L: { m: 40, c: 'Discuss', ask: claim('Discuss.') } }),
      levels: { K: levels(['13 to 16', '10 to 12', '7 to 9', '4 to 6', '1 to 3'], know5), J: levels(['33 to 40', '25 to 32', '17 to 24', '9 to 16', '1 to 8'], both(5)), L: levels(['33 to 40', '25 to 32', '17 to 24', '9 to 16', '1 to 8'], both(5)) },
      call: { K: '16 marks of knowledge in a 40-mark essay', J: '40-mark essay', L: '40-mark essay' },
      topics: Object.fromEntries([
        ...list('H573/01 Philosophy of religion', [['1.1', 'ANC', 'Ancient Philosophical Influences'], ['1.2', 'AFT', 'Soul, Mind and Body'], ['1.3', 'DES', 'The Teleological Argument'], ['1.4', 'COS', 'The Cosmological Argument'], ['1.5', 'ONT', 'The Ontological Argument'], ['1.6', 'EXP', 'Religious Experience'], ['1.7', 'EVL', 'The Problem of Evil'], ['1.8', 'ATT', 'The Nature and Attributes of God'], ['1.9', 'LNA', 'Religious Language: Negative, Analogical, Symbolic'], ['1.10', 'LNB', 'Religious Language: Twentieth Century Perspectives']]),
        ...list('H573/02 Religion and ethics', [['2.1', 'NML', 'Natural Law'], ['2.2', 'SIT', 'Situation Ethics'], ['2.3', 'KAN', 'Kantian Ethics'], ['2.4', 'UTL', 'Utilitarianism'], ['2.5', 'LIF', 'Euthanasia', 'Sanctity and quality of life, autonomy'], ['2.6', 'BUS', 'Business Ethics'], ['2.7', 'MET', 'Meta-ethics'], ['2.8', 'CSC', 'Conscience'], ['2.9', 'SEX', 'Sexual Ethics']]),
        ...list('H573/03 Developments in Christian thought', [['3.1', 'HUM', 'Augustine on Human Nature'], ['3.2', 'AFC', 'Death and the Afterlife'], ['3.3', 'KNO', 'Knowledge of God’s Existence'], ['3.4', 'JES', 'The Person of Jesus Christ'], ['3.5', 'MOR', 'Christian Moral Principles'], ['3.6', 'BON', 'Christian Moral Action'], ['3.7', 'PLU', 'Religious Pluralism'], ['3.8', 'GEN', 'Gender, Society and Theology'], ['3.9', 'SEC', 'The Challenge of Secularism'], ['3.10', 'LIB', 'Liberation Theology and Marx']]),
      ]) },
    d: { board: 'Edexcel', code: '9RS0',
      rows: make({ K: { m: 8, c: 'Explore', ask: start('Explore') }, J: { m: 12, c: 'Assess', ask: t => `Assess the view that ${/^(God|Jesus|Jews|Christ|Bible|Aquinas|Augustine|Hume|Kant|Plato|Aristotle|Paley|Anselm|Freud|Dawkins|Fletcher|Bentham|Mill|Ayer|Barth|Hick|Luke|John|Moore|Situation Ethics|Natural Moral Law|Utilitarianism|Kantian|Paul|Swinburne|Wittgenstein|Tillich|Christian)/.test(t) ? t : t[0].toLowerCase() + t.slice(1)}.` }, L: { m: 30, c: 'Evaluate', ask: claim('Evaluate this view in the context of the topic, with reference to scholars and to links with another area you have studied.') } }),
      levels: { K: levels(['6 to 8', '3 to 5', '1 to 2'], pick(know5, 3)), J: levels(['10 to 12', '7 to 9', '4 to 6', '1 to 3'], both(4)), L: levels(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], both(5)) },
      call: { K: '8-mark "explore" question', J: '12-mark "assess" question', L: '30-mark essay' },
      topics: Object.fromEntries([
        ...list('Paper 1: Philosophy of religion', [['1.1', 'DES', 'The Design Argument'], ['1.2', 'COS', 'The Cosmological Argument'], ['1.3', 'ONT', 'The Ontological Argument'], ['1.4', 'EXP', 'Religious Experience'], ['1.5', 'EVL', 'The Problem of Evil and Suffering'], ['1.6', 'LNA', 'Religious Language: Analogy and Symbol'], ['1.7', 'LNB', 'Verification, Falsification and Language Games'], ['1.8', 'CRI', 'Critiques of Religious Belief'], ['1.9', 'AFT', 'Views about Life after Death'], ['1.10', 'MIR', 'Miracles, Religion and Science']]),
        ...list('Paper 2: Religion and ethics', [['2.1', 'ANM', 'Environmental Issues'], ['2.2', 'EQU', 'Equality'], ['2.3', 'UTL', 'Utilitarianism'], ['2.4', 'SIT', 'Situation Ethics'], ['2.5', 'NML', 'Natural Moral Law'], ['2.6', 'WAR', 'War and Peace'], ['2.7', 'SEX', 'Sexual Ethics'], ['2.8', 'MET', 'Meta-ethics'], ['2.9', 'DCT', 'Religion and Morality'], ['2.10', 'KAN', 'Deontology and Kant'], ['2.11', 'VIR', 'Virtue Ethics'], ['2.12', 'LIF', 'Medical Ethics']]),
        ...list('Paper 3: New Testament studies', [['3.1', 'NTA', 'The World of the First Century and the Messiah'], ['3.2', 'NTB', 'The Prologue and the Titles of Jesus'], ['3.3', 'NTC', 'Signs and the Fourth Gospel'], ['3.4', 'NTD', 'Interpreting the Text'], ['3.5', 'NTE', 'The Kingdom of God and the Death of Jesus'], ['3.6', 'NTF', 'Resurrection and How to Live']]),
        ...list('Paper 4B: Christianity', [['4.1', 'GOD', 'God and the Trinity'], ['4.2', 'CHU', 'The Church and its Practices'], ['4.3', 'MOR', 'Key Moral Principles'], ['4.4', 'BIB', 'The Bible'], ['4.5', 'JES', 'The Nature and Role of Jesus'], ['4.6', 'SCI', 'Christianity and Science'], ['4.7', 'SEC', 'Secularisation'], ['4.8', 'LIB', 'New Movements in Theology', 'Liberation, feminist and Black theology'], ['4.9', 'ATO', 'Atonement'], ['4.10', 'PLU', 'Pluralism and Diversity'], ['4.11', 'GEN', 'Equality and Gender']]),
      ]) },
    e: { board: 'Eduqas', code: 'A120',
      rows: make({ K: { m: 20, c: 'Examine', ask: start('Examine') }, J: { m: 30, c: 'Evaluate', ask: claim('Evaluate this view.') }, L: { m: 30, c: 'Evaluate', ask: claim('Evaluate this view.') } }),
      levels: { K: levels(['17 to 20', '13 to 16', '9 to 12', '5 to 8', '1 to 4'], know5), J: levels(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], judge5), L: levels(['25 to 30', '19 to 24', '13 to 18', '7 to 12', '1 to 6'], judge5) },
      call: { K: '20-mark part (a) question', J: '30-mark part (b) question', L: '30-mark part (b) question' },
      topics: Object.fromEntries([
        ...list('Component 1 Option A: Christianity', [['1.1', 'JES', 'Jesus: Birth, Resurrection and Interpretations'], ['1.2', 'BIB', 'The Bible: Authority, Canon and Early Church'], ['1.3', 'GOD', 'God and the Trinity'], ['1.4', 'ATO', 'Atonement, Faith and Works'], ['1.5', 'MOR', 'Key Moral Principles'], ['1.6', 'LIB', 'Wealth, Poverty and Liberation Theology'], ['1.7', 'GEN', 'Feminist Theology and the Role of Women'], ['1.8', 'SEC', 'Secularisation'], ['1.9', 'SCI', 'Christianity and Science'], ['1.10', 'PLU', 'Pluralism, Migration and Diversity'], ['1.11', 'CHU', 'Practices, Unity and the Community of Believers']]),
        ...list('Component 2: Philosophy of religion', [['2.1', 'COS', 'Cosmological Arguments'], ['2.2', 'DES', 'Teleological Arguments'], ['2.3', 'ONT', 'Ontological Arguments'], ['2.4', 'EVL', 'The Problem of Evil and Theodicies'], ['2.5', 'CRI', 'Freud, Jung and the Rejection of Religion'], ['2.6', 'EXP', 'Religious Experience'], ['2.7', 'MIR', 'Miracles'], ['2.8', 'LNB', 'Religious Language: Meaning and Language Games'], ['2.9', 'LNA', 'Religious Language: Analogy, Symbol and Myth']]),
        ...list('Component 3: Religion and ethics', [['3.1', 'DCT', 'Divine Command Theory and Ethical Egoism'], ['3.2', 'VIR', 'Virtue Theory'], ['3.3', 'MET', 'Meta-ethical Approaches'], ['3.4', 'NML', 'Natural Law, Finnis and Proportionalism'], ['3.5', 'SIT', 'Situation Ethics'], ['3.6', 'UTL', 'Utilitarianism'], ['3.7', 'LIF', 'Applying Ethics to Life and Death'], ['3.8', 'FWD', 'Determinism and Free Will']]),
      ]) },
  },
});
