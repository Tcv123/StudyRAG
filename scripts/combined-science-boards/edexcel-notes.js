/*
 * Edexcel GCSE Combined Science (1SC0) notes: which section comes from where.
 * Topic numbers and content follow Edexcel's specification. Points marked B, C
 * or P in the separate-science specifications are left out.
 */
const B = 'biology-edexcel-gcse/', C = 'chemistry-edexcel-gcse/', P = 'physics-edexcel-gcse/', A = 'combined-science-aqa-gcse/';
const CP = { b: `${B}required_practicals`, p: `${P}required_practicals` };

const page = (id, file, title, paper, rest) => ({ id, file, title, paper, ...rest });

module.exports = {
  title: 'Edexcel GCSE (9-1) Combined Science (1SC0)',
  short: 'Edexcel GCSE Combined Science',
  swap: [
    [/<p>The core practical for specific heat capacity[^<]*is explained in <strong>6\.1 Energy<\/strong>\.<\/p>\s*/g, ''],
    [' was covered in 5.4. It infects', ' infects'],
    [/Required Practical \d+/g, 'Core Practical'],
    [/required practical/g, 'core practical'],
  ],
  pages: [
    page('B1', 'key_concepts_in_biology', 'Key Concepts in Biology', 'Biology Papers 1 and 2', {
      base: `${B}1`,
      drop: ['Food Tests', 'Uses of Energy in the Body'],
      swap: [[" (Fick's Law)", '']],
      sections: [
        ['Core Practical: Using a Light Microscope', [CP.b, 'CP 1.6']],
        ['Core Practical: pH and Enzyme Activity', [CP.b, 'CP 1.10']],
        ['Core Practical: Osmosis in Potatoes', [CP.b, 'CP 1.16']],
      ],
    }),
    page('B2', 'cells_and_control', 'Cells and Control', 'Biology Paper 1', {
      base: `${B}2`,
      drop: ['The Brain', 'Investigating Brain Function', 'The Eye', 'How the Eye Focuses', 'Eye Defects'],
      cutRows: ['Accommodation', 'Myopia', 'Hyperopia'],
    }),
    page('B3', 'genetics', 'Genetics', 'Biology Paper 1', {
      base: `${B}3`,
      drop: ['Sexual vs Asexual', 'Mutations in Non-Coding DNA', 'Mendel, Codominance'],
    }),
    page('B4', 'natural_selection_and_genetic_modification', 'Natural Selection and Genetic Modification', 'Biology Paper 1', {
      base: `${B}4`,
      drop: ['Tissue Culture in Plants', 'Tissue Culture in Animals', 'Fertilisers and Biological Control', 'The pentadactyl limb', 'Agrobacterium'],
    }),
    page('B5', 'health_disease_and_medicines', 'Health, Disease and the Development of Medicines', 'Biology Paper 1', {
      base: `${B}5`,
      drop: ['The lytic cycle', 'Stomach Ulcers', 'Ebola', 'Plant Defences', 'Herd immunity', 'Monoclonal'],
      cutRows: ['Ebola', 'Stomach ulcer', 'Herd immunity', 'Monoclonal'],
      swap: [['influenza, Ebola, measles', 'influenza, measles'], ['Vaccines and Herd Immunity</h2>', 'Vaccines</h2>']],
    }),
    page('B6', 'plant_structures_and_functions', 'Plant Structures and Their Functions', 'Biology Paper 2', {
      base: `${B}6`,
      drop: ['Leaf Structure', 'Plant Hormones', 'Tropisms', 'Uses of Plant Hormones'],
      cutRows: ['Tropism', 'Auxin', 'Gibberellin', 'Ethene'],
      sections: [['Core Practical: Light Intensity and Photosynthesis', [CP.b, 'CP 6.5']]],
    }),
    page('B7', 'animal_coordination_and_homeostasis', 'Animal Coordination, Control and Homeostasis', 'Biology Paper 2', {
      base: `${B}7`,
      drop: ['ADH and Water Balance', 'The Kidney', 'Urea Formation', 'Kidney Failure', 'Thermoregulation'],
      cutRows: ['ADH', 'Osmoregulation', 'Nephron', 'Ultrafiltration', 'Selective reabsorption', 'Urea', 'Deamination', 'Dialysis', 'Vasodilation', 'Vasoconstriction'],
      swap: [['FSH, LH, ADH, growth hormone', 'FSH, LH, growth hormone'], ['FSH, LH, ADH and growth hormone', 'FSH, LH and growth hormone']],
    }),
    page('B8', 'exchange_and_transport_in_animals', 'Exchange and Transport in Animals', 'Biology Paper 2', {
      base: `${B}8`,
      swap: [[/ \(Fick's law:[^)]*\)/, '']],
      sections: [['Core Practical: Rate of Respiration', [CP.b, 'CP 8.11']]],
    }),
    page('B9', 'ecosystems_and_material_cycles', 'Ecosystems and Material Cycles', 'Biology Paper 2', {
      base: `${B}9`,
      drop: ['Pyramids', 'Energy Transfer Efficiency', 'Capture-Recapture', 'Fieldwork on Decomposition', 'Factors affecting the rate of decomp', 'Food Security', 'Indicator species'],
      sections: [['Core Practical: Quadrats and Belt Transects', [CP.b, 'CP 9.5']]],
      cut: [['li', 'For mobile animals (snails']],
    }),

    page('C1', 'key_concepts_in_chemistry', 'Key Concepts in Chemistry', 'Chemistry Papers 1 and 2', { base: `${C}1` }),
    page('C2', 'states_of_matter_and_mixtures', 'States of Matter and Mixtures', 'Chemistry Paper 1', { base: `${C}2` }),
    page('C3', 'chemical_changes', 'Chemical Changes', 'Chemistry Paper 1', { base: `${C}3` }),
    page('C4', 'extracting_metals_and_equilibria', 'Extracting Metals and Equilibria', 'Chemistry Paper 1', { base: `${C}4`, swap: [[' (Edexcel 1CH0)', ''], [', is chemistry-only content in Topic 5 &mdash; but the equilibrium reasoning below is needed for both.', ' goes beyond this course, but you do need the equilibrium reasoning below.']] }),
    page('C6', 'groups_in_the_periodic_table', 'Groups in the Periodic Table', 'Chemistry Paper 2', { base: `${C}6` }),
    page('C7', 'rates_of_reaction_and_energy_changes', 'Rates of Reaction and Energy Changes', 'Chemistry Paper 2', { base: `${C}7`, swap: [[' Fermentation is covered in more detail (making ethanol solution) in Topic 9.', '']] }),
    page('C8', 'fuels_and_earth_science', 'Fuels and Earth Science', 'Chemistry Paper 2', { base: `${C}8`, swap: [[' (fuel cells are covered in Topic 5)', '']] }),

    page('P1', 'key_concepts_of_physics', 'Key Concepts of Physics', 'Physics Papers 1 and 2', { base: `${P}1` }),
    page('P2', 'motion_and_forces', 'Motion and Forces', 'Physics Paper 1', {
      sections: [
        ['Distance, Displacement, Speed and Velocity', [`${A}6.5`, 'Distance, Displacement']],
        ['Acceleration', [`${A}6.5`, 'Acceleration', { drop: ['Terminal Velocity'] }]],
        ['Newton\'s Laws of Motion', [`${A}6.5`, 'Newton\'s Laws', { drop: ['Required Practical 19'] }]],
        ['Core Practical: Force, Mass and Acceleration', [CP.p, 'CP1']],
        ['Weight', [`${A}6.5`, 'Gravity and Weight', { drop: ['Centre of Mass'] }], [`${A}6.5`, 'Terminal Velocity', { keep: true }]],
        ['Inertial Mass (Higher)', [`${P}2`, 'Inertial Mass']],
        ['Momentum (Higher)', [`${A}6.5`, 'Momentum'], [`${P}2`, 'Force and Change in Momentum', { keep: true }]],
        ['Stopping Distances', [`${A}6.5`, 'Stopping Distance']],
      ],
      points: [
        'Velocity, displacement, acceleration, force and momentum are vectors: give a direction.',
        'Distance–time gradient = speed. Velocity–time gradient = acceleration, and the area under it = distance.',
        'F = m × a. If the resultant force is zero, the velocity does not change.',
        'Edexcel usually gives g as 10 N/kg. Use the value in the question.',
        'Weight = mass × gravitational field strength (g is about 10 N/kg on Earth).',
        'Momentum = mass × velocity, and total momentum is conserved in a collision (Higher).',
        'Stopping distance = thinking distance + braking distance.',
      ],
    }),
    page('P3', 'conservation_of_energy', 'Conservation of Energy', 'Physics Paper 1', {
      sections: [
        ['Energy Stores and Transfers', [`${A}6.1`, 'Energy Changes in a System']],
        ['Efficiency and Reducing Wasted Energy', [`${A}6.1`, 'Conservation and Dissipation']],
        ['Energy Resources', [`${A}6.1`, 'National and Global Energy']],
      ],
      swap: [['Key Equations in 6.1.1', 'Key Equations'], ['AQA uses the modern', 'We use the modern'], ['AQA gives you', 'you are given']],
      points: [
        'Energy cannot be created or destroyed, only transferred between stores.',
        'Kinetic energy = ½ × m × v². Change in gravitational potential energy = m × g × Δh.',
        'In every transfer some energy is dissipated, so it is stored in less useful ways.',
        'Efficiency = useful energy transferred ÷ total energy supplied. It is never more than 1 (100%).',
        'Lubrication and thermal insulation reduce wasted energy. Thick walls with low thermal conductivity keep a building warm for longer.',
        'Renewable: biofuel, wind, hydroelectric, tidal, solar. Non-renewable: fossil fuels and nuclear.',
      ],
    }),
    page('P4', 'waves', 'Waves', 'Physics Paper 1', {
      sections: [
        ['Transverse and Longitudinal Waves', [`${A}6.6`, 'Transverse and Longitudinal Waves']],
        ['Properties of Waves', [`${A}6.6`, 'Properties of Waves', { drop: ['Required Practical 20'] }]],
        ['Waves at a Boundary', `
<p>When a wave meets the boundary between two materials, some or all of these can happen:</p>
<ul>
  <li><strong>Reflection</strong>: the wave bounces back from the boundary.</li>
  <li><strong>Refraction</strong>: the wave changes speed, and changes direction if it arrives at an angle.</li>
  <li><strong>Transmission</strong>: the wave passes through the material.</li>
  <li><strong>Absorption</strong>: energy is transferred from the wave to the material, which warms up.</li>
</ul>
<p>Which of these happens most depends on the material and on the <strong>wavelength</strong>. Glass transmits visible light but absorbs much ultraviolet. Thick curtains absorb high-pitched sounds much better than low-pitched ones.</p>`,
          [`${A}6.6`, 'Refraction (Higher)']],
        ['Core Practical: Waves in a Fluid and a Solid', [CP.p, 'CP2']],
      ],
      points: [
        'Waves transfer energy and information without transferring matter.',
        'Transverse: vibrations at right angles to the direction of travel. Longitudinal: vibrations along it.',
        'Wave speed = frequency × wavelength, and wave speed = distance ÷ time.',
        'When a wave refracts, its speed and wavelength change but its frequency does not.',
        'Materials can absorb, transmit, refract or reflect a wave, depending on its wavelength.',
      ],
    }),
    page('P5', 'light_and_the_electromagnetic_spectrum', 'Light and the Electromagnetic Spectrum', 'Physics Paper 1', {
      sections: [
        ['The Electromagnetic Spectrum', [`${A}6.6`, 'Electromagnetic Spectrum', { drop: ['Radiation Dose'] }]],
        ['Refraction of Light', `
<p>Light travels more slowly in glass and water than in air. When a ray goes from air into glass at an angle, it slows down and bends <strong>towards the normal</strong>. When it leaves the glass, it speeds up and bends <strong>away from the normal</strong>. A ray along the normal does not bend.</p>
<p>Different wavelengths are slowed by slightly different amounts, so a prism spreads white light into a spectrum. Violet is refracted most and red least.</p>`],
        ['Core Practical: Refraction in a Glass Block', [CP.p, 'CP3']],
      ],
      swap: [],
      points: [
        'Electromagnetic waves are transverse and all travel at the same speed in a vacuum.',
        'Order from longest wavelength: radio, microwave, infrared, visible, ultraviolet, X-ray, gamma.',
        'Our eyes detect only visible light.',
        'The higher the frequency, the greater the possible danger.',
        'Microwaves heat cells inside the body, infrared burns skin, ultraviolet damages skin and eyes, and X-rays and gamma rays can cause mutations.',
        'Radio waves are produced by, and can cause, oscillations in electrical circuits (Higher).',
      ],
    }),
    page('P6', 'radioactivity', 'Radioactivity', 'Physics Paper 1', {
      sections: [
        ['The Structure of the Atom', [`${A}6.4`, 'The Structure of the Atom']],
        ['Isotopes', [`${A}6.4`, 'Mass Number']],
        ['Electron Orbits', [`${A}6.4`, 'Electron Energy Levels']],
        ['How the Model of the Atom Changed', [`${A}6.4`, 'Development of the Model']],
        ['Nuclear Radiation', [`${A}6.4`, 'Radioactive Decay and Nuclear Radiation'], `
<h3>Positron Emission (&beta;<sup>+</sup>)</h3>
<p>In &beta;<sup>+</sup> decay a proton in the nucleus becomes a neutron and a <strong>positron</strong>. A positron has the same mass as an electron but a charge of +1. The mass number stays the same and the atomic number goes <strong>down</strong> by 1.</p>`],
        ['Background Radiation and Detecting Radiation', `
<p><strong>Background radiation</strong> is the low level of ionising radiation that is around us all the time. It comes from:</p>
<ul>
  <li><strong>the Earth</strong>: radon gas from rocks (the biggest source in the UK), rocks and soil, food and drink</li>
  <li><strong>space</strong>: cosmic rays</li>
  <li><strong>people</strong>: mainly medical uses such as X-rays, with a very small amount from nuclear power and past weapons tests</li>
</ul>
<p>Radiation can be measured with:</p>
<ul>
  <li><strong>photographic film</strong>, which goes darker the more radiation it absorbs. Workers wear film badges to check their dose.</li>
  <li>a <strong>Geiger–Müller (GM) tube</strong> joined to a counter, which counts each time radiation is detected.</li>
</ul>
<div class="exam-tip">Measure the background count first with no source nearby. Subtract it from every reading to get the corrected count.</div>`],
        ['Nuclear Equations', [`${A}6.4`, 'Nuclear Equations']],
        ['Half-Life', [`${A}6.4`, 'Half-Life and Radioactive Decay']],
        ['Contamination, Irradiation and Safety', [`${A}6.4`, 'Radioactive Contamination', { drop: ['Uses of Nuclear Radiation'] }]],
      ],
      swap: [[/ \(AQA quotes[\s\S]*?1\/10 000\.\)/, '']],
      points: [
        'The nucleus is tiny and holds almost all the mass. Atoms are about 10⁻¹⁰ m across.',
        'Alpha is the most ionising and the least penetrating. Gamma is the least ionising and the most penetrating.',
        'Alpha decay: mass number −4, atomic number −2. β⁻: atomic number +1. β⁺: atomic number −1.',
        'Background radiation comes from the Earth, from space and from human activity.',
        'Half-life is the time for half the undecayed nuclei to decay. You cannot predict when one nucleus will decay.',
        'Irradiation is exposure from outside. Contamination is having the source on or in you.',
      ],
    }),
    page('P8', 'energy_forces_doing_work', 'Energy: Forces Doing Work', 'Physics Paper 2', {
      sections: [
        ['Ways to Transfer Energy', `
<p>The energy of a system can be changed by:</p>
<ul>
  <li><strong>work done by forces</strong>, for example lifting a box or braking a car</li>
  <li><strong>electrical equipment</strong>, for example a motor or a heater</li>
  <li><strong>heating</strong>, for example a pan on a hob</li>
</ul>`],
        ['Work Done', [`${A}6.5`, 'Work Done and Energy Transfer']],
        ['Kinetic and Gravitational Potential Energy', [`${P}3`, 'Kinetic Energy and GPE'], [`${A}6.1`, 'Worked Example 1', { keep: true }], [`${A}6.1`, 'Worked Example 2', { keep: true }]],
        ['Power', [`${A}6.1`, 'Power']],
        ['Efficiency', [`${A}6.1`, 'Efficiency', { drop: [] }], [`${A}6.1`, 'Worked Example 8', { keep: true }]],
      ],
      points: [
        'Work done = force × distance moved in the direction of the force. 1 J = 1 N m.',
        'Work done = energy transferred.',
        'Kinetic energy = ½ × m × v². Change in gravitational potential energy = m × g × Δh.',
        'Power is the rate of doing work: P = E ÷ t. 1 W = 1 J/s.',
        'Friction and air resistance mean every machine wastes some energy, mostly by heating.',
      ],
    }),
    page('P9', 'forces_and_their_effects', 'Forces and Their Effects', 'Physics Paper 2', {
      sections: [
        ['How Objects Interact', `
<p>Objects can exert forces on each other in two ways.</p>
<table>
  <tr><th>Type</th><th>Objects must touch?</th><th>Examples</th></tr>
  <tr><td>Non-contact force</td><td>No. The force acts through a field.</td><td>gravitational, magnetic, electrostatic</td></tr>
  <tr><td>Contact force</td><td>Yes</td><td>normal contact force, friction, air resistance, tension</td></tr>
</table>
<p>Forces always come in <strong>pairs</strong>. If object A exerts a force on object B, then B exerts a force on A that is the same size, the same type and in the opposite direction.</p>
<ul>
  <li>The Earth pulls you down with your weight, and you pull the Earth up with an equal force.</li>
  <li>You push down on a chair, and the chair pushes up on you with the normal contact force.</li>
</ul>
<p>These pairs of forces are vectors: show each one as an arrow with the right length and direction.</p>`],
        ['Scalars and Vectors', [`${A}6.5`, 'Scalars and Vectors']],
        ['Resultant Forces', [`${A}6.5`, 'Resultant Forces']],
        ['Resolving a Force (Higher)', `
<p>One force can be split into two <strong>components</strong> at right angles that have the same effect. This is called resolving the force.</p>
<ol>
  <li>Choose a scale, such as 1 cm = 10 N.</li>
  <li>Draw the force to scale at the correct angle.</li>
  <li>Draw a horizontal line and a vertical line to make a right-angled triangle with the force as the longest side.</li>
  <li>Measure the two sides and use the scale to turn them into newtons.</li>
</ol>
<div class="worked">A rope pulls a sledge with 100 N at 37° above the ground. With 1 cm = 10 N, the force is a 10 cm line. The triangle has a horizontal side of 8 cm and a vertical side of 6 cm, so the components are <strong>80 N</strong> along the ground and <strong>60 N</strong> upwards.</div>
<div class="definition">An object is in <strong>equilibrium</strong> when the resultant force on it is zero. It stays still, or keeps moving at a constant velocity.</div>`],
        ['Reducing Unwanted Energy Transfers', `
<p>Where surfaces rub together, <strong>friction</strong> transfers energy to the thermal stores of the surfaces and the surroundings. This energy is wasted.</p>
<ul>
  <li><strong>Lubrication</strong>: oil or grease keeps the surfaces apart, so there is less friction. Examples are bicycle chains, engines and door hinges.</li>
  <li><strong>Ball bearings and wheels</strong> replace sliding with rolling, which has less friction.</li>
  <li>A <strong>streamlined shape</strong> reduces air resistance.</li>
</ul>
<p>Less friction means more of the energy supplied is transferred usefully, so the machine is more efficient.</p>`],
      ],
      points: [
        'Non-contact forces act through gravitational, magnetic and electrostatic fields.',
        'When two objects interact, the forces are equal, opposite and on different objects.',
        'A vector has size and direction. A scalar has size only.',
        'The resultant is the single force with the same effect as all the forces together.',
        'A free body force diagram shows only the forces acting on one object (Higher).',
        'Lubrication reduces friction and so reduces wasted energy.',
      ],
    }),
    page('P10', 'electricity_and_circuits', 'Electricity and Circuits', 'Physics Paper 2', {
      sections: [
        ['Circuit Symbols', [`${A}6.2`, 'Standard Circuit Symbols']],
        ['Current and Charge', [`${A}6.2`, 'Electric Current']],
        ['Potential Difference and Resistance', [`${A}6.2`, 'Potential Difference and Resistance', { drop: ['Required Practical 15'] }]],
        ['Series and Parallel Circuits', [`${A}6.2`, 'Series and Parallel']],
        ['How Current Changes with Potential Difference', [`${A}6.2`, 'I-V Characteristics', { drop: ['Required Practical 16'] }]],
        ['Core Practical: Resistance, Lamps and Circuits', [CP.p, 'CP5']],
        ['Energy and Power in Circuits', [`${A}6.2`, 'Energy and Power'], `
<h3>The Heating Effect of a Current</h3>
<p>When electrons flow through a metal, they collide with the ions in the lattice. Energy is transferred to the ions, so they vibrate more and the metal gets hotter.</p>
<ul>
  <li><strong>Useful</strong>: kettles, toasters, hair dryers and electric fires.</li>
  <li><strong>Not useful</strong>: wires, computers and motors warm up and waste energy.</li>
</ul>
<p>Wires with a low resistance waste less energy.</p>`],
        ['Mains Electricity', [`${A}6.2`, 'Mains Electricity']],
      ],
      swap: [[' (see 6.2.4.3)', '']],
      points: [
        'Charge = current × time (Q = I × t). Current is the same all the way round a series circuit.',
        'Potential difference = current × resistance (V = I × R). An ammeter goes in series and a voltmeter in parallel.',
        'Adding resistors in series raises the total resistance. Adding them in parallel lowers it.',
        'A filament lamp’s resistance rises as it heats up. A thermistor’s falls when it warms, and an LDR’s falls in bright light.',
        'P = V × I = I² × R, and E = I × V × t.',
        'UK mains is a.c. at 230 V and 50 Hz. Fuses, circuit breakers and earth wires protect people and equipment.',
      ],
    }),
    page('P12', 'magnetism_and_the_motor_effect', 'Magnetism and the Motor Effect', 'Physics Paper 2', {
      sections: [
        ['Magnets', [`${A}6.7`, 'Poles of a Magnet']],
        ['Magnetic Fields', [`${A}6.7`, 'Magnetic Fields'], [`${A}6.7`, 'Earth\'s Magnetic Field', { as: 'The Earth’s Magnetic Field' }]],
        ['The Field Around a Wire', [`${A}6.7`, 'Magnetic Field Around']],
        ['Solenoids and Electromagnets', [`${A}6.7`, 'Solenoids']],
        ['The Motor Effect (Higher)', [`${A}6.7`, 'The Motor Effect']],
      ],
      points: [
        'Like poles repel and unlike poles attract.',
        'Permanent magnets always have a field. Induced magnets have one only while they are in another field.',
        'A current in a wire makes a circular magnetic field around it, which gets weaker further away.',
        'Inside a solenoid the field is strong and uniform. Outside, it is like a bar magnet’s.',
        'F = B × I × l when the wire is at right angles to the field (Higher).',
        'Fleming’s left-hand rule: thumb = force, first finger = field, second finger = current (Higher).',
      ],
    }),
    page('P13', 'electromagnetic_induction', 'Electromagnetic Induction', 'Physics Paper 2', {
      sections: [
        ['Inducing a Potential Difference (Higher)', `
<p>When the magnetic field through a coil <strong>changes</strong>, a potential difference is induced across the coil. If the coil is part of a complete circuit, a current flows. This is <strong>electromagnetic induction</strong>.</p>
<svg viewBox="0 0 640 210" role="img" aria-label="A magnet moving into a coil joined to a meter" style="width:100%;max-width:640px;margin:20px auto;display:block;font-family:sans-serif;">
  <rect x="40" y="82" width="60" height="36" fill="#fecaca" stroke="#991b1b"/><rect x="100" y="82" width="60" height="36" fill="#bfdbfe" stroke="#1e40af"/>
  <text x="70" y="106" text-anchor="middle" font-size="16" font-weight="bold" fill="#991b1b">S</text><text x="130" y="106" text-anchor="middle" font-size="16" font-weight="bold" fill="#1e40af">N</text>
  <line x1="172" y1="100" x2="232" y2="100" stroke="#111827" stroke-width="3"/><polygon points="232,93 246,100 232,107" fill="#111827"/>
  <text x="205" y="84" text-anchor="middle" font-size="13" fill="#111827">moves in</text>
  <g fill="none" stroke="#b45309" stroke-width="4"><ellipse cx="290" cy="100" rx="12" ry="42"/><ellipse cx="316" cy="100" rx="12" ry="42"/><ellipse cx="342" cy="100" rx="12" ry="42"/><ellipse cx="368" cy="100" rx="12" ry="42"/><ellipse cx="394" cy="100" rx="12" ry="42"/></g>
  <path d="M290 142 V180 H500 V130 M394 58 V30 H500 V70" fill="none" stroke="#334155" stroke-width="2"/>
  <circle cx="500" cy="100" r="30" fill="#fff" stroke="#334155" stroke-width="2"/><line x1="500" y1="116" x2="514" y2="82" stroke="#dc2626" stroke-width="2.5"/>
  <text x="545" y="96" font-size="13" fill="#111827">The needle moves</text><text x="545" y="114" font-size="13" fill="#111827">only while the</text><text x="545" y="132" font-size="13" fill="#111827">magnet moves</text>
</svg>
<table>
  <tr><th>To make the induced p.d. bigger</th><th>To reverse its direction</th></tr>
  <tr><td>Move the magnet or coil faster<br>Use a stronger magnet<br>Use more turns on the coil</td><td>Move the magnet the other way<br>Turn the magnet round so the other pole goes in first</td></tr>
</table>
<p>If the magnet is held still, nothing is induced, however strong it is.</p>
<div class="definition">The induced current makes its own magnetic field, and this field always <strong>opposes the change</strong> that produced it. If you push a north pole into a coil, the near end of the coil becomes a north pole and pushes back.</div>`],
        ['How a Transformer Works', `
<p>A <strong>transformer</strong> changes the size of an alternating potential difference. It has a <strong>primary coil</strong> and a <strong>secondary coil</strong> wound on an <strong>iron core</strong>. The coils are not connected to each other.</p>
<svg viewBox="0 0 640 230" role="img" aria-label="A transformer with a primary and a secondary coil on an iron core" style="width:100%;max-width:640px;margin:20px auto;display:block;font-family:sans-serif;">
  <path d="M210 40 H430 V190 H210 Z M250 80 V150 H390 V80 Z" fill="#cbd5e1" fill-rule="evenodd" stroke="#475569"/>
  <g stroke="#b45309" stroke-width="4"><line x1="202" y1="90" x2="258" y2="90"/><line x1="202" y1="105" x2="258" y2="105"/><line x1="202" y1="120" x2="258" y2="120"/><line x1="202" y1="135" x2="258" y2="135"/></g>
  <g stroke="#1d4ed8" stroke-width="4"><line x1="382" y1="86" x2="438" y2="86"/><line x1="382" y1="96" x2="438" y2="96"/><line x1="382" y1="106" x2="438" y2="106"/><line x1="382" y1="116" x2="438" y2="116"/><line x1="382" y1="126" x2="438" y2="126"/><line x1="382" y1="136" x2="438" y2="136"/><line x1="382" y1="146" x2="438" y2="146"/></g>
  <path d="M202 90 H130 M202 135 H130" stroke="#b45309" stroke-width="2"/><path d="M438 86 H510 M438 146 H510" stroke="#1d4ed8" stroke-width="2"/>
  <text x="100" y="108" text-anchor="middle" font-size="13" fill="#b45309">a.c. input</text><text x="100" y="126" text-anchor="middle" font-size="13" fill="#b45309">primary</text>
  <text x="548" y="112" text-anchor="middle" font-size="13" fill="#1d4ed8">a.c. output</text><text x="548" y="130" text-anchor="middle" font-size="13" fill="#1d4ed8">secondary</text>
  <text x="320" y="66" text-anchor="middle" font-size="13" fill="#111827">iron core</text>
</svg>
<ol>
  <li>An alternating current flows in the primary coil.</li>
  <li>This makes a magnetic field that keeps changing direction.</li>
  <li>The iron core carries the changing field through the secondary coil.</li>
  <li>The changing field induces an alternating potential difference in the secondary coil.</li>
</ol>
<div class="exam-tip">A transformer does not work with direct current. A steady current makes a steady field, so nothing is induced in the secondary coil.</div>
<ul>
  <li>A <strong>step-up</strong> transformer increases the potential difference and decreases the current.</li>
  <li>A <strong>step-down</strong> transformer decreases the potential difference and increases the current.</li>
</ul>`],
        ['Transformer Power Calculations', `
<p>If a transformer is 100% efficient, the power in equals the power out:</p>
<div class="eq">V<sub>p</sub> × I<sub>p</sub> = V<sub>s</sub> × I<sub>s</sub></div>
<p>V<sub>p</sub> and I<sub>p</sub> are the potential difference (V) and current (A) in the primary coil. V<sub>s</sub> and I<sub>s</sub> are those in the secondary coil.</p>
<div class="worked">A transformer steps 230 V down to 11.5 V. The current in the secondary coil is 4.0 A. Find the primary current, assuming 100% efficiency.<br>230 × I<sub>p</sub> = 11.5 × 4.0 = 46<br>I<sub>p</sub> = 46 ÷ 230 = <strong>0.20 A</strong></div>
<div class="worked">A power station transformer has 25 kV and 1600 A in its primary coil. The secondary potential difference is 400 kV. Find the secondary current.<br>25 000 × 1600 = 400 000 × I<sub>s</sub><br>I<sub>s</sub> = 40 000 000 ÷ 400 000 = <strong>100 A</strong></div>`],
        ['The National Grid', [`${A}6.2`, 'The National Grid']],
      ],
      points: [
        'A potential difference is induced only while the magnetic field through a coil is changing (Higher).',
        'Faster movement, a stronger magnet or more turns give a bigger induced p.d. (Higher).',
        'An induced current’s magnetic field opposes the change that made it (Higher).',
        'Transformers need alternating current.',
        'Power in = power out for a 100% efficient transformer: Vp × Ip = Vs × Is.',
        'High voltage means low current, so less energy is wasted heating the National Grid’s cables.',
      ],
    }),
    page('P14', 'particle_model', 'Particle Model', 'Physics Paper 2', {
      sections: [
        ['Density', [`${A}6.3`, 'Density', { drop: ['Required Practical 17'] }]],
        ['Core Practical: Density of Solids and Liquids', [CP.p, 'CP6']],
        ['Changes of State', [`${A}6.3`, 'Changes of State']],
        ['Heating a System', [`${A}6.3`, 'Internal Energy']],
        ['Specific Heat Capacity', [`${A}6.3`, 'Temperature Changes and Specific']],
        ['Specific Latent Heat', [`${A}6.3`, 'Changes of State and Specific']],
        ['Core Practical: Specific Heat Capacity and Melting Ice', [CP.p, 'CP7']],
        ['Gas Pressure and Temperature', [`${A}6.3`, 'Particle Motion in Gases']],
        ['Absolute Zero and the Kelvin Scale', [`${P}14`, 'Absolute Zero']],
      ],
      points: [
        'Density = mass ÷ volume.',
        'Mass is conserved in a change of state, and the change is physical: it can be reversed.',
        'ΔQ = m × c × Δθ when the temperature changes. Q = m × L when the state changes.',
        'Temperature stays constant during a change of state.',
        'Heating a gas at constant volume makes its particles faster, so the pressure rises.',
        'Absolute zero is −273 °C or 0 K. Kelvin = °C + 273.',
      ],
    }),
    page('P15', 'forces_and_matter', 'Forces and Matter', 'Physics Paper 2', {
      sections: [
        ['Stretching, Bending and Compressing', `
<p>One force on its own makes an object move. To <strong>stretch</strong>, <strong>bend</strong> or <strong>compress</strong> an object, you need more than one force.</p>
<table>
  <tr><th>Change</th><th>Forces needed</th><th>Example</th></tr>
  <tr><td>Stretching</td><td>two forces pulling apart</td><td>a spring hung from a clamp with a weight on it</td></tr>
  <tr><td>Compressing</td><td>two forces pushing together</td><td>a car’s suspension spring</td></tr>
  <tr><td>Bending</td><td>forces at different points along the object</td><td>a shelf held at each end with books in the middle</td></tr>
</table>`],
        ['Elastic and Inelastic Distortion', [`${A}6.5`, 'Elastic vs Plastic', {}]],
        ['Force and Extension', [`${A}6.5`, 'Hooke\'s Law'], [`${A}6.5`, 'Limit of Proportionality', { as: 'Linear and Non-Linear Relationships' }], `
<p>A rubber band is always <strong>non-linear</strong>: its force–extension graph is a curve, so its extension is not directly proportional to the force. A metal spring is linear until it is stretched too far.</p>
<div class="worked">A spring is 5.0 cm long. With a 6.0 N weight it is 8.0 cm long. Find its spring constant.<br>Extension = 8.0 − 5.0 = 3.0 cm = 0.030 m<br>k = F ÷ x = 6.0 ÷ 0.030 = <strong>200 N/m</strong></div>`],
        ['Work Done in Stretching a Spring', [`${A}6.5`, 'Elastic Potential Energy']],
        ['Core Practical: Stretching a Spring', [CP.p, 'CP8']],
      ],
      points: [
        'Stretching, bending and compressing all need more than one force.',
        'Elastic distortion is reversed when the forces are removed. Inelastic distortion is permanent.',
        'Force = spring constant × extension (F = k × x), for a linear elastic object.',
        'Extension = new length − original length.',
        'Energy transferred in stretching = ½ × k × x².',
        'A straight line through the origin shows direct proportion. A curve shows a non-linear relationship.',
      ],
    }),
  ],
};
