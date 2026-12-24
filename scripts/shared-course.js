/**
 * One shared source for a subject that several exam boards offer. Used by scripts/courses/<subject>-shared/boards.js:
 *   module.exports = require('../../shared-course.js')(__dirname, { subject, level, levelName, colours, diagrams, subs, courses })
 * and each course's config.js is then  module.exports = require('../<subject>-shared/boards.js')('<letter>').
 *
 * courses[letter] = { board, boardKey, code, levels, call, rows, topics }
 *   topics:  { id: [unit, name, paper line, tile text] }   the tile text can come from subs[unit]
 *   rows:    { code: { marks, command, ask, note | level } }   ask(a, b, c) gets the parts of the question split by " ~ "
 *            card(text, points) can turn a row into a flashcard, [question, answer].
 *            marks: 'points' gives one mark for each point in the row.
 *            A code may end in a number (C3): that is the marks. level is a key of `levels`.
 *   call:    { X: 'words' }   what <<X>> becomes in the notes
 *
 * Source: <UNIT>.txt in the format of build-course.js, where written and practice rows are "CODE | question | points",
 * and notes/<UNIT>.md. A row, a notes line or a heading may start with [letters] (only those courses get it) or
 * [!letters] (every course but those). Tagged rows are used first, then the untagged ones until the section is full.
 * A heading that a course does not get takes its whole section with it. {ab=words} inside a line works the same way.
 */
const fs = require('fs');
const path = require('path');
const FULL = { green: 20, amber: 20, red: 10, 'w-green': 4, 'w-amber': 4, 'w-red': 2 };
const TAG = /^\[(!?)([a-z]+)\] ?/;

/** levels(['5 to 6', '3 to 4'], ['best', 'next']) gives the text of a levels mark scheme, in our own words. */
const levels = (bands, tops) => bands.map((b, i) => `Level ${bands.length - i} (${b}${i ? '' : ' marks'}): ${tops[i]}`).join('\n');

module.exports = (dir, S) => letter => {
  const C = S.courses[letter];
  const has = s => { const m = String(s).match(TAG); return !m || m[2].includes(letter) !== !!m[1]; };
  const own = s => { const m = String(s).match(TAG); return m && !m[1]; };
  const strip = s => s.replace(TAG, '');
  const inline = s => s.replace(/\{(!?)([a-z]+)=([^}]*)\}/g, (_, not, k, t) => (k.includes(letter) !== !!not ? t : ''));
  const source = (id, read) => {
    const out = {};
    for (const [section, rows] of Object.entries(read(path.join(dir, `${C.topics[id][0]}.txt`)))) {
      const mine = rows.filter(r => has(r[0]));
      const picked = mine.filter(r => own(r[0])).concat(mine.filter(r => !own(r[0]))).slice(0, FULL[section] || 999);
      out[section] = picked.map(r => Object.assign([strip(r[0]), ...r.slice(1)].map(inline), { at: r.at }));
    }
    // Definitions and one-point questions also make good flashcards, if no question asks the same thing.
    const asked = [...out.green, ...out.amber].map(r => r[0].toLowerCase()).join('\n');
    const auto = [...out['w-green'], ...out['w-amber'], ...out.practice].flatMap(r => {
      const card = (C.rows[r[0]] || {}).card;
      const c = card && card(r[1], r[2].split(/;\s+/));
      return c && !asked.includes(`"${r[1].replace(/^(an?|the) /, '').toLowerCase()}"`) ? [Object.assign(c, { at: r.at })] : [];
    });
    out.cards = (out.cards || []).concat(auto);
    return out;
  };
  const row = c => {
    const [code, text, points] = c;
    const num = (code.match(/\d+$/) || [])[0], R = C.rows[code] || C.rows[code.replace(/\d+$/, '')];
    if (c.length !== 3 || !R) throw new Error(`${c.at || ''} bad row: ${c.join(' | ')}`);
    const parts = text.split(' ~ ');
    if (R.ask.length > parts.length) throw new Error(`${c.at || ''} needs ${R.ask.length} parts: ${text}`);
    return { marks: String(num || (R.marks === 'points' ? points.split(/;\s+/).length : R.marks)), command: R.command, q: R.ask(...parts), points, note: R.note, level: R.level };
  };
  return {
    subject: S.subject, board: C.board, boardKey: C.boardKey || C.board, level: S.level, levelName: S.levelName, code: C.code,
    colours: S.colours, css: S.css, topics: Object.fromEntries(Object.entries(C.topics).map(([id, t]) => [id, t[1]])),
    subs: Object.fromEntries(Object.entries(C.topics).map(([id, t]) => [id, t[3] || S.subs[t[0]]])),
    practiceCount: S.practiceCount || 20, levels: C.levels, source, diagrams: S.diagrams || {}, passage: S.passage,
    paper: id => C.topics[id][2],
    written: c => { const r = row(c); return [r.marks, r.q, r.points, r.level || r.note]; },
    practice: c => { const r = row(c); return [r.marks, r.command, r.q, r.level ? `${r.points} @@ ${r.level}` : r.note ? `${r.points}; ${r.note}` : r.points]; },
    noteSource: id => {
      const drop = [];
      const kept = fs.readFileSync(path.join(dir, 'notes', `${C.topics[id][0]}.md`), 'utf8').split('\n').filter(l => {
        const h = l.match(/^(#+) (.*)$/);
        if (h) { const d = h[1].length; while (drop.length && drop[drop.length - 1] >= d) drop.pop(); if (!has(h[2])) drop.push(d); }
        return !drop.length && has(l);
      }).map(l => inline(strip(l).replace(/^(#+) (.*)$/, (_, a, b) => `${a} ${strip(b)}`)).replace(/<<(\w+)>>/g, (_, k) => {
        if (!C.call[k]) throw new Error(`${id}: no call.${k}`);
        return C.call[k];
      }));
      return `paper:\n${kept.join('\n')}`;
    },
  };
};
module.exports.levels = levels;
/** Flashcards from definition rows and from "one reason why ..." rows. */
const sentence = p => `${p.map(x => `${x[0].toUpperCase()}${x.slice(1)}`).join('. ').replace(/\.$/, '')}.`;
module.exports.cards = {
  define: (t, p) => [`What is meant by ${t}?`, sentence(p)],
  give: (t, p) => [`Give ${t}`, sentence(p)],
};
