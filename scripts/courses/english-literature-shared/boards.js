/* GCSE English Literature: the texts, and how each board asks about them.
 * One <topic>.txt and notes/<topic>.md per topic here serve all of our boards.
 * Question rows (written and practice sections), "CODE | text | points":
 *   Q | "quotation" (place) ~ focus      short language task, 8 marks on every board
 *   Q | the moment when ... ~ focus      the same, for texts we do not quote
 *   E | moment ~ focus                   exam question that starts from an extract
 *   E | moment :: "quotation" ~ focus    the same, with some of the extract printed
 *   S | focus                            exam question on the whole text
 *   P | poem ~ focus                     one poem
 *   C | poem ~ focus                     compare with another poem from the cluster
 *   U | poem written for the site (\n between lines) ~ focus              unseen poem
 *   V | first poem ~ second poem ~ focus                                 two unseen poems
 * focus reads after "presents": "ambition", "Macbeth as a man who ...". */
const T = (title, author, kind, parts) => ({ title, author, kind, parts: parts || ['Plot and Characters', 'Themes, Context and Language'] });
const texts = {
  MAC: T('Macbeth', 'Shakespeare', 'shakespeare'),
  RJ: T('Romeo and Juliet', 'Shakespeare', 'shakespeare'),
  TEM: T('The Tempest', 'Shakespeare', 'shakespeare'),
  MV: T('The Merchant of Venice', 'Shakespeare', 'shakespeare'),
  MA: T('Much Ado About Nothing', 'Shakespeare', 'shakespeare'),
  JC: T('Julius Caesar', 'Shakespeare', 'shakespeare'),
  TN: T('Twelfth Night', 'Shakespeare', 'shakespeare'),
  OTH: T('Othello', 'Shakespeare', 'shakespeare'),
  JH: T('Dr Jekyll and Mr Hyde', 'Stevenson', 'novel'),
  ACC: T('A Christmas Carol', 'Dickens', 'novel'),
  GE: T('Great Expectations', 'Dickens', 'novel'),
  JE: T('Jane Eyre', 'Brontë', 'novel'),
  FR: T('Frankenstein', 'Shelley', 'novel'),
  PP: T('Pride and Prejudice', 'Austen', 'novel'),
  SF: T('The Sign of Four', 'Conan Doyle', 'novel'),
  WW: T('The War of the Worlds', 'Wells', 'novel'),
  SM: T('Silas Marner', 'Eliot', 'novel'),
  AIC: T('An Inspector Calls', 'Priestley', 'play'),
  BB: T('Blood Brothers', 'Russell', 'play'),
  DNA: T('DNA', 'Kelly', 'play'),
  TOH: T('A Taste of Honey', 'Delaney', 'play'),
  PH: T('Princess & The Hustler', 'Odimba', 'play'),
  LT: T('Leave Taking', 'Pinnock', 'play'),
  HC: T('Hobson’s Choice', 'Brighouse', 'play'),
  JNE: T('Journey’s End', 'Sherriff', 'play'),
  EMP: T('The Empress', 'Gupta', 'play'),
  RB: T('Refugee Boy', 'Sissay', 'play'),
  CB: T('Coram Boy', 'Gavin', 'modern'),
  CI: T('The Curious Incident of the Dog in the Night-Time', 'Stephens', 'play'),
  HB: T('The History Boys', 'Bennett', 'play'),
  LF: T('Lord of the Flies', 'Golding', 'modern'),
  AF: T('Animal Farm', 'Orwell', 'modern'),
  TT: T('Telling Tales', 'the writers', 'stories', ['The First Four Stories', 'The Last Three Stories']),
  AM: T('Anita and Me', 'Syal', 'modern'),
  PE: T('Pigeon English', 'Kelman', 'modern'),
  LEO: T('My Name is Leon', 'de Waal', 'modern'),
  NLG: T('Never Let Me Go', 'Ishiguro', 'modern'),
  WB: T('The Woman in Black', 'Hill', 'modern'),
  BDC: T('Boys Don’t Cry', 'Blackman', 'modern'),
  ORA: T('Oranges Are Not the Only Fruit', 'Winterson', 'modern'),
  TKM: T('To Kill a Mockingbird', 'Lee', 'modern'),
  OMM: T('Of Mice and Men', 'Steinbeck', 'modern'),
  WR: T('The Whale Rider', 'Ihimaera', 'modern'),
  JLC: T('The Joy Luck Club', 'Tan', 'modern'),
  TFA: T('Things Fall Apart', 'Achebe', 'modern'),
  AVB: T('A View from the Bridge', 'Miller', 'play'),
  KIN: T('Kindertransport', 'Samuels', 'play'),
  DKH: T('Death and the King’s Horseman', 'Soyinka', 'play'),
  SL: T('The Scarlet Letter', 'Hawthorne', 'novel'),
};
const poetry = {
  PC: ['Power and Conflict', ['Ozymandias to My Last Duchess', 'War Poems, 1854 to Today', 'Memory, Identity and Nature']],
  LR: ['Love and Relationships', ['Romantic Love and Loss', 'Marriage, Distance and Longing', 'Families']],
  WL: ['Worlds and Lives', ['Nature and Society, 1798 to 1865', 'Journeys and Identity', 'Work, Home and Belonging']],
  ER: ['Relationships', ['Love in the Older Poems', 'Difficult Love', 'Modern Love and Family']],
  EC: ['Conflict', ['Anger, Guilt and Older Wars', 'Modern War', 'Prejudice, Class and Family']],
  EP: ['Time and Place', ['Nature and City', 'Journeys and Absence', 'Travel, Home and Identity']],
  EB: ['Belonging', ['Childhood, Nature and Home', 'City and Migration', 'Culture and Identity']],
  OL: ['Love and Relationships', ['Older Love Poems', 'Modern Love', 'Families and Partners']],
  OC: ['Conflict', ['Older Poems of Conflict', 'War and Its Victims', 'Power, Prejudice and Protest']],
  OY: ['Youth and Age', ['Older Poems of Youth and Time', 'Babies and Parents', 'Growing Up and Growing Old']],
  IA: ['Poetry Anthology', ['Childhood, Memory and Family', 'Love, Loss and Death', 'Language, Culture and War', 'Power, Fear and Advice']],
  WE: ['Eduqas Anthology', ['Nature, Childhood and Memory', 'Love and Identity', 'War and Its Effects']],
};
const unseen = { UN: ['Unseen Poetry', ['How to Read and Compare']] };

const levels = (bands, words, end) => bands.map((b, i) => `${b} marks: ${words[i]}`).join('\n') + (end ? `\n${end}` : '');
const six = ['a sharp, original argument about the whole task, with well-chosen references and close analysis of methods and their effects.', 'a thoughtful, developed answer that weighs ideas, with detailed analysis of methods.', 'a clear explanation with useful references and clear comments on methods.', 'explains some ideas, supported by references, and names some methods.', 'some relevant comments and references, with little on methods.', 'simple comments, or retells the story.'];
const five = [six[0], six[1], six[2], six[3], 'simple comments, with few references, or retells the story.'];
const cut = (max, n) => Array.from({ length: n }, (_, i) => { const hi = Math.round(max * (n - i) / n), lo = Math.round(max * (n - i - 1) / n) + 1; return `${lo} to ${hi}`; });
const L = (max, n, end) => levels(cut(max, n), n === 6 ? six : five, end);
const isPoem = k => /poetry|unseen/.test(k);
const place = k => ({ shakespeare: 'play', play: 'play', novel: 'novel', modern: 'novel', stories: 'stories' })[k];
const context = 'Context counts here: link ideas to the time when the text was written or set.';

/* Each board: marks for E, S, P, C, U and V by kind of text, and the wording. */
const boards = {
  AQA: {
    marks: { E: { all: 30 }, S: { all: 30 }, P: { all: 30 }, C: { all: 30 }, U: { all: 24 }, V: { all: 8 } }, bands: () => 6,
    end: { E: k => `${context}${k === 'shakespeare' || !/novel/.test(k) ? ' In the exam this question has 4 more marks for spelling, punctuation and grammar.' : ''}`, S: k => boards.AQA.end.E(k), C: () => context },
    E: (t, m, f) => `${m}\n\nStarting with this moment, explore how ${t.author} presents ${f}.\nWrite about:\n• how ${t.author} presents ${f} at this moment\n• how ${t.author} presents ${f} in the ${place(t.kind)} as a whole.`,
    S: (t, f) => (/shakespeare|novel/.test(t.kind) && t.kind !== 'modern' ? `Think about the whole ${place(t.kind)}. How does ${t.author} present ${f}? (In the exam you will be given an extract to start from.)` : `How does ${t.author} present ${f} in ${t.title}?\nWrite about:\n• what happens and what is said about it\n• how ${t.author} presents ${f}.`),
    P: (p, f) => `How does the poet present ${f} in ‘${p}’? Compare it with one other poem from your cluster.`,
    C: (p, f) => `Compare how poets present ${f} in ‘${p}’ and in one other poem from your cluster.`,
    U: (p, f) => `${p}\n\nIn this poem, how does the poet present ${f}?`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nBoth poems are about ${f}. What are the similarities and/or differences between the methods the poets use to present ${f}?`,
  },
  Edexcel: {
    marks: { E: { shakespeare: 20, novel: 20, all: 40 }, S: { shakespeare: 20, novel: 20, all: 40 }, P: { all: 20 }, C: { all: 20 }, U: { all: 20 }, V: { all: 20 } }, bands: () => 5,
    end: { E: k => (/shakespeare|novel/.test(k) ? 'This part is all about language, form and structure. You do not need context.' : `${context} In the exam 8 of the 40 marks are for spelling, punctuation and grammar.`), S: k => (k === 'shakespeare' ? context : k === 'novel' ? 'This part is about the whole novel. Use at least one clear example from elsewhere in it.' : boards.Edexcel.end.E(k)), C: () => context },
    E: (t, m, f) => (/shakespeare|novel/.test(t.kind) ? `${m}\n\nExplore how ${t.author} presents ${f} in this extract. Refer closely to the extract in your answer.` : `${m}\n\nExplore how ${t.author} presents ${f} in the ${place(t.kind)}. You could start with this moment. You must refer to the context of the ${place(t.kind)} in your answer.`),
    S: (t, f) => (/shakespeare|novel/.test(t.kind) ? `Explain how ${t.author} presents ${f} elsewhere in the ${place(t.kind)}. In your answer you must consider at least one other part of the ${place(t.kind)}${t.kind === 'shakespeare' ? ' and its context' : ''}.` : `Explore how ${t.author} presents ${f} in the ${place(t.kind)}. You must refer to the context of the ${place(t.kind)} in your answer.`),
    P: (p, f) => `Explore how the poet presents ${f} in ‘${p}’, and compare it with one other poem from your collection. Consider language, form, structure and context.`,
    C: (p, f) => `Re-read ‘${p}’. Choose one other poem from your collection. Compare how ${f} is presented in the two poems. In your answer, consider the poets’ use of language, form and structure, and the influence of the contexts in which the poems were written.`,
    U: (p, f) => `${p}\n\nExplore how the writer presents ${f} in this poem. (In the exam you will compare two unseen poems.)`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare the ways the writers present ${f} in Poem 1 and Poem 2. Consider the ideas, the language, and the form and structure of both poems.`,
  },
  OCR: {
    marks: { E: { shakespeare: 40, novel: 40, all: 20 }, S: { shakespeare: 40, novel: 40, all: 20 }, P: { all: 20 }, C: { all: 20 }, U: { all: 20 }, V: { all: 20 } }, bands: () => 6,
    end: { E: k => (/shakespeare|novel/.test(k) ? `${context} This question includes 4 marks for spelling, punctuation and grammar.` : context), S: k => boards.OCR.end.E(k) },
    E: (t, m, f) => (/shakespeare|novel/.test(t.kind) ? `${m}\n\nExplore how ${t.author} presents ${f}. Refer to this extract and elsewhere in the ${place(t.kind)}.` : `${m}\n\nExplore how ${t.author} presents ${f} at this moment. (In the exam you will compare a passage from your text with an unseen passage.)`),
    S: (t, f) => (/shakespeare|novel/.test(t.kind) ? `How does ${t.author} present ${f}? Explore at least two moments from the ${place(t.kind)} to support your ideas.` : `Explore another moment in ${t.title} that shows ${f}.`),
    P: (p, f) => `Explore in detail how ‘${p}’ presents ${f}.`,
    C: (p, f) => `Compare how ‘${p}’ and one other poem present ${f}. Consider ideas and attitudes, tone and atmosphere, and the effects of language and structure. (In the exam the second poem will be an unseen one.)`,
    U: (p, f) => `${p}\n\nExplore how this unseen poem presents ${f}. (In the exam you will compare an unseen poem with one from your cluster.)`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare how these poems present ${f}. Consider ideas and attitudes, tone and atmosphere, and the effects of language and structure.`,
  },
  Eduqas: {
    marks: { E: { shakespeare: 15, all: 40 }, S: { shakespeare: 25, all: 40 }, P: { all: 15 }, C: { all: 25 }, U: { all: 15 }, V: { all: 25 } }, bands: () => 5,
    end: { E: k => ({ shakespeare: 'This part is only about the extract. You do not need context.', novel: context }[k] || 'You do not need context for this text. In the exam 5 more marks are for spelling, punctuation and grammar.'), S: k => ({ shakespeare: 'Refer to several parts of the play. In the exam 5 more marks are for spelling, punctuation and grammar.', novel: context }[k] || boards.Eduqas.end.E(k)), P: () => context, C: () => context },
    E: (t, m, f) => (t.kind === 'shakespeare' ? `${m}\n\nHow does Shakespeare present ${f} at this point in the play? Refer to details from the extract to support your answer.` : `${m}\n\nWrite about how ${t.author} presents ${f} in ${t.title}. Refer to this extract and the ${place(t.kind)} as a whole.`),
    S: (t, f) => (t.kind === 'shakespeare' ? `How does Shakespeare present ${f} in ${t.title}? Refer to characters and events from the play in your answer.` : `Write about ${f} in ${t.title} and how ${/^(the |a |an )?/.test(f) ? 'this is presented' : 'it is presented'}. Refer to the ${place(t.kind)} as a whole. (In the exam you will be given an extract to start from.)`),
    P: (p, f) => `Read ‘${p}’. How does the poet present ${f}? Refer to the contexts of the poem in your answer.`,
    C: (p, f) => `Choose one other poem from the anthology that also presents ${f}. Compare the way the poet presents ${f} in your chosen poem with the way it is presented in ‘${p}’. Compare the content and structure of the poems, how the writers create effects, and their contexts.`,
    U: (p, f) => `${p}\n\nWrite about this poem and its effect on you. You may wish to consider how it presents ${f}, what the poem may be about, and the words and phrases that stand out.`,
    V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nBoth poems are about ${f}. Now compare the two poems. You should compare what they are about, how they are written and their effects on you.`,
  },
};
const plain = f => /^(the use|the structure|the way that|the effect|the setting|how |symbols|symbol|minor|the minor|the narrator|settings|the attic|the last|imagery|performance|the Ratcatcher|the three)/.test(f);
const heritage = k => /shakespeare|novel/.test(k);
boards['Edexcel IGCSE'] = {
  marks: { E: { modern: 40, all: 30 }, S: { modern: 40, all: 30 }, P: { all: 15 }, C: { all: 30 }, U: { all: 20 }, V: { all: 20 } }, bands: () => 5,
  end: {
    E: k => (k === 'modern' ? 'Half of the marks are for knowledge and your own ideas, and half are for linking the novel to its context. This part of the exam is closed book.' : heritage(k) ? 'The marks are shared equally between knowledge, methods (language, form and structure) and context.' : 'Half of the marks are for knowledge and your own ideas, and half are for language, form and structure. You do not need context.'),
    S: k => boards['Edexcel IGCSE'].end.E(k),
    P: () => 'This is practice for one half of the 30-mark comparison question. The marks here are for language, form and structure.',
    C: () => 'Half of the marks are for language, form and structure, and half are for comparing. An answer about only one poem cannot reach the higher levels.',
    U: () => 'All of the marks are for language, form and structure.', V: () => 'In the exam you write about one unseen poem. Comparing two is extra practice.',
  },
  E: (t, m, f) => `${m}\n\nStarting with this moment, explore how ${t.author} presents ${f} in the ${place(t.kind)}. ${boards['Edexcel IGCSE'].must(t)} (In the exam there is no extract, so practise choosing moments of your own as well.)`,
  S: (t, f0, f = f0.replace(/ in the (novel|play)$/, '')) => `${plain(f) ? `Explore ${f} in ${t.title}.` : `How does ${t.author} present ${f} in ${t.title}?`} ${boards['Edexcel IGCSE'].must(t)}`,
  must: t => (t.kind === 'modern' ? 'You must refer to the context of the novel in your answer.' : heritage(t.kind) ? `You must consider language, form and structure, and refer to the context of the ${place(t.kind)}.` : 'You must consider language, form and structure in your answer.'),
  P: (p, f) => `Re-read ‘${p}’. ${plain(f) ? `Explore ${f} in the poem.` : `How does the poet present ${f}?`} You should refer to language, form and structure. (In the exam you will always compare two poems.)`,
  C: (p, f) => `${plain(f) ? `Compare ${f}` : `Compare how the writers present ${f}`} in ‘${p}’ and in one other poem from the anthology. Refer closely to language, form and structure, and support your ideas with examples from both poems.`,
  U: (p, f) => `${p}\n\nExplore how the writer presents ${f} in this poem. In your answer, consider the writer’s descriptive skills, the choice of language, and the use of structure and form.`,
  V: (a, b, f) => `Poem 1:\n${a}\n\nPoem 2:\n${b}\n\nCompare how the writers present ${f} in the two poems. Consider language, structure and form.`,
};
const names = { Q: 'Analyse', E: 'Explore', S: 'Essay', P: 'Explore', C: 'Compare', U: 'Unseen', V: 'Compare unseen' };

/* Builds one board's config. papers = { shakespeare: 'Paper 1 Section A', ... } */
module.exports = function board({ name, code, use, clusters, papers, levelName = 'GCSE', notes }) {
  const B = boards[name], topics = {}, info = {};
  const add = (key, label, parts, rec) => parts.forEach((p, i) => { topics[`${key}.${i + 1}`] = `${label}: ${p}`; info[`${key}.${i + 1}`] = rec; });
  use.forEach(k => add(k, texts[k].title, texts[k].parts, texts[k]));
  clusters.forEach(k => add(k, poetry[k][0], poetry[k][1], { title: poetry[k][0], author: 'the poet', kind: 'poetry' }));
  add('UN', unseen.UN[0], unseen.UN[1], { title: 'Unseen Poetry', author: 'the poet', kind: 'unseen' });
  const lv = { Q8: levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['close analysis of chosen words and methods, with clear effects.', 'explains the effect of words or methods.', 'names a method or a word and says something about it.', 'simple comments.'], 'This is a short practice task and not a full exam question.') };
  const markFor = (c, kind) => B.marks[c][kind] || B.marks[c].all;
  function row(c, id) {
    const [k, text, points] = c, t = info[id], p = text.split(' ~ ');
    if (c.length !== 3 || !names[k]) throw new Error(`${id}: bad row ${c.join(' | ').slice(0, 90)}`);
    if (k === 'Q') {
      const by = t.kind === 'stories' ? 'the writer' : t.author;
      const q = p[0].startsWith('"') ? `${p[0]}\n\nHow does ${by} use language here to present ${p[1]}?` : `Look again at ${p[0]}. How does ${by} present ${p[1]} there?`;
      return [8, names.Q, q, points, 'Q8'];
    }
    const m = markFor(k, t.kind), key = `${k}${t.kind.toUpperCase()}${m}`;
    if (!lv[key]) { const e = B.end[k]; lv[key] = L(m, m === 8 ? 4 : B.bands(), e ? e(t.kind) : ''); if (m === 8) lv[key] = levels(['7 to 8', '5 to 6', '3 to 4', '1 to 2'], ['explores and compares the methods of both poets and their effects.', 'clear comparison of methods.', 'some links between the poems.', 'simple comments on one or both poems.']); }
    const moment = s => { const [a, q] = s.split(' :: '); return `Read again ${a}.${q ? `\n${q}` : ''}`; };
    const author = t.kind === 'stories' ? { ...t, author: 'the writer' } : t;
    if (t.kind === 'stories' && k !== 'Q') {
      const at = p[0].split(', ')[0];
      const ask = k === 'S' ? `How do the writers present ${text}?` : `Read again ${p[0]}.\n\nHow do writers present ${p[1]} in ${at.match(/['‘].*?['’](?=$|,|\s)/) ? at.match(/['‘].*['’]/)[0] : at} and in one other story from Telling Tales?`;
      return [m, names[k], `${ask}\nWrite about:\n• some of the ideas about this in the two stories\n• how the writers present these ideas.`, points, key];
    }
    const q = { E: () => B.E(author, moment(p[0]), p[1]), S: () => B.S(author, text), P: () => B.P(p[0], p[1]), C: () => B.C(p[0], p[1]), U: () => B.U(p[0], p[1]), V: () => B.V(p[0], p[1], p[2]) }[k]();
    return [m, names[k], q, points, key];
  }
  return {
    from: 'english-literature-shared',
    practice: (c, id) => { const [m, n, q, pts, key] = row(c, id); return [m, n, q, `${pts} @@ ${key}`]; },
    written: (c, id) => { const [m, , q, pts, key] = row(c, id); return [m, q, pts, key]; },
    practiceCount: 20,
    notes,
    paper: id => papers[info[id].kind] || papers[isPoem(info[id].kind) ? info[id].kind : /play|modern|stories/.test(info[id].kind) ? 'modern' : info[id].kind],
    subject: 'English Literature', board: name, level: 'gcse', levelName, code,
    colours: ['#7c3aed', '#5b21b6', '#4c1d95', '#ede9fe', '#f5f3ff'],
    topics, levels: lv, info,
  };
};
Object.assign(module.exports, { texts, poetry, unseen });
