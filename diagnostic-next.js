/* ═══════════════════════════════════════════════════════════════════
   DIAGNOSTIC NEXT — what a diagnostic page offers besides a score.

   1. A wrong multiple-choice answer shows the passage of that topic's
      own notes that covers it, when one clearly does, and always links
      to the notes.
   2. The result links to the notes, practice and a retest, so the
      student leaves with a next step.

   Loaded by every diagnostics/*-diagnostic.html. The page calls
   DIAG_NEXT.wrongAnswer() from confirmMCQ and DIAG_NEXT.result() from
   renderResult. Nothing here can stop a quiz: every failure is swallowed
   and the student just does not see the extra help.
═══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  /**
   * Question text on its way into the page. The banks use <em>, <strong>,
   * <sub>, <sup> and <br> for formatting; any other "<" is part of the
   * question (−5 < x < −2, a BNF rule <digit>), and left alone the browser
   * reads it as a tag and hides everything after it. Symbols typed out on a
   * keyboard (cm^2, 3 x 10^5, ->) are then shown properly, see pretty-text.js.
   */
  root.qText = function (text) {
    const safe = String(text ?? '').replace(/<(?!\/?(?:em|strong|sub|sup|br)\s*\/?>)/gi, '&lt;');
    try {
      return root.prettyText ? root.prettyText(safe, root.location.pathname.split('/').pop()) : safe;
    } catch (e) { return safe; }
  };

  const STOP = new Set(('a an the of to in on for and or is are was were be been being by with as at from that this these those it its '
    + 'which what when where who why how does do did not no than then there their they them can could will would should may might must has have had '
    + 'if into over under between about each both more most less least one two following best describes statement correct true false called '
    + 'example used use using because only also any all some such other').split(' '));

  function tokens(text) {
    return (String(text).toLowerCase().match(/[a-z][a-z0-9]{2,}|\d+(?:\.\d+)?/g) || [])
      .filter(w => !STOP.has(w))
      .map(w => w.length > 4 ? w.replace(/(ations?|ings?|ised|ized|ises|izes|ies|ed|es|s|ly)$/, '') : w.replace(/s$/, ''));
  }

  /**
   * The block of notes that best covers a question and its right answer.
   * Returns its index, or -1 when nothing is a clear enough match: a wrong
   * extract is worse than none.
   */
  function bestBlock(question, answer, blocks) {
    const bags = blocks.map(b => new Set(tokens(b)));
    const seen = new Map();
    bags.forEach(bag => bag.forEach(w => seen.set(w, (seen.get(w) || 0) + 1)));
    const idf = w => Math.log(1 + blocks.length / (seen.get(w) || 0.5));
    const ans = new Set(tokens(answer));
    const que = new Set(tokens(question).filter(w => !ans.has(w)));
    if (ans.size + que.size < 3) return -1;
    // "Which is NOT…": the right answer is the one the notes leave out.
    if (/\b(NOT|EXCEPT|FALSE|INCORRECT|LEAST)\b/.test(question)) return -1;
    // A calculation: the notes may share its numbers but not its working.
    if (![...ans].some(w => /[a-z]/.test(w))) return -1;
    const total = set => [...set].reduce((n, w) => n + idf(w), 0);
    const ansTotal = total(ans), queTotal = total(que) || 1;

    let best = -1, bestScore = 0;
    bags.forEach((bag, i) => {
      const hit = set => total(new Set([...set].filter(w => bag.has(w))));
      const a = hit(ans) / ansTotal, q = hit(que) / queTotal;
      // Both the answer and the subject of the question have to be there,
      // and a short answer says little on its own ("Bus", "23").
      if (a < 0.5 || q < (ans.size < 3 ? 0.4 : 0.2) || a + q < 0.95) return;
      const score = a + q - bag.size / 400;
      if (score > bestScore) { bestScore = score; best = i; }
    });
    return best;
  }

  // "Describe the four stages of…": a checklist line says what to know and
  // explains nothing.
  const CHECKLIST = /^\W*(describe|explain|state|calculate|interpret|recall|define|evaluate|compare|discuss|identify|outline|analyse|assess|know|understand|be able to|use|apply|draw|sketch|list|name|give|solve|find|write|recognise|suggest)\b(?! (of|is|are|was|means)\b)/i;

  // Paragraph-sized pieces of a notes page, in order.
  function notesBlocks(doc) {
    const out = [];
    doc.querySelectorAll('p, li, tr, .def-box, .key-box').forEach(el => {
      if (el.closest('script, style, svg, nav, footer') || el.querySelector('p, li, tr, h2, h3, th')) return;
      const text = (el.tagName === 'TR'
        ? [...el.children].map(c => c.textContent.trim().replace(/\.$/, '')).filter(Boolean).join(' — ')
        : el.textContent).replace(/\s+/g, ' ').trim();
      if (text.length >= 40 && text.length <= 700 && !CHECKLIST.test(text)) out.push(text);
    });
    return out;
  }

  const strip = html => {
    const d = new DOMParser().parseFromString(String(html), 'text/html');
    return d.body.textContent || '';
  };
  const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const topicId = () => new URLSearchParams(location.search).get('topic') || '';

  // This page's notes: diagnostics/x-diagnostic → subject-notes/x-notes.
  // Clean URLs drop ".html", so the name is rebuilt rather than reused.
  function notesPage() {
    const name = location.pathname.split('/').pop().replace(/\.html$/, '');
    return `../subject-notes/${name.replace(/-diagnostic$/, '-notes')}.html`;
  }
  const notesUrl = () => `${notesPage()}?topic=${encodeURIComponent(topicId())}`;

  // The notes for this topic, fetched once, on the first wrong answer.
  let blocksPromise = null;
  function loadBlocks() {
    blocksPromise = blocksPromise || (async () => {
      const read = async url => {
        const r = await fetch(url);
        if (!r.ok) throw new Error(`${url}: ${r.status}`);
        return new DOMParser().parseFromString(await r.text(), 'text/html');
      };
      const list = await read(notesPage());
      const btn = list.getElementById(`topicBtn-${topicId()}`);
      const path = (btn?.getAttribute('onclick') || '').match(/'(\.\.\/notes-[^']+\.html)'\s*\)/);
      return path ? notesBlocks(await read(path[1])) : [];
    })().catch(() => []);
    return blocksPromise;
  }

  // Some banks give the right option as a letter.
  const answerIndex = q => typeof q.answer === 'string' ? q.answer.charCodeAt(0) - 65 : q.answer;

  async function wrongAnswer(q) {
    try {
      const bar = document.getElementById('feedbackBar');
      if (!bar) return;
      const box = document.createElement('div');
      box.style.cssText = 'margin-top:10px;padding-top:10px;border-top:1px solid var(--red-border);font-size:14px;font-weight:400;line-height:1.6;color:var(--text);';
      const link = `<a href="${esc(notesUrl())}" target="_blank" rel="noopener" style="color:var(--accent-dark, #1D4ED8);font-weight:600;">Read this topic's notes →</a>`;
      box.innerHTML = link;
      bar.appendChild(box);

      // A question with its own explanation does not need an extract as well.
      if (q.explanation) return;
      const blocks = await loadBlocks();
      const i = bestBlock(strip(q.q || ''), strip(q.options[answerIndex(q)]), blocks);
      if (i < 0 || !box.isConnected) return;
      box.innerHTML = `<div style="font-weight:600;margin-bottom:4px;">From the notes</div>${esc(blocks[i])}<div style="margin-top:8px;">${link}</div>`;
      if (typeof renderMathInElement === 'function') {
        renderMathInElement(box, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false });
      }
    } catch (e) { console.warn('diagnostic-next: no extract', e); }
  }

  function result(key, rag) {
    try {
      const actions = document.getElementById('resultActions');
      if (!actions || !topicId()) return;
      const cut = key.indexOf('_');
      const practice = `../practice.html?subject=${encodeURIComponent(key.slice(0, cut))}`
        + `&board=${encodeURIComponent(key.slice(cut + 1))}&topic=${encodeURIComponent(topicId())}`;
      const text = {
        red: 'What to do next: read the notes, practise a few exam questions, then retake this diagnostic.',
        amber: 'What to do next: practise the exam questions, check the notes for anything you missed, then retake this diagnostic.',
        green: 'What to do next: try the exam questions to keep it green, or pick another topic.',
      }[rag];
      const first = rag === 'red' ? 'btn-primary' : 'btn-outline';
      const second = rag === 'red' ? 'btn-outline' : 'btn-primary';
      const back = actions.querySelector('a.btn-primary');
      if (back) back.className = 'btn-outline';
      if (text) actions.insertAdjacentHTML('beforebegin', `<p class="result-desc" style="margin-bottom:16px;">${text}</p>`);
      actions.style.flexWrap = 'wrap';
      actions.insertAdjacentHTML('afterbegin',
        `<a class="${first}" href="${esc(notesUrl())}">Read the notes</a><a class="${second}" href="${esc(practice)}">Practise this topic</a>`);
    } catch (e) { console.warn('diagnostic-next: no next step', e); }
  }

  root.DIAG_NEXT = { wrongAnswer, result, bestBlock, notesBlocks };
})(typeof window !== 'undefined' ? window : globalThis);
