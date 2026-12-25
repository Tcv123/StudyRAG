/* ═══════════════════════════════════════════════════════════════════
   MARK POINTS — turns a practice mark scheme into tick-boxes.

   Pure logic, used by practice.html. A scheme is only split when the
   split can be trusted:

     • it says what each point is worth: "(1)", "✓", "M1:", "1 mark:"
     • or it lists one plain point per mark

   Anything else (levels-marked essays, indicative content, "Method:"
   write-ups) returns null and the student sets the mark directly.
   A mark is never invented: a point is worth what the scheme says.
═══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  // Lines that guide the marker and earn nothing themselves.
  const GUIDANCE = /^[\s•\-–*]*(one marks? (for|each|per)|1 mark for a basic definition and|two marks for|show your working|allow|accept|do not|don't|reject|ignore|note|notes|for reference|credit|max|maximum|award|or\b|ecf|if |also |the second mark|any (one|two|three|four|five|six)|indicative|context|condone|method|answer|working|example|e\.g\.|level \d|\d+\s*(–|-|to)\s*\d+ marks?|ao\d)/i;
  const LEVELS = /\blevel guide\b|\blevel [1-5]\b|\bindicative content\b|\bband [1-6]\b|\blevels? of response\b/i;
  const PREFIX = /^[\s•\-–*]*(?:\([a-z]+\)\s*)*(?:\(?([MABCEG])([1-9])\b\)?|(\d) marks?\s*(?::|for\b|-|–))/;

  // A "(3)" that belongs to the maths, not a mark: inside \( … \), or the
  // bracket of a function such as f(3), P(2) or ln(5).
  const inMaths = (line, at) => line.lastIndexOf('\\(', at - 1) > line.lastIndexOf('\\)', at - 1) || line[at - 1] === '\\';
  const FUNCTION = /(?:(?:^|[^A-Za-z])(?:[A-Za-z]|ln|log|sin|cos|tan|gcd|mod)|[′'⁻¹²³ₙ₀-₉])$/;

  // Splits a line after every "(1)" or "✓", so each earns its own box.
  function explicitParts(line) {
    const parts = [];
    let from = 0;
    const re = /\((\d)(?: marks?)?\)|\[(\d)(?: marks?)?\]|✓+/g;
    let m;
    while ((m = re.exec(line))) {
      if (m[0][0] !== '✓' && (inMaths(line, m.index) || (m[1] && !/mark/.test(m[0]) && FUNCTION.test(line.slice(0, m.index))))) continue;
      parts.push({ text: line.slice(from, re.lastIndex), marks: m[0][0] === '✓' ? m[0].length : Number(m[1] || m[2]) });
      from = re.lastIndex;
    }
    if (parts.length && line.slice(from).trim()) parts[parts.length - 1].text += line.slice(from);
    return parts.filter(p => p.marks > 0);
  }

  /**
   * @returns {null | Array<{text: string, marks: number}>}
   *   Every line of the scheme in order; marks is 0 for a line with no box.
   */
  function parse(scheme, total) {
    const text = String(scheme || '').trim();
    if (!text || !(total > 0) || LEVELS.test(text)) return null;
    const lines = text.split('\n').map(l => l.trim()).filter(Boolean);

    // 1. The scheme says what each point is worth.
    const explicit = [];
    for (const line of lines) {
      const guide = GUIDANCE.test(line);
      const parts = guide ? [] : explicitParts(line);
      const pre = PREFIX.exec(line);
      if (parts.length) explicit.push(...parts);
      else if (!guide && pre) explicit.push({ text: line, marks: Number(pre[2] || pre[3]) });
      else explicit.push({ text: line, marks: 0 });
    }
    const boxes = explicit.filter(p => p.marks > 0);
    const sum = boxes.reduce((n, p) => n + p.marks, 0);
    if (boxes.length && sum >= total && boxes.every(p => p.marks <= total)) return explicit;
    if (boxes.length) return null;

    // 2. One plain point per mark.
    const plain = lines.map(line => ({ text: line, marks: GUIDANCE.test(line) || /:$/.test(line) ? 0 : 1 }));
    if (plain.filter(p => p.marks).length === total) return plain;
    return null;
  }

  // Full, partial or miss, as test-history.html and the medals read it.
  function levelFor(earned, total) {
    return earned >= total ? 'full' : earned > 0 ? 'partial' : 'miss';
  }

  root.MARK_POINTS = { parse, levelFor };
})(typeof window !== 'undefined' ? window : globalThis);
