/* Diagrams for the A-level Sociology notes, drawn for the site as inline SVG. */
const C = { line: '#115e59', fill: '#ccfbf1', pale: '#f0fdfa', text: '#1f2937', soft: '#6b7280' };
const text = (x, y, s, bold, size = 13, fill = C.text) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" font-weight="${bold ? 700 : 400}" fill="${fill}">${s}</text>`;
const box = (x, y, w, h, head, lines = [], fill = C.fill) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${C.line}" stroke-width="1.5"/>` +
  [head, ...lines].map((s, n) => text(x + w / 2, y + h / 2 + 5 + (n - lines.length / 2) * 17, s, n === 0, n ? 12 : 13)).join('');
const arrow = (id, x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.line}" stroke-width="2" marker-end="url(#${id})"/>`;
const svg = (id, w, h, title, body) => `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
<defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${C.line}"/></marker></defs>
${body}
</svg></div>`;
/* A row of boxes joined by arrows: chain('id', 'title', [['Head', 'line', ...], ...]) */
const chain = (id, title, items) => {
  const w = 700, gap = 26, bw = (w - 20 - gap * (items.length - 1)) / items.length, h = 40 + 17 * Math.max(...items.map(i => i.length));
  return svg(id, w, h + 20, title, items.map(([head, ...lines], n) => { const x = 10 + n * (bw + gap);
    return box(x, 10, bw, h, head, lines) + (n ? arrow(id, x - gap + 2, 10 + h / 2, x - 3, 10 + h / 2) : ''); }).join(''));
};
/* Boxes in a grid with no arrows: grid('id', 'title', columns, items) */
const grid = (id, title, cols, items) => {
  const w = 700, gap = 14, bw = (w - 20 - gap * (cols - 1)) / cols, h = 34 + 17 * Math.max(...items.map(i => i.length)), rows = Math.ceil(items.length / cols);
  return svg(id, w, rows * (h + gap) + 10, title, items.map(([head, ...lines], n) => box(10 + (n % cols) * (bw + gap), 10 + Math.floor(n / cols) * (h + gap), bw, h, head, lines)).join(''));
};
module.exports = { chain, grid,
  roles: grid('soc_roles', 'Four views of the role of education', 4, [['Functionalist', 'Shared values', 'and skills for all'], ['New Right', 'Good in theory, but', 'needs a market'], ['Marxist', 'Obedient workers', 'for capitalism'], ['Feminist', 'Keeps male', 'power going']]),
  achieve: grid('soc_ach', 'Four groups of reasons for differences in achievement', 4, [['Material', 'Income, housing,', 'diet, costs'], ['Cultural', 'Language, values,', 'parents’ education'], ['Cultural capital', 'Tastes and knowledge', 'schools reward'], ['Inside school', 'Labels, sets,', 'subcultures']]),
  prophecy: chain('soc_sfp', 'The steps of a self-fulfilling prophecy', [['Label', 'The teacher decides', 'a pupil is not able'], ['Treatment', 'Less time, easier', 'work, a low set'], ['Self-image', 'The pupil starts', 'to believe it'], ['Outcome', 'Poor results seem to', 'prove the label true']]),
  policy: chain('soc_policy', 'A timeline of education policy', [['1944', 'Tripartite', 'system'], ['1965', 'Comprehensive', 'schools'], ['1988', 'Marketisation', 'begins'], ['1997', 'New Labour:', 'help and choice'], ['2010', 'Academies for all,', 'free schools']]),
};
