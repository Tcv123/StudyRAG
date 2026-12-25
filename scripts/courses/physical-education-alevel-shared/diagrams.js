/* Diagrams for the A-level Physical Education notes, drawn for the site as inline SVG. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const gcse = require('../physical-education-gcse-shared/diagrams.js');
const green = s => s.replace(/#115e59/g, '#166534').replace(/#ccfbf1/g, '#dcfce7').replace(/#f0fdfa/g, '#f0fdf4');
const c = (id, title, items) => green(chain(id, title, items));
const g = (id, title, n, items) => green(grid(id, title, n, items));
const INK = '#1f2937', G = '#15803d', RED = '#dc2626', BLUE = '#2563eb', GREY = '#6b7280';
const say = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.at || 'middle'}" font-size="${o.size || 12.5}" font-weight="${o.bold ? 700 : 400}" fill="${o.fill || INK}">${s}</text>`;
const seg = (x1, y1, x2, y2, col = INK, w = 1.5, dash) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${w}"${dash ? ' stroke-dasharray="5 4"' : ''}/>`;
const line = (d, col = G, w = 2.5, fill = 'none') => `<path d="${d}" fill="${fill}" stroke="${col}" stroke-width="${w}"/>`;
/** Axes with labels; the plot runs from (70, 20) to (w - 40, h - 60). */
const plot = (title, w, h, xl, yl, body) => `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
${seg(70, 20, 70, h - 60)}${seg(70, h - 60, w - 40, h - 60)}${say((w + 30) / 2, h - 14, xl, { bold: 1 })}<g transform="rotate(-90 24 ${(h - 40) / 2})">${say(24, (h - 40) / 2, yl, { bold: 1 })}</g>
${body}
</svg></div>`;
const ticks = (xs, y) => xs.map(([x, t]) => say(x, y, t, { size: 11.5 })).join('');
const dissociation = plot('The oxyhaemoglobin dissociation curve', 580, 310, 'Partial pressure of oxygen (kPa)', 'Saturation of haemoglobin (%)',
  line('M70,250 C120,245 145,190 170,130 C195,70 240,42 330,36 L520,32') + line('M70,250 C145,248 180,205 212,140 C245,75 290,46 380,40 L520,34', RED) + say(205, 62, 'At rest', { at: 'end', fill: G, bold: 1 }) + say(300, 130, 'In exercise: Bohr shift', { at: 'start', fill: RED, bold: 1 }) + say(300, 147, 'more CO₂, more heat, lower pH', { at: 'start', size: 11.5 }) +
  [0, 50, 100].map(v => say(62, 250 - v * 2.2 + 4, v, { at: 'end', size: 11.5 })).join('') + seg(183, 101, 183, 250, GREY, 1, 1) + ticks([[183, '3.5'], [490, '13']], 266) + say(183, 280, 'muscle', { size: 11.5, fill: GREY }) + say(490, 280, 'lungs', { size: 11.5, fill: GREY }));
const continuum = plot('The energy continuum', 600, 300, 'Duration of maximal exercise', 'Share of the energy',
  line('M70,45 C110,45 120,120 150,190 C170,225 200,236 260,238 L560,239', BLUE) + line('M70,232 C100,215 120,95 165,75 C215,60 240,150 300,195 C360,225 450,232 560,234', RED) + line('M70,238 C160,232 220,190 280,130 C340,75 420,50 560,42') +
  say(82, 36, 'ATP-PC', { at: 'start', fill: BLUE, bold: 1 }) + say(178, 62, 'Glycolytic', { at: 'start', fill: RED, bold: 1 }) + say(470, 34, 'Aerobic', { fill: G, bold: 1 }) + ticks([[110, '10 s'], [180, '1 min'], [270, '3 min'], [540, '2 h']], 256));
const epoc = plot('Oxygen deficit and EPOC', 620, 300, 'Time', 'Oxygen consumption',
  `<path d="M150,205 L150,70 L330,70 C200,72 180,110 150,205 Z" fill="#fecaca"/><path d="M370,70 C385,130 400,165 440,180 C480,193 530,200 560,204 L370,205 Z" fill="#bbf7d0"/>` + line('M70,205 L150,205 C180,110 200,72 330,70 L370,70 C385,130 400,165 440,180 C480,193 530,200 580,204') + seg(150, 70, 330, 70, GREY, 1, 1) + seg(70, 205, 580, 205, GREY, 1, 1) + seg(150, 20, 150, 240, GREY, 1, 1) + seg(370, 20, 370, 240, GREY, 1, 1) + seg(425, 100, 425, 240, GREY, 1, 1) +
  say(171, 90, 'Deficit', { size: 11.5, at: 'start', bold: 1, fill: RED }) + say(110, 256, 'Rest') + say(260, 256, 'Exercise') + say(470, 256, 'Recovery') + say(290, 60, 'steady state') + say(396, 110, 'fast', { at: 'start', size: 11.5 }) + say(480, 150, 'slow: hours', { at: 'start', size: 11.5 }) + say(470, 90, 'EPOC', { bold: 1, fill: G }) + say(78, 222, 'resting level', { at: 'start', size: 11.5, fill: GREY }));
const arousal = plot('Three theories of arousal', 600, 300, 'Arousal', 'Performance',
  line('M80,232 L520,40', BLUE) + line('M80,235 C170,225 200,55 300,55 S430,225 520,235') + line('M80,238 C170,228 205,75 335,62 C352,60 356,75 356,205 C390,190 420,170 440,165', RED) + say(500, 32, 'Drive theory', { fill: BLUE, bold: 1, at: 'end' }) + say(262, 46, 'Inverted U', { fill: G, bold: 1 }) + say(366, 218, 'Catastrophe', { fill: RED, bold: 1, at: 'start' }));
const impulse = (() => { const one = (ox, t, p1, p2, s) => say(ox + 90, 20, t, { bold: 1 }) + seg(ox, 30, ox, 190) + seg(ox, 110, ox + 180, 110) + line(p1, RED, 2, '#fecaca') + line(p2, G, 2, '#bbf7d0') + say(ox + 90, 208, s, { size: 11.5 });
  return `<div style="text-align:center;margin:18px 0;break-inside:avoid"><svg viewBox="0 0 660 235" style="width:100%;max-width:660px;height:auto" role="img" aria-label="Force-time graphs in a sprint" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">` +
    one(30, 'Start: acceleration', 'M30,110 C38,132 48,132 56,110 Z', 'M56,110 C90,10 150,15 200,110 Z', 'Net impulse positive') + one(250, 'Middle: constant speed', 'M250,110 C275,175 310,175 335,110 Z', 'M335,110 C360,45 395,45 420,110 Z', 'Net impulse zero') + one(470, 'End: slowing down', 'M470,110 C495,205 560,205 590,110 Z', 'M590,110 C605,75 625,75 640,110 Z', 'Net impulse negative') +
    `<g transform="rotate(-90 14 110)">${say(14, 110, 'Horizontal force', { size: 11.5 })}</g>` + say(330, 230, 'Time in contact with the ground (red: braking, green: propulsion)', { size: 12 }) + '</svg></div>'; })();
const flight = plot('Flight paths', 580, 290, 'Horizontal distance', 'Height',
  line('M75,215 C170,10 390,10 490,228') + line('M75,215 C180,40 260,15 300,70 C322,110 330,170 332,228', RED) + say(430, 78, 'Shot: a parabola', { at: 'start', bold: 1, fill: G }) + say(292, 200, 'Shuttle: not a parabola', { at: 'end', bold: 1, fill: RED }));
const spin = plot('The effect of spin on a tennis ball', 580, 290, 'Distance', 'Height',
  line('M75,150 C190,50 300,55 420,228') + line('M75,150 C170,45 240,50 320,228', RED) + line('M75,150 C210,75 380,80 520,228', BLUE) + say(372, 205, 'No spin', { at: 'middle', fill: G, bold: 1 }) + say(248, 205, 'Topspin: dips', { at: 'end', fill: RED, bold: 1 }) + say(425, 112, 'Backspin: floats', { at: 'start', fill: BLUE, bold: 1 }));
module.exports = { heart: gcse.heart, spiro: gcse.spiro, levers: gcse.levers, planes: gcse.planes, triangle: gcse.triangle, dissociation, continuum, epoc, arousal, impulse, flight, spin,
  conduction: c('pa_cond', 'The cardiac conduction system', [['SA node', 'Sends the', 'impulse'], ['Atria', 'Contract:', 'atrial systole'], ['AV node', 'Delays about', '0.1 s'], ['Bundle of His', 'Carries it to', 'the apex'], ['Purkinje fibres', 'Ventricles', 'contract']]),
  control: c('pa_ctrl', 'How the body raises heart rate', [['Receptors', 'Chemo-, baro-,', 'proprioceptors'], ['Medulla', 'Cardiac control', 'centre'], ['Sympathetic nerve', 'or vagus nerve'], ['SA node', 'Fires faster', 'or more slowly']]),
  sliding: c('pa_slide', 'The sliding filament theory', [['Impulse', 'Calcium is', 'released'], ['Troponin', 'Moves', 'tropomyosin'], ['Cross-bridges', 'Myosin binds', 'to actin'], ['Power stroke', 'Actin is', 'pulled in'], ['ATP', 'Myosin lets go', 'and resets']]),
  aerobic: c('pa_aer', 'The aerobic system', [['Glycolysis', 'Cytoplasm:', '2 ATP'], ['Krebs cycle', 'Matrix: 2 ATP,', 'CO₂, hydrogen'], ['Electron transport', 'Cristae: 34 ATP,', 'water']]),
  periods: c('pa_per', 'A year of training', [['Preparation 1', 'General base'], ['Preparation 2', 'Specific,', 'high intensity'], ['Taper', 'Less volume'], ['Competition', 'Peak and', 'maintain'], ['Transition', 'Active rest']]),
  continua: g('pa_cont', 'Skill continua', 3, [['Open ↔ closed', 'Environment'], ['Gross ↔ fine', 'Muscles used'], ['Self ↔ externally paced', 'Timing'], ['Discrete ↔ serial ↔ continuous', 'Beginning and end'], ['High ↔ low organisation', 'Can it be split?'], ['Simple ↔ complex', 'Decisions']]),
  stages: c('pa_stage', 'Stages of learning', [['Cognitive', 'Understand,', 'many errors'], ['Associative', 'Practise,', 'fewer errors'], ['Autonomous', 'Automatic,', 'attention is free']]),
  memory: c('pa_mem', 'The multi-store model', [['Sensory store', 'Under 1 s,', 'very large'], ['Selective attention', 'Filters out', 'noise'], ['Short-term memory', '7 ± 2 items,', 'up to 30 s'], ['Long-term memory', 'No known limit', '']]),
  steiner: c('pa_st', 'Steiner’s model', [['Actual', 'productivity'], ['= Potential', 'productivity'], ['− Losses', 'coordination and', 'motivation']]),
  weiner: g('pa_wei', 'Weiner’s model of attribution', 2, [['Ability', 'Internal, stable'], ['Task difficulty', 'External, stable'], ['Effort', 'Internal, unstable'], ['Luck', 'External, unstable']]),
  bandura: c('pa_ban', 'Bandura’s observational learning', [['Attention', 'Notice the', 'key cues'], ['Retention', 'Store a', 'picture'], ['Motor reproduction', 'Be able', 'to copy'], ['Motivation', 'Want', 'to copy']]),
  tuckman: c('pa_tuck', 'How groups form', [['Forming', 'Getting to know', 'each other'], ['Storming', 'Conflict about', 'roles'], ['Norming', 'Shared rules', 'and goals'], ['Performing', 'Working as', 'a unit']]),
  timeline: c('pa_time', 'How sport developed', [['Before 1780', 'Popular', 'recreation'], ['1780 to 1900', 'Rational', 'recreation'], ['1900 to 1960', 'Amateurs and', 'professionals'], ['Since 1960', 'Media and', 'money']]),
  path: c('pa_path', 'From grassroots to excellence', [['Foundation', 'Learn basic', 'skills'], ['Participation', 'Play regularly'], ['Performance', 'Clubs, county,', 'coaching'], ['Excellence', 'Elite sport']]),
};
