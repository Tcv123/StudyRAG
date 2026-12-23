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
  mic: grid('soc_mic', 'Three things to link in a Methods in Context answer', 3, [['The method', 'its strengths', 'and limitations'], ['The people', 'pupils, teachers', 'or parents'], ['The issue', 'sensitive, hidden or', 'against the rules?']]),
  pet: grid('soc_pet', 'Three kinds of factor in choosing a method', 3, [['Practical', 'Time, money, access,', 'skills'], ['Ethical', 'Consent, harm,', 'privacy, deception'], ['Theoretical', 'Reliability, validity,', 'representativeness']]),
  theories: grid('soc_theories', 'The main theories and their key idea', 5, [['Functionalism', 'Shared values', 'keep order'], ['Marxism', 'Class conflict', 'and ideology'], ['Feminism', 'Patriarchy and', 'inequality'], ['Action theory', 'People create', 'meanings'], ['Postmodernism', 'Choice, no', 'single truth']]),
  crime: grid('soc_crime', 'Six explanations of crime', 3, [['Functionalist', 'Crime is normal;', 'strain blocks goals'], ['Subcultural', 'Groups form', 'their own values'], ['Labelling', 'Social reaction', 'creates deviance'], ['Marxist', 'Capitalism', 'causes crime'], ['Right realist', 'Choice and poor', 'socialisation'], ['Left realist', 'Deprivation and', 'marginalisation']]),
  measure: chain('soc_measure', 'How an event becomes a recorded crime', [['It happens', 'Many crimes are', 'never noticed'], ['Reported', 'Only some victims', 'tell the police'], ['Recorded', 'Police decide', 'what to log'], ['Solved', 'Only a few lead', 'to a conviction']]),
  global: grid('soc_global', 'Four linked areas of crime', 4, [['Global crime', 'Trafficking,', 'fraud, drugs'], ['Media', 'Distorted news,', 'moral panics'], ['Green crime', 'Harm to the', 'environment'], ['State crime', 'Abuse of', 'human rights']]),
  prevent: grid('soc_prevent', 'Three approaches to crime prevention', 3, [['Situational', 'Make crime harder', 'locks, CCTV'], ['Environmental', 'Stop disorder early', 'zero tolerance'], ['Social and community', 'Tackle causes', 'pre-school, jobs']]),
  family: grid('soc_family', 'Views of the family', 5, [['Functionalist', 'Meets needs of', 'all members'], ['Marxist', 'Serves', 'capitalism'], ['Feminist', 'Serves men'], ['New Right', 'Nuclear is best'], ['Personal life', 'What it means', 'to people']]),
  beliefs: grid('soc_beliefs', 'Is religion a force for stability or change?', 4, [['Functionalist', 'Stability that', 'helps everyone'], ['Marxist', 'Stability that helps', 'the ruling class'], ['Feminist', 'Stability that', 'helps men'], ['Weber', 'Ideas can', 'cause change']]),
  media: grid('soc_media', 'Who shapes media content?', 4, [['Owners', 'Manipulative', 'Marxists'], ['Journalists', 'Hegemonic', 'Marxists'], ['Audiences', 'Pluralists'], ['No one', 'Postmodernists']]),
  mobility: grid('soc_mobility', 'Four ways to describe social mobility', 4, [['Intergenerational', 'Compared with', 'parents'], ['Intragenerational', 'Within one', 'person’s life'], ['Absolute', 'How many people', 'move in total'], ['Relative', 'Chances of one class', 'against another']]),
  culture: chain('soc_culture', 'From culture to identity', [['Culture', 'Shared norms', 'and values'], ['Socialisation', 'Family, school,', 'peers, media'], ['Self', 'How we respond', 'to others'], ['Identity', 'Class, gender,', 'ethnicity, choice']]),
  health: chain('soc_health', 'How social conditions can lead to poor health', [['Low income', 'Insecure or', 'unsafe work'], ['Conditions', 'Damp housing,', 'poor diet'], ['Stress', 'Low control,', 'worry'], ['Illness', 'And less chance', 'of good care']]),
  work: grid('soc_work', 'Four explanations of poverty', 4, [['New Right', 'Welfare creates', 'dependency'], ['Marxist', 'Low wages', 'raise profit'], ['Weberian', 'Weak position in', 'the job market'], ['Feminist', 'Unpaid care,', 'unequal sharing']]),
  global2: grid('soc_global2', 'Four theories of development', 4, [['Modernisation', 'Follow the', 'West’s path'], ['Dependency', 'Rich keep', 'poor poor'], ['World-systems', 'Core, middle', 'and periphery'], ['Neoliberal', 'Free markets', 'and trade']]),
};
