/*
 * Trilogy physics pages. The separate Physics notes number their own sections,
 * so `renumber` maps them to the Trilogy spec. Required practicals, Higher Tier
 * points and checklists that those pages lack are added here.
 */
// Kept copies of the separate-science pages as they were when this config was
// written. The live pages now carry the same diagrams and extra sections.
const PHYS = 'scripts/combined-science-physics-source/';
const dia = require('./combined-science-diagrams.js');
const list = items => `<ul>\n${items.map(i => `    <li>${i}</li>`).join('\n')}\n</ul>`;
const steps = items => list(items).replace(/ul>/g, 'ol>');
const tip = text => `<div class="exam-tip">${text}</div>`;
const checklist = (name, items) => `<h2>Summary Checklist for ${name}</h2>\n\n${list(items)}`;

module.exports = [
  // ------------------------------------------------------------------ 6.1
  {
    from: PHYS + '4.1_energy.html',
    out: '6.1_energy.html',
    section: 6,
    paper: 'Physics Paper 1',
    renumber: { '4.1.3': '6.1.1.3', '4.1.4': '6.1.1.4', '4.1.5': '6.1.3' },
    move: [
      ['4.1.3 Specific Heat Capacity', '4.1.2 Conservation and Dissipation of Energy'],
      ['4.1.4 Power', '4.1.2 Conservation and Dissipation of Energy'],
    ],
    replace: [
      ['p', 'You must know and be able to apply all of these.',
        '<p>You must be able to use and rearrange all of these. For exams up to and including summer 2027, AQA gives you an equation sheet with every equation on it, so the marks are for choosing the right one, converting units and rearranging.</p>'],
    ],
    swap: [
      ['AQA GCSE Physics uses the modern', 'AQA uses the modern'],
      ['Another is using <code>g = 10 N/kg</code> when AQA specifically states <strong>9.8 N/kg</strong> for GCSE Physics (separate science).', 'Use the value of g given in the question, which is normally 9.8 N/kg.'],
      ['For GCSE separate physics, <code>c</code> only applies', 'The equation with <code>c</code> only applies'],
      ['via the photoelectric effect in semiconductor cells', 'in solar cells'],
    ],
    insert: [
      ['<h2>4.1.4 Power</h2>', `
<h3>Required Practical 14: Specific Heat Capacity of a Material</h3>

<p><strong>Aim:</strong> to find the specific heat capacity of a material, such as an aluminium or copper block, by linking the energy transferred to it with its temperature rise.</p>

${steps([
        'Measure the <strong>mass</strong> of the metal block in kg with a balance.',
        'Put an <strong>immersion heater</strong> in one hole of the block and a <strong>thermometer</strong> in the other. Add a drop of water to the thermometer hole so that heat passes well into the thermometer.',
        'Wrap the block in <strong>insulation</strong>, such as cotton wool or bubble wrap.',
        'Connect the heater to a power supply through a <strong>joulemeter</strong>. (Or use an ammeter, a voltmeter and a stopclock, and work out the energy with E = V I t.)',
        'Record the starting temperature, then switch on.',
        'Every minute, record the temperature and the energy transferred, for about ten minutes.',
        'Plot <strong>temperature</strong> (y-axis) against <strong>energy transferred</strong> (x-axis). The straight part of the graph has gradient 1 &divide; (m c), so <strong>c = 1 &divide; (gradient &times; mass)</strong>.',
      ])}

<table>
    <tr><th>Source of error</th><th>Effect</th><th>Improvement</th></tr>
    <tr><td>Energy is transferred to the surroundings</td><td>More energy is supplied than the block keeps, so the calculated value of c is <strong>too high</strong></td><td>Insulate the block well</td></tr>
    <tr><td>The heater takes time to warm up</td><td>The start of the graph is curved</td><td>Use only the straight part for the gradient</td></tr>
    <tr><td>Poor contact between block and thermometer</td><td>The temperature reading lags behind</td><td>Put water or oil in the hole</td></tr>
</table>`],
      ['<h3>Sankey Diagrams</h3>', `
<h3>Increasing Efficiency (Higher)</h3>

<p>To make a device more efficient, reduce the energy it wastes. For any device you are given, find where energy is dissipated and say how to cut it down: <strong>lubricate</strong> moving parts to reduce friction, <strong>insulate</strong> hot parts, <strong>streamline</strong> the shape to reduce air resistance, or use wires with <strong>lower resistance</strong> so they heat up less.</p>`],
      ['<li>Define specific heat capacity', '<li>Describe Required Practical 14, and explain why the measured specific heat capacity is usually too high.</li>'],
    ],
  },

  // ------------------------------------------------------------------ 6.2
  {
    from: PHYS + '4.2_electricity.html',
    out: '6.2_electricity.html',
    section: 6,
    paper: 'Physics Paper 1',
    renumber: {
      '4.2.1': '6.2.1.1', '4.2.2': '6.2.1.2', '4.2.3': '6.2.1.3', '4.2.4': '6.2.1.4',
      '4.2.5': '6.2.2', '4.2.6': '6.2.3', '4.2.7': '6.2.4.1', '4.2.8': '6.2.4.3',
    },
    drop: [['h2', '4.2.9 Static Electricity (Triple Only)']],
    dropItems: ['(Triple) Describe friction-generated', '(Triple) Explain how sparks', 'The reciprocal of total resistance'],
    cut: [
      ['<h3>Worked Example 6 — Energy Consumption', '<h2>4.2.8'],
    ],
    replace: [
      ['svg', 'Standard circuit symbols (12', dia.symbols],
      ['svg', 'Test circuit: finding', dia.testCircuit],
      ['svg', 'I-V characteristics: three', dia.iv],
      ['svg', 'LDR: resistance decreases', dia.ldr],
      ['svg', 'Series circuit: two', dia.series],
      ['svg', 'Parallel circuit: two', dia.parallel],
      ['svg', 'UK 3-pin mains', dia.cable],
      ['svg', 'National Grid: power gen', dia.grid],
      ['div', 'or residual current device', `<div class="definition">
    A <strong>circuit breaker</strong> is an automatic switch that turns the supply off very quickly if the current gets too large. Unlike a fuse it does not melt, so it can be reset instead of replaced.
</div>`],
      ['pre', 'Two resistors, 4 Ω and 12 Ω', `<pre>
Question: Two resistors, 4 Ω and 12 Ω, are connected in parallel
          to a 12 V supply. Find the current in each branch and
          the total current from the supply.

Each branch gets the full 12 V, so use I = V / R on each one.

    I₁ = 12 / 4  = 3 A
    I₂ = 12 / 12 = 1 A
    I_total = 3 + 1 = 4 A

Answer: 3 A and 1 A in the branches, 4 A in total

What this tells you: the supply gives 4 A at 12 V, so the total
resistance is 12 / 4 = 3 Ω. That is less than the smaller resistor.
</pre>`],
      ['div', 'Common error: students forget', tip('You do <strong>not</strong> have to calculate the total resistance of resistors in parallel. You do have to <strong>explain</strong> why it goes down: each extra branch gives the charge another path, so the total current from the supply is bigger for the same potential difference, and R = V &divide; I gets smaller. In series, the charge has to pass through every resistor in turn, so each one added makes the total bigger.')],
      ['div', 'Using Ohm', `<div class="definition">
    Putting V = I R into P = V I gives a second equation:<br>
    <code>P = I² R</code><br>
    This is the one to use for the energy wasted in cables: halving the current cuts the heating to a <strong>quarter</strong>.
</div>`],
      ['li', 'Know all 12', '<li>Know the standard circuit symbols and be able to draw them.</li>'],
      ['li', 'Apply parallel circuit rules', '<li>Apply parallel circuit rules: same V, currents add up, and the total resistance is less than the smallest resistor (explain why, no calculation).</li>'],
      ['li', 'Calculate electrical power', '<li>Calculate electrical power: P = V I and P = I² R.</li>\n    <li>Describe Required Practical 15 (resistance of a wire, and of resistors in series and parallel) and Required Practical 16 (I-V characteristics).</li>\n    <li>Describe how a thermistor is used in a thermostat and an LDR in automatic lights.</li>'],
      ['li', 'Identify three wires in a plug', '<li>Identify the three wires in a cable: live (brown, about 230 V), neutral (blue, close to 0 V), earth (green and yellow stripes, 0 V), and explain why the live wire can be dangerous even when a switch is off.</li>'],
    ],
    swap: [
      ['Normally safe to touch (but not recommended).', 'It is at or close to earth potential.'],
      ['(we will see this in section 4.2.8)', '(see 6.2.4.3)'],
    ],
    insert: [
      ['<h2>4.2.4 I-V Characteristics</h2>', `
<h3>Required Practical 15: Investigating Resistance</h3>

<p><strong>Part 1. How does the length of a wire affect its resistance?</strong></p>

${steps([
        'Tape a thin resistance wire (such as constantan) along a metre ruler.',
        'Connect it in series with a cell, a switch and an <strong>ammeter</strong>, using crocodile clips. Connect a <strong>voltmeter</strong> in parallel across the length of wire being tested.',
        'Set the clips 10 cm apart, close the switch, and record the potential difference and current. Open the switch between readings.',
        'Repeat for lengths up to about 100 cm.',
        'Calculate R = V &divide; I for each length and plot resistance against length.',
      ])}

<p><strong>Result:</strong> a straight line through the origin. Resistance is <strong>directly proportional</strong> to length, as long as the temperature stays the same.</p>

<p><strong>Part 2. How do resistors combine?</strong> Measure the potential difference and current for one resistor, then for two identical resistors in <strong>series</strong>, then for the same two in <strong>parallel</strong>. The series pair has <strong>double</strong> the resistance of one. The parallel pair has <strong>less</strong> than one on its own.</p>

${tip('Always say why the switch is opened between readings: a current <strong>heats the wire</strong>, and a hotter wire has a higher resistance, so the length would no longer be the only thing changing. If the line misses the origin, the usual cause is a <strong>zero error</strong> from the clip not being exactly at 0 cm, or from resistance where the clips touch the wire.')}`],
      ['<h3>Light-Dependent Resistor (LDR)</h3>', `
<h3>Required Practical 16: I-V Characteristics</h3>

${steps([
        'Connect the component (resistor, filament lamp or diode) in series with an <strong>ammeter</strong>, a <strong>variable resistor</strong> and a d.c. supply. Connect a <strong>voltmeter</strong> in parallel across the component.',
        'Use the variable resistor to change the potential difference. Record about six pairs of V and I.',
        '<strong>Swap the connections</strong> to the supply so that the current flows the other way, and take the readings again. These are the negative values.',
        'Plot I (y-axis) against V (x-axis) for each component.',
        'For the <strong>diode</strong>, add a protective resistor in series and use a milliammeter, because its current is small at first and then rises very quickly.',
      ])}`],
      ['<h2>4.2.5 Series and Parallel Circuits</h2>', `
<h3>Using LDRs and Thermistors</h3>

<table>
    <tr><th>Component</th><th>What changes</th><th>Where it is used</th></tr>
    <tr><td><strong>Thermistor</strong></td><td>Resistance falls as the temperature rises</td><td>Thermostats: the change in resistance switches heating on or off</td></tr>
    <tr><td><strong>LDR</strong></td><td>Resistance falls as the light gets brighter</td><td>Lights that switch on when it gets dark</td></tr>
</table>

<p>In a <strong>series sensing circuit</strong>, the potential difference is shared in proportion to resistance. If an LDR is in series with a fixed resistor and it gets dark, the LDR's resistance goes up, so it takes a <strong>bigger share</strong> of the potential difference. A lamp connected across the LDR would then come on.</p>`],
      ['<h2>Summary Checklist for 4.2 Electricity</h2>', `
<h3>Worked Example 6 — Transformer Currents (Higher)</h3>

<pre>
Question: A step-down transformer changes 11 000 V to 230 V.
          The current in the secondary coil is 100 A.
          Calculate the current in the primary coil.
          Assume the transformer is 100% efficient.

V_p × I_p    = V_s × I_s
11 000 × I_p = 230 × 100 = 23 000
I_p          = 23 000 / 11 000
             = 2.1 A   (2 s.f.)

Answer: 2.1 A
</pre>

<p>The voltage goes down, so the current goes <strong>up</strong> by the same factor.</p>`],
      ['<h3>Electrical Safety: Fuses and Circuit Breakers</h3>', `
<h3>Why the Live Wire is Dangerous</h3>

<p>Your body is at 0 V. If you touch the live wire there is a potential difference of about 230 V across you, so a current flows through your body to earth. This is an <strong>electric shock</strong>, and it can kill.</p>

<p>The live wire can be dangerous <strong>even when the appliance's switch is off</strong>, because the part of the wire before the switch is still at 230 V. Any connection between the live wire and earth gives a low-resistance path, so a very large current can flow and start a fire.</p>`],
    ],
  },

  // ------------------------------------------------------------------ 6.3
  {
    from: PHYS + '4.3_particle_model_of_matter.html',
    out: '6.3_particle_model_of_matter.html',
    section: 6,
    paper: 'Physics Paper 1',
    renumber: {
      '4.3.1': '6.3.1.1', '4.3.2': '6.3.1.2', '4.3.3': '6.3.2.2', '4.3.4': '6.3.2.3', '4.3.5': '6.3.3.1',
    },
    drop: [
      ['h2', '4.3.6 Increasing the Pressure of a Gas (Higher / Triple Science)'],
      ['h3', 'Why Water Has a High Specific Heat Capacity'],
      ['h3', 'Required Practical 1: Measuring Specific Heat Capacity of a Solid (or Liquid)'],
    ],
    replace: [
      ['svg', 'Changes of state (with', dia.states],
      ['svg', 'Heating curve: ice', dia.heating],
      ['div', 'Use Kelvin', tip('A question on this usually wants three linked points: the particles have <strong>more kinetic energy</strong> and move faster; they hit the walls <strong>more often</strong>; and each collision exerts a <strong>greater force</strong>. So the total force on the walls goes up, and pressure goes up. The volume must stay the same for this to be a fair explanation.')],
      ['div', 'pressure is proportional to', `<div class="definition">
    If the <strong>volume</strong> of a gas is kept the same, <strong>increasing its temperature increases its pressure</strong>.
</div>`],
      ['svg', 'Pressure vs temperature', ''],
      ['li', 'Absolute zero', ''],
    ],
    swap: [
      ['Changes of State and Internal Energy</h2>', 'Changes of State</h2>'],
      ['<h3>Internal Energy</h3>', '<h2>6.3.2.1 Internal Energy</h2>'],
      ['Required Practical 5: Measuring', 'Required Practical 17: Measuring'],
      ['<h3>Worked Example 1 — Specific Heat', '<h3>Worked Example 2 — Specific Heat'],
      ['<h3>Worked Example 1 — Melting', '<h3>Worked Example 3 — Melting'],
      ['<h3>Worked Example 2 — Boiling', '<h3>Worked Example 4 — Boiling'],
    ],
    insert: [
      ['<h2>4.3.4 Changes of State and Specific Latent Heat</h2>', '<p>The required practical for specific heat capacity (Required Practical 14) is explained in <strong>6.1 Energy</strong>.</p>'],
    ],
    end: checklist('6.3 Particle Model of Matter', [
      'Calculate density with &rho; = m &divide; V and convert between g/cm³ and kg/m³.',
      'Describe Required Practical 17 for a regular solid, an irregular solid and a liquid.',
      'Draw and describe the arrangement of particles in a solid, a liquid and a gas, and use it to explain differences in density.',
      'Name the changes of state, and explain why they are physical changes in which mass is conserved.',
      'Define internal energy as the total kinetic and potential energy of the particles.',
      'Use &Delta;E = m c &Delta;&theta; when temperature changes and E = m L when state changes.',
      'Read heating and cooling graphs, and explain the flat sections.',
      'Tell apart specific latent heat of fusion and of vaporisation, and explain why vaporisation needs more energy.',
      'Explain gas pressure using particle collisions, and explain why heating a gas at constant volume increases its pressure.',
    ]),
  },

  // ------------------------------------------------------------------ 6.4
  {
    from: PHYS + '4.4_atomic_structure.html',
    out: '6.4_atomic_structure.html',
    section: 6,
    paper: 'Physics Paper 1',
    renumber: {
      '4.4.1': '6.4.1.1', '4.4.2': '6.4.1.2', '4.4.3': '6.4.1.3', '4.4.5': '6.4.2.1',
      '4.4.6': '6.4.2.2', '4.4.7': '6.4.2.3', '4.4.8': '6.4.2.4',
    },
    drop: [
      ['h2', '4.4.9 Nuclear Fission (Triple Science)'],
      ['h2', '4.4.10 Nuclear Fusion (Triple Science)'],
      ['h3', 'Excitation and Ionisation'],
    ],
    cut: [['<h3>Background Radiation</h3>', '<div class="exam-tip">Examiners often ask about the difference between contamination']],
    replace: [
      ['svg', 'Atomic structure: nucleus', dia.atom],
      ['svg', 'Evolution of atomic', dia.models],
      ['svg', 'gold-foil scattering experiment (1909)', dia.foil],
      ['svg', 'Penetration of nuclear', dia.penetration],
      ['svg', 'Half-life decay curve: activity', dia.decay],
      ['div', 'discrete energy levels', `<div class="definition">
    Electrons are arranged at different distances from the nucleus, in <strong>energy levels</strong>. The further an electron is from the nucleus, the higher its energy level.
</div>

${list([
        'If an atom <strong>absorbs</strong> electromagnetic radiation, an electron can move <strong>further</strong> from the nucleus, to a higher energy level.',
        'If an electron moves <strong>closer</strong> to the nucleus, to a lower energy level, the atom <strong>emits</strong> electromagnetic radiation.',
        'If an atom loses one or more outer electrons, it becomes a <strong>positive ion</strong>.',
      ])}`],
      ['p', 'electrons orbit the nucleus in fixed shells', `<p>Niels Bohr adapted the nuclear model by suggesting that electrons orbit the nucleus at <strong>specific distances</strong>. His calculations agreed with experimental observations. Later experiments showed that the positive charge of any nucleus could be split into a whole number of smaller particles, each with the same positive charge: the <strong>proton</strong>.</p>`],
    ],
    swap: [
      ['<h2>4.4.4 Electron Energy Levels</h2>', '<h2>Electron Energy Levels (part of 6.4.1.1)</h2>'],
      [' (and an antineutrino)', ''],
    ],
    insert: [
      ['<h3>Half-Life Values for Common Isotopes</h3>', `
<h3>Finding Half-Life from a Graph</h3>

${steps([
        'Read the starting activity (or count-rate) from the y-axis.',
        'Halve it, and draw a line across from that value to the curve.',
        'Draw a line down to the time axis. That time is one half-life.',
        'Check by halving again: the next half should take the same time.',
      ])}

<h3>Net Decline as a Ratio (Higher)</h3>

<p>The <strong>net decline</strong> is how far the activity has fallen compared with where it started.</p>

<pre>
Question: The activity of a source is 800 Bq. Its half-life is
          6 hours. Calculate the net decline, as a ratio,
          after 18 hours.

Number of half-lives = 18 ÷ 6 = 3
800 → 400 → 200 → 100 Bq

Decline       = 800 − 100 = 700 Bq
Net decline   = 700 : 800 = 7 : 8

Answer: 7 : 8   (seven eighths of the activity has gone)
</pre>

${tip('Read the question carefully. "What fraction <strong>remains</strong>?" is 1/8 here, but the "net <strong>decline</strong>" is 7/8. Half-life questions also like the word <strong>random</strong>: you cannot say which nucleus will decay next, but with a very large number of nuclei you can predict how long half of them will take.')}`],
      ['<h3>Safety Measures</h3>', `
<table>
    <tr><th></th><th>Irradiation</th><th>Contamination</th></tr>
    <tr><td><strong>What happens</strong></td><td>The object is exposed to radiation from a source</td><td>Radioactive atoms get onto or into the object</td></tr>
    <tr><td><strong>Does the object become radioactive?</strong></td><td><strong>No</strong></td><td>It carries radioactive atoms with it, so it is a source</td></tr>
    <tr><td><strong>When does it stop?</strong></td><td>When the source is removed or shielded</td><td>Only when the atoms are removed or have decayed</td></tr>
    <tr><td><strong>Most dangerous type outside the body</strong></td><td>Gamma and beta, because they can reach the organs inside</td><td>Gamma and beta, for the same reason</td></tr>
    <tr><td><strong>Most dangerous type inside the body</strong></td><td>Not applicable</td><td><strong>Alpha</strong>, because it is the most ionising and cannot get out</td></tr>
</table>

<p>Findings about the effects of radiation on people should be <strong>published</strong> and <strong>peer reviewed</strong>, so that other scientists can check them.</p>`],
    ],
    end: checklist('6.4 Atomic Structure', [
      'Describe the structure of an atom, and give the approximate size of the atom (1 &times; 10⁻¹⁰ m) and nucleus (less than 1/10 000 of that).',
      'Work out numbers of protons, neutrons and electrons from the mass number and atomic number, and define isotopes and ions.',
      'Describe how absorbing or emitting electromagnetic radiation moves electrons between energy levels.',
      'Explain how the alpha scattering experiment led from the plum pudding model to the nuclear model, and what Bohr and Chadwick added.',
      'Compare alpha, beta, gamma and neutron radiation: what they are, how far they go in air, what stops them and how ionising they are.',
      'Choose the best type of radiation for a job and give a reason.',
      'Balance nuclear equations for alpha and beta decay.',
      'Define half-life in two ways and find it from a graph or a table.',
      '(Higher) Calculate the net decline as a ratio after a number of half-lives.',
      'Compare contamination and irradiation, and give suitable precautions.',
    ]),
  },

  // ------------------------------------------------------------------ 6.5
  {
    from: PHYS + '4.5_forces.html',
    out: '6.5_forces.html',
    section: 6,
    paper: 'Physics Paper 2',
    renumber: {
      '4.5.2': '6.5.1.3', '4.5.3': '6.5.1.4', '4.5.4': '6.5.2', '4.5.5': '6.5.3', '4.5.8': '6.5.4.1',
      '4.5.9': '6.5.4.1.5', '4.5.10': '6.5.4.2', '4.5.11': '6.5.4.3', '4.5.12': '6.5.5',
    },
    drop: [
      ['h2', '4.5.6 Moments, Levers and Gears (Higher/Triple)'],
      ['h2', '4.5.7 Pressure and Pressure in Fluids (Higher/Triple)'],
    ],
    cut: [
      ['<h3>Force and Momentum</h3>', '<svg viewBox="0 0 800 400"'],
      ['<h3>Equations of Motion (SUVAT) — Higher</h3>', '<h3>Terminal Velocity</h3>'],
      ['<p><strong>Worked example (explosion)', '<svg viewBox="0 0 800 400"'],
    ],
    replace: [
      ['svg', 'Vector triangle', dia.scale],
      ['svg', 'Free-body diagrams: flat', dia.freeBody],
      ['svg', 'Force-extension graph: linear', dia.spring],
      ['svg', 'Distance-time graph: stat', dia.dt],
      ['svg', 'Velocity-time graph: area', dia.vt],
      ['svg', 'Terminal velocity: para', dia.terminal],
      ['svg', 'Stopping distance at diff', dia.stopping],
      ['svg', 'Collision: before', dia.collision],
      ['div', 'In momentum problems, define', '<div class="exam-tip">To explain a collision, say that momentum is conserved in a closed system. Then use p = m v to compare the total momentum before with the total momentum after. A stationary object has a momentum of 0.</div>'],
      ['p', 'This is important when calculating moments', '<p>The weight of an object can be treated as acting downwards from its centre of mass. Weight is measured with a <strong>newtonmeter</strong> (a calibrated spring balance). Weight and mass are <strong>directly proportional</strong>: W &prop; m.</p>'],
      ['p', 'use the Pythagorean theorem', `<p>You find the resultant of two forces that are not in line by <strong>scale drawing</strong>:</p>

${steps([
        'Choose a scale, such as 1 cm = 1 N.',
        'Draw the first force as an arrow of the right length and direction.',
        'Draw the second force starting from the <strong>tip</strong> of the first.',
        'Join the start of the first arrow to the tip of the second. This is the resultant.',
        'Measure its length for the <strong>size</strong>, and use a protractor for the <strong>direction</strong>.',
      ])}

<p>For the forces of 3 N and 4 N in the diagram, the resultant measures 5 cm, so it is 5 N. You can check a right-angled drawing with Pythagoras.</p>

<p><strong>Resolving a force</strong> is the reverse. One force acting at an angle can be split into two <strong>components</strong> at right angles, usually horizontal and vertical, that have the same effect together.</p>`],
      ['p', 'R² = F₁² + F₂²', ''],
      ['p', 'tan(θ) = opposite', ''],
      ['p', 'F × d × cos(θ)', ''],
      ['li', 'done by the component of force', ''],
      ['div', 'Remember: work is done BY', tip('Always link work to an <strong>energy transfer</strong>. Work done against friction raises the temperature of the object and its surroundings. Convert distances to metres first, and remember that 1 N m is the same as 1 J.')],
      ['div', 'Required Practical 6 links here', `<h3>Required Practical 18: Force and Extension of a Spring</h3>

${steps([
        'Hang a spring from a clamp stand, next to a ruler. Put a heavy mass on the base so the stand cannot tip over.',
        'Fix a pointer to the bottom of the spring, and record its reading on the ruler with no load. Read at <strong>eye level</strong> to avoid parallax error.',
        'Hang a 1 N weight (a 100 g mass is about 1 N) on the spring and record the new reading.',
        '<strong>Extension = stretched length &minus; original length.</strong>',
        'Add weights one at a time, recording the extension each time. Then take them off one at a time to check that the spring goes back to its original length.',
        'Plot <strong>force</strong> (y-axis) against <strong>extension</strong> (x-axis). The gradient of the straight part is the <strong>spring constant</strong>.',
      ])}

${tip('A very common mistake is to plot the <strong>length</strong> of the spring, not its <strong>extension</strong>. Wear eye protection, because a spring under load can snap back.')}`],
    ],
    swap: [
      ['Perpendicular Forces (Higher)', 'Forces at an Angle: Scale Drawings (Higher)'],
      [', and <strong>θ</strong> is the angle between force and displacement. If the force is in the direction of motion, cos(θ) = 1, so:', ' <strong>along the line of action of the force</strong>.'],
      ['Momentum (Higher/Triple)', 'Momentum (Higher)'],
      ['Free-Body Diagrams</h3>', 'Free-Body Diagrams (Higher)</h3>'],
      ['travelled', 'travelled'],
    ],
    insert: [
      ['<h3>Hooke\'s Law</h3>', `
<p>To stretch, bend or compress an object that is <strong>not moving</strong>, more than one force is needed. With only one force the object would accelerate instead of changing shape. For example, a hanging spring is pulled down by the weight and up by the clamp.</p>`],
      ['<h3>Typical Speeds</h3>', `
<h3>Velocity in a Circle (Higher)</h3>

<p>An object moving in a circle at a <strong>constant speed</strong> has a <strong>changing velocity</strong>, because its direction is changing all the time.</p>

<h3>Average Speed</h3>

<p>Most real journeys are not at a steady speed. Use <strong>average speed = total distance &divide; total time</strong>. For example, a runner who covers 1500 m in 300 s has an average speed of 5 m/s, even if they sprinted at the end.</p>`],
      ['<h2>4.5.9 Acceleration</h2>', `
<h3>Speed from a Curved Graph (Higher)</h3>

<p>If an object is accelerating, its distance-time graph is a curve. To find the speed at one moment, draw a <strong>tangent</strong> to the curve at that time and work out the gradient of the tangent. Draw a long tangent, because a large triangle gives a more accurate gradient.</p>`],
      ['<h3>Terminal Velocity</h3>', `
<h3>Using the Velocity-Time Graph (Higher)</h3>

<p>Find the acceleration from the <strong>gradient</strong>, and the distance travelled from the <strong>area under the line</strong>. Split the area into rectangles and triangles. If the line is curved, count the squares and multiply by the distance that one square stands for.</p>

<h3>Uniform Acceleration</h3>

<div class="definition">
    For an object with constant acceleration:<br>
    <code>v² − u² = 2 a s</code><br>
    where v = final velocity (m/s), u = initial velocity (m/s), a = acceleration (m/s²), s = distance (m).
</div>

<pre>
Question: A cyclist moving at 5 m/s accelerates at 2 m/s² over
          a distance of 20 m. Calculate the final velocity.

v² − u² = 2 a s
v² − 25 = 2 × 2 × 20 = 80
v²      = 105
v       = 10.2 m/s   (3 s.f.)
</pre>

<p>Near the Earth's surface, an object falling freely accelerates at about <strong>9.8 m/s²</strong>.</p>`],
      ['<h3>Newton\'s Third Law</h3>', `
<h3>Required Practical 19: Force, Mass and Acceleration</h3>

${steps([
        'Put a trolley (or an air-track glider) on a bench. Tie a string to it, run the string over a <strong>pulley</strong>, and hang a weight stack on the end.',
        'Set up two <strong>light gates</strong> connected to a data logger, or mark the bench at equal distances and film the trolley with a timer in view.',
        'Let go. The logger gives the acceleration.',
        '<strong>Changing the force:</strong> move masses one at a time from the trolley to the weight stack. This changes the force but keeps the <strong>total mass</strong> being accelerated the same.',
        '<strong>Changing the mass:</strong> keep the weight stack the same and add masses to the trolley.',
      ])}

<p><strong>Results:</strong> acceleration is <strong>directly proportional</strong> to the resultant force (a &prop; F), and <strong>inversely proportional</strong> to the mass (a &prop; 1/m). Together these give F = m a.</p>

${tip('Why move masses <strong>from the trolley</strong> to the stack, not add new ones? The hanging weights are accelerating too. If you added new ones you would change the force <strong>and</strong> the total mass, and it would not be a fair test. A slightly sloping bench can be used to balance out <strong>friction</strong>.')}`],
      ['<h3>Braking Distance</h3>', `
<h3>Measuring Reaction Time</h3>

${steps([
        'One person holds a ruler vertically, with the 0 cm mark level with the other person\'s open finger and thumb.',
        'They drop it without warning, and the other person catches it as quickly as possible.',
        'Read the distance it fell. A shorter distance means a faster reaction.',
        'Repeat several times and calculate a mean.',
        'Repeat with a distraction, such as talking or music, and compare.',
      ])}

<p>A computer test that times how quickly you press a key is more precise, because it does not depend on reading a ruler. Typical human reaction times are 0.2 s to 0.9 s.</p>`],
      ['<h2>4.5.12 Momentum (Higher)</h2>', `
<h3>Large Decelerations</h3>

<p>The greater the braking force, the greater the deceleration and the shorter the braking distance. But very large decelerations are dangerous: the brakes can <strong>overheat</strong>, and the driver can <strong>lose control</strong>.</p>

<p><strong>(Higher)</strong> You may be asked to <strong>estimate</strong> the force. Use sensible values: a car of about 1500 kg stopping from 20 m/s in 4 s has a deceleration of 5 m/s², so the braking force &asymp; 1500 &times; 5 = 7500 N.</p>`],
    ],
    end: checklist('6.5 Forces', [
      'Tell apart scalars and vectors, and contact and non-contact forces, with examples of each.',
      'Calculate weight with W = m g, and explain how weight and mass are different.',
      'Find the resultant of two forces in a straight line; (Higher) use free-body diagrams and scale drawings, and resolve a force into components.',
      'Calculate work done with W = F s, and describe the energy transfer.',
      'Use F = k e and E<sub>e</sub> = &frac12; k e², tell apart elastic and inelastic deformation, and describe Required Practical 18.',
      'Recall typical speeds: walking 1.5 m/s, running 3 m/s, cycling 6 m/s, sound in air about 330 m/s.',
      'Draw and read distance-time and velocity-time graphs; (Higher) use tangents, gradients and areas.',
      'Use a = &Delta;v &divide; t and v² &minus; u² = 2 a s.',
      'State and use Newton\'s three laws; (Higher) explain inertia and inertial mass.',
      'Describe Required Practical 19, including how the total mass is kept the same.',
      'Explain what affects thinking distance and braking distance, and why large decelerations are dangerous.',
      '(Higher) Calculate momentum with p = m v, and use conservation of momentum to explain collisions and explosions.',
    ]),
  },

  // ------------------------------------------------------------------ 6.6
  {
    from: PHYS + '4.6_waves.html',
    out: '6.6_waves.html',
    section: 6,
    paper: 'Physics Paper 2',
    renumber: { '4.6.1': '6.6.1.1', '4.6.2': '6.6.1.2', '4.6.6': '6.6.2.1' },
    drop: [
      ['h2', '4.6.3 Sound Waves (Triple)'],
      ['h2', '4.6.4 Ultrasound (Triple)'],
      ['h2', '4.6.5 Seismic Waves (Triple)'],
      ['h2', '4.6.8 Lenses (Triple)'],
      ['h2', '4.6.9 Visible Light and Colour (Triple)'],
      ['h2', '4.6.10 Black Body Radiation (Triple)'],
      ['h3', 'Required Practical 8: Measuring Wave Speed'],
    ],
    dropItems: ['P-waves (primary seismic waves)', 'natural background from cosmic rays', 'Occupational exposure'],
    cut: [
      ['<h3>Reflection</h3>', '<h3>Refraction</h3>'],
      ['<h3>Required Practical 9: Reflection and Refraction</h3>', '<div class="exam-tip">In refraction, the normal'],
    ],
    replace: [
      ['svg', 'Transverse Wave (e.g.', dia.transverse],
      ['svg', 'Longitudinal Wave (e.g.', dia.longitudinal],
      ['svg', 'Wave Properties</text>', dia.properties],
      ['svg', 'Electromagnetic Spectrum</text>', dia.spectrum],
      ['svg', 'Refraction: Ray', dia.refraction],
      ['svg', 'Wavefronts Bending', dia.wavefronts],
      ['div', 'is the power per unit area', ''],
      ['div', 'Always check the units in calculations', tip('Always check the units in calculations: wavelength in m, frequency in Hz (1 kHz = 1000 Hz, 1 MHz = 1 000 000 Hz) and speed in m/s.')],
      ['div', 'has enough energy per photon', `<div class="definition">
    <strong>Ultraviolet, X-rays and gamma rays</strong> can harm human tissue. How much harm they do depends on the <strong>type</strong> of radiation and the size of the <strong>dose</strong>. X-rays and gamma rays are <strong>ionising</strong>: they can knock electrons off atoms, which can change (mutate) genes and cause cancer.
</div>`],
      ['td', 'Skin cancer and melanoma', '<td>Makes skin age early and increases the risk of <strong>skin cancer</strong>. It can also damage the eyes.</td>'],
      ['p', 'Radiation dose is measured in', '<p><strong>Radiation dose</strong> measures the <strong>risk of harm</strong> from exposing the body to radiation. It is measured in <strong>sieverts (Sv)</strong>, and 1000 millisieverts (mSv) = 1 Sv. You may be given doses in a table and asked to compare the risks.</p>'],
      ['ul', 'is likely fatal', ''],
      ['td', 'Sound, P-waves', '<td>Sound waves</td>'],
      ['div', 'because each photon carries', tip('Learn the order of the spectrum in both directions: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma. Going that way, <strong>frequency increases</strong> and <strong>wavelength decreases</strong>. Our eyes detect only visible light, a very small part of the spectrum.')],
    ],
    swap: [
      ['Radiation Dose and Background Radiation', 'Radiation Dose'],
      ['4.6.7 Reflection and Refraction', '6.6.2.2 Refraction (Higher)'],
      ['TV broadcasting, FM/AM radio, WiFi communication', 'Television and radio'],
      ['Heating (radiant heaters), remote control signals, thermal imaging cameras, optical fibre communication', 'Electric heaters, cooking food, infrared cameras'],
      ['Human vision, photography, displays, illumination', 'Fibre optic communications'],
      ['(compressions and rarefactions of air molecules)', '(compressions and rarefactions of the particles)'],
    ],
    insert: [
      ['<h2>4.6.2 Properties of Waves</h2>', `
<h3>Evidence that the Wave Moves, not the Material</h3>

${list([
        '<strong>Water ripples:</strong> a floating cork or toy duck bobs up and down as ripples pass. It does not travel along with them.',
        '<strong>Sound:</strong> when a person speaks, sound reaches you, but there is no wind of air moving from them to you.',
      ])}`],
      ['<h2>4.6.6 Electromagnetic Spectrum</h2>', `
<h3>Measuring the Speed of Sound in Air</h3>

${steps([
        'Two people stand a measured distance apart, at least 100 m, in an open space.',
        'One bangs two blocks of wood together, so that the other can see it as well as hear it.',
        'The other starts a stopwatch when they <strong>see</strong> the blocks meet and stops it when they <strong>hear</strong> the bang.',
        'Repeat, calculate a mean time, then use <strong>speed = distance &divide; time</strong>. The answer should be about 330 m/s.',
      ])}

<p>Reaction time is the biggest error. A longer distance makes it matter less. Two microphones connected to a data logger avoid the problem altogether.</p>

<h3>Required Practical 20: Measuring Waves</h3>

<p><strong>In a liquid (ripple tank)</strong></p>

${steps([
        'Fill the tank with about 5 mm of water, and hang a vibrating bar so that it just touches the surface. Shine a lamp from above so that the ripples cast shadows on white card below.',
        '<strong>Wavelength:</strong> use a ruler to measure across ten waves and divide by ten. A photo of the shadows makes this easier.',
        '<strong>Frequency:</strong> count the waves that pass a point in ten seconds and divide by ten.',
        '<strong>Speed:</strong> multiply frequency by wavelength.',
      ])}

<p><strong>In a solid (stretched string)</strong></p>

${steps([
        'Attach a string to a vibration generator at one end, and pass it over a pulley to a hanging mass at the other.',
        'Change the frequency until the string shows a clear, still pattern of loops.',
        'Measure across as many loops as you can and divide by the number of loops. Each loop is <strong>half a wavelength</strong>, so double it.',
        'Read the frequency from the signal generator, then calculate v = f &times; &lambda;.',
      ])}

${tip('Measuring <strong>several waves and dividing</strong> is the key idea in this practical. It makes the percentage uncertainty in one wavelength much smaller. Questions also ask whether the equipment is suitable: a ripple tank works well at low frequencies, because at high frequencies the ripples are too close together to measure.')}`],
      ['<h3>Dangers of EM Radiation', `
<h3>Why Each Wave Suits Its Use (Higher)</h3>

<table>
    <tr><th>Wave</th><th>Why it is suitable</th></tr>
    <tr><td>Radio waves</td><td>Travel long distances through air and can spread around hills and buildings</td></tr>
    <tr><td>Microwaves</td><td>Some pass through the atmosphere to reach satellites; some are absorbed by water in food and heat it</td></tr>
    <tr><td>Infrared</td><td>Absorbed by the surface of food and objects, so it warms them; given out by warm objects, so cameras can detect it</td></tr>
    <tr><td>Visible light</td><td>Passes along glass fibres with little loss, and carries a lot of information</td></tr>
    <tr><td>Ultraviolet</td><td>Makes some coatings glow, so lamps can give out visible light without wasting much energy as heat</td></tr>
    <tr><td>X-rays</td><td>Pass through soft tissue but are absorbed by bone, so they make an image of the inside of the body</td></tr>
    <tr><td>Gamma rays</td><td>Pass right through the body, so tracers can be detected outside it; high doses kill cancer cells</td></tr>
</table>

<h3>Making and Detecting Radio Waves (Higher)</h3>

<p>Radio waves can be produced by <strong>oscillations in electrical circuits</strong>. When radio waves are absorbed by an aerial, they can create an <strong>alternating current</strong> in it with the <strong>same frequency</strong> as the wave. This is how a radio picks up a signal.</p>

<h3>Where Electromagnetic Waves Come From</h3>

<p>Changes in <strong>atoms</strong> and in the <strong>nuclei</strong> of atoms can make electromagnetic waves be given out or absorbed, over a wide range of frequencies. <strong>Gamma rays</strong> come from changes in the <strong>nucleus</strong>.</p>`],
      ['<h2>Summary Table: Wave Types and Properties</h2>', `
<h2>Required Practical 21: Infrared Radiation and Surfaces</h2>

<p><strong>Aim:</strong> to find out how the type of surface affects how much infrared radiation it gives out.</p>

${steps([
        'Put a <strong>Leslie cube</strong> on a heatproof mat. This is a hollow metal cube whose four sides are different: matt black, shiny black, matt white and shiny silver.',
        'Fill it with very hot water and put the lid on.',
        'Hold an <strong>infrared detector</strong> at the same distance from each side, and record the reading once it is steady.',
        'Repeat and calculate a mean for each surface.',
      ])}

<table>
    <tr><th>Surface</th><th>Emitting infrared</th><th>Absorbing infrared</th></tr>
    <tr><td><strong>Matt black</strong></td><td>Best</td><td>Best</td></tr>
    <tr><td><strong>Shiny silver</strong></td><td>Worst</td><td>Worst (it reflects most of it)</td></tr>
</table>

<p>To test <strong>absorbing</strong>, paint two metal plates, one matt black and one shiny silver. Stick a drawing pin to the back of each with wax, and put a heater the same distance from both. The pin falls off the matt black plate first.</p>

${tip('The <strong>distance</strong> to the detector must be the same each time, because the reading falls as you move away. Bar charts, not line graphs, are right for this practical, because the type of surface is a <strong>categoric</strong> variable.')}`],
    ],
    end: checklist('6.6 Waves', [
      'Describe transverse and longitudinal waves with examples, and give evidence that waves transfer energy and not material.',
      'Label amplitude and wavelength, and use T = 1 &divide; f and v = f &lambda;.',
      'Describe how to measure the speed of sound in air, and Required Practical 20 for a ripple tank and a string.',
      'List the electromagnetic spectrum in order, with uses of each part.',
      '(Higher) Explain why each type of wave suits its use, and how radio waves are made and detected.',
      'Describe the dangers of ultraviolet, X-rays and gamma rays, and compare risks using radiation dose.',
      '(Higher) Draw ray diagrams and wavefront diagrams for refraction, and explain it using the change in speed.',
      'Describe Required Practical 21, and compare how surfaces emit and absorb infrared radiation.',
    ]),
  },

  // ------------------------------------------------------------------ 6.7
  {
    from: PHYS + '4.7_magnetism_and_electromagnetism.html',
    out: '6.7_magnetism_and_electromagnetism.html',
    section: 6,
    paper: 'Physics Paper 2',
    renumber: {
      '4.7.1': '6.7.1.1', '4.7.2': '6.7.1.2', '4.7.4': '6.7.2.1', '4.7.6': '6.7.2.2', '4.7.7': '6.7.2.3',
    },
    drop: [
      ['h2', '4.7.8 Loudspeakers and Microphones (Triple Only)'],
      ['h2', '4.7.9 Induced Potential, Generators, and Lenz\'s Law (Triple Only)'],
      ['h2', '4.7.10 A.C. Generator (Alternator) and D.C. Dynamo (Triple Only)'],
      ['h2', '4.7.11 Transformers (Triple Only)'],
      ['h2', '4.7.12 The National Grid'],
      ['h2', 'Summary Table: A.C. Generator vs D.C. Dynamo'],
      ['h2', 'Summary Table: Motor Effect vs Generator Effect'],
    ],
    dropItems: ['Coil in electromagnet field vibrates'],
    replace: [
      ['svg', 'Magnetic Field Around a Bar', dia.barMagnet],
      ['svg', 'Right-Hand Grip Rule for', dia.wire],
      ['svg', 'Magnetic Field Inside', dia.solenoid],
      ['svg', "Fleming's Left-Hand Rule (Motor", dia.fleming],
      ['svg', 'Simple D.C.', dia.motor],
      ['li', 'Always magnetic (e.g. steel', '<li><strong>Permanent magnets:</strong> produce their own magnetic field all the time. They are usually made of steel or special alloys.</li>'],
      ['li', 'Only magnetic when placed near', '<li><strong>Induced magnets:</strong> become magnets when they are placed in a magnetic field. When they are taken away they lose most or all of their magnetism quickly.</li>'],
      ['p', 'Point your right thumb', '<p><strong>Right-hand grip rule:</strong> point your right thumb in the direction of the current along the wire. Your fingers curl in the direction of the magnetic field lines around it.</p>'],
      ['li', 'the field weakens rapidly', '<li><strong>Stronger closer to the wire</strong>, and weaker further away.</li>'],
    ],
    swap: [
      [' (or <strong>Lorentz force</strong>)', ''],
      ['<h2>4.7.3 Earth\'s Magnetic Field</h2>', '<h2>Earth\'s Magnetic Field (part of 6.7.1.2)</h2>'],
      ['<h2>4.7.5 Solenoid (Coil)</h2>', '<h2>Solenoids and Electromagnets (part of 6.7.2.1)</h2>'],
      ['4.7.6 Motor Effect', '4.7.6 The Motor Effect and Fleming\'s Left-Hand Rule (Higher)'],
      ['4.7.7 Electric Motor', '4.7.7 Electric Motors (Higher)'],
      ['They are the basis of motors, speakers, and many industrial applications.', 'Adding an iron core also increases it.'],
      ['Left hand, Lorentz force.', 'Left hand for motors.'],
    ],
    insert: [
      ['<h2>4.7.2 Magnetic Fields</h2>', `
<p>The four <strong>magnetic materials</strong> to learn are <strong>iron, steel, cobalt and nickel</strong>.</p>`],
      ['<h3>Direction of the Field</h3>', `
<p><strong>Showing it:</strong> put a plotting compass near a wire. When the current is switched on, the needle turns. When the current is reversed, the needle points the other way.</p>`],
    ],
    end: checklist('6.7 Magnetism and Electromagnetism', [
      'Describe attraction and repulsion between poles, and explain the difference between permanent and induced magnets.',
      'Name the four magnetic materials: iron, steel, cobalt and nickel.',
      'Draw the field around a bar magnet, and describe how to plot it with a compass.',
      'Explain how a compass gives evidence that the Earth\'s core is magnetic.',
      'Draw the field around a straight wire and a solenoid, and say what affects its strength.',
      'Explain why coiling a wire and adding an iron core makes a stronger magnet.',
      '(Higher) Use Fleming\'s left-hand rule, and F = B I l for a wire at right angles to the field.',
      '(Higher) Explain how the forces on a coil make an electric motor turn, and what the split-ring commutator does.',
    ]),
  },
];
