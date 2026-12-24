/* Diagrams for the GCSE Psychology notes, drawn for the site as inline SVG. */
const { chain, grid } = require('../sociology-aqa-alevel/diagrams.js');
const orange = s => s.replace(/#115e59/g, '#9a3412').replace(/#ccfbf1/g, '#ffedd5').replace(/#f0fdfa/g, '#fff7ed');
const c = (id, title, items) => orange(chain(id, title, items));
const g = (id, title, n, items) => orange(grid(id, title, n, items));
const svg = (w, h, title, body) => `<div style="text-align:center;margin:18px 0;break-inside:avoid">
<svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:${w}px;height:auto" role="img" aria-label="${title}" font-family="-apple-system, 'Segoe UI', Roboto, sans-serif">
${body}
</svg></div>`;
const t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" text-anchor="${o.a || 'middle'}" font-size="${o.s || 13}" font-weight="${o.b ? 700 : 400}" fill="${o.c || '#1f2937'}">${s}</text>`;
const axes = (x0, y0, w, h) => `<path d="M${x0},${y0 - h} V${y0} H${x0 + w}" fill="none" stroke="#1f2937" stroke-width="1.5"/>`;
const L = '#c2410c';
const dots = (ox, pts, name) => axes(ox, 150, 160, 120) + pts.map(([a, b]) => `<circle cx="${ox + a}" cy="${150 - b}" r="4" fill="${L}"/>`).join('') + t(ox + 80, 175, name, { b: 1 });
const stage = { W: 30, R: 55, 1: 80, 2: 105, 3: 130, 4: 155 };
const night = [['W', 0.3], [1, 0.2], [2, 0.5], [3, 0.4], [4, 0.6], [3, 0.2], [2, 0.3], ['R', 0.3], [2, 0.6], [3, 0.4], [4, 0.4], [2, 0.3], ['R', 0.5], [2, 0.8], [3, 0.2], [2, 0.3], ['R', 0.7], [2, 0.6], ['R', 0.8], ['W', 0.2]];
let nx = 90; const step = 560 / night.reduce((a, b) => a + b[1], 0);
const path = night.map(([s, d], i) => { const r = `${i ? 'L' : 'M'}${nx.toFixed(1)},${stage[s]} L${(nx + d * step).toFixed(1)},${stage[s]}`; nx += d * step; return r; }).join(' ');
module.exports = {
  msm: c('pg_msm', 'The multi-store model of memory', [['Sensory', 'Less than', 'a few seconds'], ['Short-term', '5 to 9 items', 'up to 30 seconds'], ['Long-term', 'No known limit', 'up to a lifetime']]),
  process: c('pg_proc', 'The three processes of memory', [['Encoding', 'Changing', 'information'], ['Storage', 'Keeping', 'information'], ['Retrieval', 'Getting it', 'back']]),
  serial: svg(520, 230, 'The serial position curve', axes(70, 180, 400, 140) + `<path d="M80,75 C120,95 150,140 210,145 S330,145 360,120 S430,60 460,50" fill="none" stroke="${L}" stroke-width="3"/>` + t(115, 60, 'Primacy effect', { b: 1 }) + t(270, 130, 'Middle words forgotten') + t(400, 45, 'Recency effect', { b: 1 }) + t(270, 210, 'Position of word in the list') + `<g transform="rotate(-90 40 110)">${t(40, 110, 'Words recalled')}</g>`),
  gregory: c('pg_greg', 'How perception works in Gregory’s theory', [['Cues', 'Information from', 'the senses'], ['Past experience', 'What we', 'already know'], ['Hypothesis', 'Our best', 'guess'], ['Perception', 'What we', 'think we see']]),
  piaget: c('pg_piag', 'Piaget’s four stages', [['Sensorimotor', '0 to 2 years', 'Object permanence'], ['Pre-operational', '2 to 7 years', 'Egocentric'], ['Concrete', '7 to 11 years', 'Can conserve'], ['Formal', '11 years and over', 'Abstract ideas']]),
  mindset: g('pg_mind', 'Two mindsets', 2, [['Fixed mindset', '“I’m just not clever.”', 'Gives up'], ['Growth mindset', '“I can’t do it yet.”', 'Tries again']]),
  designs: g('pg_des', 'Three experimental designs', 3, [['Independent groups', 'Different people', 'in each condition'], ['Repeated measures', 'The same people', 'in each condition'], ['Matched pairs', 'Different people,', 'paired as alike']]),
  scatter: svg(620, 190, 'Positive, negative and no correlation', dots(30, [[15, 15], [35, 30], [50, 35], [70, 60], [90, 65], [110, 90], [135, 100]], 'Positive') + dots(230, [[15, 105], [35, 90], [55, 80], [75, 60], [95, 50], [115, 25], [140, 15]], 'Negative') + dots(430, [[20, 80], [40, 25], [60, 95], [80, 50], [100, 100], [120, 20], [140, 70]], 'None')),
  normal: svg(460, 220, 'A normal distribution', axes(40, 170, 380, 130) + `<path d="M50,168 C130,165 160,50 230,50 S330,165 410,168" fill="none" stroke="${L}" stroke-width="3"/><path d="M230,50 V170" stroke="#6b7280" stroke-dasharray="5 4"/>` + t(230, 195, 'Mean, median and mode') + t(230, 35, 'Same shape on both sides')),
  obey: g('pg_obey', 'What affects obedience', 2, [['Social factors', 'Authority, uniform,', 'closeness, culture'], ['Dispositional factors', 'Personality,', 'upbringing']]),
  synapse: c('pg_syn', 'How a message crosses a synapse', [['Signal arrives', 'at the end of', 'the first neuron'], ['Release', 'Neurotransmitters', 'cross the gap'], ['Receptors', 'They fit the', 'next neuron'], ['Reuptake', 'Left-over chemical', 'is taken back']]),
  neurons: c('pg_neu', 'Three types of neuron', [['Sensory', 'From senses', 'to the CNS'], ['Relay', 'Inside', 'the CNS'], ['Motor', 'From the CNS', 'to muscles']]),
  lobes: g('pg_lobe', 'The main parts of the brain', 5, [['Frontal', 'Planning,', 'movement'], ['Parietal', 'Touch,', 'space'], ['Temporal', 'Hearing,', 'memory'], ['Occipital', 'Vision'], ['Cerebellum', 'Balance,', 'coordination']]),
  cbt: c('pg_cbt', 'How thoughts affect behaviour', [['Event', 'What', 'happens'], ['Thoughts', 'How we', 'explain it'], ['Feelings', 'How it makes', 'us feel'], ['Behaviour', 'What we', 'do']]),
  slt: c('pg_slt', 'Social learning', [['Observe', 'Watch a', 'role model'], ['Identify', 'Want to be', 'like them'], ['Reward seen', 'Vicarious', 'reinforcement'], ['Imitate', 'Copy the', 'behaviour']]),
  eysenck: g('pg_eys', 'Eysenck’s personality types', 3, [['Extraversion', 'Seeks excitement'], ['Neuroticism', 'Unstable emotions'], ['Psychoticism', 'Cold, aggressive']]),
  maslow: svg(420, 250, 'Maslow’s hierarchy of needs', ['Self-actualisation', 'Esteem', 'Love and belonging', 'Safety', 'Basic needs: food, sleep'].map((s, i) => `<rect x="${130 - i * 28}" y="${10 + i * 46}" width="${160 + i * 56}" height="40" rx="6" fill="${i % 2 ? '#fff7ed' : '#ffedd5'}" stroke="#9a3412"/>` + t(210, 35 + i * 46, s, { b: 1 })).join('')),
  night: svg(680, 200, 'The stages of sleep through one night', Object.entries(stage).map(([s, y]) => t(80, y + 4, s === 'W' ? 'Awake' : s === 'R' ? 'REM' : `Stage ${s}`, { a: 'end', s: 12 }) + `<path d="M90,${y} H650" stroke="#e5e7eb"/>`).join('') + `<path d="${path}" fill="none" stroke="${L}" stroke-width="2.5"/>` + t(370, 190, 'Hours of sleep (about 90 minutes for each cycle)', { s: 12 })),
  dream: c('pg_dream', 'Activation-synthesis', [['REM sleep', 'Pons sends', 'random signals'], ['Blockade', 'Senses and', 'muscles shut off'], ['Synthesis', 'Cortex makes', 'sense of signals'], ['Dream', 'A strange', 'story']]),
};
