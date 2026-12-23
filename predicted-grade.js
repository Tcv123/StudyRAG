// predicted-grade.js
// Estimates a UK grade from topic RAG status + practice attempt history.
// Boundaries averaged from published AQA / Edexcel / OCR results 2022–2024.

(function () {

  // ── Grade boundaries ────────────────────────────────────────────────────────
  // Each band: the minimum mastery% needed to achieve that grade.
  // Derived from real boundary data: e.g. AQA A-level A* has sat around 78–83%
  // of total marks in recent series, so we use 80% as the threshold.

  const ALEVEL_BANDS = [
    { grade: 'A*', min: 0.80 },
    { grade: 'A',  min: 0.65 },
    { grade: 'B',  min: 0.52 },
    { grade: 'C',  min: 0.40 },
    { grade: 'D',  min: 0.29 },
    { grade: 'E',  min: 0.19 },
    { grade: 'U',  min: 0    },
  ];

  const AS_BANDS = [
    { grade: 'A',  min: 0.70 },
    { grade: 'B',  min: 0.57 },
    { grade: 'C',  min: 0.45 },
    { grade: 'D',  min: 0.33 },
    { grade: 'E',  min: 0.22 },
    { grade: 'U',  min: 0    },
  ];

  // GCSE boundaries are lower than many expect — a grade 4 (standard pass)
  // typically sits around 30–35% of total marks in most subjects.
  const GCSE_BANDS = [
    { grade: '9', min: 0.79 },
    { grade: '8', min: 0.70 },
    { grade: '7', min: 0.61 },
    { grade: '6', min: 0.51 },
    { grade: '5', min: 0.41 },
    { grade: '4', min: 0.31 },
    { grade: '3', min: 0.20 },
    { grade: '2', min: 0.12 },
    { grade: '1', min: 0.06 },
    { grade: 'U', min: 0    },
  ];

  // RAG → mastery weight: Green means well-known, Amber partial, Red poor.
  const RAG_WEIGHT = { green: 0.90, amber: 0.55, red: 0.20 };

  function bandsForLevel(level) {
    const l = String(level || '').toLowerCase();
    if (l === 'as') return AS_BANDS;   // AS has its own boundaries
    return window.levelSuffix(l || '') === 'alevel' ? ALEVEL_BANDS : GCSE_BANDS;
  }

  function gradeFromPct(pct, bands) {
    for (const b of bands) {
      if (pct >= b.min) return b.grade;
    }
    return 'U';
  }

  /**
   * Compute a predicted grade for one subject.
   *
   * @param {object} params
   * @param {string} params.level        — 'gcse' | 'as' | 'a-level'
   * @param {number} params.totalTopics  — total spec topics (from TOPIC_TOTAL)
   * @param {Array}  params.topicRows    — topic_progress rows for this subject/board
   * @param {Array}  params.practiceRows — practice_attempts rows for this subject/board (last 60 days)
   *
   * @returns {{
   *   grade: string,
   *   masteryPct: number,
   *   confidence: 'low'|'medium'|'high',
   *   ragScore: number,
   *   practiceScore: number|null
   * }}
   */
  function computePredictedGrade({ level, totalTopics, topicRows, practiceRows }) {
    const bands = bandsForLevel(level);
    const specTopics = Math.max(totalTopics || (topicRows || []).length, 1);

    // ── Signal 1: Diagnostic (RAG) result ─────────────────────────────────────
    // Average mastery across the topics the student has actually diagnosed.
    // We deliberately DON'T treat un-diagnosed topics as zero — the prediction
    // should reflect how they're doing on what they've been assessed on so far,
    // so an early diagnostic gives an encouraging grade rather than a scary "U".
    // How complete the picture is is conveyed by the confidence level instead.
    const tested = (topicRows || []).filter(t => RAG_WEIGHT[t.rag_status] !== undefined);
    let diagnosticScore = null;
    if (tested.length > 0) {
      const sum = tested.reduce((s, t) => s + RAG_WEIGHT[t.rag_status], 0);
      diagnosticScore = sum / tested.length;  // 0–1
    }

    // ── Signal 2: Practice question accuracy ──────────────────────────────────
    const attempts = (practiceRows || []).filter(r => (r.total_marks || 0) > 0);
    let practiceScore = null;
    if (attempts.length > 0) {
      const earned = attempts.reduce((s, r) => s + (r.earned       || 0), 0);
      const total  = attempts.reduce((s, r) => s + (r.total_marks  || 0), 0);
      if (total > 0) practiceScore = earned / total;
    }

    // No diagnostic and no practice → nothing to predict from yet.
    if (diagnosticScore === null && practiceScore === null) return null;

    // ── Blend the two signals ─────────────────────────────────────────────────
    // The diagnostic anchors the prediction; practice nudges it once there's
    // enough of it to be meaningful.
    let masteryPct;
    if (practiceScore === null)        masteryPct = diagnosticScore;
    else if (diagnosticScore === null) masteryPct = practiceScore;
    else if (attempts.length < 5)      masteryPct = diagnosticScore * 0.70 + practiceScore * 0.30;
    else                               masteryPct = diagnosticScore * 0.50 + practiceScore * 0.50;

    // ── Confidence level ──────────────────────────────────────────────────────
    // More diagnosed topics + more practice attempts → a firmer prediction.
    const testedFraction = tested.length / specTopics;
    let confidence;
    if (attempts.length >= 10 && testedFraction >= 0.5) {
      confidence = 'high';
    } else if (attempts.length >= 5 || testedFraction >= 0.25 || tested.length >= 4) {
      confidence = 'medium';
    } else {
      confidence = 'low';
    }

    return {
      grade:         gradeFromPct(masteryPct, bands),
      masteryPct:    Math.round(masteryPct * 100),
      confidence,
      ragScore:      diagnosticScore !== null ? Math.round(diagnosticScore * 100) : null,
      practiceScore: practiceScore   !== null ? Math.round(practiceScore   * 100) : null,
    };
  }

  // ── Shared inputs (Dashboard + Breakdown) ─────────────────────────────────
  // Both pages must predict from the SAME inputs or they show different grades
  // for one subject. These two helpers are the single definition:
  //   - level: profile.level, else cached_level, else 'gcse'
  //   - topics: only the student's visible topics (TOPICS_VISIBLE) and only
  //     the ones actually diagnosed; total = TOPICS_EXAMINED_TOTAL
  //   - practice: attempts from the last PRACTICE_WINDOW_DAYS days (rows
  //     need `taken_at`; rows without one are kept)
  const PRACTICE_WINDOW_DAYS = 60;

  function predictedGradeLevel(profileLevel) {
    let l = profileLevel;
    if (!l) { try { l = localStorage.getItem('cached_level'); } catch (e) {} }
    return String(l || 'gcse').toLowerCase();
  }

  /**
   * @param {object} p
   * @param {string} p.level         — from predictedGradeLevel()
   * @param {object} p.diagData      — DIAG_TOPICS entry for this subject/board
   * @param {*}      p.options       — user_subjects.options (route choices)
   * @param {Array}  p.topicRows     — topic_progress rows for this subject/board ({topic, rag_status})
   * @param {Array}  p.practiceRows  — practice_attempts rows for this subject/board ({earned, total_marks, taken_at})
   */
  function predictSubjectGrade({ level, diagData, options, topicRows, practiceRows }) {
    let rows = topicRows || [];
    let total = 0;
    if (diagData && typeof window.TOPICS_VISIBLE === 'function') {
      const visible = new Set(window.TOPICS_VISIBLE(diagData, options).map(t => t.id));
      rows = rows.filter(r => visible.has(r.topic));
      total = (typeof window.TOPICS_EXAMINED_TOTAL === 'function'
        ? window.TOPICS_EXAMINED_TOTAL(diagData, options) : 0) || visible.size;
    }
    const cutoff = Date.now() - PRACTICE_WINDOW_DAYS * 86400000;
    const practice = (practiceRows || []).filter(r => {
      if (!r.taken_at) return true;
      const t = new Date(r.taken_at).getTime();
      return !Number.isFinite(t) || t >= cutoff;
    });
    return computePredictedGrade({
      level,
      totalTopics: total || rows.length,
      topicRows: rows,
      practiceRows: practice,
    });
  }

  // ── Grade → display colour ────────────────────────────────────────────────
  const GRADE_COLOUR = {
    'A*': '#15803D', A: '#16A34A',
    '9': '#15803D', '8': '#16A34A', '7': '#22C55E',
    B: '#2563EB', C: '#2563EB',
    '6': '#2563EB', '5': '#2563EB',
    D: '#D97706', E: '#D97706',
    '4': '#D97706', '3': '#D97706',
    U: '#DC2626', '2': '#DC2626', '1': '#DC2626',
  };

  // These are tuned for a light page. In dark mode the same hues are too
  // dark to read on the navy surfaces, so swap in lighter ones. They stay
  // six-digit hex because callers append an alpha byte (e.g. col + '14').
  const DARK_SWAP = {
    '#15803D': '#4ADE80', '#16A34A': '#4ADE80', '#22C55E': '#86EFAC',
    '#2563EB': '#60A5FA', '#D97706': '#FBBF24', '#DC2626': '#F87171',
    '#6B7280': '#9CA3AF',
  };
  function forTheme(hex) {
    const dark = typeof window.isDarkMode === 'function' && window.isDarkMode();
    return dark ? (DARK_SWAP[hex] || hex) : hex;
  }

  function gradeColour(g) { return forTheme(GRADE_COLOUR[g] || '#6B7280'); }

  // ── Grade ordering, for predicted-vs-target comparison ────────────────────
  // Bands are listed best→worst, so a lower index is a better grade. We flip
  // that into a rank where a higher number is a better grade.
  function gradeRank(grade, level) {
    const bands = bandsForLevel(level);
    const idx = bands.findIndex(b => b.grade === grade);
    return idx === -1 ? -1 : (bands.length - 1 - idx);
  }

  // Describe a predicted grade relative to the student's target grade.
  // Returns { label, short, colour } or null when no comparison is possible.
  function targetStatus(prediction, target, level) {
    if (!target || target === 'none') return null;
    const pr = gradeRank(prediction.grade, level);
    const tr = gradeRank(target, level);
    if (pr < 0 || tr < 0) return null;
    const diff = pr - tr;
    if (diff >= 1)   return { label: '✓ Above target',          short: '✓ Above',    colour: forTheme('#15803D') };
    if (diff === 0)  return { label: '✓ On track',              short: '✓ On track', colour: forTheme('#16A34A') };
    if (diff === -1) return { label: '1 grade below target',    short: '1 below',    colour: forTheme('#D97706') };
    return             { label: `${-diff} grades below target`, short: `${-diff} below`, colour: forTheme('#DC2626') };
  }

  // ── Predicted-grade badge ─────────────────────────────────────────────────
  // Shared renderer so the dashboard and breakdown stay visually identical.
  //   opts.level   — 'gcse' | 'as' | 'a-level' (for target comparison)
  //   opts.target  — the student's target grade, optional
  //   opts.compact — true → a small fixed-width chip (for list rows)
  function renderPredictedGradeBadge(prediction, opts) {
    if (!prediction) return '';
    opts = opts || {};
    const col   = gradeColour(prediction.grade);
    // The small "Predicted" label is the grade colour at 80% alpha. On a dark
    // card that fade drops it under 4.5:1, so dark mode uses the full colour.
    const labelCol = (typeof window.isDarkMode === 'function' && window.isDarkMode()) ? col : col + 'CC';
    const dim   = prediction.confidence === 'low';
    // A low-confidence grade (one topic of seventeen, say) should not also
    // claim "Above target". Opacity and a hover tip were the only signals,
    // and touch screens never hover, so say it in words instead.
    const ts    = dim
      ? { label: 'Early guess — diagnose more topics', short: 'Early guess', colour: 'var(--muted,#6B7280)' }
      : targetStatus(prediction, opts.target, opts.level);
    const parts = [`${prediction.masteryPct}% mastery`];
    if (prediction.ragScore !== null && prediction.ragScore !== undefined) parts.push(`Diagnostic ${prediction.ragScore}%`);
    if (prediction.practiceScore !== null) parts.push(`Practice ${prediction.practiceScore}%`);
    const note  = "This prediction is based on the diagnostics (and practice) you've done so far — it's a guide, not a perfect prediction. The more you diagnose and practise, the more accurate it gets.";
    const tip   = parts.join(' · ') + '\n' + note;

    if (opts.inline) {
      // Small horizontal pill that sits inline with the grade/diagnostic chips.
      return `<span data-pred-tip="${tip}" style="display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:700;color:${col};background:${col}14;border:1px solid ${col}44;padding:2px 9px;border-radius:20px;cursor:help;opacity:${dim ? '0.7' : '1'};white-space:nowrap;">Predicted <span style="font-size:13px;font-weight:800;letter-spacing:-0.01em;">${prediction.grade}</span>${ts ? `<span style="font-weight:700;color:${ts.colour};">· ${ts.short}</span>` : ''}</span>`;
    }

    if (opts.compact) {
      return `<div data-pred-tip="${tip}" style="display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;background:${col}12;border:1.5px solid ${col}40;border-radius:10px;padding:6px 14px;min-width:72px;cursor:help;opacity:${dim ? '0.72' : '1'};">
        <span style="font-size:9px;font-weight:700;letter-spacing:0.04em;text-transform:uppercase;color:${labelCol};">Predicted</span>
        <span style="font-size:20px;font-weight:800;color:${col};line-height:1;letter-spacing:-0.02em;">${prediction.grade}</span>
        ${ts ? `<span style="font-size:9px;font-weight:700;color:${ts.colour};">${ts.short}</span>` : `<span style="font-size:9px;font-weight:600;color:var(--muted,#6B7280);">${prediction.masteryPct}% mastery</span>`}
      </div>`;
    }

    // Single-row pill — same compact height as the grade chips, with a small
    // inline on-track / below-target indicator when a target is set.
    return `<div data-pred-tip="${tip}" style="display:flex;align-items:center;justify-content:space-between;gap:8px;background:${col}15;border:1.5px solid ${col}55;border-radius:10px;padding:8px 12px;margin-bottom:10px;cursor:help;opacity:${dim ? '0.6' : '1'};">
      <span style="display:flex;align-items:baseline;gap:8px;min-width:0;">
        <span style="font-size:12px;font-weight:600;color:${labelCol};white-space:nowrap;">Predicted grade</span>
        ${ts ? `<span style="font-size:10px;font-weight:700;color:${ts.colour};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${ts.short}</span>` : ''}
      </span>
      <span style="font-size:20px;font-weight:800;color:${col};letter-spacing:-0.01em;line-height:1;white-space:nowrap;">${prediction.grade}</span>
    </div>`;
  }

  // ── Custom hover tooltip ──────────────────────────────────────────────────
  // Native title= tooltips are slow, easy to miss, and get clipped inside the
  // subject cards. We render our own from the data-pred-tip attribute: a single
  // floating element on <body>, shown via event delegation so it works for
  // chips added to the DOM at any time.
  function initPredTooltip() {
    if (window.__predTipInit || !document.body) return;
    window.__predTipInit = true;

    let tip = null;
    function ensure() {
      if (tip) return tip;
      tip = document.createElement('div');
      tip.style.cssText = 'position:fixed;z-index:99999;max-width:260px;background:#1f2937;color:#fff;' +
        'font:500 12px/1.45 -apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;' +
        'padding:9px 12px;border-radius:8px;box-shadow:0 8px 24px rgba(0,0,0,0.28);' +
        'pointer-events:none;opacity:0;transition:opacity .12s ease;white-space:pre-line;';
      document.body.appendChild(tip);
      return tip;
    }
    function place(t, x, y) {
      const pad = 12, r = t.getBoundingClientRect();
      let left = x + 14, top = y + 18;
      if (left + r.width  + pad > window.innerWidth)  left = x - r.width  - 14;
      if (top  + r.height + pad > window.innerHeight) top  = y - r.height - 18;
      t.style.left = Math.max(pad, left) + 'px';
      t.style.top  = Math.max(pad, top)  + 'px';
    }

    document.addEventListener('mouseover', e => {
      const host = e.target.closest && e.target.closest('[data-pred-tip]');
      if (!host) return;
      const t = ensure();
      t.textContent = host.getAttribute('data-pred-tip');
      t.style.opacity = '1';
      place(t, e.clientX, e.clientY);
    });
    document.addEventListener('mousemove', e => {
      if (tip && tip.style.opacity === '1') place(tip, e.clientX, e.clientY);
    });
    document.addEventListener('mouseout', e => {
      const host = e.target.closest && e.target.closest('[data-pred-tip]');
      if (!host || !tip) return;
      if (e.relatedTarget && host.contains(e.relatedTarget)) return; // still inside the chip
      tip.style.opacity = '0';
    });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPredTooltip);
  } else {
    initPredTooltip();
  }

  window.computePredictedGrade     = computePredictedGrade;
  window.predictSubjectGrade       = predictSubjectGrade;
  window.predictedGradeLevel       = predictedGradeLevel;
  window.PREDICTED_GRADE_PRACTICE_DAYS = PRACTICE_WINDOW_DAYS;
  window.predictedGradeColour      = gradeColour;
  window.renderPredictedGradeBadge = renderPredictedGradeBadge;
})();
