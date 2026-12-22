#!/usr/bin/env node
/**
 * Builds the AQA GCSE English Language (8700) question banks.
 *
 *   node scripts/build-english-language.js
 *
 * Source: scripts/english-language/
 *   passages.txt   original reading passages. F = Paper 1 fiction, N..a / N..b = Paper 2 pairs
 *   <topic>.txt    ## green / ## amber / ## red      passage | question | correct | wrong | wrong | wrong
 *                  ## w-green / w-amber / w-red      passage | marks | question | model; points | mark scheme
 *   practice/<topic>.txt                             passage | marks | command | question | mark scheme
 *   "-" means no passage. The correct option is written first here and moved when built.
 *
 * Every question that needs a passage carries it in its own text, so it can
 * be answered wherever it is shown.
 */
const fs = require('fs');
const path = require('path');
const SRC = path.join(__dirname, 'english-language');
const OUT = path.join(__dirname, '..', 'questions', 'english-language-aqa-gcse');

const TOPICS = {
  '1.1': 'Finding Information in Fiction',
  '1.2': 'Language Analysis',
  '1.3': 'Structure Analysis',
  '1.4': 'Evaluating a Statement',
  '1.5': 'Descriptive and Narrative Writing',
  '2.1': 'True Statements',
  '2.2': 'Summary of Two Texts',
  '2.3': 'Language Analysis in Non-fiction',
  '2.4': 'Comparing Viewpoints',
  '2.5': 'Writing to Present a Viewpoint',
};

/* Level descriptors in our own words, following AQA's four levels. */
const LEVELS = {
  LANGUAGE8: ['Level 4 (7 to 8 marks): perceptive, detailed comments on the effect of the words, with well-chosen quotations and accurate terms.', 'Level 3 (5 to 6): clear explanations of the effect, with relevant quotations and terms.', 'Level 2 (3 to 4): some comments on the effect, with some suitable quotations.', 'Level 1 (1 to 2): simple comments, with little about the effect.', 'Naming techniques without explaining the effect stays in the lower levels.'],
  STRUCTURE8: ['Level 4 (7 to 8 marks): perceptive, detailed comments on how the structure creates the named effect, with well-chosen examples.', 'Level 3 (5 to 6): clear explanations of structural choices and how they create the effect.', 'Level 2 (3 to 4): some comments on structure, with some link to the effect.', 'Level 1 (1 to 2): simple comments on what happens, with little about structure.', 'An answer that ignores the effect named in the question cannot be a clear answer.'],
  EVALUATE10: ['9 to 10 marks: a perceptive judgement, with detailed comments on methods and well-chosen references.', '6 to 8: a clear judgement, with explained methods and relevant references.', '3 to 5: some judgement, with some comments on methods and some references.', '1 to 2: a simple opinion with little support.', 'In the exam this question is worth 20 marks.'],
  EVALUATE20: ['Level 4 (16 to 20 marks): a perceptive judgement, with detailed comments on methods and well-chosen references.', 'Level 3 (11 to 15): a clear judgement, with explained methods and relevant references.', 'Level 2 (6 to 10): some judgement, with some comments on methods and some references.', 'Level 1 (1 to 5): a simple opinion with little support.'],
  SYNTHESIS8: ['Level 4 (7 to 8 marks): perceptive inferences from both texts, joined together, with well-chosen quotations.', 'Level 3 (5 to 6): clear inferences from both texts, with relevant quotations.', 'Level 2 (3 to 4): some inference from one or both texts.', 'Level 1 (1 to 2): simple points or copying.', 'Comments on language techniques do not earn marks in this question.'],
  LANGUAGE12: ['Level 4 (10 to 12 marks): perceptive, detailed comments on the effect of the words, with well-chosen quotations and accurate terms.', 'Level 3 (7 to 9): clear explanations of the effect, with relevant quotations and terms.', 'Level 2 (4 to 6): some comments on the effect, with some suitable quotations.', 'Level 1 (1 to 3): simple comments, with little about the effect.'],
  COMPARE16: ['Level 4 (13 to 16 marks): a perceptive, detailed comparison of ideas and perspectives, with comments on methods and well-chosen references to both texts.', 'Level 3 (9 to 12): a clear comparison, with explained methods and relevant references to both texts.', 'Level 2 (5 to 8): some comparison, with some comments on methods and some references.', 'Level 1 (1 to 4): simple points about one or both texts.'],
  WRITING8: ['Content and organisation (5 marks): 5 for compelling and carefully shaped, 3 to 4 for clear and engaging, 1 to 2 for simple.', 'Technical accuracy (3 marks): 3 for varied sentences with very few mistakes, 2 for mostly accurate, 1 for some control.', 'In the exam the full task is worth 40 marks and takes about 45 minutes.'],
  WRITING40: ['Content and organisation (24 marks): 19 to 24 compelling and carefully shaped, 13 to 18 clear and engaging, 7 to 12 some success, 1 to 6 simple.', 'Technical accuracy (16 marks): 13 to 16 a wide range of sentences and vocabulary with very few mistakes, 9 to 12 mostly accurate with variety, 5 to 8 some control, 1 to 4 occasional control.', 'Mark the two parts separately and add them together.'],
};

const passages = {};
for (const block of fs.readFileSync(path.join(SRC, 'passages.txt'), 'utf8').split(/^@/m).slice(1)) {
  const [id, ...rest] = block.trim().split('\n');
  passages[id.trim()] = rest;
}

function withPassage(ref, question) {
  if (ref === '-') return question;
  const parts = ref.split('+').map((id, i, all) => {
    const p = passages[id];
    if (!p) throw new Error(`no passage "${id}"`);
    const text = p[p.length - 1];
    const from = p.length > 1 ? ` (${p[0].replace(/\.$/, '')})` : '';
    const label = all.length > 1 ? `Source ${'AB'[i]}${from}:` : `Passage${from}:`;
    return `${label}\n${text}`;
  });
  return `${parts.join('\n\n')}\n\n${question}`;
}

function read(file) {
  const out = {};
  let section = '';
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
    if (!line.trim() || line.startsWith('# ')) return;
    if (line.startsWith('## ')) { section = line.slice(3).trim(); out[section] = []; return; }
    const cells = line.split(' | ').map(s => s.trim());
    cells.at = `${path.basename(file)}:${n + 1}`;
    out[section].push(cells);
  });
  return out;
}

const scheme = s => LEVELS[s] ? LEVELS[s].join('\n') : s;
const bullets = s => s.split(/;\s+/).map(p => `• ${p[0].toUpperCase()}${p.slice(1)}`).join('\n');

const mcq = {}, written = {}, practice = {};
let warnings = 0;
for (const [id, name] of Object.entries(TOPICS)) {
  const src = read(path.join(SRC, `${id}.txt`));
  mcq[id] = { name };
  written[id] = {};
  for (const tier of ['green', 'amber', 'red']) {
    let longest = 0;
    mcq[id][tier] = src[tier].map((c, i) => {
      if (c.length !== 6) throw new Error(`${c.at}: ${c.length} cells, expected 6`);
      const [ref, q, right, ...wrong] = c;
      if (new Set([right, ...wrong]).size !== 4) throw new Error(`${c.at}: repeated option`);
      if (wrong.every(w => w.length < right.length)) longest++;
      const answer = (i * 3 + Number(id[2])) % 4;
      const options = wrong.slice();
      options.splice(answer, 0, right);
      return { q: withPassage(ref, q), options, answer };
    });
    if (longest / src[tier].length > 0.5) { warnings++; console.log(`  ${id} ${tier}: correct answer is longest in ${longest} of ${src[tier].length}`); }
    written[id][tier] = src[`w-${tier}`].map(c => {
      if (c.length !== 5) throw new Error(`${c.at}: ${c.length} cells, expected 5`);
      const [ref, marks, q, model, ms] = c;
      return { q: withPassage(ref, q), marks: +marks, tier, modelAnswer: bullets(model), marks_scheme: scheme(ms) };
    });
  }
  const pf = path.join(SRC, 'practice', `${id}.txt`);
  if (fs.existsSync(pf)) {
    practice[id] = { name, questions: Object.values(read(pf)).flat().map(c => {
      if (c.length !== 5) throw new Error(`practice ${c.at}: ${c.length} cells, expected 5`);
      const [ref, marks, command, q, ms] = c;
      const [points, level] = ms.split(' @@ ');
      return { q: withPassage(ref, q.replace(/\\n/g, '\n')), marks: +marks, command,
        markScheme: points.split(/;\s+/).join('\n') + (level ? `\n\n${scheme(level)}` : '') };
    }) };
  }
  console.log(`${id} ${name}: ${['green', 'amber', 'red'].map(t => mcq[id][t].length).join('/')} choice, ${['green', 'amber', 'red'].map(t => written[id][t].length).join('/')} written, ${practice[id] ? practice[id].questions.length : 0} practice`);
}

function write(file, constant, title, data) {
  fs.mkdirSync(OUT, { recursive: true });
  fs.writeFileSync(path.join(OUT, file),
    `/*\n * AQA GCSE English Language (8700) ${title}\n * GENERATED by scripts/build-english-language.js. Do not edit by hand.\n */\n\n` +
    `const ${constant} = ${JSON.stringify(data, null, 1)};\n\nif (typeof module !== 'undefined') module.exports = ${constant};\n`);
}
write('english-language-aqa-gcse.js', 'ENGLISH_LANGUAGE_AQA_GCSE_QUESTIONS', 'diagnostic questions', mcq);
write('english-language-aqa-gcse-written.js', 'ENGLISH_LANGUAGE_AQA_GCSE_WRITTEN', 'written diagnostic questions', written);
if (Object.keys(practice).length) write('english-language-aqa-gcse-practice.js', 'ENGLISH_LANGUAGE_AQA_GCSE_PRACTICE', 'exam practice questions', practice);
if (warnings) console.log(`${warnings} tier(s) where the correct answer is too often the longest`);
