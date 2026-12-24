/*
 * Edexcel International GCSE English Language A (4EA1).
 *
 * 1.x and 4.1 (exam skills) come from scripts/english-language/boards/edexcel-igcse/,
 * which shares its passages and method with the GCSE courses.
 * 2.x and 3.x (the anthology, two texts each) are the .txt and notes files here.
 *
 * Short forms for the anthology's written and practice rows:
 *   Q | text ~ place ~ focus | points             8 marks, one moment (practice task)
 *   L | text ~ focus | points                     Paper 1 Question 4 (12)
 *   C | text ~ text ~ subject | points            Paper 1 Question 5 (22)
 *   R | text ~ focus ~ bullet ~ bullet | points   Paper 2 Question 1 (30)
 *
 * Most of these texts are in copyright, so they are never quoted. Students find
 * the words in the anthology, which is also printed in the exam paper.
 */
const fs = require('fs');
const os = require('os');
const path = require('path');
const { execFileSync } = require('child_process');

const slug = 'english-language-edexcel-igcse';
const SCRIPTS = path.join(__dirname, '..', '..');
for (const f of ['build-english-language-boards.js', 'build-english-language-board-notes.js']) {
  console.log(execFileSync('node', [path.join(SCRIPTS, f), 'edexcel-igcse'], { encoding: 'utf8' }).trim());
}
const load = name => JSON.parse(fs.readFileSync(path.join(os.tmpdir(), name), 'utf8'));
const skills = load(`${slug}.json`), skillNotes = load(`${slug}-notes.json`);

const levels = {
  Q8: 'Marks: 7 to 8, close analysis of chosen details, with clear effects. 5 to 6, explains the effect of words or methods. 3 to 4, names a method or a detail and says something about it. 1 to 2, simple comments.\nThis is a short practice task and not a full exam question. Use brief quotations from your anthology.',
  L12: 'Level 5 (11 to 12 marks): perceptive analysis of language and structure, with precisely chosen references.\nLevel 4 (8 to 10): thorough exploration of both, including sentences, with detailed references.\nLevel 3 (5 to 7): clear explanation of how both create effects, with relevant references.\nLevel 2 (3 to 4): some comments on language and structure, not developed.\nLevel 1 (1 to 2): basic points.',
  C22: 'Level 5 (19 to 22 marks): a full and varied comparison that analyses how ideas and perspectives are shown, with balanced, precise references.\nLevel 4 (14 to 18): a wide range of comparisons that explore ideas, language and structure in both texts.\nLevel 3 (9 to 13): a range of comparisons that explain the writers\' ideas, with relevant references.\nLevel 2 (5 to 8): obvious comparisons, with limited comment.\nLevel 1 (1 to 4): describes the texts, with no real comparison.\nIn the exam, one of the two texts will be unseen.',
  R30: 'Understanding the text (12 marks): 10 to 12 detailed and perceptive points with well-chosen evidence, 7 to 9 clear and relevant points, 4 to 6 some valid points, 1 to 3 basic points and mostly retelling.\nLanguage and structure (18 marks): 15 to 18 subtle, perceptive analysis, 11 to 14 thorough exploration of a range of methods, 7 to 10 clear explanation of effects, 4 to 6 some methods and developing comments, 1 to 3 few methods and basic comments.\nMark the two parts separately and add them together.',
};
const ref = 'Support your answer with close reference to the text, including brief quotations.';
const forms = {
  Q: ([t, place, f]) => [8, 'Analyse', `Look again at ${place} in ‘${t}’. How does the writer present ${f} there?`, 'Q8'],
  L: ([t, f]) => [12, 'Analyse', `How does the writer use language and structure in ‘${t}’ to ${f}?\n${ref}`, 'L12'],
  C: ([a, b, f]) => [22, 'Compare', `Compare how the writers of ‘${a}’ and ‘${b}’ present their ideas and perspectives about ${f}.\nSupport your answer with detailed reference to both texts, including brief quotations.`, 'C22'],
  R: ([t, f, a, b]) => [30, 'Essay', `How does the writer present ${f} in ‘${t}’?\nIn your answer you should write about:\n• ${a}\n• ${b}\n• the use of language and structure.\n${ref}`, 'R30'],
};
const row = c => { const f = forms[c[0]]; return f && [...f(c[1].split(' ~ ')), c[2]]; };

/* The skills topics are built already. This turns them back into rows. */
const model = s => s.split('\n').map(p => p.replace(/^• /, '')).join('; ');
function skillRows(id) {
  const rows = {};
  for (const tier of ['green', 'amber', 'red']) {
    rows[tier] = skills.mcq[id][tier].map(q => [q.q, q.options[q.answer], ...q.options.filter((_, i) => i !== q.answer)]);
    rows[`w-${tier}`] = skills.written[id][tier].map(q => [String(q.marks), q.q, model(q.modelAnswer), q.marks_scheme]);
  }
  rows.practice = skills.practice[id].questions.map(q => {
    const [points, level] = q.markScheme.split('\n\n');
    if (level) levels[level] = level;
    return [String(q.marks), q.command, q.q, points.split('\n').join('; ') + (level ? ` @@ ${level}` : '')];
  });
  for (const list of Object.values(rows)) list.forEach((c, i) => { c.at = `${id} row ${i + 1}`; c.checked = true; });
  return rows;
}

const passages = {};
for (const file of ['passages.txt', 'boards/passages.txt']) {
  for (const block of fs.readFileSync(path.join(SCRIPTS, 'english-language', file), 'utf8').split(/^@/m).slice(1)) {
    const [id, from, text] = block.trim().split('\n');
    passages[id.trim()] = [from.replace(/\.$/, ''), text];
  }
}
const PAIRS = { N1a: 'Text A: ', N1c: 'Text B: ', N8a: 'Text A: ', N8b: 'Text B: ' };

const topics = {
  '1.1': 'Finding and Explaining Information',
  '1.2': 'Language and Structure',
  '1.3': 'Comparing Two Texts',
  '1.4': 'Transactional Writing',
  '2.1': 'Anthology: A Single Story, Young and Dyslexic',
  '2.2': 'Anthology: A Passage to Africa, The Explorer’s Daughter',
  '2.3': 'Anthology: Explorers or Boys, 127 Hours',
  '2.4': 'Anthology: Headless Goat, Beyond the Sky and the Earth',
  '2.5': 'Anthology: H is for Hawk, Chinese Cinderella',
  '3.1': 'Anthology: Disabled, Out Out',
  '3.2': 'Anthology: An Unknown Girl, Still I Rise',
  '3.3': 'Anthology: Bright Lights of Sarajevo, Significant Cigarettes',
  '3.4': 'Anthology: The Story of an Hour, The Necklace',
  '3.5': 'Anthology: Whistle and I’ll Come to You, Night',
  '4.1': 'Imaginative Writing',
};
module.exports = {
  board: 'Edexcel IGCSE', boardKey: 'Edexcel IGCSE', levelName: '', level: 'gcse', subject: 'English Language', code: '4EA1',
  topics, levels, practiceCount: 20,
  colours: ['#dc2626', '#991b1b', '#7f1d1d', '#fee2e2', '#fef2f2'],
  source: (id, read) => {
    const extra = path.join(__dirname, `${id}.txt`);
    if (!skills.mcq[id]) return read(extra);
    return { ...skillRows(id), cards: read(extra).cards };
  },
  noteSource: id => skillNotes[id] || fs.readFileSync(path.join(__dirname, 'notes', `${id}.md`), 'utf8'),
  written: c => { const r = row(c); return r ? [String(r[0]), r[2], r[4], r[3]] : c; },
  practice: c => { const r = row(c); return r ? [String(r[0]), r[1], r[2], `${r[4]} @@ ${r[3]}`] : c; },
  passage: (id, inline) => `<div class="passage">\n    <div class="passage-label">${inline((PAIRS[id] || '') + passages[id][0])}</div>\n    ${inline(passages[id][1])}\n</div>`,
  css: fs.readFileSync(path.join(SCRIPTS, 'build-english-language-notes.js'), 'utf8').match(/const css = `([\s\S]*?)`;/)[1].trimStart(),
};
