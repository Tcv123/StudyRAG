/*
 * OCR Gateway GCSE Combined Science A (J250) notes: which section comes from
 * where. Everything is drawn from the AQA and Edexcel Combined Science pages,
 * apart from static electricity and capture-recapture, which those boards do
 * not have at this level.
 */
const E = 'combined-science-edexcel-gcse/', A = 'combined-science-aqa-gcse/';
const page = (id, file, title, paper, sections, rest) => ({ id, file, title, paper, sections, ...rest });
const e = topic => (heading, opts) => [`${E}${topic}`, heading, opts];
const a = topic => (heading, opts) => [`${A}${topic}`, heading, opts];
const b1 = e('B1'), b2 = e('B2'), b3 = e('B3'), b4 = e('B4'), b5 = e('B5'), b6 = e('B6'), b7 = e('B7'), b8 = e('B8'), b9 = e('B9');
const c1 = e('C1'), c2 = e('C2'), c3 = e('C3'), c4 = e('C4'), c6 = e('C6'), c7 = e('C7'), c8 = e('C8');
const p2 = e('P2'), p3 = e('P3'), p4 = e('P4'), p5 = e('P5'), p6 = e('P6'), p8 = e('P8'), p9 = e('P9'), p10 = e('P10'), p12 = e('P12'), p13 = e('P13'), p14 = e('P14'), p15 = e('P15');
const a41 = a('4.1'), a42 = a('4.2'), a43 = a('4.3'), a44 = a('4.4'), a45 = a('4.5'), a47 = a('4.7');
const a51 = a('5.1'), a52 = a('5.2'), a53 = a('5.3'), a58 = a('5.8'), a59 = a('5.9'), a510 = a('5.10');
const a64 = a('6.4'), a67 = a('6.7');
const FIRST = n => `Papers ${n} (Foundation) and ${n + 6} (Higher)`;

module.exports = {
  title: 'OCR GCSE (9-1) Gateway Combined Science A (J250)',
  short: 'OCR A GCSE Combined Science',
  swap: require('./not-edexcel-swap.js'),
  pages: [
    page('B1', 'cell_level_systems', 'Cell Level Systems', FIRST(1), [
      b1('Microscopes and Magnification'), b1('Animal, Plant and Bacterial Cells'), b1('Eukaryotic vs Prokaryotic'),
      b1('Core Practical: Using a Light Microscope'), b3('DNA Structure'), b1('Enzymes'), b1('Factors Affecting Enzyme'),
      b1('Enzymes in Digestion'), b1('Calculating Rate'), b1('Core Practical: pH'),
      b8('Respiration'), b8('Uses of Energy'), b8('Investigating Respiration'), a44('Metabolism'),
      b6('Photosynthesis'), b6('Stages of'), b6('Limiting Factors'), b6('The Inverse Square'), b6('Using Limiting'), b6('Core Practical: Light'),
    ]),
    page('B2', 'scaling_up', 'Scaling Up', FIRST(1), [
      b1('Transport Across'), b1('Core Practical: Osmosis'), b2('The Cell Cycle'), b2('Mitosis'), b2('Purposes of'),
      b1('Specialised Cells'), b2('Stem Cells'), b8('Surface-Area'), b8('Why Multicellular'), b8('Adaptations of Exchange'),
      b8('Adaptations of Alveoli'), b8('Double Circulation'), b8('The Structure of the Heart'), b8('Why the Left'), b8('Blood Vessels'),
      b8('Red Blood Cells'), b8('Plasma'), b6('Root Hair Cells'), b6('Xylem and Phloem'), b6('Stomata'), b6('Transpiration'), b6('Factors Affecting Transpiration'),
    ]),
    page('B3', 'organism_level_systems', 'Organism Level Systems', FIRST(1), [
      b2('The Nervous System'), b2('Neurones'), b2('Synapses'), b2('The Reflex Arc'), a45('Homeostasis'),
      b7('The Endocrine System'), b7('Major Endocrine'), b7('Key Hormones'), a45('Feedback Systems'), b7('The Menstrual Cycle'), b7('Role of FSH'),
      b7('Hormonal Contraception'), b7('Barrier Methods'), b7('Infertility'), b7('Blood Glucose'), b7('Diabetes'),
    ]),
    page('B4', 'community_level_systems', 'Community Level Systems', FIRST(2), [
      b9('Key Ecology Terms', { title: 'Ecology Words' }), a47('Levels of Organisation'), b9('Abiotic Factors'), b9('Biotic Factors'), b9('Interdependence'), b9('Food Chains'),
      b9('The Carbon Cycle'), b9('The Nitrogen Cycle'), b9('The Water Cycle'), b9('Decomposition'),
    ]),
    page('B5', 'genes_inheritance_and_selection', 'Genes, Inheritance and Selection', FIRST(2), [
      b3('The Genome'), b3('Genotype and Phenotype'), b3('Variation'), b3('Mutations'), b3('Meiosis'), b3('Monohybrid'), b3('Probability of'),
      b3('Sex Determination'), b3('Genetic Disorders'), b4("Darwin's Theory"), b4('Evidence for Evolution'), b4('Fossils'), b4('Antibiotic Resistance'),
      b4('Classification'), b4('The Three-Domain'),
    ]),
    page('B6', 'global_challenges_biology', 'Global Challenges (Biology)', FIRST(2), [
      b9('Sampling Techniques'), b9('Distribution Along'), b9('Core Practical'), ['biology-edexcel-gcse/9', 'Capture-Recapture'],
      b9('Human Impacts'), b9('Eutrophication'), b9('Conservation'), b9('Why Biodiversity'),
      b4('Selective Breeding'), b4('Genetic Engineering'), b4('Benefits and Concerns'),
      b5('What is Health'), b5('Pathogens'), a43('Communicable'), a43('Viral'), a43('Bacterial'), a43('Fungal'), a43('Protist'), b5('Sexually Transmitted'),
      b5('The Human Body'), b5('The Immune System'), b8('Platelets'), b5('The Immune Response'), b5('Vaccines'), b5('Antibiotics'), b5('Developing New Drugs'),
      b5('Non-Communicable'), b5('Treating Cardio'), b5('Risk Factors'), b2('Cancer'), b2('Uses, Risks'),
      ['Using the Human Genome', '<p>Scientists have worked out the whole human <strong>genome</strong>: all the DNA of a person.</p>\n<ul>\n  <li>Doctors can find alleles linked to a disease, so people at risk can be checked earlier or change their lifestyle.</li>\n  <li>Medicines can be chosen to suit a person\'s genes.</li>\n  <li>There are worries too. A result can cause stress, and employers or insurers might treat people unfairly.</li>\n</ul>'],
    ]),

    page('C1', 'particles', 'Particles', FIRST(3), [
      c2('The Three States'), c2('Changes of State'), a51('The Development of the Model'), c1('Atomic Structure'),
      a51('5.1.1.4', { title: 'The Size and Mass of Atoms' }), c1('Isotopes'),
    ]),
    page('C2', 'elements_compounds_and_mixtures', 'Elements, Compounds and Mixtures', FIRST(3), [
      c2('Pure Substances'), c1('Calculations: Formula'), c2('Separating Mixtures'), c2('Core Practical'), c2('Choosing a Separation'), a58('Purity, Formulations'),
      c1('The Periodic Table'), c1('Electronic Configuration'), c1('Ionic Bonding'), c1('Covalent Bonding'), c1('Structure, Bonding'),
      a52('Metallic Bonding'), a52('Structure and Bonding of Carbon'),
    ], { swap: [['with moles &mdash; see C1.10.)', 'with moles, which are in C3 Chemical Reactions.)']] }),
    page('C3', 'chemical_reactions', 'Chemical Reactions', FIRST(3), [
      c1('Formulae, Equations'), a53('Conservation of Mass'), c1('The Mole'), a53('Use of Amount'), a58('Identification of Common Gases'),
      c7('Heat Energy'), c7('Exothermic'), c7('Reaction Profiles'), c7('Bond Breaking'), c7('Calculating Energy'),
      c4('Oxidation and Reduction'), c3('Acids, Alkalis'), c3('Bases, Alkalis'), c3('Making Salts'), c3('Electrolysis'), c3('Core Practical: Electrolysis'),
    ]),
    page('C4', 'predicting_and_identifying_reactions', 'Predicting and Identifying Reactions and Products', FIRST(4), [
      c6('Classifying'), c6('Group 1'), c6('Group 7'), c6('Halogen Displacement'), c6('Group 0'), c6('Using Group Trends'),
      c4('The Reactivity Series'), c4('Displacement'), c4('Why Metals'),
    ]),
    page('C5', 'monitoring_and_controlling_reactions', 'Monitoring and Controlling Chemical Reactions', FIRST(4), [
      c7('What Is the Rate'), c7('Practical Methods'), c7('Core Practical'), c7('Collision Theory'), c7('Factors Affecting'), c7('Interpreting Rate'), c7('Catalysts and Enzymes'),
      c4('Reversible'), c4('Dynamic'), c4('Changing the Position'),
    ]),
    page('C6', 'global_challenges_chemistry', 'Global Challenges (Chemistry)', FIRST(4), [
      c4('Ores and the Extraction'), c4('Biological Methods'), c4('Life Cycle'), c4('Recycling'),
      c8('Hydrocarbons'), c8('Fractional'), c8('Cracking'), a59('The Composition'), a59('Carbon Dioxide'), a59('Common Atmospheric'), c2('Water Treatment'),
    ]),

    page('P1', 'matter', 'Matter', FIRST(5), [
      a64('Development of the Model', { title: 'How the Model of the Atom Changed' }), p6('The Structure of the Atom', { title: 'The Size of the Atom' }), p14('Density', { drop: ['Why Objects Float'] }), p14('Core Practical: Density'), p14('Changes of State'), p14('Heating a System'),
      p14('Specific Heat Capacity'), p14('Specific Latent Heat'), p14('Core Practical: Specific'), p14('Gas Pressure'),
    ]),
    page('P2', 'forces', 'Forces', FIRST(5), [
      p2('Distance, Displacement', { drop: ['Typical Speeds'] }), p2('Acceleration'), p9('How Objects Interact'), p9('Scalars'), p9('Resultant'), p9('Resolving'),
      p2("Newton's Laws"), p2('Core Practical'), p2('Inertial Mass'), p2('Momentum'), p8('Work Done'), p8('Power'), p2('Weight'), p15('Stretching'), p15('Elastic'), p15('Force and'), p15('Work Done'), p15('Core Practical'),
    ]),
    page('P3', 'electricity_and_magnetism', 'Electricity and Magnetism', FIRST(5), [
      ['physics-ocr-a-gcse/P3', 'Static Electricity', { drop: ['Electric Fields'] }],
      p10('Circuit Symbols'), p10('Current and Charge'), p10('Potential Difference'), p10('Series and Parallel'), p10('How Current Changes'), p10('Core Practical'), p10('Energy and Power'),
      a67('Poles of'), a67('Magnetic Fields'), a67("Earth's Magnetic", { title: "Earth's Magnetic Field" }), a67('Magnetic Field Around'), a67('Solenoids', { title: 'Solenoids and Electromagnets' }), a67('The Motor Effect'), a67('Electric Motors'),
    ]),
    page('P4', 'waves_and_radioactivity', 'Waves and Radioactivity', FIRST(6), [
      p4('Transverse'), p4('Properties'), p4('Waves at a Boundary'), p4('Core Practical'), p5('The Electromagnetic'), p5('Refraction of Light'), p5('Core Practical'),
      p6('Isotopes'), p6('Electron Orbits'), a64('Radioactive Decay and'), a64('Nuclear Equations'), p6('Half-Life'), p6('Contamination'),
    ]),
    page('P5', 'energy', 'Energy', FIRST(6), [
      p3('Energy Stores'), p8('Ways to Transfer'), p15('Work Done', { title: 'Energy in a Stretched Spring' }), p14('Specific Heat Capacity', { title: 'Energy for Heating' }), p3('Efficiency and'), p8('Power', { title: 'Power and Appliances' }),
    ]),
    page('P6', 'global_challenges_physics', 'Global Challenges (Physics)', FIRST(6), [
      ['Everyday Motion', p2('Typical Speeds', { keep: true })], p2('Stopping Distances'), p3('Energy Resources'), p13('The National Grid', { drop: ['Worked Example 1'] }), p10('Mains Electricity'),
    ]),
  ],
};
