/* Edexcel International GCSE (9-1) English Literature 4ET1, texts for exams in 2027.
 * Text list: Pearson's specification and past papers. Coursework (Paper 3) uses the same texts as Paper 2.
 * How Edexcel asks each question: ../english-literature-shared/boards.js */
const own = [
  [/^! Eduqas sets the \*\*play script\*\*/m, '! Edexcel sets the **play script**'],
  [/^! For this question you write about the \*\*extract\*\*.*$/m, '! In the exam you choose one of two essay questions on the **whole play**. Half of the marks are for **language, form and structure**. There are no marks for context.'],
  [/^! Eduqas gives \*\*no marks for context\*\* on this text\./m, '! There are **no marks for context** in this part of the exam.'],
  [/^! In the exam you will get an \*\*extract\*\*\. Write about the extract and about the \*\*whole novel\*\*\.$/m, '! In the exam you choose one of two essay questions on the **whole novel**. There is no extract, but you may have a clean copy of the text.'],
];
module.exports = require('../english-literature-shared/boards.js')({
  name: 'Edexcel IGCSE', code: '4ET1', levelName: '',
  use: ['TKM', 'OMM', 'WR', 'JLC', 'TFA', 'AVB', 'AIC', 'CI', 'KIN', 'DKH', 'RJ', 'MAC', 'MV', 'PP', 'GE', 'SL'],
  clusters: ['IA'],
  notes: text => own.reduce((t, [from, to]) => t.replace(from, to), text),
  papers: { unseen: 'Paper 1, Section A: unseen poetry', poetry: 'Paper 1, Section B: anthology poetry', modern: 'Paper 1, Section C: modern prose', play: 'Paper 2, Section A: modern drama', shakespeare: 'Paper 2, Section B: literary heritage texts', novel: 'Paper 2, Section B: literary heritage texts' },
});
