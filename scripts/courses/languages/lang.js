/* GCSE French, Spanish and German for AQA and Edexcel, from one source.
 *
 * themes/<KEY>.txt   the nine themes, with all three languages side by side:
 *   ## vocab         "> group" then "English | French | Spanish | German"
 *   ## L1-L3 / R1-R3 listening and reading texts ("fr ...", "es ...", "de ...")
 *                    "? question | right | wrong | wrong | wrong" and "* question | answer"
 *   ## D1 D2         dictation, sentences split by " / "
 *   ## in1 in2       translation into English;  ## out1-out3  into the language
 *   ## short         sentences for flashcards and short translations
 *   ## photo role1 role2 aloud ask card w50 w90 w90b w150   speaking and writing tasks with model answers
 *   ## gap-<l> best-<l>   grammar rows for one language
 * <lang>/<KEY>.txt + <lang>/notes/<KEY>.md   grammar topics, one language each:
 *   ## green amber red   "question | right | wrong | wrong | wrong"
 *   ## rules (20 flashcards)  ## tr (28 sentences "English | language", also flashcards)
 *   ## forms (30)  ## fix (15 "wrong | right")  ## change (10 after "= instruction")  ## explain (4)
 *   ## long (2 "English | language")  ## in (2 "language | English")  ## write (1 "task | model")
 * exam/<KEY>.txt + exam/notes/<KEY>.md   exam skills, all three languages side by side:
 *   ## green amber red rules  shared rows, then ## green-<l> ... for one language;  ## tr  28 rows
 *   ## w-green w-amber w-red practice   blocks: "> kind | marks | command | level key" then
 *                    "en ..." "fr ..." "es ..." "de ...", "- bullet", "* question | answer"
 *   {A||B} means A for AQA and B for Edexcel;  {NAME} and {BOARD} are filled in.
 *   [[say: ...]] in a question, or "@say text" on its own line in notes, becomes a recording.
 *
 * Every recording is our own script read by a computer voice (scripts/make-audio.py).
 * The builder lists the clips it needs in clips-<lang>.json. */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const NAMES = { fr: 'French', es: 'Spanish', de: 'German' };
const LANGS = Object.keys(NAMES);
const pick = LANGS.indexOf.bind(LANGS);

function parse(file) {
  const out = {};
  let s = null;
  fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
    if (!line.trim()) return;
    if (line.startsWith('# ')) { out.title = line.slice(2).trim(); return; }
    if (line.startsWith('## ')) { s = out[line.slice(3).trim()] = { at: `${path.basename(file)}:${n + 1}`, rows: [] }; return; }
    s.rows.push(line.trim());
  });
  return out;
}

module.exports = function language({ lang, board, code, topics, colours }) {
  const NAME = NAMES[lang], AQA = board === 'AQA';
  const col = pick(lang) + 1;
  const clips = {};
  const say = (text, kind = 'text') => {
    const id = crypto.createHash('sha1').update(`${kind}|${text}`).digest('hex').slice(0, 12);
    clips[id] = { kind, text };
    return `audio/${lang}/${id}.mp3`;
  };
  const ofLang = (sec, name) => {
    const row = sec.rows.find(r => r.startsWith(`${lang} `));
    if (!row) throw new Error(`${sec.at} ${name}: no ${lang} line`);
    return row.slice(3).trim();
  };
  const english = sec => sec.rows.find(r => r.startsWith('en ')).slice(3).trim();
  const bullets = sec => sec.rows.filter(r => r.startsWith('- ')).map(r => `• ${r.slice(2)}`).join('\n');
  const parts = t => t.split(' / ');
  const tense = 'past, present and future';

  /* Level guides in our own words, following the board's mark grids. */
  const levels = {
    TR: 'Level guide. Meaning first: most of the marks are for passing on the message of each sentence. The rest are for accurate words and grammar. A small slip that does not change the meaning loses little.',
    TW: `Level guide. ${AQA ? '5 marks are for meaning and 5 marks are for vocabulary and grammar.' : 'Give marks for the meaning of each part and for accurate vocabulary and grammar.'}\nTop: almost all of the meaning is clear and mistakes are small.\nMiddle: about half of the meaning is clear.\nLow: only single words or short phrases are right.`,
    PH: `Level guide. ${AQA ? '2 marks for each sentence' : '2 marks for each sentence'}: 2 if the message is clear, 1 if part of it is clear. Each sentence needs a verb.`,
    W50: `Level guide.\nTop: every bullet is covered, the message is clear and verbs are mostly right.\nMiddle: most bullets are covered with simple, mostly clear sentences.\nLow: one or two bullets, with many mistakes.`,
    W90: `Level guide.\nTop: all the bullets are covered with extra detail, opinions with reasons, and correct ${tense} verbs.\nMiddle: the bullets are covered, with some detail and more than one tense.\nLow: short, simple sentences, a bullet missing, or meaning that is often unclear.`,
    W150: `Level guide.\nTop: both bullets are fully developed, ideas are explained and linked, and there is a wide range of vocabulary, longer sentences and tenses with few mistakes.\nMiddle: both bullets are covered with some development and mostly correct language.\nLow: limited ideas, repeated language or many mistakes.`,
    RP: `Level guide. 2 marks for each part of the task: 2 if the message is clear, 1 if it is partly clear. Short answers with a verb are best.`,
    RA: `Level guide. Listen to the model, read the text aloud and compare. Give more marks if a ${NAME} speaker would understand every sentence, and fewer if several sounds are wrong. You cannot record your voice here, so be honest.`,
    PC: `Level guide.\nTop: a lot of clear detail about both photos.\nMiddle: several clear sentences.\nLow: a few words or one or two short sentences.`,
    SP: `Level guide.\nTop: a full answer with a reason or an extra detail and mostly correct verbs.\nMiddle: a clear, short answer.\nLow: one or two words, or an answer that is hard to understand.`,
    GW: `Level guide.\nTop: the task is complete and the grammar from this topic is used correctly almost every time.\nMiddle: the message is clear and the grammar is right about half of the time.\nLow: a few correct words or phrases.`,
    DI: `Level guide. Give marks for words that are complete and correct, and for spellings that would sound right when read aloud. Check endings and accents.`,
  };
  const M = AQA
    ? { photo: [10, 5, 'Foundation'], w50: [10, 'about 50 words', 'Foundation'], w90: [15, 'about 90 words', 'Foundation and Higher'], w150: [25, 'about 150 words', 'Higher'], card: [25, 'In the exam 5 marks are for talking about the photos and 20 are for the conversation that follows. Give yourself a mark out of 5 and add up to 20 for answers to the follow-up questions in this topic.'], dict: [8, 10] }
    : { photo: [8, 4, 'Foundation'], w50: [14, '40 to 50 words', 'Foundation'], w90: [18, '80 to 90 words', 'Foundation and Higher'], w150: [22, '130 to 150 words', 'Higher'], card: [8, 'In the exam you describe one picture for 8 marks, then answer two questions (4 marks) and have a conversation (16 marks).'], dict: [10, 10] };

  const text = (sec, key) => ofLang(sec, key);
  const open = sec => sec.rows.filter(r => r.startsWith('* ')).map(r => r.slice(2).split(' | '));
  const mcqOf = (sec, key, listening) => sec.rows.filter(r => /^\? /.test(r)).map(r => {
    const c = r.slice(2).split(' | ');
    const t = text(sec, key);
    if (listening) { c[0] = `Listen to the recording. ${c[0]}`; c.audio = say(t); } else c[0] = `Passage:\n${t}\n\n${c[0]}`;
    c.at = sec.at;
    return c;
  });

  function theme(key) {
    const T = parse(path.join(__dirname, 'themes', `${key}.txt`));
    const groups = [];
    T.vocab.rows.forEach(r => {
      if (r.startsWith('> ')) { groups.push({ name: r.slice(2), rows: [] }); return; }
      const c = r.split(' | ');
      if (c.length !== 4) throw new Error(`${key} vocab: ${r}`);
      groups[groups.length - 1].rows.push([c[0], c[col]]);
    });
    if (groups.length !== 8 || groups.some(g => g.rows.length !== 5)) throw new Error(`${key}: vocab must be 8 groups of 5, got ${groups.map(g => g.rows.length)}`);
    // Green: five words from every other pattern, so each group is tested both ways.
    const green = groups.flatMap((g, gi) => [0, 2, 4].slice(0, gi < 4 ? 3 : 2).map((k, n) => {
      const others = [1, 2, 3, 4].map(d => g.rows[(k + d) % 5]).slice(0, 3);
      const toEnglish = (gi + n) % 2 === 0;
      const c = toEnglish
        ? [`What does “${g.rows[k][1]}” mean?`, g.rows[k][0], ...others.map(o => o[0])]
        : [`What is the ${NAME} for “${g.rows[k][0]}”?`, g.rows[k][1], ...others.map(o => o[1])];
      c.at = `${key} vocab`;
      return c;
    }));
    const own = name => T[name].rows.map(r => { const c = r.split(' | '); c.at = `${T[name].at} ${r}`; return c; });
    const gap = own(`gap-${lang}`).map(c => { const at = c.at; c = [`Choose the right word: ${c[0]}`, ...c.slice(1)]; c.at = at; return c; });
    const best = own(`best-${lang}`).map(c => { const at = c.at; c = [`Which is the best ${NAME} for this sentence? “${c[0]}”`, ...c.slice(1)]; c.at = at; return c; });
    const amber = [...mcqOf(T.L1, 'L1', true), ...mcqOf(T.R1, 'R1'), ...gap.slice(0, 5), ...mcqOf(T.L2, 'L2', true), ...mcqOf(T.R2, 'R2'), ...gap.slice(5)];
    const red = [...mcqOf(T.L3, 'L3', true), ...mcqOf(T.R3, 'R3'), ...best];

    const short = T.short.rows.map(r => r.split(' | ')).map(c => [c[0], c[col]]);
    const L = 'abcdefgh';
    const wg = [0, 2, 4, 6].map(k => [4, `Translate these sentences into ${NAME}.\na) ${short[k][0]}\nb) ${short[k + 1][0]}`,
      `a) ${short[k][1]}; b) ${short[k + 1][1]}`, '2 marks for each sentence: 1 for the meaning and 1 for correct words and grammar.']);
    const ask = [];
    T.ask.rows.forEach(r => { if (r.startsWith('- ')) ask.push({ en: r.slice(2) }); else ask[ask.length - 1][r.slice(0, 2)] = r.slice(3).split(' ~ '); });
    if (ask.length !== 4) throw new Error(`${key}: ask needs 4`);
    const wa = ask.map(a => [5, `Speaking question: “${a[lang][0]}”\n(${a.en})\nWrite what you would say in ${NAME}. Use two or three sentences and give a reason or a detail.`, a[lang][1], 'SP']);
    const task = (name, spec) => `Write in ${NAME}. ${english(T[name])}\nWrite ${spec[1]}. Write something about each bullet point.\n${bullets(T[name])}\n(${spec[2]})`;
    const wr = [
      [M.w90[0], task('w90b', M.w90), ofLang(T.w90b, 'w90b'), 'W90'],
      [10, `Translate this passage into ${NAME}. (Higher)\n${english(T.out3)}`, ofLang(T.out3, 'out3'), 'TW'],
    ];

    const P = [];
    const add = (marks, command, q, ms, audio, model) => { const c = [String(marks), command, q, ms]; if (audio) c.audio = audio; if (model) c.modelAudio = model; c.at = `${key} ${command}`; P.push(c); };
    const answers = o => o.map((c, i) => `${i + 1}. ${c[1]} (1)`).join('\n');
    const asks = o => o.map((c, i) => `${i + 1}. ${c[0]}`).join('\n');
    const model = (name, note) => `Model answer: ${ofLang(T[name], name)}${note ? `\n${note}` : ''}`;
    ['L1', 'L2', 'L3'].forEach((k, i) => { const o = open(T[k]); add(o.length, 'Listen', `Listen to the recording and answer in English.\n${asks(o)}`, `${answers(o)}\nNote: what you heard was: ${text(T[k], k)}`, say(text(T[k], k))); });
    ['D1', 'D2'].forEach((k, i) => { const t = text(T[k], k); add(M.dict[i], 'Dictation', `Listen to the recording and write down the ${parts(t).length} sentences that you hear in ${NAME}. Each sentence is read twice. (${i ? 'Higher' : 'Foundation'})`, `${parts(t).map((x, n) => `${n + 1}. ${x}`).join('\n')} @@ DI`, say(t, 'dictation')); });
    ['R1', 'R2', 'R3'].forEach(k => { const o = open(T[k]); add(o.length, 'Read', `Passage:\n${text(T[k], k)}\n\nRead the text and answer in English.\n${asks(o)}`, answers(o)); });
    ['in1', 'in2'].forEach((k, i) => add(10, 'Translate into English', `Passage:\n${text(T[k], k)}\n\nTranslate the text into English. (${i ? 'Higher' : 'Foundation'})`, `Model answer: ${english(T[k])} @@ TR`));
    ['out1', 'out2'].forEach((k, i) => add(10, `Translate into ${NAME}`, `Translate into ${NAME}. (${i ? 'Higher' : 'Foundation'})\n${english(T[k])}`, `${model(k)} @@ TW`));
    const ph = parts(ofLang(T.photo, 'photo')).slice(0, M.photo[1]);
    add(M.photo[0], 'Describe a photo', `Imagine this photo: ${english(T.photo)}\nWrite ${M.photo[1] === 5 ? 'five' : 'four'} short sentences in ${NAME} about it. (Foundation)`, `Model answer: ${ph.join(' ')} @@ PH`);
    ['role1', 'role2'].forEach((k, i) => {
      const t = ofLang(T[k], k), n = parts(t);
      if (n.length !== T[k].rows.filter(r => r.startsWith('- ')).length) throw new Error(`${key} ${k}: ${n.length} answers`);
      add(10, 'Role play', `Speaking: role play. ${english(T[k])}\nSay your answers aloud, then write them in ${NAME}. (${i ? 'Higher' : 'Foundation'})\n${bullets(T[k])}`, `${n.map((x, j) => `${j + 1}. ${x}`).join('\n')} @@ RP`, '', say(n.join(' / '), 'words'));
    });
    const al = ofLang(T.aloud, 'aloud');
    add(AQA ? 5 : 8, 'Read aloud', `Passage:\n${al}\n\nSpeaking: read this text aloud first. Then play the recording and compare. Write down any words that you said differently.`, `Check the ends of words, the vowels and any letters that are silent. Practise each hard word three times. @@ RA`, say(al));
    add(AQA ? 5 : 8, AQA ? 'Photo card' : 'Picture task', `Speaking: imagine ${AQA ? 'these two photos' : 'these pictures'}. ${english(T.card)}\nSay what you can see, then write it in ${NAME}. Aim for at least five sentences.`, `${model('card', `Note: ${AQA ? 'in the exam the photos are worth 5 marks and the conversation that follows is worth 20 marks.' : 'in the exam you describe one picture (8 marks), answer two questions (4 marks) and then have a conversation (16 marks).'}`)} @@ PC`, '', say(ofLang(T.card, 'card')));
    add(M.w50[0], 'Write', task('w50', M.w50), `${model('w50')} @@ W50`);
    add(M.w90[0], 'Write', task('w90', M.w90), `${model('w90')} @@ W90`);
    add(M.w150[0], 'Write', task('w150', M.w150), `${model('w150')} @@ W150`);

    const cards = [...groups.flatMap(g => g.rows.map(([en, x]) => [x, en])), ...short.map(([en, x]) => [`Say in ${NAME}: ${en}`, x])];
    return { T, groups, short, ask, src: { green, amber, red, 'w-green': wg, 'w-amber': wa, 'w-red': wr, practice: P, cards } };
  }

  const listen = (t, label) => `@audio ${say(t, 'text')} ${label}`;
  function themeNotes(key) {
    const { T, groups, short, ask } = theme(key);
    const words = groups.flatMap(g => [`### ${g.name}`, `@audio ${say(g.rows.map(r => r[1]).join(' / '), 'words')} Hear these words`, `| ${NAME} | English |`, ...g.rows.map(([en, x]) => `| **${x}** | ${en} |`), '']);
    const line = name => ofLang(T[name], name);
    return [`paper: ${board === 'AQA' ? 'all four papers' : 'all four papers'}`, '## What this topic covers', '', T.about.rows[0], '',
      `! Learn a few words at a time. Cover the English, say it aloud, and check. The same words are in your flashcards.`, '',
      '## Key words', '', ...words,
      '## Useful sentences', '', listen(short.map(s => s[1]).join(' '), 'Hear the sentences'), '', `| ${NAME} | English |`, ...short.map(([en, x]) => `| ${x} | ${en} |`), '',
      '## Read and listen', '', listen(line('in2'), 'Hear this text'), '', `> ${line('in2')}`, '', `**In English:** ${english(T.in2)}`, '',
      '## Speaking: questions and answers', '', 'Try to answer first. Then compare your answer with the model.', '',
      ...ask.flatMap(a => [`### ${a[lang][0]}`, `*${a.en}*`, '', listen(a[lang][1], 'Hear the answer'), '', `= ${a[lang][1]}`, '']),
      '## Exam practice: writing', '', `**Task.** ${english(T.w90)} Write ${M.w90[1]}.`, '', ...T.w90.rows.filter(r => r.startsWith('- ')), '', `= ${line('w90')}`, '',
      '! Notice how the answer covers each bullet, gives reasons and uses verbs in the past, the present and the future.', '',
      '## Check yourself', '', '- Can you say ten key words without looking?', '- Can you give two opinions, each with a reason?', '- Can you say something about the past and something about the future?', '- Can you answer the four speaking questions?'].join('\n');
  }

  /* Grammar topics: one compact file for each language. */
  const boardText = t => t.replace(/\{([^{}]*?)\|\|([^{}]*?)\}/gs, (m, x, y) => (AQA ? x : y)).replace(/\{NAME\}/g, NAME).replace(/\{BOARD\}/g, board);
  const voiced = c => { const m = c[0].match(/^\[\[say: (.*?)\]\] ?/); if (m) { c[0] = c[0].slice(m[0].length); c.audio = say(m[1]); } return c; };
  const cells = (sec, size) => sec.rows.map(r => { const c = r.split(' | '); if (size && c.length !== size) throw new Error(`${sec.at}: want ${size} parts: ${r}`); c.at = `${sec.at} ${r.slice(0, 50)}`; return c; });
  const need = (sec, name, n) => { if (!sec || sec.rows.length !== n) throw new Error(`${name}: want ${n} rows, got ${sec ? sec.rows.length : 'none'}`); };
  const chunk = (list, n) => list.reduce((o, x, i) => { if (i % n === 0) o.push([]); o[o.length - 1].push(x); return o; }, []);
  const numbered = list => list.map((x, i) => `${i + 1}. ${x}`).join('\n');
  const inTwo = tr => [0, 2, 4, 6].map(k => [4, `Translate these sentences into ${NAME}.\na) ${tr[k][0]}\nb) ${tr[k + 1][0]}`,
    `a) ${tr[k][1]}; b) ${tr[k + 1][1]}`, '2 marks for each sentence: 1 for the meaning and 1 for correct words and grammar.']);
  const dictation = (rows, tier, n) => [String(M.dict[tier === 'Higher' ? 1 : 0]), 'Dictation', `Listen to the recording and write down the ${rows.length} sentences that you hear in ${NAME}. Each sentence is read twice. (${n ? `Dictation ${n}, ` : ''}${tier})`, `${numbered(rows)} @@ DI`, say(rows.join(' / '), 'dictation')];
  const withAudio = c => { const out = c.slice(0, 4); if (c[4]) out.audio = c[4]; if (c[5]) out.modelAudio = c[5]; return out; };

  function grammar(key) {
    const G = parse(path.join(__dirname, lang, `${key}.txt`));
    Object.entries({ green: 20, amber: 20, red: 10, rules: 20, tr: 28, forms: 30, fix: 15, explain: 4, long: 2, in: 2, write: 1 }).forEach(([k, n]) => need(G[k], `${lang} ${key} ${k}`, n));
    const tr = cells(G.tr, 2);
    const change = [];
    G.change.rows.forEach(r => { if (r.startsWith('= ')) change.push({ how: r.slice(2), rows: [] }); else change[change.length - 1].rows.push(r.split(' | ')); });
    if (change.length !== 2 || change.some(c => c.rows.length !== 5)) throw new Error(`${lang} ${key} change: want 2 sets of 5`);
    const five = (list, command, q) => [String(list.length), command, `${q}\n${numbered(list.map(c => c[0]))}`, list.map((c, i) => `${i + 1}. ${c[1]} (1)`).join('\n')];
    const practice = [
      ...chunk(cells(G.forms, 2), 5).map(x => five(x, 'Fill the gaps', `Write the missing word or words. Use the clue in brackets.`)),
      ...chunk(cells(G.fix, 2), 5).map(x => five(x, 'Correct the mistakes', `There is one grammar mistake in each sentence. Write the correct sentence.`)),
      ...change.map(x => five(x.rows, 'Change the sentences', x.how)),
      ...chunk(tr.slice(8), 5).map(x => five(x, `Translate into ${NAME}`, `Translate these sentences into ${NAME}.`)),
      ...cells(G.in, 2).map((c, i) => ['10', 'Translate into English', `Passage:\n${c[0]}\n\nTranslate the text into English. (${i ? 'Higher' : 'Foundation'})`, `Model answer: ${c[1]} @@ TR`]),
      dictation(tr.slice(0, 4).map(c => c[1]), 'Foundation'), dictation(tr.slice(24).map(c => c[1]), 'Higher'),
      ...cells(G.write, 2).map(c => ['10', 'Write', `Write in ${NAME}. ${c[0]}`, `Model answer: ${c[1]} @@ GW`]),
    ].map(withAudio);
    return {
      green: cells(G.green, 5).map(voiced), amber: cells(G.amber, 5).map(voiced), red: cells(G.red, 5).map(voiced),
      'w-green': inTwo(tr), 'w-amber': cells(G.explain).map(c => [4, c[0], c.slice(1).join('; '), `1 mark for each correct point. Give a ${NAME} example to show what you mean.`]),
      'w-red': cells(G.long, 2).map(c => [10, `Translate this passage into ${NAME}. (Higher)\n${c[0]}`, c[1], 'TW']),
      practice, cards: [...cells(G.rules, 2), ...tr.map(c => [`Say in ${NAME}: ${c[0]}`, c[1]])],
    };
  }

  /* Exam skills topics: shared advice, with sentences and tasks in all three languages. */
  function exam(key) {
    const E = parse(path.join(__dirname, 'exam', `${key}.txt`));
    const both = name => [...(E[name] ? cells(E[name]) : []), ...(E[`${name}-${lang}`] ? cells(E[`${name}-${lang}`]) : [])].map(c => { const o = c.map(boardText); o.at = c.at; return o; });
    // In a multiple-choice row, ~ is a new line, so a short passage can go above the question.
    const ready = c => { c[0] = c[0].replace(/~/g, '\n'); return voiced(c); };
    need(E.tr, `${key} tr`, 28);
    const tr = cells(E.tr, 4).map(c => [c[0], c[col]]);
    const blocks = name => {
      const spoken = b => (name === 'practice' && /^(RP|PC|SP)$/.test(b.level) ? say(b.text, b.kind === 'say' ? 'words' : 'text') : '');
      const out = [];
      (E[name] ? E[name].rows : []).map(boardText).forEach(r => {
        if (r.startsWith('> ')) { const [kind, marks, command, level] = r.slice(2).split(' | '); out.push({ kind, marks, command, level, en: '', text: '', bullets: [], open: [] }); return; }
        const b = out[out.length - 1];
        if (r.startsWith('en ')) b.en = r.slice(3);
        else if (r.startsWith(`${lang} `)) b.text = r.slice(3);
        else if (r.startsWith('- ')) b.bullets.push(/^- \d/.test(r) ? r.slice(2) : `• ${r.slice(2)}`);
        else if (r.startsWith('* ')) b.open.push(r.slice(2).split(' | '));
        else if (!/^(fr|es|de) /.test(r)) throw new Error(`${key} ${name}: ${r}`);
      });
      return out.map(b => {
        const level = b.level ? ` @@ ${b.level}` : '';
        const ask = numbered(b.open.map(c => c[0])), ans = b.open.map((c, i) => `${i + 1}. ${c[1]} (1)`).join('\n');
        const list = b.bullets.length ? `\n${b.bullets.join('\n')}` : '';
        if (b.kind === 'dict') return [b.marks, b.command, `Listen to the recording and write down the sentences that you hear in ${NAME}. Each sentence is read twice.${b.en ? ` ${b.en}` : ''}`, `${numbered(parts(b.text))} @@ DI`, say(b.text, 'dictation')];
        if (b.kind === 'listen') return [b.marks, b.command, `Listen to the recording and answer in English.\n${ask}`, `${ans}\nNote: what you heard was: ${b.text}`, say(b.text)];
        if (b.kind === 'read') return [b.marks, b.command, `Passage:\n${b.text}\n\n${b.en || 'Read the text and answer in English.'}\n${ask}`, ans];
        if (b.kind === 'in') return [b.marks, b.command, `Passage:\n${b.text}\n\nTranslate the text into English.`, `Model answer: ${b.en} @@ TR`];
        if (b.kind === 'out') return [b.marks, b.command, `Translate into ${NAME}.\n${b.en}`, `Model answer: ${b.text} @@ TW`];
        if (b.kind === 'aloud') return [b.marks, b.command, `Passage:\n${b.text}\n\nSpeaking: read this text aloud first. Then play the recording and compare. ${b.en}`, `Check the ends of words, the vowels and any letters that are silent. Practise each hard word three times. @@ RA`, say(b.text)];
        if (b.kind === 'say') return [b.marks, b.command, `${b.en}${list}`, `${numbered(parts(b.text))}${level}`, '', spoken(b)];
        if (b.kind === 'write') return [b.marks, b.command, `${b.en}${list}`, `Model answer: ${b.text}${level}`, '', spoken(b)];
        if (b.kind === 'plain') return [b.marks, b.command, `${b.en}${list}`, ans];
        throw new Error(`${key}: unknown kind ${b.kind}`);
      });
    };
    // The same blocks can be ordinary written questions: marks | question | model; points | how to mark.
    const written = name => blocks(name).map(c => {
      if (c[4]) throw new Error(`${key} ${name}: no recordings in written questions`);
      const [body, lv] = c[3].replace(/^Model answer: /, '').split(' @@ ');
      const lines = body.split('\n').map(x => x.replace(/^\d+\. /, '').replace(/ \(1\)$/, ''));
      return [Number(c[0]), c[2], lv && lines.length === 1 ? body : lines.join('; '), lv || '1 mark for each correct point.'];
    });
    const practice = [...blocks('practice'), ...(E.dictations ? chunk(tr.slice(0, 4 * Number(E.dictations.rows[0])), 4).map((x, i) => dictation(x.map(c => c[1]), i % 2 ? 'Higher' : 'Foundation', i + 1)) : [])];
    return { green: both('green').map(ready), amber: both('amber').map(ready), red: both('red').map(ready), 'w-green': written('w-green'), 'w-amber': written('w-amber'), 'w-red': written('w-red'), practice: practice.map(withAudio), cards: [...both('rules'), ...tr.map(c => [`Say in ${NAME}: ${c[0]}`, c[1]])] };
  }

  function plainNotes(key) {
    const G = key[0] === 'G';
    let t = fs.readFileSync(path.join(__dirname, G ? lang : 'exam', 'notes', `${key}.md`), 'utf8');
    // "fr| text" lines are kept for that language only.
    t = t.split('\n').filter(l => !/^(fr|es|de)\| /.test(l) || l.startsWith(`${lang}| `)).map(l => l.replace(/^(fr|es|de)\| /, '')).join('\n');
    return boardText(t).replace(/^@say (.*)$/gm, (m, x) => listen(x, 'Hear it'));
  }

  const info = {};
  Object.entries(topics).forEach(([id, [key, name]]) => { info[id] = { key, name, theme: /^S/.test(key) }; });
  return {
    subject: NAME, board, level: 'gcse', levelName: 'GCSE', code, colours, levels, practiceCount: 20, cardCount: 48,
    topics: Object.fromEntries(Object.entries(info).map(([id, t]) => [id, t.name])),
    source: id => {
      const { key, theme: t } = info[id];
      if (t) return theme(key).src;
      return key[0] === 'G' ? grammar(key) : exam(key);
    },
    noteSource: id => (info[id].theme ? themeNotes(info[id].key) : plainNotes(info[id].key)),
    paper: id => ({ E1: AQA ? 'Paper 1, Listening' : 'Paper 2, Listening', E2: AQA ? 'Paper 2, Speaking' : 'Paper 1, Speaking', E3: 'Paper 3, Reading', E4: 'Paper 4, Writing' }[info[id].key] || 'used in all four papers: listening, speaking, reading and writing'),
    done: () => {
      const file = path.join(__dirname, `clips-${lang}.json`);
      const old = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
      fs.writeFileSync(file, `${JSON.stringify({ ...old, ...clips }, null, 1)}\n`);
      const missing = Object.keys(clips).filter(c => !fs.existsSync(path.join(__dirname, '..', '..', '..', 'audio', lang, `${c}.mp3`)));
      console.log(`${Object.keys(clips).length} recordings, ${missing.length} still to make`);
    },
  };
};
