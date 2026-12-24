/* ═══════════════════════════════════════════════════════════════════
   PRETTY TEXT — typed-out maths and science shown as proper symbols.

   Many questions and flashcards were written on an ordinary keyboard:
   "cm^2", "3.0 x 10^-5", "sqrt(3)", "N2 + 3H2 <=> 2NH3", "25 degrees C".
   prettyText() turns those into cm², 3.0 × 10⁻⁵, √3, N₂ + 3H₂ ⇌ 2NH₃ and
   25 °C as the text goes into the page, so the banks do not each need
   rewriting and a new question typed the plain way still reads properly.

   Used by qText() in diagnostic-next.js, practice.html and flashcards/study.html.
   It is given text that is already safe for innerHTML and only ever adds
   <sup> and <sub>. LaTeX ($…$, \(…\), \[…\]), HTML tags, <svg> and <code>
   pass through untouched. Computer Science and the languages are left
   alone, because there "->", "<=" and "^" are the content.

   Tests: node tests/pretty-text.test.js
═══════════════════════════════════════════════════════════════════ */
(function (root) {
  'use strict';

  const SKIP = /<svg[\s\S]*?<\/svg>|<code[\s\S]*?<\/code>|<\/?[a-zA-Z][^>]*>|\$\$[\s\S]*?\$\$|\$[^$]*\$|\\\([\s\S]*?\\\)|\\\[[\s\S]*?\\\]/gi;

  const ELEMENTS = new Set(('H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr '
    + 'Rb Sr Y Zr Mo Ag Cd Sn Sb Te I Xe Cs Ba W Pt Au Hg Pb Bi').split(' '));
  // Look like formulae and are not: mechanisms, a flu strain, a dose measure,
  // VO2 max, core practical CP9, and the IC1/IP1 labels in mark schemes.
  const NOT_FORMULA = /^(SN[12]|I[CP]\d+|CP\d+|H\dN\d+|IC50|VO2|C\d+B\d+)$/;

  /** Which rules a subject gets, from its name or the page's file name. */
  function kindOf(name) {
    const n = String(name || '').toLowerCase();
    if (/(^|[^a-z])cs([^a-z]|$)|computer|french|spanish|german|english|history|religious/.test(n)) return null;
    return {
      maths: /math/.test(n),
      chemistry: /chem|combined/.test(n),
      science: /chem|combined|bio|physics/.test(n),
      number: /math|chem|combined|bio|physics|econom|business|geograph|psycholog/.test(n),
    };
  }

  function formulae(text, chemistry) {
    return text.replace(/(?<![A-Za-z&^_])(\d*)((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)(?![a-z]| written without subscripts)/g, (all, lead, f) => {
      if (!/\d/.test(f) || NOT_FORMULA.test(f)) return all;
      const symbols = f.match(/[A-Z][a-z]?/g);
      if (!symbols.every(s => ELEMENTS.has(s))) return all;
      if (symbols.length === 1 && !(chemistry ? /^(H2|N2|O2|O3|F2|Cl2|Br2|I2|S8|P4)$/ : /^(H2|N2|O2)$/).test(f)) return all;
      return lead + f.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
    });
  }

  /** Charges typed straight after the symbol: H+, Cl-, Fe3+, SO42-, [CoCl4]2-.
   *  A group that starts with a dash (−CO−O−) is a bond in a chain, not an ion. */
  function charges(text) {
    const sup = (n, sign) => `<sup>${n}${sign === '-' ? '−' : sign}</sup>`;
    return text.replace(/(?<=(?<!-\[[^\]]*)\])(\d?)([+\-−])(?![\w(])/g, (m, n, sign) => sup(n, sign))
      .replace(/(?<![\w^)=−–-])(\d*)((?:[A-Z][a-z]?\d*|\((?:[A-Z][a-z]?\d*)+\)\d*)+)([+\-−])(?![\w(])/g, (all, lead, f, sign) => {
        if (!f.match(/[A-Z][a-z]?/g).every(s => ELEMENTS.has(s))) return all;
        // Fe3+ and SO42-: the last digit is the size of the charge.
        const split = f.match(/^([A-Z][a-z]?)([1-4])$/) || f.match(/^(.*[A-Za-z)]\d)([23])$/);
        return lead + (split ? split[1] + sup(split[2], sign) : f + sup('', sign));
      });
  }

  function convert(t, k) {
    // Arrows and comparisons. The "<" may already be escaped.
    t = t.replace(/(?:&lt;|<)=+(?:&gt;|>)/g, k.chemistry ? '⇌' : '⇔')
      .replace(/(?:&lt;|<)-+(?:&gt;|>)/g, '↔')
      .replace(/-+(?:&gt;|>)/g, '→')
      .replace(/(\s)=(?:&gt;|>)(\s)/g, '$1⇒$2')
      .replace(/(?:&lt;|<)=/g, '≤')
      .replace(/(?:&gt;|>)=/g, '≥')
      .replace(/!=/g, '≠')
      .replace(/\+\/-/g, '±');

    if (k.maths || k.science) {
      t = t.replace(/\bsqrt\s?\((\d+(?:\.\d+)?|[a-z])\)/g, '√$1')
        .replace(/\bsqrt\s?(?=\()/g, '√')
        .replace(/(\d)\*(?=\d)/g, '$1 × ')
        .replace(/\bpi\b(?!\s*[+−-]\s*q)(?! bond)/g, 'π')
        .replace(/\b[Dd]elta[ _](?=(?:[GHSETUVPt]|Hf|Hc)\b)/g, 'Δ')
        .replace(/\bdelta(?=[GHSET](?:_|\b))/g, 'Δ')
        .replace(/\bdelta_n\b/g, 'Δn')
        .replace(/\bdelta (?=\d)/g, 'δ ');
      t = t.replace(/(\d|π|\d?√\d+|\)|\bcm|\bm) x (?=[\d(π√])/g, '$1 × ')
        .replace(/(π|√\d+|\)) x (?=[a-zA-Z]\b)/g, '$1 × ')
        .replace(/(\d) (?=π(?![a-z])|√)/g, '$1');
    } else {
      t = t.replace(/(\d) x (?=[£$]?\d)/g, '$1 × ');
    }
    if (k.maths || k.science) {
      t = t.replace(/\blog10(?!\d)/g, 'log₁₀')
        .replace(/\bchi(?=\^2|²)/g, 'χ')
        .replace(/\bFADH2\b/g, 'FADH<sub>2</sub>')
        .replace(/\^[-−]t\/\(?RC\)?/g, '<sup>−t/RC</sup>');
    }
    if (k.maths) t = t.replace(/\btheta\b/g, 'θ');
    if (k.chemistry) {
      t = t.replace(/(?<![A-Za-z])(\d?)e-(?=\s|$)/g, '$1e⁻');
      t = t.replace(/(?<![A-Za-z])((?:[A-Z][a-z]?\d*)+)\*(?!\w)/g, '$1•')
        .replace(/(?<![\w.])([1-7][spdf])(\d{1,2})(?![\w.])/g, '$1<sup>$2</sup>');
    }

    // Temperatures and angles.
    t = t.replace(/(\d)\s?degrees\s?(?:C|Celsius|celsius)\b/g, '$1 °C')
      .replace(/(\d) degrees\b(?! of freedom)/g, '$1°')
      .replace(/(\d) degree(?= angle)/g, '$1°');

    // Units typed without the power sign.
    t = t.replace(/(?<![A-Za-z])([cdkm]m)([23])(?![\w])/g, '$1<sup>$2</sup>');

    if (k.science) {
      t = t.replace(/(?<![A-Za-z])(mol|[cdkm]?m|s|g|K|kJ|J)-([1-4])(?!\w)/g, '$1<sup>−$2</sup>');
      t = formulae(charges(t), k.chemistry);
    }

    // Charges (Fe^2+, MnO4^-), then isotopes (^13C), then powers.
    const minus = s => s.replace(/-/g, '−');
    t = t.replace(/\^\((\d*[+\-−])\)/g, (m, c) => `<sup>${minus(c)}</sup>`)
      .replace(/\^[-−](?=[⁰¹²³⁴-⁹])/g, '⁻')
      .replace(/\^(\d*[+\-−])(?![\w(.Α-ω½√])/g, (m, c) => `<sup>${minus(c)}</sup>`)
      .replace(/\^\(((?:[^()]|\([^()]*\))+)\)/g, (m, e) => `<sup>${minus(e)}</sup>`)
      .replace(/\^\{([^{}]+)\}/g, (m, e) => `<sup>${minus(e)}</sup>`)
      .replace(/\^([+\-−]?\d+(?:\.\d+)?(?:\/\d+)?)/g, (m, e) => `<sup>${minus(e)}</sup>`)
      .replace(/\^([+\-−]?[a-zA-Zθπλ])(?![a-z])/g, (m, e) => `<sup>${minus(e)}</sup>`);

    // Subscripts: x_n, x_(n+1), E_cell, log_a b.
    t = t.replace(/(?<![A-Za-z])([A-Za-z]{1,3}|[Α-ω]|½v)_\(([^()]+)\)/g, '$1<sub>$2</sub>')
      .replace(/(?<![A-Za-z_])([A-Za-z]{1,3}|[Α-ωμ])_([A-Za-z0-9]+[₀-₉]*)(?![A-Za-z0-9_])/g, '$1<sub>$2</sub>');
    return t;
  }

  /**
   * @param {string} html  text already safe for innerHTML
   * @param {string} name  the subject, or a file name that contains it
   */
  root.prettyText = function (html, name) {
    const s = String(html ?? '');
    const k = kindOf(name);
    if (!k || !k.number) return s;
    let out = '', at = 0;
    for (const m of s.matchAll(SKIP)) {
      out += convert(s.slice(at, m.index), k) + m[0];
      at = m.index + m[0].length;
    }
    return out + convert(s.slice(at), k);
  };
})(typeof window !== 'undefined' ? window : globalThis);
