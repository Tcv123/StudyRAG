/* A-level English Literature: the texts, and how each board asks about them.
 * One <topic>.txt and notes/<topic>.md per topic here serve every board.
 * Question rows (written and practice sections), "CODE | text | points":
 *   Q | "quotation" (place) ~ focus      short close-reading task, 8 marks on every board
 *   Q | the moment when ... ~ focus      the same, for texts we do not quote
 *   E | moment ~ focus                   essay that starts from one moment
 *   E | moment :: "quotation" ~ focus    the same, with a little of the passage printed
 *   P | poem ~ focus                     essay that starts from one named poem
 *   W | view ~ focus                     essay that weighs a critical view
 *   X | focus                            comparison with another set text
 *   U | poem written for the site ~ focus        unseen poem
 *   V | first poem ~ second poem ~ focus         two unseen poems
 *   N | prose written for the site ~ focus       unseen prose
 * focus reads after "presents": "jealousy", "Iago as a man who ...". */
const T = (title, author, kind, genre, parts) => ({ title, author, kind, genre, parts: parts || ['Plot, Characters and Structure', 'Themes, Context and Critics'] });
const POET = ['The Key Poems', 'Themes, Methods and Critics'];
const texts = {
  OTH: T('Othello', 'Shakespeare', 'shakespeare', 'tragedy'),
  LEA: T('King Lear', 'Shakespeare', 'shakespeare', 'tragedy'),
  HAM: T('Hamlet', 'Shakespeare', 'shakespeare', 'tragedy'),
  SHR: T('The Taming of the Shrew', 'Shakespeare', 'shakespeare', 'comedy'),
  MEA: T('Measure for Measure', 'Shakespeare', 'shakespeare', 'comedy'),
  TEM: T('The Tempest', 'Shakespeare', 'shakespeare', 'comedy'),
  TN: T('Twelfth Night', 'Shakespeare', 'shakespeare', 'comedy'),
  ANT: T('Antony and Cleopatra', 'Shakespeare', 'shakespeare', 'tragedy'),
  WIN: T('The Winter’s Tale', 'Shakespeare', 'shakespeare', 'comedy'),
  RIC: T('Richard III', 'Shakespeare', 'shakespeare', 'tragedy'),
  SCD: T('A Streetcar Named Desire', 'Williams', 'drama', 'tragedy'),
  DOM: T('The Duchess of Malfi', 'Webster', 'drama', 'tragedy'),
  FAU: T('Doctor Faustus', 'Marlowe', 'drama', 'tragedy'),
  EAR: T('The Importance of Being Earnest', 'Wilde', 'drama', 'comedy'),
  DOL: T('A Doll’s House', 'Ibsen', 'drama', 'social protest'),
  SAL: T('Death of a Salesman', 'Miller', 'drama', 'tragedy'),
  ENR: T('Enron', 'Prebble', 'drama', 'tragedy'),
  JNE: T('Journey’s End', 'Sherriff', 'drama', 'war writing'),
  GAT: T('The Great Gatsby', 'Fitzgerald', 'prose', 'tragedy'),
  TES: T('Tess of the D’Urbervilles', 'Hardy', 'prose', 'tragedy'),
  WUT: T('Wuthering Heights', 'Emily Brontë', 'prose', 'love story'),
  ATO: T('Atonement', 'McEwan', 'prose', 'crime story'),
  HMT: T('The Handmaid’s Tale', 'Atwood', 'prose', 'social protest'),
  KIT: T('The Kite Runner', 'Hosseini', 'prose', 'social protest'),
  FRA: T('Frankenstein', 'Mary Shelley', 'prose', 'Gothic story'),
  NLG: T('Never Let Me Go', 'Ishiguro', 'prose', 'dystopia'),
  DRA: T('Dracula', 'Stoker', 'prose', 'Gothic story'),
  DOR: T('The Picture of Dorian Gray', 'Wilde', 'prose', 'Gothic story'),
  BCH: T('The Bloody Chamber', 'Angela Carter', 'prose', 'Gothic stories'),
  NEF: T('Nineteen Eighty-Four', 'Orwell', 'prose', 'dystopia'),
  SEN: T('Sense and Sensibility', 'Austen', 'prose', 'comedy of manners'),
  JEY: T('Jane Eyre', 'Charlotte Brontë', 'prose', 'love story'),
  MRS: T('Mrs Dalloway', 'Woolf', 'prose', 'modernist novel'),
  REG: T('Regeneration', 'Barker', 'prose', 'war writing'),
  BIR: T('Birdsong', 'Faulks', 'prose', 'war writing'),
  BEL: T('Beloved', 'Morrison', 'prose', 'Gothic story'),
  PUR: T('The Color Purple', 'Walker', 'prose', 'social protest'),
  HOD: T('Heart of Darkness', 'Conrad', 'prose', 'modernist novel'),
  LON: T('The Lonely Londoners', 'Selvon', 'prose', 'social protest'),
  REL: T('The Reluctant Fundamentalist', 'Hamid', 'prose', 'social protest'),
  LAD: T('Lady Audley’s Secret', 'Braddon', 'prose', 'crime story'),
  ICB: T('In Cold Blood', 'Capote', 'prose', 'crime story'),
  GOW: T('The Grapes of Wrath', 'Steinbeck', 'prose', 'social protest'),
  APR: T('Love Poetry pre-1900', 'the poet', 'anthology', 'love poetry', ['Wyatt to Blake', 'Burns to Dowson']),
  APO: T('Love Poetry post-1900', 'the poet', 'anthology', 'love poetry', ['Frost to Larkin', 'Sexton to Cope']),
  POD: T('Poems of the Decade', 'the poet', 'decade', 'modern poetry', ['Agbabi to Feaver', 'Flynn to Turnbull']),
  ROS: T('Christina Rossetti', 'Rossetti', 'pre', 'Victorian poetry', POET),
  PLO: T('Paradise Lost, Book 9', 'Milton', 'pre', 'epic', ['The Story, Satan, Adam and Eve', 'Themes, Methods and Critics']),
  MER: T('The Merchant’s Tale', 'Chaucer', 'pre', 'comic tale', ['The Story, Januarie, May and Damian', 'Themes, Context and Critics']),
  BLA: T('William Blake', 'Blake', 'pre', 'social protest', POET),
  DON: T('John Donne', 'Donne', 'pre', 'Metaphysical poetry', POET),
  KEA: T('John Keats', 'Keats', 'pre', 'tragedy', POET),
  LAR: T('The Whitsun Weddings', 'Larkin', 'post', 'modern poetry', POET),
  DMT: T('Mean Time', 'Duffy', 'post', 'modern poetry', POET),
  FEM: T('Feminine Gospels', 'Duffy', 'post', 'modern poetry', POET),
  HAR: T('Thomas Hardy', 'Hardy', 'post', 'modern poetry', POET),
  TSE: T('T. S. Eliot', 'Eliot', 'post', 'modernist poetry', POET),
  PLA: T('Sylvia Plath', 'Plath', 'post', 'modern poetry', POET),
  HUG: T('Ted Hughes', 'Hughes', 'post', 'modern poetry', POET),
  SKI: T('Skirrid Hill', 'Sheers', 'post', 'modern poetry', POET),
  FWK: T('Field Work', 'Heaney', 'post', 'modern poetry', POET),
  WAR: T('First World War Poetry', 'the poet', 'post', 'war writing', ['Up the Line to Death', 'Scars Upon My Heart and Critics']),
  UN: T('Unseen Texts', 'the writer', 'unseen', '', ['Unseen Poetry', 'Unseen Prose']),
};
const isPoetry = k => ['anthology', 'decade', 'pre', 'post'].includes(k);
const place = t => (t.kind === 'pre' && t.parts !== POET ? 'poem' : isPoetry(t.kind) ? 'collection' : t.kind === 'prose' ? (/stories/.test(t.genre) ? 'collection' : 'novel') : 'play');

const words = [
  'a perceptive, confident argument about the whole task. Well-chosen references, exact analysis of methods, and context and other readings that sharpen the argument.',
  'a clear, thorough and logical argument, with good analysis of methods, relevant context and other readings.',
  'a straightforward, relevant answer. Methods and context are explained, but not always linked to the argument.',
  'some relevant points with general references. Partly descriptive, with little on methods.',
  'a few simple points, or retells the text.'];
const six = [words[0], words[1], 'a competent, well-structured argument with sound analysis, context and other readings.', words[2], words[3], words[4]];
const cut = (max, n) => Array.from({ length: n }, (_, i) => `${Math.round(max * (n - i - 1) / n) + 1} to ${Math.round(max * (n - i) / n)}`);
const L = (max, n, end) => cut(max, n).map((b, i) => `${b} marks: ${(n === 6 ? six : words)[i]}`).join('\n') + (end ? `\n${end}` : '');

/* Each board: marks for each code by kind of text, what earns them, and the wording.
 * "all" is the mark for kinds that are not named. */
const five = 'All five assessment objectives count: argument, methods, context, links with the genre, and different readings.';
const boards = {
  'AQA A': {
    n: 5, marks: { all: 25 }, end: () => five,
    E: (t, m, f) => (t.kind === 'shakespeare' ? `${m}\n\nDiscuss how Shakespeare presents ${f} in this passage and elsewhere in the play.` : `${m}\n\nExamine the significance of ${f} here and in the ${place(t)} as a whole.`),
    W: (t, v, f) => `‘${v}’\n\nIn the light of this view, discuss how ${t.author} presents ${f} in ${t.title}.`,
    X: (t, f) => `Compare how the authors of two texts you have studied present ${f}. Write about ${t.title} and one other text${t.kind === 'anthology' ? ' (your prose text). Refer to at least two poems' : ''}.`,
    P: (t, p, f) => (t.kind === 'anthology' ? `Compare how the authors of two texts you have studied present ${f}. Start with ‘${p}’, and refer to at least one more poem and your prose text.` : `Examine how ${t.author} presents ${f} in ‘${p}’ and elsewhere in the ${place(t)}.`),
    U: (p, f) => `${p}\n\nExamine how the poet presents ${f} in this poem. (In the exam you will compare two unseen love poems.)`,
    V: (a, b, f) => `Poem A:\n${a}\n\nPoem B:\n${b}\n\nIt has been said that the two poems present very different ideas about ${f}. Compare and contrast the presentation of ${f} in the two poems, in the light of this comment.`,
    N: (p, f) => `${p}\n\nExamine the significance of ${f} in this extract. Remember to include detailed analysis of the ways in which meanings are shaped.`,
  },
  'AQA B': {
    n: 5, marks: { all: 25 }, end: () => five,
    E: (t, m, f) => `${m}\n\nExplore the significance of this moment in relation to ${/tragedy|comedy/.test(t.genre) ? `the ${t.genre} of the ${place(t)}` : `the ${place(t)}`} as a whole, and how it presents ${f}. Remember to include relevant analysis of ${t.author}’s ${/shakespeare|drama/.test(t.kind) ? 'dramatic' : 'authorial'} methods.`,
    W: (t, v, f) => `‘${v}’\n\nTo what extent do you agree with this view? Write about how ${t.author} presents ${f}, and include relevant comment on ${t.author}’s ${/shakespeare|drama/.test(t.kind) ? 'dramatic' : 'authorial'} methods.`,
    X: (t, f) => `Explore the significance of ${f} in two texts you have studied. Write about ${t.title} and one other text, and include relevant comment on the writers’ methods.`,
    P: (t, p, f) => `Explore the significance of ${f} in ‘${p}’ and in the ${place(t)} as a whole. Include relevant comment on ${t.author}’s authorial methods.`,
    U: (p, f) => `${p}\n\nExplore the significance of ${f} in this poem. (In the exam the unseen passage can be poetry, prose, drama or non-fiction.)`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nExplore the significance of ${f} in these two poems.`,
    N: (p, f) => `${p}\n\nExplore the significance of ${f} in this extract. Remember to include relevant detailed analysis of the ways in which the writer has shaped meanings.`,
  },
  Edexcel: {
    n: 5, marks: { shakespeare: 35, drama: 25, prose: 40, unseen: 30, all: 30 },
    end: k => ({ shakespeare: 'Context and critical reading both count here.', drama: 'Context counts here. You are not marked on critics in this section.', prose: 'Links between the two novels count here, with context.', decade: 'Links between the poems count here. Context is not marked in this section.', unseen: 'Work from the words on the page. Context is not marked for unseen poetry.' }[k] || 'Context counts here. You are not marked on critics in this section.'),
    E: (t, m, f) => (t.kind === 'prose' ? `Compare the ways in which the writers of your two chosen texts present ${f}. Start with ${t.title}.\n${m}` : `Explore how ${t.author} presents ${f} in ${t.title}. You could start with this moment.\n${m}\n\nIn your answer you must consider relevant contextual factors${t.kind === 'shakespeare' ? ' and ideas from your critical reading' : ''}.`),
    W: (t, v, f) => (t.kind === 'prose' ? `Compare the ways in which the writers of your two chosen texts present ${f}. Start with ${t.title}, and think about the view that “${v}”` : t.kind === 'decade' ? `Compare the methods poets use to explore ${f} in two poems from ${t.title}. Think about the view that “${v}”` : `Explore how ${t.author} presents ${f}${isPoetry(t.kind) ? ' in two poems' : ` in ${t.title}`}. Think about the view that “${v}”\n\nIn your answer you must consider relevant contextual factors${t.kind === 'shakespeare' ? ' and ideas from your critical reading' : ''}.`),
    X: (t, f) => (t.kind === 'prose' ? `Compare the ways in which the writers of your two chosen texts make use of ${f}. You must relate your discussion to relevant contextual factors.` : t.kind === 'decade' ? `Compare the methods two poets use to explore ${f}. Choose two poems from ${t.title}. (In the exam one poem will be unseen.)` : `Explore the ways in which ${t.author} makes use of ${f}${isPoetry(t.kind) ? ' in two poems' : ` in ${t.title}`}. You must relate your discussion to relevant contextual factors.`),
    P: (t, p, f) => (t.kind === 'decade' ? `Compare the methods both poets use to explore ${f} in ‘${p}’ and in one other poem from ${t.title}. (In the exam one poem will be unseen.)` : `Explore the ways in which ${t.author} presents ${f} in ‘${p}’ and one other poem. You must relate your discussion to relevant contextual factors.`),
    U: (p, f) => `${p}\n\nCompare the methods this poet uses to explore ${f} with the methods used in one poem from your post-2000 collection.`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare the methods both poets use to explore ${f}.`,
    N: (p, f) => `${p}\n\nExplore the methods the writer uses to present ${f}. (Edexcel does not set unseen prose, but this is good practice in close reading.)`,
  },
  OCR: {
    n: 6, marks: { shakespeare: 15, all: 30 },
    end: (k, c) => (k === 'shakespeare' ? (c === 'E' ? 'This part is mostly about language and dramatic effects (AO2).' : 'This part is about your argument and different readings of the play (AO1 and AO5).') : k === 'unseen' ? 'Close analysis of language, form and structure matters most, with some context.' : 'Context matters most here, then links between texts, argument and different readings.'),
    E: (t, m, f) => (t.kind === 'shakespeare' ? `${m}\n\nDiscuss this passage, exploring Shakespeare’s use of language and its dramatic effects. Think about how it presents ${f}.` : `${m}\n\nDiscuss how ${t.author} presents ${f} here and in the ${place(t)} as a whole. Compare it with your other set text for this section.`),
    W: (t, v, f) => (t.kind === 'shakespeare' ? `‘${v}’\n\nUsing your knowledge of the play as a whole, show how far you agree with this view of ${f} in ${t.title}.` : `‘${v}’\n\nHow far do you agree with this view of ${f}? Compare ${t.title} with your other set text for this section.`),
    X: (t, f) => (t.kind === 'shakespeare' ? `How important is ${f} in ${t.title}? Use your knowledge of the play as a whole, and think about different readings.` : `Consider ways in which writers explore ${f}. In your answer, compare ${t.title} with ${isPoetry(t.kind) ? 'the drama text' : t.kind === 'drama' ? 'the poetry text' : 'at least one other text'} that you have studied.`),
    P: (t, p, f) => `Discuss how ${t.author} presents ${f}, starting with ‘${p}’. In your answer, compare ${t.author}’s poetry with the drama text that you have studied.`,
    U: (p, f) => `${p}\n\nWrite a critical appreciation of this poem, thinking about how it presents ${f}. (OCR’s unseen passage is prose, but this is good practice in close reading.)`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare how the poets present ${f}. (OCR’s unseen passage is prose, but this is good practice in close reading.)`,
    N: (p, f) => `${p}\n\nWrite a critical appreciation of this passage, relating your discussion to your reading in your topic area. Think about how it presents ${f}.`,
  },
  Eduqas: {
    n: 5, marks: { shakespeare: { E: 15, all: 45 }, pre: { E: 20, P: 20, all: 40 }, unseen: { N: 50, all: 30 }, all: 60 },
    end: (k, c) => (k === 'unseen' ? (c === 'N' ? 'In the exam you also get short supporting extracts about the period and about other readings.' : 'Close analysis of how the poem makes its meaning matters most.') : /shakespeare|pre/.test(k) && /E|P/.test(c) ? 'This is part (i): argument and close analysis of language, form and structure.' : /shakespeare|pre/.test(k) ? 'This is part (ii): use context and different readings of the whole text.' : 'Links between the two texts, context and different readings all count.'),
    E: (t, m, f) => (t.kind === 'shakespeare' ? `${m}\n\nBy focusing closely on the language and imagery used, examine how Shakespeare presents ${f} in this passage.` : t.kind === 'pre' ? `${m}\n\nExamine ${t.author}’s use of poetic techniques to present ${f} here.` : `${m}\n\nStarting with this moment, compare how ${t.author} and the writer of your paired text present ${f}.`),
    W: (t, v, f) => (/shakespeare|pre/.test(t.kind) ? `“${v}” How far would you agree with this view of ${f} in ${t.kind === 'pre' && t.parts === POET ? `the poetry of ${t.title}` : t.title}?` : `“${v}” In the light of this view, compare the presentation of ${f} in ${t.title} and in your paired text.${isPoetry(t.kind) ? ' You must analyse at least two poems from each text.' : ''}`),
    X: (t, f) => (/shakespeare|pre/.test(t.kind) ? `Discuss ${f} in ${t.kind === 'pre' && t.parts === POET ? `the poetry of ${t.title}` : t.title}, considering relevant contexts and different readings.` : `Compare and contrast the presentation of ${f} in ${t.title} and in your paired text.${isPoetry(t.kind) ? ' You must analyse at least two poems from each text.' : ''}`),
    P: (t, p, f) => (t.kind === 'pre' ? `Re-read ‘${p}’. Explore ${t.author}’s use of poetic techniques to present ${f} in this poem.` : `Starting with ‘${p}’, compare how ${t.author} and your paired poet present ${f}. You must analyse at least two poems from each text.`),
    U: (p, f) => `${p}\n\nAnalyse this poem, discussing in detail the ways in which meanings are shaped. Think about how it presents ${f}.`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare how the two poets present ${f}. (In the exam you will write about one unseen poem.)`,
    N: (p, f) => `${p}\n\nAnalyse this passage. Consider how its period and other readings might add to your understanding of how it presents ${f}.`,
  },
};
const names = { Q: 'Analyse', E: 'Explore', P: 'Explore', W: 'Discuss', X: 'Compare', U: 'Unseen', V: 'Compare unseen', N: 'Unseen' };

/* Builds one board's config. use = text codes; papers = the "paper" line for each kind of text. */
module.exports = function board({ name, code, use, papers, titles = {} }) {
  const B = boards[name], topics = {}, info = {};
  use.forEach(k => { const t = { ...texts[k], title: titles[k] || texts[k].title, key: k }; t.parts.forEach((p, i) => { topics[`${k}.${i + 1}`] = `${t.title}: ${p}`; info[`${k}.${i + 1}`] = t; }); });
  const lv = { Q8: ['7 to 8 marks: close analysis of chosen words and methods, with clear effects.', '5 to 6 marks: explains the effect of words or methods.', '3 to 4 marks: names a method or a word and says something about it.', '1 to 2 marks: simple comments.', 'This is a short practice task and not a full exam question.'].join('\n') };
  const markFor = (c, kind) => { const m = B.marks[kind] || B.marks.all; return typeof m === 'number' ? m : m[c] || m.all; };
  function row(c, id) {
    const [k, text, points] = c, t = info[id], p = text.split(' ~ ');
    if (c.length !== 3 || !names[k] || p.length !== { Q: 2, E: 2, P: 2, W: 2, X: 1, U: 2, V: 3, N: 2 }[k]) throw new Error(`${id}: bad row ${c.join(' | ').slice(0, 90)}`);
    if (k === 'Q') {
      const q = p[0].startsWith('"') ? `${p[0]}\n\nHow does ${t.author} use language here to present ${p[1]}?` : `Look again at ${p[0]}. How does ${t.author} present ${p[1]} there?`;
      return [8, names.Q, q, points, 'Q8'];
    }
    const m = markFor(k, t.kind), key = `${k}${t.kind.toUpperCase()}${m}`;
    if (!lv[key]) lv[key] = L(m, B.n, B.end(t.kind, k));
    const moment = s => { const [a, q] = s.split(' :: '); return `Read again ${a}.${q ? `\n${q}` : ''}`; };
    const q = { E: () => B.E(t, moment(p[0]), p[1]), P: () => B.P(t, p[0], p[1]), W: () => B.W(t, p[0], p[1]), X: () => B.X(t, text), U: () => B.U(p[0], p[1]), V: () => B.V(p[0], p[1], p[2]), N: () => B.N(p[0], p[1]) }[k]();
    return [m, k === 'X' && !/ompar/.test(q) ? 'Discuss' : names[k], q, points, key];
  }
  return {
    from: 'english-literature-alevel-shared',
    practice: (c, id) => { const [m, n, q, pts, key] = row(c, id); return [m, n, q, `${pts} @@ ${key}`]; },
    written: (c, id) => { const [m, , q, pts, key] = row(c, id); return [m, q, pts, key]; },
    practiceCount: 20,
    paper: id => { const p = papers[info[id].key] || papers[info[id].kind]; if (!p) throw new Error(`${name}: no paper line for ${id}`); return p; },
    subject: 'English Literature', board: name, level: 'alevel', levelName: 'A-level', code,
    colours: ['#7c3aed', '#5b21b6', '#4c1d95', '#ede9fe', '#f5f3ff'],
    topics, levels: lv, info,
  };
};
Object.assign(module.exports, { texts });
