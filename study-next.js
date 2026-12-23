/* ═══════════════════════════════════════════════════════════════════
   STUDY NEXT — which topic should this student open now?

   Pure logic plus the links between a topic's notes, practice and
   diagnostic. Dashboard.html draws the card. Needs topics-config.js
   (DIAG_TOPICS, TOPICS_VISIBLE) and level-config.js (levelLookup).

   ORDER
     1. red or amber, but practised well since the last test: retest it
     2. red
     3. never tested
     4. amber
     5. green, but not touched for GREEN_CHECK_DAYS: check it has stuck
   Inside each group the subject with the nearest exam comes first, then
   the order the specification lists its topics.

   A green topic is never changed to amber here. It only comes back as a
   suggestion; the colour changes when the student retakes the diagnostic.
═══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  const DAY = 86400000;
  const GREEN_CHECK_DAYS = 14;
  // The same 70% that practice.html calls "Great work!".
  const GOOD_PRACTICE_PCT = 70;

  function links(entry, subject, board, topicId) {
    const topic = encodeURIComponent(topicId);
    const base = `practice.html?subject=${encodeURIComponent(subject)}&board=${encodeURIComponent(board)}`;
    return {
      notes: `${entry.page.replace('diagnostics/', 'subject-notes/').replace('-diagnostic.html', '-notes.html')}?topic=${topic}`,
      practice: `${base}&topic=${topic}`,
      mixed: `${base}&mixed=1`,
      diagnostic: `${entry.page}?topic=${topic}`,
    };
  }

  // Whole days until the first exam still to come, or null.
  function daysToExam(rows, now) {
    const today = new Date(now); today.setHours(0, 0, 0, 0);
    let best = null;
    for (const r of rows || []) {
      const d = new Date(`${String(r.date).slice(0, 10)}T00:00:00`);
      if (isNaN(d) || d < today) continue;
      const days = Math.round((d - today) / DAY);
      if (best === null || days < best) best = days;
    }
    return best;
  }

  /**
   * @param {Array}    p.subjects    user_subjects rows
   * @param {Array}    p.topicRows   topic_progress rows
   * @param {Array}    p.attempts    practice_attempts rows (topic, pct, taken_at)
   * @param {Function} p.examRows    (subject, board) => exam date rows
   * @param {Function} p.isAvailable (subject) => false for a "coming soon" subject
   * @returns {Array} suggestions, best first
   */
  function suggest({ subjects, topicRows, attempts, examRows, isAvailable, now = Date.now() }) {
    const out = [];
    (subjects || []).forEach((s, subjectOrder) => {
      const entry = root.levelLookup(root.DIAG_TOPICS, `${s.subject}_${s.exam_board}`);
      if (!entry || (isAvailable && !isAvailable(s.subject))) return;
      const mine = r => r.subject === s.subject && r.exam_board === s.exam_board;
      const progress = new Map((topicRows || []).filter(mine).map(r => [String(r.topic), r]));
      const practice = (attempts || []).filter(mine);
      const examDays = daysToExam(examRows ? examRows(s.subject, s.exam_board) : [], now);
      const topics = root.TOPICS_VISIBLE(entry, s.options);
      const weakCount = topics.filter(t => ['red', 'amber'].includes(progress.get(String(t.id))?.rag_status)).length;

      topics.forEach((t, topicOrder) => {
        const row = progress.get(String(t.id));
        const tested = row ? new Date(row.updated_at).getTime() || 0 : 0;
        const since = practice.filter(a => String(a.topic) === String(t.id) && new Date(a.taken_at).getTime() > tested);
        const status = row ? row.rag_status : 'untested';

        let group, step;
        if (status === 'red' || status === 'amber') {
          if (since.some(a => a.pct >= GOOD_PRACTICE_PCT)) { group = 1; step = 'diagnostic'; }
          else { group = status === 'red' ? 2 : 4; step = since.length ? 'practice' : 'notes'; }
        } else if (status === 'green') {
          const touched = Math.max(tested, ...since.map(a => new Date(a.taken_at).getTime()));
          if (now - touched < GREEN_CHECK_DAYS * DAY) return;
          group = 5; step = 'diagnostic';
        } else { group = 3; step = 'diagnostic'; }

        out.push({
          subject: s.subject, board: s.exam_board, emoji: entry.emoji,
          topicId: t.id, code: t.code || t.id, name: t.name,
          status, group, step, examDays, weakCount,
          links: links(entry, s.subject, s.exam_board, t.id),
          _order: [group, examDays === null ? Infinity : examDays, subjectOrder, topicOrder],
        });
      });
    });
    out.sort((a, b) => {
      for (let i = 0; i < a._order.length; i++) {
        if (a._order[i] !== b._order[i]) return a._order[i] < b._order[i] ? -1 : 1;
      }
      return 0;
    });
    return out.map(({ _order, ...rest }) => rest);
  }

  function reason(s) {
    const why = {
      1: 'You practised this well. Retest it to move it up a colour.',
      2: 'This is a red topic.',
      3: 'You have not tested this topic yet.',
      4: 'This is an amber topic, so it is close to green.',
      5: `This is green, but you have not touched it for over ${GREEN_CHECK_DAYS} days. Check it has stuck.`,
    }[s.group];
    if (s.examDays === null) return why;
    const when = s.examDays === 0 ? 'is today' : s.examDays === 1 ? 'is tomorrow' : `is in ${s.examDays} days`;
    return `${why} Your next ${s.subject} exam ${when}.`;
  }

  root.STUDY_NEXT = { suggest, reason, daysToExam, GREEN_CHECK_DAYS, GOOD_PRACTICE_PCT };
})(typeof window !== 'undefined' ? window : globalThis);
