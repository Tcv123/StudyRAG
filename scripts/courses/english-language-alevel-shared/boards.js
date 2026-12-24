/* A-level English Language: the topics, and how each board asks about them.
 * One <topic>.txt and notes/<topic>.md per topic here serve every board.
 * Question rows (written and practice sections), "CODE | text | points":
 *   Q | example ~ idea             short task, 8 marks on every board: what the example shows about the idea
 *   T | text ~ focus               analyse one text
 *   C | text A ~ text B ~ focus    compare two texts
 *   K | child data ~ focus         analyse data from a child
 *   S | view                       essay that weighs a view
 *   W | writing task               write for a real audience
 * All texts and data are written for the site. focus reads after "Pay close attention to". */
const topics = {
  'LT.1': 'Language Toolkit: Phonetics, Phonology and Prosodics',
  'LT.2': 'Language Toolkit: Lexis and Semantics',
  'LT.3': 'Language Toolkit: Grammar and Morphology',
  'LT.4': 'Language Toolkit: Pragmatics',
  'LT.5': 'Language Toolkit: Discourse, Mode and Graphology',
  'TX.1': 'Analysing Texts: Audience, Purpose and Representation',
  'TX.2': 'Analysing Texts: Spoken Language and Comparison',
  'CL.1': 'Child Language: First Sounds and Words',
  'CL.2': 'Child Language: Grammar and Conversation',
  'CL.3': 'Child Language: Theories of Acquisition',
  'CL.4': 'Child Language: Learning to Read and Write',
  'DV.1': 'Language Diversity: Accent and Dialect',
  'DV.2': 'Language Diversity: Class, Age, Work and Situation',
  'DV.3': 'Language Diversity: Language and Gender',
  'DV.4': 'Language Diversity: Ethnicity and Identity',
  'DV.5': 'Language Diversity: World Englishes',
  'DV.6': 'Language Diversity: Language and Power',
  'DV.7': 'Language Diversity: Language and Technology',
  'DV.8': 'Language Diversity: Language in the Media',
  'DV.9': 'Language Diversity: Attitudes to Language',
  'CH.1': 'Language Change: How English Became Standard',
  'CH.2': 'Language Change: New Words and New Meanings',
  'CH.3': 'Language Change: Why Language Changes',
  'WR.1': 'Writing Skills: Writing about Language Issues',
  'WR.2': 'Writing Skills: Original Writing and Commentary',
  'IN.1': 'Investigating Language',
};
const words = [
  'a perceptive, precise answer. Exact terms, well-chosen evidence, and ideas from language study that sharpen the argument.',
  'a clear, detailed answer. Accurate terms, good evidence and relevant ideas from language study.',
  'a relevant answer. Some terms and evidence are explained, but ideas from language study are not always linked to them.',
  'some relevant points with general examples. Few terms, or terms without analysis.',
  'a few simple points, or describes what the text or data says.'];
const write = [
  'a confident, original piece that fits its form, audience and purpose exactly, with ideas about language woven in.',
  'an effective piece with a clear voice, well suited to its form and audience, with relevant ideas about language.',
  'a suitable piece with some control of form and audience. Ideas about language are explained but not shaped for the reader.',
  'some awareness of form and audience. Ideas are general, or the style slips.',
  'a short or simple piece with little sense of form or audience.'];
const six = w => [w[0], w[1], 'a sound answer that is mostly accurate and relevant, with some good detail.', w[2], w[3], w[4]];
const cut = (max, n) => Array.from({ length: n }, (_, i) => `${Math.round(max * (n - i - 1) / n) + 1} to ${Math.round(max * (n - i) / n)}`);
const L = (max, n, w, end) => cut(max, n).map((b, i) => `${b} marks: ${(n === 6 ? six(w) : w)[i]}`).join('\n') + (end ? `\n${end}` : '');

const lang = f => `Pay close attention to ${f}.`;
/* m = marks, by code and then by topic group ("all" for the rest); n = number of bands. */
const boards = {
  AQA: {
    n: 5,
    m: { T: { all: 25 }, C: { DV: 40, all: 20 }, K: { all: 30 }, S: { all: 30 }, W: { all: 30 } },
    end: { T: 'Terms and methods (AO1) and meanings in context (AO3) both count.', C: g => (g === 'DV' ? 'Terms, context and links between the texts all count.' : 'Only links between the texts (AO4) are marked here.'), K: 'Terms (AO1) and ideas from language study (AO2) both count.', S: 'Terms (AO1) and ideas from language study (AO2) both count.', W: 'Ideas about language (AO2) and the quality of your writing (AO5) both count.' },
    T: (t, f) => `Text A:\n${t}\n\nAnalyse how Text A uses language to create meanings and representations. ${lang(f)}`,
    C: (a, b, f, g) => `Text A:\n${a}\n\nText B:\n${b}\n\n${g === 'DV' ? 'Analyse how Text A and Text B use language to present ideas, attitudes and opinions.' : 'Explore the similarities and differences in the ways that Text A and Text B use language.'} ${lang(f)}`,
    K: (d, f) => `Data Set 1:\n${d}\n\nReferring to Data Set 1 in detail, and to relevant ideas from language study, analyse this language. ${lang(f)}`,
    S: v => `“${v}”\n\nEvaluate this idea. Refer to relevant examples and ideas from language study.`,
    W: t => t,
  },
  OCR: {
    n: 6,
    m: { T: { DV: 24, CH: 36, all: 20 }, C: { all: 36 }, K: { all: 20 }, S: { all: 24 }, W: { all: 24 } },
    five: ['T20', 'K20'],
    end: { T: g => (g === 'DV' ? 'Ideas about language (AO2) and context (AO3) both count.' : g === 'CH' ? 'Terms, context and links between texts all count. In the exam you compare two texts from different times.' : 'Terms (AO1) and context (AO3) both count.'), C: 'Terms (AO1), context (AO3) and links between the texts (AO4) all count.', K: 'Terms (AO1) and ideas about language acquisition (AO2) both count.', S: 'Ideas about language (AO2) and the quality of your writing (AO5) both count.', W: 'Ideas about language (AO2) and the quality of your writing (AO5) both count.' },
    T: (t, f, g) => `${t}\n\n${g === 'DV' ? 'Using relevant ideas and concepts, investigate how language features and contextual factors create meanings in this text.' : g === 'CH' ? 'Analyse this text in detail. Show how language is used and how context shapes its meaning.' : 'Thinking carefully about the context of the text, identify and analyse the ways in which language is used.'} ${lang(f)}`,
    C: (a, b, f) => `Text 1:\n${a}\n\nText 2:\n${b}\n\nUsing appropriate linguistic concepts and methods, analyse the ways in which language is used in these two texts. Explore connections and differences between them, and the part that context plays. ${lang(f)}`,
    K: (d, f) => `${d}\n\nIdentify and analyse features of the language here, using theories and concepts of child language acquisition. ${lang(f)}`,
    S: v => `“${v}”\n\nWrite the script for a talk to a well-educated audience who are not specialists in language. Explore and respond to this view. Write no more than 500 words.`,
    W: t => t,
  },
  Edexcel: {
    n: 5,
    m: { T: { DV: 15, all: 30 }, C: { all: 30 }, K: { all: 45 }, S: { all: 30 }, W: { all: 30 } },
    end: { T: g => (g === 'DV' ? 'Terms (AO1), ideas about language (AO2) and context (AO3) count, as in Paper 3, Section A.' : 'In the exam you will compare two linked texts. Terms, ideas about language, context and links all count.'), C: 'Terms, ideas about language, context and links between the texts all count.', K: 'Terms (AO1), ideas about child language (AO2) and context (AO3) all count.', S: 'Terms, ideas about language, context and links with your own data all count, as in Paper 3, Section B.', W: 'This is practice for the coursework, where the quality of your writing (AO5) counts.' },
    T: (t, f, g) => `${t}\n\nAnalyse the language of this ${g === 'DV' ? 'data' : 'text'}. Think about language frameworks, relevant ideas about language, and the context. ${lang(f)}`,
    C: (a, b, f) => `Text A:\n${a}\n\nText B:\n${b}\n\nAnalyse and compare the language of the two texts. Think about language frameworks, relevant ideas about language, and context. ${lang(f)}`,
    K: (d, f) => `${d}\n\nAnalyse the language of this data. Think about language frameworks, theories of child language, and the context. ${lang(f)}`,
    S: v => `“${v}”\n\nEvaluate this view. Refer to language frameworks, to relevant ideas about language, and to data that you have studied or researched.`,
    W: t => t,
  },
  Eduqas: {
    n: 5,
    m: { T: { all: 40 }, C: { all: 60 }, K: { all: 60 }, S: { all: 60 }, W: { all: 30 } },
    end: { T: 'Terms, ideas about language and context all count.', C: g => (g === 'CH' ? 'Ideas about language, context and links between the texts all count. In the exam there are three texts.' : 'Terms, ideas about language and links between the texts all count.'), K: 'Terms, ideas about language and context all count.', S: 'Terms (AO1), ideas about language (AO2) and context (AO3) all count.', W: 'The quality and originality of your writing (AO5) counts.' },
    T: (t, f) => `${t}\n\nAnalyse and evaluate how contextual factors affect the way in which language is used here. ${lang(f)}`,
    C: (a, b, f) => `Text A:\n${a}\n\nText B:\n${b}\n\nUse your knowledge of language levels to analyse these texts. Explore connections between them, and consider relevant concepts and issues. ${lang(f)}`,
    K: (d, f) => `${d}\n\nUsing this extract as a starting point, analyse and evaluate how children use language. ${lang(f)}`,
    S: v => `“${v}”\n\nAnalyse and evaluate this view. Use examples and your knowledge of language concepts and issues.`,
    W: t => t,
  },
};
const names = { Q: 'Explain', T: 'Analyse', C: 'Compare', K: 'Analyse', S: 'Evaluate', W: 'Write' };

module.exports = function board({ name, code, use, papers }) {
  const B = boards[name], list = {}, lv = { Q8: ['7 to 8 marks: names the right features and explains exactly what they show, with a relevant idea from language study.', '5 to 6 marks: names features and explains what they show.', '3 to 4 marks: names a feature and says something about it.', '1 to 2 marks: simple comments.', 'This is a short practice task and not a full exam question.'].join('\n') };
  use.forEach(k => { if (!topics[k]) throw new Error(`no topic ${k}`); list[k] = topics[k]; });
  function row(c, id) {
    const [k, text, points] = c, p = text.split(' ~ '), g = id.split('.')[0];
    if (c.length !== 3 || !names[k] || p.length !== { Q: 2, T: 2, C: 3, K: 2, S: 1, W: 1 }[k]) throw new Error(`${id}: bad row ${c.join(' | ').slice(0, 90)}`);
    if (k === 'Q') return [8, names.Q, `${p[0]}\n\nExplain what this example shows about ${p[1]}.`, points, 'Q8'];
    const m = B.m[k][g] || B.m[k].all, n = (B.five || []).includes(k + m) ? 5 : B.n, e = B.end[k];
    const end = typeof e === 'function' ? e(g) : e, key = `${k}${m}${typeof e === 'function' ? g : ''}`;
    if (!lv[key]) lv[key] = L(m, n, k === 'W' || (name === 'OCR' && k === 'S') ? write : words, end);
    return [m, names[k], B[k](...p, g), points, key];
  }
  return {
    from: 'english-language-alevel-shared',
    practice: (c, id) => { const [m, n, q, pts, key] = row(c, id); return [m, n, q, `${pts} @@ ${key}`]; },
    written: (c, id) => { const [m, , q, pts, key] = row(c, id); return [m, q, pts, key]; },
    practiceCount: 20,
    paper: id => { const p = papers[id] || papers[id.split('.')[0]]; if (!p) throw new Error(`${name}: no paper line for ${id}`); return p; },
    subject: 'English Language', board: name, level: 'alevel', levelName: 'A-level', code,
    colours: ['#0f766e', '#115e59', '#134e4a', '#ccfbf1', '#f0fdfa'],
    topics: list, levels: lv,
  };
};
