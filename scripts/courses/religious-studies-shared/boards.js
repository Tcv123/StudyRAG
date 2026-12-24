/* GCSE Religious Studies: the topics, and how each board asks about them.
 * One <topic>.txt and notes/<topic>.md per topic here serve all four boards.
 * Question rows (written and practice sections), "CODE | text | points":
 *   D | term                       what a key word means
 *   O | noun phrase                short facts: "ways in which Muslims prepare for prayer"
 *   X | noun phrase                explain: "ways in which belief in ... influences Christians"
 *   T | noun phrase                explain, with a source of authority
 *   B | issue                      two different beliefs about an issue: "abortion"
 *   V | statement                  the long evaluation question
 * Points are split by "; ". Question styles checked against AQA's 2026 papers (1, 1, 4, 6 and 12 marks),
 * Pearson's Specification B, OCR's J625 guidance and Eduqas's Route A guide. */
const topics = {
  C1: ['Christianity: God, Creation and Life After Death', 'Christian'], C2: ['Christianity: Jesus and Salvation', 'Christian'],
  C3: ['Christianity: Worship, Sacraments and Festivals', 'Christian'], C4: ['Christianity: The Church in Britain and the World', 'Christian'],
  K1: ['Catholic Christianity: Beliefs', 'Catholic'], K2: ['Catholic Christianity: Practices', 'Catholic'],
  // The Catholic routes (AQA B, Edexcel A, Eduqas Route B) use these thirteen instead of K1 and K2.
  KA: ['Creation and the Image of God', 'Catholic'], KT: ['The Trinity', 'Catholic'], KI: ['The Incarnation', 'Catholic'],
  KR: ['Redemption and Salvation', 'Catholic'], KE: ['Death, Judgement and Eternal Life', 'Catholic'], KS: ['The Sacraments and the Mass', 'Catholic'],
  KP: ['Prayer, Music and Pilgrimage', 'Catholic'], KC: ['The Church, the Magisterium and Mary', 'Catholic'], KB: ['The Bible and Moral Decisions', 'Catholic'],
  KM: ['Social Teaching, Charity and Mission', 'Catholic'], KF: ['Church Buildings and Sacred Objects', 'Catholic'], KG: ['Art, Symbols and Drama', 'Catholic'],
  KV: ['Evil and Suffering', 'Catholic'],
  I1: ['Islam: Allah and the Articles of Faith', 'Muslim'], I2: ['Islam: Prophets, Holy Books, Angels and Akhirah', 'Muslim'],
  I3: ['Islam: Shahadah, Prayer and Fasting', 'Muslim'], I4: ['Islam: Zakah, Hajj, Jihad and Festivals', 'Muslim'],
  J1: ['Judaism: Beliefs', 'Jewish'], J2: ['Judaism: Practices', 'Jewish'],
  B1: ['Buddhism: Beliefs', 'Buddhist'], B2: ['Buddhism: Practices', 'Buddhist'],
  H1: ['Hinduism: Beliefs', 'Hindu'], H2: ['Hinduism: Practices', 'Hindu'],
  S1: ['Sikhism: Beliefs', 'Sikh'], S2: ['Sikhism: Practices', 'Sikh'],
  R1: ['Relationships: Sex, Marriage and Divorce', 'religious'], R2: ['Relationships: Families and Gender Equality', 'religious'],
  L1: ['Life: The Universe, the Environment and Animals', 'religious'], L2: ['Life: Abortion, Euthanasia and the Afterlife', 'religious'],
  X1: ['God: Arguments For and Against', 'religious'], X2: ['God: Revelation, Visions and Miracles', 'religious'],
  P1: ['Conflict: War, Violence and Just War', 'religious'], P2: ['Conflict: Weapons, Pacifism and Peacemaking', 'religious'],
  Q1: ['Crime: Causes, Types and Good and Evil', 'religious'], Q2: ['Crime: Punishment and Forgiveness', 'religious'],
  Y1: ['Human Rights: Prejudice, Equality and Freedom', 'religious'], Y2: ['Human Rights: Wealth and Poverty', 'religious'],
  G1: ['Good, Evil and Suffering', 'religious'], N1: ['Dialogue: Religious and Non-religious Views', 'religious'],
  M1: ['St Mark’s Gospel: The Life of Jesus', 'Christian'], M2: ['St Mark’s Gospel: The Kingdom, Faith and Discipleship', 'Christian'],
};
const bands = (list, end) => `${list.join('\n')}${end ? `\n${end}` : ''}`;
const each = n => `1 mark for each correct point, up to ${n}.`;
const explain = (n, more) => `Level guide. Two clear points earn half of the marks. Developing each point with a reason, an example or a detail earns the rest.${more || ''}`;
const source = ' Name a source of authority, such as a holy book, and use it to support a point.';
const evaluate = {
  12: bands(['Level guide.', '10 to 12: a reasoned argument that weighs different views, uses religious teaching well and reaches a justified conclusion.', '7 to 9: different views with clear reasons and clear use of religious teaching.', '4 to 6: reasons for one view, or two views with little support.', '1 to 3: an opinion with a simple reason.']),
  15: bands(['Level guide.', '12 to 15: a full, balanced argument with detailed religious teaching, different views and a justified conclusion.', '8 to 11: different views with good reasons and some detailed teaching.', '4 to 7: some reasons and some religious ideas, mostly one-sided.', '1 to 3: a simple opinion.']),
};
const spag = 'In the exam, extra marks for spelling, punctuation and grammar are given on some of these questions.';
const steps = (who, more) => `\nIn your answer you should:\n• refer to ${who} teaching\n• give reasoned arguments to support this statement\n• give reasoned arguments to support a different point of view\n• ${more}`;
const boards = {
  AQA: {
    D: [1, t => `What is meant by “${t}”?`, '1 mark for a correct meaning.'],
    O: [2, t => `Give two ${t}.`, each(2)],
    X: [4, t => `Explain two ${t}.`, explain(4)],
    T: [6, t => `Explain two ${t}.\nRefer to sacred writings or another source of religious belief and teaching in your answer.`, explain(6, `${source} That is worth 2 of the 6 marks.`)],
    B: [4, t => `Explain two different beliefs in contemporary British society about ${t}.\nIn your answer you should refer to the main religious tradition of Great Britain and one or more other religious traditions.`, explain(4, ' The two beliefs must be different.')],
    V: [12, (t, who) => `“${t}”\nEvaluate this statement.${steps(who, 'reach a justified conclusion.')}`, evaluate[12]],
  },
  Edexcel: {
    D: [1, t => `What is meant by “${t}”?`, '1 mark for a correct meaning. In the exam, key words help you in every question.'],
    O: [3, t => `Outline three ${t}.`, each(3)],
    X: [4, t => `Explain two ${t}.`, explain(4)],
    T: [5, t => `Explain two ${t}.\nIn your answer you must refer to a source of wisdom and authority.`, explain(5, `${source} That is worth 1 of the 5 marks.`)],
    B: [4, t => `Explain two different views about ${t}.`, explain(4, ' The two views must be different.')],
    V: [12, (t, who) => `“${t}”\nEvaluate this statement, considering arguments for and against.\nIn your response you should:\n• refer to ${who} teachings\n• refer to different points of view\n• reach a justified conclusion.`, evaluate[12]],
  },
  OCR: {
    D: [1, t => `What is meant by “${t}”?`, '1 mark for a correct meaning. In the exam, key words help you in every question.'],
    O: [3, t => `Give three ${t}.`, each(3)],
    X: [6, t => `Describe ${t}.`, explain(6, ' Aim for three developed points.')],
    T: [6, t => `Explain ${t}.\nYou should refer to sources of wisdom and authority in your answer.`, explain(6, `${source} Aim for three developed points.`)],
    B: [6, t => `Compare different views about ${t}.\nYou should refer to sources of wisdom and authority in your answer.`, explain(6, ' Say clearly how the views are similar and how they are different.')],
    V: [15, (t, who) => `“${t}”\nDiscuss this statement. In your answer, you should:\n• analyse and evaluate the importance of points of view, referring to common and divergent views within ${who === 'religious' ? 'a religion' : `the ${who} tradition`}\n• refer to sources of wisdom and authority.`, evaluate[15]],
  },
  Eduqas: {
    D: [2, t => `What is meant by “${t}”?`, '2 marks for a full, correct definition, or for a simple one with an example.'],
    O: [5, t => `Describe ${t}.`, 'Up to 5 marks. Give several correct points, and add detail or key words to some of them.'],
    X: [8, t => `Explain ${t}.`, explain(8, `${source} Aim for four developed points.`)],
    T: [8, t => `Explain ${t}.\nRefer to sources of wisdom and authority in your answer.`, explain(8, `${source} Aim for four developed points.`)],
    B: [8, t => `Explain views about ${t}.\nRefer to two religions or two religious traditions.`, explain(8, ` You need two views.${source}`)],
    V: [15, t => `“${t}”\nDiscuss this statement, showing that you have considered more than one point of view. (You must refer to religion and belief in your answer.)`, evaluate[15]],
  },
};
// The Catholic routes ask questions in the same way, except that AQA B kept its older 1, 2, 4, 5 and 12 mark questions.
boards['Edexcel Catholic'] = boards.Edexcel;
boards['Eduqas Catholic'] = boards.Eduqas;
boards['AQA Catholic'] = { ...boards.AQA,
  T: [5, t => `Explain two ${t}.\nRefer to scripture or another source of Christian or Catholic teaching in your answer.`, explain(5, `${source} That is worth 1 of the 5 marks.`)],
  B: [4, t => `Explain two contrasting views about ${t}.\nRefer to Christian teaching in one of the views.`, explain(4, ' The two views must be different.')] };
const names = { D: 'Define', O: 'Give', X: 'Explain', T: 'Explain with a source', B: 'Two views', V: 'Evaluate' };
const guide = {
  AQA: `## How AQA asks about this

Each part of the exam has the same five questions, worth **24 marks**.

| Marks | Question | What to do |
| 1 | Multiple choice | Choose one answer |
| 1 | Give one … | One short fact |
| 4 | Explain two … | Two points. Develop each one |
| 6 | Explain two … with sacred writings | Two developed points, and name and use a source |
| 12 | Evaluate this statement | Arguments on both sides and a justified conclusion |

! These question types were new in 2026. Older papers use 1, 2, 4, 5 and 12 marks, but the content is the same.`,
  Edexcel: `## How Edexcel asks about this

Each section of the exam has the same four questions, worth **24 marks**.

| Part | Marks | Question | What to do |
| (a) | 3 | Outline three … | Three short points |
| (b) | 4 | Explain two … | Two points. Develop each one |
| (c) | 5 | Explain two … with a source of wisdom | Two developed points and one source |
| (d) | 12 | Evaluate this statement | Arguments for and against, and a justified conclusion |`,
  OCR: `## How OCR asks about this

Each question in the exam is worth **30 marks**.

| Marks | Question | What to do |
| 3 | A short question | Three quick points |
| 6 | Describe or outline | Developed facts about beliefs and practices |
| 6 | Explain or compare | Reasons, and how views are different |
| 15 | Discuss this statement | Different views, sources and a clear judgement |`,
  Eduqas: `## How Eduqas asks about this

Each section of the exam has the same four questions, worth **30 marks**.

| Part | Marks | Question | What to do |
| (a) | 2 | What is meant by …? | A clear definition of a key concept |
| (b) | 5 | Describe … | Several facts with detail |
| (c) | 8 | Explain … | Developed points with sources. In the themes, use two religions or traditions |
| (d) | 15 | Discuss this statement | More than one point of view and a judgement |`,
};
guide['Edexcel Catholic'] = guide.Edexcel;
guide['Eduqas Catholic'] = guide.Eduqas;
guide['AQA Catholic'] = `## How AQA asks about this

Each section of the exam has the same five questions, worth **24 marks**.

| Marks | Question | What to do |
| 1 | Multiple choice | Choose one answer |
| 2 | Give two … | Two short facts |
| 4 | Explain two … | Two points. Develop each one |
| 5 | Explain two … with scripture or teaching | Two developed points and one source |
| 12 | Evaluate this statement | Arguments on both sides and a justified conclusion |

! This is **Specification B (8063)**. Its questions are a little different from Specification A, so practise with 8063 papers.`;

/* Builds one board's config. use = [[id, key], ...] in the board's order; papers(key) = the paper line. */
module.exports = function board({ name, code, use, papers }) {
  const family = name.split(' ')[0]; // 'AQA Catholic' keeps the lines marked for AQA
  if (process.env.TOPICS) use = use.filter(u => process.env.TOPICS.split(',').includes(u[1])); // e.g. TOPICS=C1,C2 while writing
  const B = boards[name], key = Object.fromEntries(use);
  const lv = Object.fromEntries(Object.entries(B).map(([k, v]) => [`${k}${v[0]}`, k === 'V' ? `${v[2]}\n${spag}` : v[2]]));
  function row(c, id) {
    const [k, text, points] = c, b = B[k];
    if (c.length !== 3 || !b) throw new Error(`${id}: bad row ${c.join(' | ').slice(0, 90)}`);
    return [b[0], names[k], b[1](text, topics[key[id]][1]), points, `${k}${b[0]}`];
  }
  const path = require('path'), fs = require('fs');
  return {
    source: (id, read) => read(path.join(__dirname, `${key[id]}.txt`)),
    noteSource: id => {
      const text = fs.readFileSync(path.join(__dirname, 'notes', `${key[id]}.md`), 'utf8').trim();
      // "AQA| text" lines are kept for that board only.
      const kept = text.split('\n').filter(l => !/^[A-Za-z,]+\| /.test(l) || l.split('| ')[0].split(',').includes(family)).map(l => l.replace(/^[A-Za-z,]+\| /, '')).join('\n');
      return `paper: \n${kept.replace(/\n## Check yourself/, `\n${guide[name]}\n\n## Check yourself`)}\n`;
    },
    practice: (c, id) => { const [m, n, q, pts, l] = row(c, id); return [m, n, q, `${pts} @@ ${l}`]; },
    written: (c, id) => { const [m, , q, pts, l] = row(c, id); return [m, q, pts, l]; },
    practiceCount: 20, paper: id => papers(key[id]),
    subject: 'Religious Studies', board: name, level: 'gcse', levelName: 'GCSE', code,
    colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'],
    topics: Object.fromEntries(use.map(([id, k]) => [id, topics[k][0]])), levels: lv, keys: key,
  };
};
Object.assign(module.exports, { topicNames: topics });
