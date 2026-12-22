/*
 * Physics diagrams for the Combined Science notes, drawn from a few helpers.
 * `draw` exports the helpers for combined-science-diagrams-biology.js.
 */
const BLUE = '#2563eb', NAVY = '#1e40af', RED = '#dc2626', GREEN = '#15803d', AMBER = '#b45309', INK = '#1f2937', GREY = '#6b7280';
const n = v => Math.round(v * 10) / 10;

const T = (x, y, text, { fill = INK, size = 14, anchor = 'middle', bold = false } = {}) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" font-size="${size}"${bold ? ' font-weight="bold"' : ''} fill="${fill}">${text}</text>`;
const L = (x1, y1, x2, y2, stroke = INK, w = 2, dash = '') =>
  `<line x1="${n(x1)}" y1="${n(y1)}" x2="${n(x2)}" y2="${n(y2)}" stroke="${stroke}" stroke-width="${w}"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const head = (x, y, angle, fill, s = 11) => {
  const p = a => `${n(x - s * Math.cos(angle + a))},${n(y - s * Math.sin(angle + a))}`;
  return `<polygon points="${n(x)},${n(y)} ${p(0.42)} ${p(-0.42)}" fill="${fill}"/>`;
};
const A = (x1, y1, x2, y2, stroke = INK, w = 2.5) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  return L(x1, y1, x2 - 7 * Math.cos(a), y2 - 7 * Math.sin(a), stroke, w) + head(x2, y2, a, stroke);
};
const R = (x, y, w, h, fill = '#eff6ff', stroke = BLUE, rx = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`;
const C = (x, y, r, fill = 'none', stroke = NAVY, dash = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" stroke="${stroke}" stroke-width="2"${dash ? ` stroke-dasharray="${dash}"` : ''}/>`;
const D = (d, stroke = BLUE, w = 2.5, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
const curve = (f, from, to, stroke = BLUE, w = 3) => {
  const pts = [];
  for (let i = 0; i <= 60; i++) { const [x, y] = f(from + (to - from) * i / 60); pts.push(`${n(x)},${n(y)}`); }
  return `<polyline points="${pts.join(' ')}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
};
const axes = (x0, y0, w, h, xl, yl) => A(x0, y0, x0 + w, y0, INK, 2) + A(x0, y0, x0, y0 - h, INK, 2) +
  T(x0 + w / 2, y0 + 42, xl, { bold: true }) +
  `<text transform="translate(${x0 - 46},${y0 - h / 2}) rotate(-90)" text-anchor="middle" font-size="14" font-weight="bold" fill="${INK}">${yl}</text>`;
const svg = (title, w, h, ...body) =>
  `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${title}" style="width:100%;max-width:${w}px;margin:20px auto;display:block;">\n` +
  T(w / 2, 22, title, { bold: true, fill: NAVY, size: 16 }) + '\n' + body.join('\n') + '\n</svg>';

// ---- circuit parts, all on a horizontal wire centred on (x, y)
const cell = (x, y) => L(x - 5, y - 15, x - 5, y + 15, NAVY, 2) + L(x + 5, y - 8, x + 5, y + 8, NAVY, 5);
const box = (x, y) => R(x - 28, y - 11, 56, 22, '#fff', NAVY, 0);
const meter = (x, y, t) => C(x, y, 17, '#fff') + T(x, y + 5, t, { bold: true, fill: NAVY });
const W = (...p) => p.slice(1).map((q, i) => L(...p[i], ...q, NAVY, 2)).join('');
const diode = (x, y) => `<polygon points="${x - 10},${y - 11} ${x - 10},${y + 11} ${x + 9},${y}" fill="#fff" stroke="${NAVY}" stroke-width="2"/>` + L(x + 9, y - 11, x + 9, y + 11, NAVY, 2) + L(x - 10, y, x + 9, y, NAVY, 2);

const symbols = [
  ['Switch (open)', (x, y) => W([x - 45, y], [x - 16, y]) + W([x + 16, y], [x + 45, y]) + W([x - 16, y], [x + 13, y - 16]) + C(x - 16, y, 3, '#fff') + C(x + 16, y, 3, '#fff')],
  ['Switch (closed)', (x, y) => W([x - 45, y], [x + 45, y]) + C(x - 16, y, 3, '#fff') + C(x + 16, y, 3, '#fff')],
  ['Cell', (x, y) => W([x - 45, y], [x - 5, y]) + W([x + 5, y], [x + 45, y]) + cell(x, y)],
  ['Battery', (x, y) => W([x - 45, y], [x - 23, y]) + W([x + 23, y], [x + 45, y]) + L(x - 11, y, x + 11, y, NAVY, 2, '4 4') + cell(x - 18, y) + cell(x + 18, y)],
  ['Resistor', (x, y) => W([x - 45, y], [x + 45, y]) + box(x, y)],
  ['Variable resistor', (x, y) => W([x - 45, y], [x + 45, y]) + box(x, y) + A(x - 24, y + 21, x + 26, y - 22, NAVY, 2)],
  ['Fuse', (x, y) => R(x - 28, y - 11, 56, 22, '#fff', NAVY, 0) + W([x - 45, y], [x + 45, y])],
  ['Lamp', (x, y) => W([x - 45, y], [x + 45, y]) + C(x, y, 15, '#fff') + W([x - 10.6, y - 10.6], [x + 10.6, y + 10.6]) + W([x - 10.6, y + 10.6], [x + 10.6, y - 10.6])],
  ['Ammeter', (x, y) => W([x - 45, y], [x + 45, y]) + meter(x, y, 'A')],
  ['Voltmeter', (x, y) => W([x - 45, y], [x + 45, y]) + meter(x, y, 'V')],
  ['Diode', (x, y) => W([x - 45, y], [x + 45, y]) + diode(x, y)],
  ['LED', (x, y) => W([x - 45, y], [x + 45, y]) + diode(x, y) + A(x + 2, y - 13, x + 14, y - 27, NAVY, 1.5) + A(x + 13, y - 11, x + 25, y - 25, NAVY, 1.5)],
  ['Thermistor', (x, y) => W([x - 45, y], [x + 45, y]) + box(x, y) + W([x - 36, y + 20], [x - 22, y + 20], [x + 24, y - 20])],
  ['LDR', (x, y) => W([x - 45, y], [x + 45, y]) + box(x, y) + A(x - 24, y - 33, x - 10, y - 15, NAVY, 1.5) + A(x - 8, y - 33, x + 6, y - 15, NAVY, 1.5)],
];

const shell = (x, y, r, count, start = -90) => C(x, y, r, 'none', '#93c5fd') +
  Array.from({ length: count }, (_, i) => { const a = (start + i * 360 / count) * Math.PI / 180; return C(x + r * Math.cos(a), y + r * Math.sin(a), 5, BLUE, BLUE); }).join('');
const pole = (x, y, w, h, t, red) => R(x, y, w, h, red ? '#fee2e2' : '#dbeafe', red ? RED : BLUE, 0) + T(x + w / 2, y + h / 2 + 6, t, { bold: true, size: 18, fill: red ? RED : BLUE });
const wave = (x0, y0, len, a, cycles) => curve(t => [x0 + len * t, y0 - a * Math.sin(2 * Math.PI * cycles * t)], 0, 1);

const d = {};
module.exports = Object.assign(d, { draw: { T, L, A, R, C, D, W, curve, axes, svg, head } });

d.symbols = svg('Circuit symbols you need to know', 700, 420, ...symbols.map(([name, draw], i) => {
  const x = 95 + (i % 4) * 170, y = 80 + Math.floor(i / 4) * 95;
  return draw(x, y) + T(x, y + 42, name);
}));
d.testCircuit = svg('Finding resistance: ammeter in series, voltmeter in parallel', 560, 270,
  W([255, 60], [100, 60], [100, 170], [460, 170], [460, 60], [265, 60]), `<rect x="256" y="55" width="8" height="10" fill="#fff"/>`, cell(260, 60),
  meter(180, 170, 'A'), W([260, 170], [260, 225], [420, 225], [420, 170]), box(340, 170), meter(340, 225, 'V'), T(340, 150, 'component being tested', { size: 13 }));
const iv = (cx, name, f, from, to) => L(cx - 90, 140, cx + 90, 140, INK, 1.5) + L(cx, 230, cx, 50, INK, 1.5) + T(cx + 84, 158, 'V', { bold: true }) + T(cx + 14, 58, 'I', { bold: true }) +
  curve(f, from, to) + T(cx, 258, name, { bold: true });
d.iv = svg('I-V graphs', 700, 300,
  iv(120, 'Resistor', t => [120 + 75 * t, 140 - 75 * t], -1, 1),
  iv(350, 'Filament lamp', t => [350 + 80 * t, 140 - 78 * Math.sign(t) * (1 - Math.exp(-2.2 * Math.abs(t))) / 0.89], -1, 1),
  iv(580, 'Diode', t => [580 + 80 * t, 140 - (t > 0.45 ? 82 * ((t - 0.45) / 0.3) ** 1.6 : 0)], -1, 0.75),
  T(120, 280, 'resistance stays the same', { size: 12, fill: GREY }), T(350, 280, 'resistance rises as it heats up', { size: 12, fill: GREY }), T(580, 280, 'current flows one way only', { size: 12, fill: GREY }));
d.ldr = svg('LDR: resistance falls as light gets brighter', 520, 320, axes(90, 260, 380, 210, 'Light intensity', 'Resistance'),
  curve(t => [100 + 350 * t, 250 - 185 * Math.exp(-4 * t)], 0, 1), T(105, 278, 'dark', { size: 13, fill: GREY, anchor: 'start' }), T(445, 278, 'bright', { size: 13, fill: GREY, anchor: 'end' }));
d.series = svg('Series circuit', 560, 250, W([255, 60], [100, 60], [100, 170], [460, 170], [460, 60], [265, 60]), cell(260, 60), T(260, 92, '9 V', { bold: true }),
  box(200, 170), box(350, 170), T(200, 150, '3 Ω'), T(350, 150, '6 Ω'), T(280, 205, 'Total resistance = 3 + 6 = 9 Ω, so current = 9 ÷ 9 = 1 A everywhere'), T(280, 228, 'P.d. across 3 Ω = 1 × 3 = 3 V. P.d. across 6 Ω = 1 × 6 = 6 V. Total 9 V.'));
d.parallel = svg('Parallel circuit', 560, 300, W([255, 60], [100, 60], [100, 150], [180, 150]), W([265, 60], [460, 60], [460, 150], [380, 150]), cell(260, 60), T(260, 92, '12 V', { bold: true }),
  W([180, 120], [380, 120]), W([180, 190], [380, 190]), W([180, 120], [180, 190]), W([380, 120], [380, 190]), box(280, 120), box(280, 190), T(350, 112, '4 Ω'), T(350, 182, '12 Ω'),
  C(180, 150, 4, NAVY), C(380, 150, 4, NAVY), T(280, 245, 'Each branch has the full 12 V'), T(280, 268, 'Currents: 12 ÷ 4 = 3 A and 12 ÷ 12 = 1 A, so 4 A from the battery'));
d.cable = svg('Inside a UK mains cable', 600, 230, R(20, 70, 170, 100, '#e5e7eb', GREY, 10), T(105, 125, 'outer plastic'),
  ...[[90, '#92400e', 'Live: brown', 'about 230 V'], [120, '#15803d', 'Earth: green and yellow', '0 V, only carries current in a fault'], [150, '#2563eb', 'Neutral: blue', 'close to 0 V']].map(([y, c, a, b]) =>
    L(190, y, 320, y, c, 12) + (c === '#15803d' ? L(190, y, 320, y, '#facc15', 4, '14 10') : '') + L(320, y, 345, y, '#ca8a04', 5) + T(358, y + 1, a, { anchor: 'start', bold: true, fill: c }) + T(358, y + 15, b, { anchor: 'start', size: 12, fill: GREY })));
d.grid = svg('The National Grid', 700, 190, ...[[10, 'Power', 'station', '#fef3c7'], [190, 'Step-up', 'transformer', '#dbeafe'], [410, 'Step-down', 'transformer', '#dbeafe'], [590, 'Homes and', 'businesses', '#fef3c7']].map(([x, a, b, f]) =>
  R(x, 60, 100, 60, f) + T(x + 50, 86, a, { bold: true, size: 13 }) + T(x + 50, 104, b, { bold: true, size: 13 })),
  A(112, 90, 188, 90, NAVY), A(292, 90, 408, 90, RED), A(512, 90, 588, 90, NAVY), T(150, 78, '25 kV', { size: 13 }), T(350, 78, '400 kV', { bold: true, fill: RED }), T(550, 78, '230 V', { size: 13 }),
  T(350, 150, 'High p.d. in the cables means a low current, so little energy is wasted heating them'));
d.states = svg('Changes of state', 640, 230, ...[[20, 'SOLID'], [260, 'LIQUID'], [500, 'GAS']].map(([x, t]) => R(x, 90, 120, 60, '#dbeafe') + T(x + 60, 126, t, { bold: true, fill: NAVY })),
  A(142, 105, 258, 105, RED), A(382, 105, 498, 105, RED), A(258, 135, 142, 135, BLUE), A(498, 135, 382, 135, BLUE), T(200, 95, 'melting', { fill: RED }), T(440, 95, 'boiling', { fill: RED }), T(200, 156, 'freezing', { fill: BLUE }), T(440, 156, 'condensing', { fill: BLUE }),
  D('M 80 88 C 80 40, 560 40, 560 80', AMBER), head(560, 88, Math.PI / 2, AMBER), T(320, 45, 'sublimating (straight from solid to gas)', { fill: AMBER }),
  T(320, 195, 'Red and orange: energy is transferred to the substance', { fill: GREY, size: 13 }), T(320, 214, 'Blue: energy is transferred away from it', { fill: GREY, size: 13 }));
d.heating = svg('Heating curve for water', 660, 370, axes(80, 310, 560, 260, 'Energy supplied', 'Temperature (°C)'),
  `<polyline points="90,290 150,245 260,245 370,110 560,110 620,70" fill="none" stroke="${BLUE}" stroke-width="3"/>`, L(80, 245, 150, 245, GREY, 1, '4 4'), L(80, 110, 370, 110, GREY, 1, '4 4'),
  T(72, 250, '0', { anchor: 'end' }), T(72, 115, '100', { anchor: 'end' }), T(128, 290, 'ice', { anchor: 'start' }), T(205, 235, 'melting', { fill: RED, bold: true }), T(330, 190, 'liquid water', { anchor: 'start' }), T(465, 100, 'boiling', { fill: RED, bold: true }), T(612, 104, 'steam', { anchor: 'start' }),
  T(205, 264, 'temperature constant', { size: 12, fill: GREY }), T(465, 129, 'temperature constant', { size: 12, fill: GREY }));
d.atom = svg('Structure of a carbon atom', 560, 300, shell(200, 165, 60, 2), shell(200, 165, 110, 4, -45),
  ...[[-9, -9, 1], [9, -9, 0], [0, 4, 1], [-16, 6, 0], [16, 6, 1], [0, -20, 0], [-8, 18, 1], [9, 18, 0]].map(([x, y, p]) => C(200 + x, 165 + y, 8, p ? '#f87171' : '#d1d5db', p ? RED : GREY)),
  L(224, 165, 340, 120, GREY, 1), T(346, 116, 'nucleus: protons and neutrons', { anchor: 'start' }), T(346, 134, 'almost all the mass', { anchor: 'start', size: 12, fill: GREY }),
  L(283, 243, 340, 220, GREY, 1), T(346, 218, 'electrons in energy levels', { anchor: 'start' }), T(346, 236, 'very small mass', { anchor: 'start', size: 12, fill: GREY }), T(346, 270, 'Not to scale', { anchor: 'start', size: 12, fill: GREY }));
d.foil = svg('Alpha scattering experiment', 660, 300, R(20, 130, 90, 60, '#dcfce7', GREEN), T(65, 157, 'alpha', { bold: true }), T(65, 175, 'source', { bold: true }), L(330, 60, 330, 260, '#ca8a04', 7), T(330, 282, 'thin gold foil', { bold: true }),
  A(115, 90, 560, 90, BLUE), A(115, 230, 560, 230, BLUE), L(115, 175, 330, 175, AMBER, 2.5), A(330, 175, 550, 120, AMBER), L(115, 150, 326, 150, RED, 2.5), A(326, 150, 170, 118, RED),
  T(470, 82, 'most go straight through', { fill: BLUE }), T(530, 158, 'some are deflected', { fill: AMBER }), T(225, 112, 'a few bounce back', { fill: RED }));
d.penetration = svg('What stops each type of radiation', 660, 270, ...[[300, 'paper', '#fef3c7', 8], [430, 'thin aluminium', '#e5e7eb', 14], [560, 'thick lead', '#9ca3af', 34]].map(([x, t, f, w]) => R(x, 50, w, 160, f, GREY, 0) + T(x + w / 2, 232, t)),
  ...[[80, 'Alpha (α)', 298, RED], [130, 'Beta (β)', 428, AMBER], [180, 'Gamma (γ)', 640, GREEN]].map(([y, t, x, c]) => T(20, y + 5, t, { anchor: 'start', bold: true, fill: c }) + A(110, y, x, y, c)),
  T(330, 258, 'Lead absorbs most gamma radiation, but some still gets through', { size: 13, fill: GREY }));
d.decay = svg('Finding half-life from a decay curve', 620, 350, axes(90, 290, 480, 240, 'Time (hours)', 'Activity (Bq)'), curve(t => [90 + 440 * t, 290 - 200 * 0.5 ** (4 * t)], 0, 1),
  ...[0, 1, 2, 3, 4].map(i => T(90 + 110 * i, 308, 6 * i) + (i < 4 ? T(82, 295 - 200 * 0.5 ** i, 800 * 0.5 ** i, { anchor: 'end', size: 12 }) : '')),
  ...[1, 2, 3].map(i => L(90, 290 - 200 * 0.5 ** i, 90 + 110 * i, 290 - 200 * 0.5 ** i, AMBER, 1.5, '5 4') + L(90 + 110 * i, 290 - 200 * 0.5 ** i, 90 + 110 * i, 290, AMBER, 1.5, '5 4')),
  T(330, 90, 'The activity halves every 6 hours,', { anchor: 'start' }), T(330, 110, 'so the half-life is 6 hours', { anchor: 'start', bold: true }));
d.models = svg('How the model of the atom changed', 680, 290, C(115, 130, 65, '#fecaca', RED), ...[[90, 105], [140, 110], [115, 140], [85, 155], [145, 160]].map(([x, y]) => C(x, y, 6, BLUE, BLUE)),
  C(340, 130, 12, RED, RED), ...[[300, 90], [390, 100], [375, 180], [290, 165]].map(([x, y]) => C(x, y, 5, BLUE, BLUE)), C(565, 130, 12, RED, RED), shell(565, 130, 38, 2), shell(565, 130, 66, 4, -45),
  ...[[115, 'Plum pudding', 'ball of positive charge', 'with electrons inside'], [340, 'Nuclear', 'tiny positive nucleus,', 'electrons around it'], [565, 'Bohr', 'electrons at specific', 'distances from the nucleus']].map(([x, a, b, c]) => T(x, 226, a, { bold: true, fill: NAVY, size: 15 }) + T(x, 246, b, { size: 13 }) + T(x, 263, c, { size: 13 })));
d.scale = svg('Scale drawing: 3 N and 4 N at right angles', 560, 330, A(120, 280, 270, 280, BLUE, 3), A(270, 280, 270, 80, GREEN, 3), A(120, 280, 270, 80, RED, 3),
  T(195, 305, '3 N (3 cm)', { fill: BLUE, bold: true }), T(282, 185, '4 N (4 cm)', { fill: GREEN, bold: true, anchor: 'start' }), T(180, 165, '5 N (5 cm)', { fill: RED, bold: true, anchor: 'end' }), D('M 158 280 A 38 38 0 0 0 142.8 249.6', INK, 1.5), T(170, 262, '53°', { anchor: 'start' }),
  T(390, 100, 'Scale: 1 cm = 1 N', { anchor: 'start', size: 13 }), T(390, 122, 'Resultant = 5 N', { anchor: 'start', size: 13 }), T(390, 144, '53° from horizontal', { anchor: 'start', size: 13 }));
d.freeBody = svg('Free-body diagrams', 660, 280, ...[[110, 'At rest: balanced', [[0, -75, 'normal contact 5 N', GREEN], [0, 75, 'weight 5 N', RED]]], [330, 'Speeding up: resultant', [[0, -60, '', GREEN], [0, 60, '', RED], [95, 0, '8 N', BLUE], [-45, 0, '3 N', AMBER]]], [560, 'Falling, speeding up', [[0, -40, 'air resistance', AMBER], [0, 85, 'weight', RED]]]].map(([x, t, fs]) =>
  fs.map(([dx, dy, l, c]) => A(x, 145, x + dx, 145 + dy, c, 3) + (dx ? T(x + dx * 0.75 + (dx < 0 ? -4 : 0), 134, l, { fill: c, size: 13 }) : T(x + 10, 145 + dy * 0.8, l, { fill: c, size: 13, anchor: 'start' }))).join('') + C(x, 145, 6, INK, INK) + T(x, 262, t, { bold: true, size: 13 })),
  T(330, 240, 'resultant 5 N to the right', { size: 12, fill: GREY }));
d.spring = svg('Force and extension of a spring', 600, 350, axes(80, 290, 480, 240, 'Extension (m)', 'Force (N)'), L(80, 290, 300, 120, BLUE, 3), curve(t => [300 + 200 * t, 120 - 52 * (1 - Math.exp(-2.6 * t))], 0, 1),
  C(300, 120, 6, AMBER, AMBER), T(290, 104, 'limit of proportionality', { fill: AMBER, bold: true, anchor: 'end' }), T(215, 225, 'straight line: F = k e', { anchor: 'start', fill: BLUE }), T(215, 244, 'gradient = spring constant', { anchor: 'start', size: 12, fill: GREY }), T(440, 112, 'curve: not proportional', { anchor: 'middle', fill: BLUE }));
d.dt = svg('Distance-time graph', 600, 350, axes(80, 290, 480, 240, 'Time (s)', 'Distance (m)'), L(80, 250, 180, 250, GREEN, 3), L(180, 250, 320, 180, BLUE, 3), curve(t => [320 + 170 * t, 180 - 85 * t - 50 * t * t], 0, 1, RED),
  T(130, 240, 'stationary', { fill: GREEN }), T(262, 232, 'steady speed', { fill: BLUE, anchor: 'start' }), T(430, 150, 'getting faster', { fill: RED, anchor: 'start' }), T(430, 168, '(line gets steeper)', { size: 12, fill: GREY, anchor: 'start' }));
const vt = (t, v) => `${80 + 9.5 * t},${290 - 5 * v}`;
d.vt = svg('Velocity-time graph', 640, 350, `<polygon points="${vt(0, 0)} ${vt(0, 20)} ${vt(10, 20)} ${vt(10, 0)}" fill="#dbeafe"/><polygon points="${vt(10, 0)} ${vt(10, 20)} ${vt(30, 40)} ${vt(30, 0)}" fill="#dcfce7"/><polygon points="${vt(30, 0)} ${vt(30, 40)} ${vt(45, 10)} ${vt(45, 0)}" fill="#fef3c7"/><polyline points="${vt(0, 20)} ${vt(10, 20)} ${vt(30, 40)} ${vt(45, 10)}" fill="none" stroke="${BLUE}" stroke-width="3"/>`,
  axes(80, 290, 480, 240, 'Time (s)', 'Velocity (m/s)'), ...[10, 20, 30, 40].map(i => T(80 + 9.5 * i, 308, i, { size: 12 }) + T(72, 294 - 5 * i, i, { size: 12, anchor: 'end' })),
  T(127, 245, '200 m'), T(268, 235, '600 m'), T(430, 255, '375 m'), T(127, 180, 'steady', { fill: BLUE }), T(225, 122, 'accelerating', { fill: BLUE }), T(475, 140, 'decelerating', { fill: BLUE }), T(400, 62, 'Total distance = shaded area = 200 + 600 + 375 = 1175 m', { size: 13 }));
d.terminal = svg('Velocity of a parachutist', 640, 350, axes(80, 290, 520, 240, 'Time', 'Velocity'), curve(t => [80 + 240 * t, 290 - 200 * (1 - Math.exp(-4.5 * t))], 0, 1), curve(t => [320 + 230 * t, 246 - 154 * Math.exp(-14 * t)], 0, 1, GREEN),
  C(320, 92, 5, AMBER, AMBER), T(332, 90, 'parachute opens', { fill: AMBER, anchor: 'start' }), T(230, 78, 'first terminal velocity', { fill: BLUE }), T(450, 267, 'second, lower terminal velocity', { fill: GREEN }), T(160, 190, 'accelerating', { fill: BLUE, anchor: 'start' }));
d.stopping = svg('Typical stopping distances', 660, 240, ...[[30, 9, 14], [50, 15, 38], [70, 21, 75]].map(([v, t, b], i) => { const y = 50 + i * 48, k = 5; return T(70, y + 20, `${v} mph`, { bold: true, anchor: 'end' }) + `<rect x="85" y="${y}" width="${t * k}" height="28" fill="#fcd34d"/><rect x="${85 + t * k}" y="${y}" width="${b * k}" height="28" fill="#fca5a5"/>` + T(85 + t * k / 2, y + 19, `${t} m`, { size: 12 }) + T(85 + t * k + b * k / 2, y + 19, `${b} m`, { size: 12 }) + T(93 + (t + b) * k, y + 19, `${t + b} m`, { bold: true, anchor: 'start' }); }),
  `<rect x="180" y="206" width="16" height="16" fill="#fcd34d"/><rect x="370" y="206" width="16" height="16" fill="#fca5a5"/>`, T(204, 219, 'thinking distance', { anchor: 'start' }), T(394, 219, 'braking distance', { anchor: 'start' }));
const trolley = (x, w, t, f = '#dbeafe') => R(x, 90, w, 45, f) + C(x + 16, 142, 7, INK, INK) + C(x + w - 16, 142, 7, INK, INK) + T(x + w / 2, 118, t, { bold: true });
d.collision = svg('Momentum before and after a collision', 680, 230, T(170, 55, 'Before', { bold: true, fill: NAVY }), T(510, 55, 'After', { bold: true, fill: NAVY }), L(20, 150, 660, 150, GREY, 2), L(340, 45, 340, 215, '#d1d5db', 1, '5 5'),
  trolley(30, 90, '2 kg'), A(125, 112, 185, 112, BLUE), T(158, 100, '3 m/s'), trolley(225, 80, '1 kg', '#f3f4f6'), T(265, 80, '0 m/s'), trolley(410, 90, '2 kg'), trolley(502, 80, '1 kg', '#f3f4f6'), A(588, 112, 640, 112, GREEN), T(614, 100, '2 m/s'),
  T(170, 185, '(2 × 3) + (1 × 0) = 6 kg m/s'), T(500, 185, '3 × 2 = 6 kg m/s'));
d.transverse = svg('Transverse wave', 640, 220, wave(60, 120, 480, 40, 3), L(60, 120, 560, 120, GREY, 1, '5 4'), A(560, 60, 630, 60, GREEN), T(545, 65, 'energy moves this way', { anchor: 'end', fill: GREEN }), A(100, 118, 100, 82, AMBER), T(92, 72, 'amplitude', { fill: AMBER }), A(268, 180, 422, 180, NAVY, 2), A(422, 180, 262, 180, NAVY, 2), L(260, 80, 260, 190, GREY, 1, '3 3'), L(420, 80, 420, 190, GREY, 1, '3 3'), T(340, 202, 'one wavelength (λ)', { fill: NAVY }), A(220, 125, 220, 160, RED, 2), A(220, 115, 220, 82, RED, 2), T(150, 208, 'particles move up and down', { fill: RED, size: 13 }));
d.longitudinal = svg('Longitudinal wave', 640, 220, ...Array.from({ length: 81 }, (_, i) => { const x = 60 + i * 6.25; return L(x + 16 * Math.sin(2 * Math.PI * (x - 60) / 160), 80, x + 16 * Math.sin(2 * Math.PI * (x - 60) / 160), 130, BLUE, 1.6); }),
  T(140, 68, 'compression', { fill: NAVY }), T(220, 68, 'rarefaction', { fill: AMBER }), L(140, 135, 140, 160, GREY, 1), L(300, 135, 300, 160, GREY, 1), A(220, 155, 141, 155, NAVY, 2), A(220, 155, 299, 155, NAVY, 2), T(220, 176, 'one wavelength (λ)', { fill: NAVY }), A(540, 155, 620, 155, GREEN), T(530, 160, 'energy moves this way', { anchor: 'end', fill: GREEN }), T(330, 205, 'Particles move forwards and backwards, in line with the wave', { fill: RED, size: 13 }));
d.properties = svg('Reading a wave diagram', 600, 220, wave(60, 115, 480, 45, 3), L(50, 115, 560, 115, GREY, 1, '5 4'), A(100, 113, 100, 71, AMBER), T(20, 64, 'amplitude', { fill: AMBER, anchor: 'start', size: 12 }), L(260, 60, 260, 70, GREY, 1), L(420, 60, 420, 70, GREY, 1), A(340, 56, 261, 56, NAVY, 2), A(340, 56, 419, 56, NAVY, 2), T(340, 47, 'one wavelength: peak to peak', { fill: NAVY }), T(300, 195, 'Measure amplitude from the middle line, not from the bottom to the top', { size: 13, fill: GREY }));
d.spectrum = svg('The electromagnetic spectrum', 700, 220, ...[['Radio', '#e5e7eb'], ['Microwave', '#e5e7eb'], ['Infrared', '#fecaca'], ['Visible', 'url(#vis)'], ['Ultraviolet', '#ddd6fe'], ['X-rays', '#e5e7eb'], ['Gamma', '#e5e7eb']].map(([t, f], i) => `<rect x="${15 + i * 96}" y="60" width="94" height="50" fill="${f}" stroke="${GREY}"/>` + T(62 + i * 96, 90, t, { bold: true, size: 13 })),
  `<defs><linearGradient id="vis"><stop offset="0" stop-color="#fca5a5"/><stop offset="0.35" stop-color="#fde68a"/><stop offset="0.6" stop-color="#86efac"/><stop offset="1" stop-color="#a5b4fc"/></linearGradient></defs>`,
  A(20, 135, 680, 135, RED), T(350, 154, 'frequency increases', { fill: RED }), A(680, 178, 20, 178, BLUE), T(350, 197, 'wavelength increases', { fill: BLUE }));
d.refraction = svg('Refraction through a glass block', 640, 360, R(170, 120, 300, 130, '#e0f2fe', BLUE, 0), L(270, 65, 270, 185, GREY, 1.5, '5 4'), L(333, 190, 333, 310, GREY, 1.5, '5 4'),
  A(200, 40, 237, 82, RED), L(230, 74, 270, 120, RED, 2.5), L(270, 120, 333, 250, RED, 2.5), A(270, 120, 303, 188, RED), A(333, 250, 403, 330, RED),
  T(190, 62, 'incident ray', { anchor: 'end' }), T(310, 175, 'refracted ray', { anchor: 'start', size: 12 }), T(415, 315, 'emergent ray', { anchor: 'start' }), T(278, 78, 'normal', { anchor: 'start', size: 12, fill: GREY }), T(325, 305, 'normal', { anchor: 'end', size: 12, fill: GREY }), T(185, 235, 'glass', { anchor: 'start', fill: NAVY }), T(185, 108, 'air', { anchor: 'start', fill: NAVY }),
  T(480, 150, 'Slows down going in:', { anchor: 'start', size: 12 }), T(480, 166, 'bends towards the normal', { anchor: 'start', size: 12 }), T(480, 215, 'Speeds up coming out:', { anchor: 'start', size: 12 }), T(480, 231, 'bends away from the normal', { anchor: 'start', size: 12 }));
d.wavefronts = (() => {
  const i = 45 * Math.PI / 180, r = Math.asin(0.6 * Math.sin(i)), out = [];
  for (let k = 0; k < 6; k++) { const x = 170 + k * 51, up = 130, down = 130; out.push(L(x, 170, x + up * Math.cos(i), 170 - up * Math.sin(i), BLUE, 2), L(x, 170, x - down * Math.cos(r), 170 + down * Math.sin(r), RED, 2)); }
  return svg('Wavefronts slowing down at a boundary', 640, 320, `<rect x="20" y="170" width="600" height="110" fill="#e0f2fe"/>`, L(20, 170, 620, 170, INK, 2), ...out, A(210, 62, 262, 114, GREEN), A(410, 200, 434, 251, GREEN),
    T(30, 160, 'air: faster', { anchor: 'start' }), T(610, 270, 'glass: slower', { anchor: 'end' }), T(200, 58, 'direction of wave', { anchor: 'end', fill: GREEN }), T(320, 305, 'The wavefronts are closer together in the glass: same frequency, shorter wavelength', { size: 13, fill: GREY }));
})();
d.barMagnet = svg('Field around a bar magnet', 640, 330, pole(240, 150, 80, 40, 'N', true), pole(320, 150, 80, 40, 'S', false),
  ...[1, -1].map(s => { const y = v => 170 + s * v; return D(`M 255 ${y(-20)} C 200 ${y(-85)}, 440 ${y(-85)}, 385 ${y(-20)}`, INK, 1.8) + head(327, y(-68.8), 0, INK) + D(`M 242 ${y(-20)} C 90 ${y(-160)}, 550 ${y(-160)}, 398 ${y(-20)}`, INK, 1.8) + head(327, y(-125), 0, INK); }),
  A(240, 170, 130, 170, INK, 1.8), A(510, 170, 402, 170, INK, 1.8), T(320, 318, 'Lines go from north to south, and are closest together at the poles', { size: 13, fill: GREY }));
d.wire = svg('Field around a straight wire', 600, 290, L(130, 50, 130, 250, '#ca8a04', 8), A(130, 75, 130, 52, RED), T(145, 62, 'current up', { anchor: 'start', fill: RED }), ...[110, 150, 190].map(y => `<ellipse cx="130" cy="${y}" rx="62" ry="15" fill="none" stroke="${BLUE}" stroke-width="2"/>` + head(140, y + 15, 0, BLUE)), T(130, 275, 'seen from the side'),
  ...[28, 52, 84].map(r => C(430, 150, r, 'none', BLUE) + head(430 + r, 145, -Math.PI / 2, BLUE)), C(430, 150, 10, '#fef3c7', '#ca8a04'), C(430, 150, 2.5, RED, RED), T(430, 275, 'seen from above, current coming towards you'));
d.solenoid = svg('Field of a solenoid', 640, 320, ...Array.from({ length: 9 }, (_, i) => `<ellipse cx="${232 + i * 22}" cy="170" rx="9" ry="42" fill="none" stroke="#ca8a04" stroke-width="3"/>`), ...[150, 170, 190].map(y => A(200, y, 445, y, BLUE, 2)),
  ...[1, -1].map(s => { const y = v => 170 + s * v; return D(`M 445 ${y(-20)} C 600 ${y(-150)}, 40 ${y(-150)}, 200 ${y(-20)}`, BLUE, 1.8) + head(314, y(-117.5), Math.PI, BLUE); }), T(470, 176, 'N', { bold: true, size: 18, fill: RED }), T(176, 176, 'S', { bold: true, size: 18, fill: BLUE }), T(320, 312, 'Strong and uniform inside; like a bar magnet outside', { size: 13, fill: GREY }));
d.fleming = svg('Fleming\'s left-hand rule', 560, 290, A(240, 175, 240, 60, RED, 5), A(240, 175, 390, 175, BLUE, 5), A(240, 175, 160, 245, GREEN, 5), T(254, 72, 'thuMb: Motion (the force)', { anchor: 'start', fill: RED, bold: true }), T(300, 200, 'First finger: Field (north to south)', { anchor: 'start', fill: BLUE, bold: true }), T(150, 266, 'seCond finger: Current (towards you)', { anchor: 'start', fill: GREEN, bold: true }));
d.motor = svg('Forces on the coil of a motor (end view)', 640, 280, pole(30, 80, 80, 130, 'N', true), pole(530, 80, 80, 130, 'S', false), ...[100, 190].map(y => A(125, y, 515, y, '#93c5fd', 1.6)), T(320, 208, 'magnetic field', { size: 13, fill: BLUE }), L(220, 145, 420, 145, '#ca8a04', 5), C(220, 145, 14, '#fff', INK), C(220, 145, 3.5, INK, INK), C(420, 145, 14, '#fff', INK), W([411, 136], [429, 154]), W([411, 154], [429, 136]), C(320, 145, 6, INK, INK),
  A(220, 128, 220, 68, RED, 4), A(420, 162, 420, 224, RED, 4), T(210, 66, 'force up', { fill: RED, anchor: 'end' }), T(432, 224, 'force down', { fill: RED, anchor: 'start' }), T(200, 150, 'current out', { size: 12, anchor: 'end' }), T(440, 150, 'current in', { size: 12, anchor: 'start' }), D('M 285 100 A 58 58 0 0 1 355 100', GREEN, 2.5), head(360, 105, 0.7, GREEN), T(320, 76, 'turns clockwise', { fill: GREEN }), T(320, 262, 'Current flows opposite ways in the two sides, so the forces turn the coil', { size: 13, fill: GREY }));
