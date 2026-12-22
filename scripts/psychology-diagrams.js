/* Diagrams for the A-level Psychology notes, drawn for the site as inline SVG. */
const C = { line: '#9a3412', fill: '#ffedd5', pale: '#fff7ed', text: '#1f2937', soft: '#6b7280', accent: '#ea580c' };
const text = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.anchor || 'middle'}" font-size="${o.size || 13}" font-weight="${o.bold ? 700 : 400}" fill="${o.fill || C.text}">${s}</text>`;
const box = (x, y, w, h, lines) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.fill}" stroke="${C.line}" stroke-width="1.5"/>` +
  lines.map((s, n) => text(x + w / 2, y + h / 2 + 5 + (n - (lines.length - 1) / 2) * 17, s, { bold: true })).join('');
const arrow = (id, x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.line}" stroke-width="2" marker-end="url(#${id})"/>`;
const label = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.soft}" stroke-width="1"/>`;
const svg = (id, w, h, title, body) => `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
<defs><marker id="${id}" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 Z" fill="${C.line}"/></marker></defs>
${body}
</svg></div>`;

const msm = svg('msm', 700, 190, 'The multi-store model: sensory register, short-term memory and long-term memory',
  arrow('msm', 8, 100, 58, 100) + text(34, 88, 'Senses', { size: 12 }) +
  box(60, 65, 130, 70, ['Sensory', 'register']) + arrow('msm', 190, 100, 288, 100) + text(239, 90, 'Attention', { size: 12 }) +
  box(290, 65, 130, 70, ['Short-term', 'memory']) + arrow('msm', 420, 85, 548, 85) + text(484, 75, 'Long rehearsal', { size: 12 }) +
  arrow('msm', 548, 118, 422, 118) + text(484, 136, 'Retrieval', { size: 12 }) +
  box(550, 65, 130, 70, ['Long-term', 'memory']) +
  `<path d="M325,65 C325,20 385,20 385,63" fill="none" stroke="${C.line}" stroke-width="2" marker-end="url(#msm)"/>` + text(355, 22, 'Maintenance rehearsal', { size: 12 }) +
  arrow('msm', 125, 135, 125, 166) + text(125, 182, 'Lost if not attended to', { size: 12, fill: C.soft }) +
  arrow('msm', 355, 135, 355, 166) + text(355, 182, 'Lost if not rehearsed', { size: 12, fill: C.soft }));

const wmm = svg('wmm', 700, 290, 'The working memory model',
  box(265, 10, 170, 50, ['Central executive']) +
  arrow('wmm', 290, 60, 130, 108) + arrow('wmm', 350, 60, 350, 108) + arrow('wmm', 410, 60, 570, 108) +
  box(30, 110, 200, 74, ['Phonological loop', 'store + articulatory process']) + box(265, 110, 170, 74, ['Episodic buffer']) + box(470, 110, 200, 74, ['Visuo-spatial sketchpad', 'visual cache + inner scribe']) +
  arrow('wmm', 130, 184, 290, 236) + arrow('wmm', 350, 184, 350, 236) + arrow('wmm', 570, 184, 410, 236) +
  box(230, 238, 240, 42, ['Long-term memory']));

const levels = ['Self-actualisation', 'Self-esteem', 'Love and belonging', 'Safety and security', 'Physiological needs'];
const examples = ['Reaching your full potential', 'Respect, confidence', 'Friends, family, intimacy', 'A safe home, health, money', 'Food, water, warmth, sleep'];
const maslow = svg('maslow', 640, 300, "Maslow's hierarchy of needs as a pyramid", levels.map((name, n) => {
  const y = 8 + n * 57, half = y => 40 + (y - 8) * 0.56;
  const a = half(y), b = half(y + 53);
  return `<polygon points="${210 - a},${y} ${210 + a},${y} ${210 + b},${y + 53} ${210 - b},${y + 53}" fill="${n ? C.fill : '#fdba74'}" stroke="${C.line}" stroke-width="1.5"/>` +
    (n ? text(210, y + 32, name, { bold: true, size: 12.5 }) : text(210, y + 24, 'Self-', { bold: true, size: 11.5 }) + text(210, y + 39, 'actualisation', { bold: true, size: 11.5 })) +
    text(424, y + 32, examples[n], { anchor: 'start', size: 12.5, fill: C.soft });
}).join(''));

const cell = `<g stroke="${C.line}" stroke-width="3" fill="none" stroke-linecap="round"><path d="M95,95 L45,45 M62,62 L40,72 M85,120 L25,120 M50,120 L30,100 M95,145 L45,195 M62,178 L38,170 M120,85 L118,40 M119,60 L100,42"/></g>`;
const sheath = [0, 1, 2, 3].map(n => `<rect x="${185 + n * 82}" y="108" width="68" height="24" rx="12" fill="#fdba74" stroke="${C.line}" stroke-width="1.5"/>`).join('');
const neuron = svg('neuron', 700, 250, 'A motor neuron with its parts labelled',
  cell + `<line x1="150" y1="120" x2="560" y2="120" stroke="${C.line}" stroke-width="5"/>` + sheath +
  `<circle cx="120" cy="120" r="38" fill="${C.fill}" stroke="${C.line}" stroke-width="2"/><circle cx="120" cy="120" r="13" fill="${C.accent}"/>` +
  `<g stroke="${C.line}" stroke-width="3" fill="${C.fill}"><path d="M560,120 L615,80 M560,120 L622,120 M560,120 L615,160"/><circle cx="620" cy="77" r="8"/><circle cx="630" cy="120" r="8"/><circle cx="620" cy="163" r="8"/></g>` +
  label(60, 190, 60, 222) + text(60, 238, 'Dendrites') +
  label(120, 133, 160, 222) + text(165, 238, 'Nucleus') +
  label(140, 88, 175, 48) + text(195, 40, 'Cell body') +
  label(301, 108, 301, 62) + text(301, 52, 'Myelin sheath') +
  label(342, 124, 342, 192) + text(342, 208, 'Node of Ranvier') +
  label(520, 117, 490, 62) + text(480, 52, 'Axon') +
  label(620, 172, 600, 206) + text(600, 222, 'Terminal buttons') +
  arrow('neuron', 390, 160, 460, 160) + text(425, 180, 'Direction of the impulse', { size: 12, fill: C.soft }));

const dots = (pts, r, f) => pts.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}"/>`).join('');
const vesicle = (x, y) => `<circle cx="${x}" cy="${y}" r="17" fill="#fff" stroke="${C.line}" stroke-width="1.5"/>` + dots([[x - 6, y - 4], [x + 6, y - 4], [x, y + 6]], 3.5, C.accent);
const synapse = svg('synapse', 640, 330, 'A synapse: neurotransmitters cross the gap to receptors',
  `<path d="M225,5 L225,55 C150,75 150,150 200,160 L380,160 C430,150 430,75 355,55 L355,5" fill="${C.fill}" stroke="${C.line}" stroke-width="2"/>` +
  vesicle(230, 100) + vesicle(290, 80) + vesicle(345, 105) + vesicle(290, 128) +
  dots([[235, 178], [262, 192], [290, 180], [318, 195], [345, 180], [250, 208], [305, 212]], 3.5, C.accent) +
  `<path d="M170,325 L170,240 L410,240 L410,325" fill="${C.pale}" stroke="${C.line}" stroke-width="2"/>` +
  [215, 265, 315, 365].map(x => `<path d="M${x - 11},226 L${x - 11},244 L${x + 11},244 L${x + 11},226" fill="none" stroke="${C.line}" stroke-width="3.5"/>`).join('') +
  arrow('synapse', 290, 10, 290, 50) + arrow('synapse', 290, 262, 290, 312) +
  label(362, 105, 445, 85) + text(450, 89, 'Vesicle', { anchor: 'start' }) +
  label(348, 180, 445, 175) + text(450, 179, 'Neurotransmitter', { anchor: 'start' }) +
  text(450, 207, 'Synaptic gap', { anchor: 'start' }) + label(322, 206, 445, 203) +
  label(378, 236, 445, 240) + text(450, 244, 'Receptor', { anchor: 'start' }) +
  text(160, 40, 'Presynaptic', { anchor: 'end', bold: true }) + text(160, 57, 'neuron', { anchor: 'end', bold: true }) +
  text(160, 280, 'Postsynaptic', { anchor: 'end', bold: true }) + text(160, 297, 'neuron', { anchor: 'end', bold: true }));

const plots = [
  ['Positive correlation', 'Both go up together', [[20, 105], [35, 92], [48, 98], [62, 78], [78, 72], [92, 60], [104, 62], [120, 42], [136, 34], [150, 22]]],
  ['Negative correlation', 'One goes up, one goes down', [[20, 24], [34, 38], [48, 34], [62, 52], [78, 58], [92, 72], [106, 68], [120, 86], [136, 92], [150, 106]]],
  ['Zero correlation', 'No relationship', [[22, 40], [38, 92], [50, 24], [64, 70], [80, 106], [92, 36], [104, 82], [118, 54], [136, 98], [150, 30]]],
];
const scatter = svg('scatter', 690, 205, 'Three scattergrams: positive, negative and zero correlation', plots.map(([name, note, pts], n) => {
  const x = 25 + n * 228;
  return `<g transform="translate(${x},10)"><path d="M8,5 L8,120 L168,120" fill="none" stroke="${C.text}" stroke-width="1.5"/>${dots(pts, 4, C.accent)}</g>` +
    text(x + 88, 156, name, { bold: true }) + text(x + 88, 175, note, { size: 12, fill: C.soft });
}).join(''));

const curve = (skew) => {
  // A smooth hump whose peak moves left or right; the long side is the tail.
  const f = t => skew === 0 ? Math.exp(-((t - 0.5) ** 2) / 0.032) : (() => { const u = skew > 0 ? t : 1 - t; return (u / 0.22) ** 1.6 * Math.exp(1.6 * (1 - u / 0.22)); })();
  return Array.from({ length: 61 }, (_, k) => `${k ? 'L' : 'M'}${(8 + k / 60 * 172).toFixed(1)},${(120 - 100 * f(k / 60)).toFixed(1)}`).join(' ');
};
const marks = [[0, [['Mean, median, mode', 0.5]]], [1, [['Mode', 0.22], ['Median', 0.3], ['Mean', 0.38]]], [-1, [['Mean', 0.62], ['Median', 0.7], ['Mode', 0.78]]]];
const distributions = svg('dist', 700, 215, 'Normal, positively skewed and negatively skewed distributions', ['Normal', 'Positive skew', 'Negative skew'].map((name, n) => {
  const x = 20 + n * 230, [skew, lines] = marks[n];
  return `<g transform="translate(${x},8)"><path d="${curve(skew)} L180,120 L8,120 Z" fill="${C.fill}" stroke="${C.line}" stroke-width="2"/>` +
    lines.map(([s, t], k) => { const lx = 8 + t * 172, ty = 137 + k * 14; return `<line x1="${lx}" y1="14" x2="${lx}" y2="${ty - 11}" stroke="${C.accent}" stroke-width="1.3" stroke-dasharray="4 3"/>` + text(lx, ty, s, { size: 11 }); }).join('') + '</g>' +
    text(x + 94, 200, name, { bold: true });
}).join(''));

module.exports = { msm, wmm, maslow, neuron, synapse, scatter, distributions };
