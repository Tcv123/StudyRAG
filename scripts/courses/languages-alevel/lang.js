/* A-level French, German and Spanish for AQA and Edexcel, from one source for each language.
 *
 * <lang>/<KEY>.txt + <lang>/notes/<KEY>.md. The kind of topic decides the sections:
 *
 * kind 'theme' (society, politics, culture)
 *   ## vocab    6 groups of 6: "> group" then "word | English"
 *   ## know     10 rows, facts in English: "question | right | wrong | wrong | wrong"   ## know2  4 harder ones
 *   ## L1 L2 R1 R2   first line = the text (L = recording, R = reading), then 4 "? question | right | wrong x3"
 *                    and 5 "* question | answer", all in the language
 *   ## sum      2 rows, for L2 and R2: "point to cover; point; point | model; model; model" (in the language)
 *   ## red      10 rows         ## in  "text ~~ English"      ## out  2 rows "English ~~ text"
 *   ## sent     16 rows "English | sentence"                   ## facts  8 rows "question | point; point" in the language
 *   ## card     2 rows "title | text | question ~ question ~ question | model answer to the last question"
 *   ## ask      4 rows "question | English | model answer"     ## research  1 row "research question | idea; idea; idea"
 * kind 'grammar'
 *   ## green amber red   ## rules (20)  ## tr (28 "English | sentence")  ## forms (35)  ## fix (15 "wrong | right")
 *   ## change (2 sets of 5 after "= instruction")  ## explain (4)  ## long (2)  ## in (2)  ## write (2)
 * kind 'work' (set texts and films)
 *   ## green amber red   ## vocab (16)  ## short (8 "question | points")  ## quick (12 "question | points")
 *   ## essays (8 "title in the language | English | plan point; plan point")   ## para (4 "task | model paragraph")
 * kind 'skill' (skills/<KEY>.txt, shared by the three languages)
 *   ## green amber red cards   ## w-green w-amber w-red "marks | question | points"
 *   ## practice "marks | command | question | points"
 *
 * A row or notes line that starts [fr], [es] or [de] is for that language only, [A] or [E] for AQA or Edexcel only.
 * {A||B} means A for AQA and B for Edexcel, {NAME} is the language. "@say text" on its own line in notes is a recording.
 * Every recording is our own script read by a computer voice (scripts/make-audio.py). */
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const NAMES = { fr: 'French', es: 'Spanish', de: 'German' };
const WORDS = {
  fr: { listen: 'Écoutez l’enregistrement.', answer: 'Répondez aux questions en français.', sum: 'Écrivez un résumé en français, avec vos propres mots.', max: 'Écrivez 90 mots au maximum, en phrases complètes.', short: 'Des phrases courtes suffisent.', points: 'Mentionnez les points suivants :' },
  es: { listen: 'Escucha la grabación.', answer: 'Contesta a las preguntas en español.', sum: 'Escribe un resumen en español, con tus propias palabras.', max: 'Escribe 90 palabras como máximo, en frases completas.', short: 'Bastan frases cortas.', points: 'Menciona los puntos siguientes:' },
  de: { listen: 'Hören Sie die Aufnahme.', answer: 'Beantworten Sie die Fragen auf Deutsch.', sum: 'Schreiben Sie eine Zusammenfassung auf Deutsch, mit Ihren eigenen Worten.', max: 'Schreiben Sie höchstens 90 Wörter, in ganzen Sätzen.', short: 'Kurze Sätze genügen.', points: 'Erwähnen Sie die folgenden Punkte:' },
};

module.exports = function language({ lang, board, code, topics, colours }) {
  const NAME = NAMES[lang], AQA = board === 'AQA', W = WORDS[lang];
  const LANGS = Object.keys(NAMES);
  const clips = {};
  const say = (text, kind = 'text') => {
    const id = crypto.createHash('sha1').update(`${kind}|${text}`).digest('hex').slice(0, 12);
    clips[id] = { kind, text };
    return `audio/${lang}/${id}.mp3`;
  };
  const boardText = t => t.replace(/\{([^{}]*?)\|\|([^{}]*?)\}/g, (m, x, y) => (AQA ? x : y)).replace(/\{NAME\}/g, NAME);
  const mine = l => { const m = l.match(/^\[(fr|es|de|A|E)\] ?/); return !m || m[1] === lang || m[1] === (AQA ? 'A' : 'E'); };
  const strip = l => boardText(l.replace(/^\[(fr|es|de|A|E)\] ?/, ''));
  const home = kind => path.join(__dirname, kind === 'skill' ? 'skills' : lang);

  function parse(file) {
    const out = {};
    let s = null;
    fs.readFileSync(file, 'utf8').split('\n').forEach((line, n) => {
      if (!line.trim() || line.startsWith('# ') || !mine(line)) return;
      if (line.startsWith('## ')) { s = out[line.slice(3).trim()] = []; s.at = `${lang}/${path.basename(file)}:${n + 1}`; return; }
      s.push(Object.assign([strip(line.trim())], { at: `${lang}/${path.basename(file)}:${n + 1}` }));
    });
    return out;
  }
  const T = (F, name, n) => {
    if (!F[name] || (n && F[name].length !== n)) throw new Error(`${(F[name] || {}).at || Object.values(F)[0].at} ## ${name}: want ${n} rows, got ${(F[name] || []).length}`);
    return F[name];
  };
  const cells = (F, name, n, size, by = ' | ') => T(F, name, n).map(r => {
    const c = r[0].split(by).map(x => x.trim());
    if (size && c.length !== size) throw new Error(`${r.at}: want ${size} parts, got ${c.length}: ${r[0].slice(0, 80)}`);
    c.at = r.at;
    return c;
  });
  const chunk = (list, n) => list.reduce((o, x, i) => { if (i % n === 0) o.push([]); o[o.length - 1].push(x); return o; }, []);
  const numbered = list => list.map((x, i) => `${i + 1}. ${x}`).join('\n');
  const scored = list => list.map((x, i) => `${i + 1}. ${x} (1)`).join('\n');

  const M = AQA ? { tr: 10, sum: 12, card: 25, essay: 40, ask: 10, words: 'about 300 words' } : { tr: 20, sum: 6, card: 30, essay: 50, ask: 12, words: '300 to 350 words' };
  const levels = {
    TIN: `Level guide. The examiner splits the passage into small sections and gives credit for each one that is right. Every part must be there, and it must sound like natural English.\nTop: nothing is missing and the tenses and small words are exact.\nMiddle: the main message is clear, with a few gaps or mistakes.\nLow: only parts of the message are right.`,
    TOUT: `Level guide. The passage is marked in small sections, and each one must be right to get credit. Verb endings, agreements and genders all count.\nTop: almost every section is accurate.\nMiddle: about half of the sections are accurate.\nLow: single words or short phrases are right.`,
    SUM: AQA ? 'Level guide. 7 marks are for the facts asked for in the bullet points and 5 marks are for the quality of your language. Copying whole phrases earns no language marks. Marking stops soon after 90 words.' : 'Level guide. Each point earns marks for the right fact. Short phrases are enough, but use your own words where you can.',
    CARD: AQA
      ? 'Level guide. 5 marks are for developing ideas without help, 5 for understanding the card, 10 for language and 5 for knowledge of the society where the language is spoken. You must ask the examiner two questions as well.\nTop: quick, detailed answers with precise facts and few mistakes.\nMiddle: relevant answers with some facts and mostly correct language.\nLow: short answers that repeat the card.'
      : 'Level guide. 12 marks are for knowledge of the society where the language is spoken, 12 for accuracy and range of language and 6 for how well you keep the discussion going.\nTop: ideas are explained, backed with precise facts and argued in varied language.\nMiddle: relevant ideas with some facts and mostly correct language.\nLow: general opinions with few facts.',
    ASK: `Level guide.\nTop: a developed answer with a precise fact from a ${NAME}-speaking country, a clear opinion and varied, accurate language.\nMiddle: a relevant answer with a reason or an example.\nLow: a short, general answer.`,
    ESSAY: AQA
      ? 'Level guide. 20 marks are for language and 20 for critical response.\nTop: a clear argument that answers the exact question, precise evidence from the work and a wide range of accurate language.\nMiddle: relevant points with some evidence and mostly accurate language.\nLow: mostly retells the story, or language often blocks the meaning.'
      : 'Level guide. 20 marks are for critical and analytical response, 20 for range of grammar and vocabulary and 10 for accuracy.\nTop: a clear argument that answers the exact question, precise evidence from the work and varied language with few mistakes.\nMiddle: relevant points with some evidence and some variety of language.\nLow: mostly retells the story in simple language.',
    PARA: 'Level guide.\nTop: a clear point, exact evidence from the work, analysis of how it creates its effect and a link back to the question.\nMiddle: a point with evidence, but the analysis is short.\nLow: tells the story without making a point.',
    PLAN: 'Level guide.\nTop: a precise question, a clear line of argument and facts from reliable sources.\nMiddle: a relevant question with some useful facts.\nLow: a general topic with no clear question.',
    GW: `Level guide.\nTop: the task is complete and the grammar from this topic is used correctly almost every time.\nMiddle: the message is clear and the grammar is right about half of the time.\nLow: a few correct words or phrases.`,
  };

  /* ---------- society, politics and culture ---------- */
  function theme(F) {
    const groups = [];
    T(F, 'vocab').forEach(r => { if (r[0].startsWith('> ')) groups.push({ name: r[0].slice(2), rows: [] }); else { const c = r[0].split(' | '); if (c.length !== 2) throw new Error(`${r.at}: ${r[0]}`); groups[groups.length - 1].rows.push(c); } });
    if (groups.length !== 6 || groups.some(g => g.rows.length !== 6)) throw new Error(`${F.vocab.at}: vocab must be 6 groups of 6, got ${groups.map(g => g.rows.length)}`);
    const text = k => T(F, k)[0][0];
    const starts = (k, mark, n, size) => { const rows = T(F, k).filter(r => r[0].startsWith(`${mark} `)).map(r => Object.assign(r[0].slice(2).split(' | '), { at: r.at })); if (rows.length !== n || rows.some(r => r.length !== size)) throw new Error(`${F[k].at} ${k}: want ${n} "${mark}" rows of ${size}, got ${rows.map(r => r.length)}`); return rows; };
    const hear = k => k[0] === 'L';
    const mcq = k => starts(k, '?', 4, 5).map(c => { if (hear(k)) { c[0] = `${W.listen} ${c[0]}`; c.audio = say(text(k)); } else c[0] = `Passage:\n${text(k)}\n\n${c[0]}`; return c; });
    const vocab = groups.flatMap((g, gi) => (gi < 4 ? [0, 3] : [1]).map((k, n) => {
      const other = [1, 2, 3].map(d => g.rows[(k + d) % 6]), into = (gi + n) % 2;
      return Object.assign(into ? [`What is the ${NAME} for “${g.rows[k][1]}”?`, g.rows[k][0], ...other.map(o => o[0])] : [`What does “${g.rows[k][0]}” mean?`, g.rows[k][1], ...other.map(o => o[1])], { at: `${F.vocab.at} ${g.name}` });
    }));
    const mix = (...lists) => { const out = []; for (let i = 0; lists.some(l => i < l.length); i++) lists.forEach(l => l[i] && out.push(l[i])); return out; };
    const sent = cells(F, 'sent', 16, 2), facts = cells(F, 'facts', 8, 2), cards = cells(F, 'card', 2, 4), ask = cells(F, 'ask', 4, 3);
    const inn = cells(F, 'in', 1, 2, ' ~~ ')[0], out = cells(F, 'out', 2, 2, ' ~~ '), sum = cells(F, 'sum', 2, 2), research = cells(F, 'research', 1, 2)[0];
    const talk = c => `${AQA ? 'Speaking: discussion of a card.' : 'Speaking: discussion of a statement.'} Prepare for five minutes, then say your answers aloud before you write them in ${NAME}.\n\n${c[0]}\n“${c[1]}”\n\n${numbered(c[2].split(' ~ '))}`;
    const P = [];
    const add = (marks, command, q, ms, audio, modelAudio) => P.push(Object.assign([String(marks), command, q, ms], { ...(audio && { audio }), ...(modelAudio && { modelAudio }), at: `${F.vocab.at} ${command}` }));
    ['L1', 'R1', 'L2', 'R2'].forEach(k => {
      const o = starts(k, '*', 5, 2), qs = `${W.answer}\n${numbered(o.map(c => c[0]))}`;
      if (hear(k)) add(5, 'Listen', `${W.listen} ${qs}`, `${scored(o.map(c => c[1]))}\nNote: what you heard was: ${text(k)}`, say(text(k)));
      else add(5, 'Read', `Passage:\n${text(k)}\n\n${qs}`, scored(o.map(c => c[1])));
    });
    ['L2', 'R2'].forEach((k, i) => {
      const [points, model] = sum[i], task = `${W.sum} ${AQA ? W.max : W.short} ${W.points}\n${points.split('; ').map(p => `• ${p}`).join('\n')}`;
      if (hear(k)) add(M.sum, 'Summarise', `${W.listen} ${task}`, `${model} @@ SUM`, say(text(k)));
      else add(M.sum, 'Summarise', `Passage:\n${text(k)}\n\n${task}`, `${model} @@ SUM`);
    });
    add(M.tr, 'Translate into English', `Passage:\n${inn[0]}\n\nTranslate the passage into English.`, `Model answer: ${inn[1]} @@ TIN`);
    add(M.tr, `Translate into ${NAME}`, `Translate the passage into ${NAME}.\n${out[0][0]}`, `Model answer: ${out[0][1]} @@ TOUT`);
    add(M.card, AQA ? 'Discuss a card' : 'Discuss a statement', talk(cards[0]), `Model answer to the last question: ${cards[0][3]} @@ CARD`, '', say(cards[0][3]));
    ask.forEach(a => add(M.ask, 'Speaking', `Speaking question: “${a[0]}”\n(${a[1]})\nSay your answer aloud, then write it in ${NAME}. Give an opinion, a reason and a fact.`, `Model answer: ${a[2]} @@ ASK`, '', say(a[2])));
    facts.slice(4).forEach(f => add(f[1].split('; ').length, 'Give facts', f[0], f[1]));
    chunk(sent.slice(8), 4).forEach(s => add(8, `Translate into ${NAME}`, `Translate these sentences into ${NAME}.\n${numbered(s.map(c => c[0]))}`, s.map((c, i) => `${i + 1}. ${c[1]} (2)`).join('\n')));
    chunk(groups.flatMap(g => g.rows.slice(4, 5)), 6).forEach(g => add(6, 'Key words', `Write the ${NAME} for each word or phrase.\n${numbered(g.map(c => c[1]))}`, scored(g.map(c => c[0]))));
    add(10, 'Plan your research', `Independent research project. Plan a two-minute presentation on this question: “${research[0]}”\nWrite your line of argument and at least three facts that you would check in ${NAME} sources.`, `${research[1]} @@ PLAN`);
    return {
      groups, sent, ask, inn, cards2: cards,
      src: {
        green: mix(vocab, cells(F, 'know', 10, 5)), amber: [...mcq('L1'), ...mcq('R1'), ...cells(F, 'know2', 4, 5), ...mcq('L2'), ...mcq('R2')], red: cells(F, 'red', 10, 5),
        'w-green': chunk(sent.slice(0, 8), 2).map(s => [4, `Translate these sentences into ${NAME}.\na) ${s[0][0]}\nb) ${s[1][0]}`, `a) ${s[0][1]}; b) ${s[1][1]}`, '2 marks for each sentence: 1 for the meaning and 1 for correct words and grammar.']),
        'w-amber': facts.slice(0, 4).map(f => [f[1].split('; ').length, f[0], f[1], '1 mark for each correct point. Full sentences are good practice for the speaking exam.']),
        'w-red': [[M.tr, `Translate the passage into ${NAME}.\n${out[1][0]}`, out[1][1], 'TOUT'], [M.card, talk(cards[1]), cards[1][3], 'CARD']],
        practice: P, cards: [...groups.flatMap(g => g.rows), ...sent.map(c => [`Say in ${NAME}: ${c[0]}`, c[1]])],
      },
    };
  }

  /* ---------- grammar ---------- */
  function grammar(F) {
    const tr = cells(F, 'tr', 28, 2), change = [];
    T(F, 'change').forEach(r => { if (r[0].startsWith('= ')) change.push({ how: r[0].slice(2), rows: [] }); else change[change.length - 1].rows.push(r[0].split(' | ')); });
    if (change.length !== 2 || change.some(c => c.rows.length !== 5 || c.rows.some(r => r.length !== 2))) throw new Error(`${F.change.at}: want 2 sets of 5`);
    const five = (list, command, q) => [String(list.length), command, `${q}\n${numbered(list.map(c => c[0]))}`, scored(list.map(c => c[1]))];
    return {
      green: cells(F, 'green', 20, 5), amber: cells(F, 'amber', 20, 5), red: cells(F, 'red', 10, 5),
      'w-green': chunk(tr.slice(0, 8), 2).map(s => [4, `Translate these sentences into ${NAME}.\na) ${s[0][0]}\nb) ${s[1][0]}`, `a) ${s[0][1]}; b) ${s[1][1]}`, '2 marks for each sentence: 1 for the meaning and 1 for correct words and grammar.']),
      'w-amber': cells(F, 'explain', 4).map(c => [4, c[0], c.slice(1).join('; '), `1 mark for each correct point. Give a ${NAME} example to show what you mean.`]),
      'w-red': cells(F, 'long', 2, 2).map(c => [M.tr, `Translate the passage into ${NAME}.\n${c[0]}`, c[1], 'TOUT']),
      practice: [
        ...chunk(cells(F, 'forms', 35, 2), 5).map(x => five(x, 'Fill the gaps', 'Write the missing word or words. Use the clue in brackets.')),
        ...chunk(cells(F, 'fix', 15, 2), 5).map(x => five(x, 'Correct the mistakes', 'There is one grammar mistake in each sentence. Write the correct sentence.')),
        ...change.map(x => five(x.rows, 'Change the sentences', x.how)),
        ...chunk(tr.slice(8), 5).map(x => five(x, `Translate into ${NAME}`, `Translate these sentences into ${NAME}.`)),
        ...cells(F, 'in', 2, 2).map(c => [String(M.tr), 'Translate into English', `Passage:\n${c[0]}\n\nTranslate the passage into English.`, `Model answer: ${c[1]} @@ TIN`]),
        ...cells(F, 'write', 2, 2).map(c => ['10', 'Write', `Write in ${NAME}. ${c[0]}`, `Model answer: ${c[1]} @@ GW`]),
      ],
      cards: [...cells(F, 'rules', 20, 2), ...tr.map(c => [`Say in ${NAME}: ${c[0]}`, c[1]])],
    };
  }

  /* ---------- set texts and films ---------- */
  function work(F) {
    const essays = cells(F, 'essays', 8, 3), short = cells(F, 'short', 8, 2), quick = cells(F, 'quick', 12, 2);
    const title = e => `${e[0]}\n(${e[1]})\n\nWrite ${M.words} in ${NAME}. You cannot use the work or a dictionary in the exam.`;
    const n = p => p.split('; ').length;
    return {
      green: cells(F, 'green', 20, 5), amber: cells(F, 'amber', 20, 5), red: cells(F, 'red', 10, 5),
      'w-green': short.slice(0, 4).map(c => [n(c[1]), c[0], c[1], '1 mark for each correct point.']),
      'w-amber': short.slice(4).map(c => [n(c[1]), c[0], c[1], '1 mark for each point with evidence from the work.']),
      'w-red': essays.slice(0, 2).map(e => [M.essay, title(e), e[2], 'ESSAY']),
      practice: [
        ...quick.slice(0, 6).map(c => [String(n(c[1])), 'Explain', c[0], c[1]]),
        ...essays.slice(2, 5).map(e => [String(M.essay), 'Essay', title(e), `${e[2]} @@ ESSAY`]),
        ...cells(F, 'para', 4, 2).map(c => ['10', 'Write a paragraph', `Write one analytical paragraph in ${NAME}. ${c[0]}`, `Model answer: ${c[1]} @@ PARA`]),
        ...quick.slice(6).map(c => [String(n(c[1])), 'Explain', c[0], c[1]]),
        ...essays.slice(5).map(e => [String(M.essay), 'Essay', title(e), `${e[2]} @@ ESSAY`]),
      ],
      cards: cells(F, 'vocab', 16, 2),
    };
  }
  const skill = F => ({
    green: cells(F, 'green', 0, 5), amber: cells(F, 'amber', 0, 5), red: cells(F, 'red', 0, 5),
    ...Object.fromEntries(['w-green', 'w-amber', 'w-red'].map(k => [k, cells(F, k, 0, 3).map(c => [c[0], c[1].replace(/\\n/g, '\n'), c[2], levels[c[2].split(' @@ ')[1]] ? c[2].split(' @@ ')[1] : '1 mark for each correct point.']).map(c => [c[0], c[1], c[2].split(' @@ ')[0], c[3]])])),
    practice: cells(F, 'practice', 0, 4).map(c => c.map(x => x.replace(/\\n/g, '\n'))), cards: cells(F, 'cards', 0, 2, ' ~~ '),
  });

  /* ---------- notes ---------- */
  const listen = (t, label, kind) => `@audio ${say(t, kind)} ${label}`;
  function noteSource(id) {
    const [key, , kind] = topics[id];
    let md = fs.readFileSync(path.join(home(kind), 'notes', `${key}.md`), 'utf8').split('\n').filter(mine).map(strip).join('\n').replace(/^@say (.*)$/gm, (m, x) => listen(x, 'Hear it'));
    const F = parse(path.join(home(kind), `${key}.txt`));
    if (kind === 'theme') {
      const { groups, sent, ask, inn } = theme(F);
      md += `\n${['## Key words', '', ...groups.flatMap(g => [`### ${g.name}`, `| ${NAME} | English |`, ...g.rows.map(([x, en]) => `| **${x}** | ${en} |`), '']),
        '## Sentences to learn', '', listen(sent.map(s => s[1]).join(' '), 'Hear the sentences'), '', `| ${NAME} | English |`, ...sent.map(([en, x]) => `| ${x} | ${en} |`), '',
        '## Read, listen and translate', '', listen(inn[0], 'Hear this text'), '', `> ${inn[0]}`, '', `**In English:** ${inn[1]}`, '',
        '## Speaking: questions and model answers', '', 'Answer aloud first, then compare. Notice the fact, the opinion and the link words in each model.', '',
        ...ask.flatMap(a => [`### ${a[0]}`, `*${a[1]}*`, '', listen(a[2], 'Hear the answer'), '', `= ${a[2]}`, ''])].join('\n')}`;
    }
    if (kind === 'grammar') {
      const tr = cells(F, 'tr', 28, 2), inn = cells(F, 'in', 2, 2)[0];
      md += `\n${['## Sentences that show the rules', '', 'Cover the first column and say each sentence before you look.', '', listen(tr.map(c => c[1]).join(' '), 'Hear the sentences'), '', `| ${NAME} | English |`, ...tr.map(([en, x]) => `| ${x} | ${en} |`), '',
        '## Read, listen and translate', '', listen(inn[0], 'Hear this text'), '', `> ${inn[0]}`, '', `**In English:** ${inn[1]}`, ''].join('\n')}`;
    }
    if (kind === 'work') md += `\n${['## Words for your essay', '', `| ${NAME} | English |`, ...cells(F, 'vocab', 16, 2).map(c => `| **${c[0]}** | ${c[1]} |`), '',
      '## Model paragraphs', '', ...cells(F, 'para', 4, 2).slice(0, 2).flatMap(c => [`**${c[0]}**`, '', `= ${c[1]}`, '']),
      '## Practice essay titles', '', ...cells(F, 'essays', 8, 3).map(e => `- ${e[0]} (${e[1]})`), '',
      `! {You write about 300 words for each work in Paper 2, and each essay is worth 40 marks.||You write 300 to 350 words for each work in Paper 2, and each essay is worth 50 marks.} Spend the first five minutes on a plan, and quote or describe one exact moment for every point.`].join('\n')}`;
    return `paper:\n${boardText(md)}`;
  }
  const make = { theme: F => theme(F).src, grammar, work, skill };
  return {
    subject: NAME, board, level: 'alevel', levelName: 'A-level', code, colours, levels, practiceCount: 20, cardCount: 45,
    topics: Object.fromEntries(Object.entries(topics).map(([id, t]) => [id, t[1]])),
    source: id => make[topics[id][2]](parse(path.join(home(topics[id][2]), `${topics[id][0]}.txt`))),
    noteSource,
    paper: id => topics[id][3],
    done: () => {
      // One list per board, so that building one board never drops the other's clips. A build of a few topics (TOPICS=) adds to it.
      const file = path.join(__dirname, `clips-${lang}-${board.toLowerCase()}.json`);
      const here = c => fs.existsSync(path.join(__dirname, '..', '..', '..', 'audio', lang, `${c}.mp3`));
      const old = process.env.TOPICS && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
      fs.writeFileSync(file, `${JSON.stringify({ ...old, ...clips }, null, 1)}\n`);
      console.log(`${Object.keys(clips).length} recordings, ${Object.keys(clips).filter(c => !here(c)).length} still to make`);
    },
  };
};
