/*
 * OCR Twenty First Century GCSE Combined Science B (J260) notes: which section
 * comes from where. Chemistry follows OCR B's own chapters, so it is taken from
 * the OCR B Chemistry pages without the separate-science parts. Biology and
 * physics come from the AQA and Edexcel Combined Science pages.
 */
const E = 'combined-science-edexcel-gcse/', A = 'combined-science-aqa-gcse/';
const page = (id, file, title, paper, sections, rest) => ({ id, file, title, paper, sections, ...rest });
const from = dir => topic => (heading, opts) => [`${dir}${topic}`, heading, opts];
const e = from(E), a = from(A), c = from('chemistry-ocr-b-gcse/'), bb = from('biology-ocr-b-gcse/'), pb = from('physics-ocr-b-gcse/');
const b1 = e('B1'), b2 = e('B2'), b3 = e('B3'), b4 = e('B4'), b5 = e('B5'), b6 = e('B6'), b7 = e('B7'), b8 = e('B8'), b9 = e('B9');
const p2 = e('P2'), p3 = e('P3'), p4 = e('P4'), p5 = e('P5'), p6 = e('P6'), p8 = e('P8'), p9 = e('P9'), p10 = e('P10'), p13 = e('P13'), p14 = e('P14'), p15 = e('P15');
const a41 = a('4.1'), a43 = a('4.3'), a44 = a('4.4'), a45 = a('4.5'), a46 = a('4.6'), a64 = a('6.4'), a67 = a('6.7');
const c1 = c('C1'), c2 = c('C2'), c3 = c('C3'), c4 = c('C4'), c5 = c('C5'), c6 = c('C6');
const PAPER = { B: 'Papers 1 and 4 (Foundation), 5 and 8 (Higher)', C: 'Papers 2 and 4 (Foundation), 6 and 8 (Higher)', P: 'Papers 3 and 4 (Foundation), 7 and 8 (Higher)' };

module.exports = {
  title: 'OCR GCSE (9-1) Twenty First Century Combined Science B (J260)',
  short: 'OCR B GCSE Combined Science',
  swap: [...require('./not-edexcel-swap.js'), [/ \((PAG\d(, )?)+\)/g, ''], [/ \(PAG1 (&mdash;|—) Reactivity Trend\)/g, '']],
  pages: [
    page('B1', 'you_and_your_genes', 'You and Your Genes', PAPER.B, [
      b3('DNA Structure'), b3('The Genome'), bb('B1.1')('3. From gene', { title: 'From Gene to Protein' }), b3('Mutations'), b3('Genotype and Phenotype'), b3('Monohybrid'), b3('Pedigree'), b3('Probability of'),
      b3('Sex Determination'), b3('Genetic Disorders'), b3('Variation'), b4('Genetic Engineering'), b4('Examples of'), b4('Benefits and Concerns'),
      ['Genetic Testing and Medicine', '<p>Doctors can test a person\'s <strong>genome</strong> to look for alleles linked to a disease.</p>\n<ul>\n  <li><strong>Before birth or in embryos:</strong> parents who carry a recessive allele can find out if a child will have the disorder.</li>\n  <li><strong>Predicting risk:</strong> some alleles make a disease more likely. The person can be checked more often or change their lifestyle.</li>\n  <li><strong>Personalised medicine:</strong> doctors can choose the drug that works best with a person\'s genome.</li>\n</ul>\n<p>There are problems too. A test can give a wrong result, a higher risk does not mean the disease is certain, and people disagree about who should see the results, such as insurers or employers.</p>'],
    ]),
    page('B2', 'keeping_healthy', 'Keeping Healthy', PAPER.B, [
      b5('What is Health'), b5('Pathogens'), a43('Communicable'), a43('Viral'), a43('Bacterial'), a43('Fungal'), a43('Protist'), b5('Sexually Transmitted'),
      b5('The Human Body'), b8('Platelets'), b5('The Immune System'), b5('The Immune Response'), b5('Vaccines'),
      b5('Non-Communicable'), b5('Risk Factors'), b5('Treating Cardio'), b5('Antibiotics'), b5('Developing New Drugs'),
    ]),
    page('B3', 'living_together_food_and_ecosystems', 'Living Together: Food and Ecosystems', PAPER.B, [
      b6('Photosynthesis'), b6('Stages of'), b6('Uses of Glucose'), b1('Enzymes'), b1('Factors Affecting Enzyme'), b1('Calculating Rate'), b1('Core Practical: pH'),
      b6('Limiting Factors'), b6('The Inverse Square'), b6('Core Practical: Light'), b1('Transport Across'), b1('Core Practical: Osmosis'),
      b6('Root Hair Cells'), b6('Xylem and Phloem'), b6('Stomata'), b6('Transpiration'), b6('Factors Affecting Transpiration'),
      b9('Key Ecology Terms', { title: 'Ecology Words' }), b9('Interdependence'), b9('Food Chains'), b9('The Carbon Cycle'), b9('The Water Cycle'), b9('Decomposition'),
      b9('Abiotic Factors'), b9('Biotic Factors'), b9('Eutrophication'),
      ['Bioaccumulation', '<p>Some poisons, such as certain pesticides and heavy metals, do not break down and are not removed from the body. This leads to <strong>bioaccumulation</strong>.</p>\n<ol>\n  <li>Producers take in a small amount of the poison.</li>\n  <li>Each consumer eats many of the organisms below it in the food chain, and the poison from all of them stays in its body.</li>\n  <li>The amount in each organism goes up at every step, so the <strong>top predator</strong> has the most and may die or fail to breed.</li>\n</ol>'],
      b9('Sampling Techniques'), b9('Distribution Along'), b9('Core Practical'), ['biology-edexcel-gcse/9', 'Capture-Recapture'],
    ]),
    page('B4', 'using_food_and_controlling_growth', 'Using Food and Controlling Growth', PAPER.B, [
      b8('Respiration'), b8('Uses of Energy'), b8('Investigating Respiration'), a44('Metabolism'),
      b1('Animal, Plant and Bacterial Cells'), b1('Eukaryotic vs Prokaryotic'), b1('Microscopes and Magnification'), b1('Core Practical: Using a Light Microscope'),
      b2('The Cell Cycle'), b2('Mitosis'), b2('Purposes of'), b3('Meiosis'), b2('Cancer'), a41('Cell Differentiation'), b1('Specialised Cells'), b2('Stem Cells'), b2('Uses, Risks'),
    ]),
    page('B5', 'the_human_body_staying_alive', 'The Human Body: Staying Alive', PAPER.B, [
      b8('Surface-Area'), b8('Why Multicellular'), b8('Adaptations of Exchange'), b8('The Human Gas'), b8('Adaptations of Alveoli'), b8('Double Circulation'), b8('The Structure of the Heart'), b8('Why the Left'),
      b8('Blood Vessels'), b8('Red Blood Cells'), b8('Plasma'), b2('The Nervous System'), b2('Neurones'), b2('Synapses'), b2('The Reflex Arc'),
      b7('The Endocrine System'), b7('Major Endocrine'), b7('Key Hormones'), a45('Homeostasis'), a45('Feedback Systems'),
      b7('The Menstrual Cycle'), b7('Role of FSH'), b7('Hormonal Contraception'), b7('Barrier Methods'), b7('Infertility'), b7('Blood Glucose'), b7('Diabetes'),
    ]),
    page('B6', 'life_on_earth', 'Life on Earth: Past, Present and Future', PAPER.B, [
      b4("Darwin's Theory"), b4('Evidence for Evolution'), b4('Fossils'), a46('Extinction'), b4('Antibiotic Resistance'), b4('Selective Breeding'),
      b4('Classification'), b4('The Three-Domain'), b9('Human Impacts'), b9('Greenhouse Gases'), b9('Conservation'), b9('Why Biodiversity'), b9('Indicator Species'),
    ]),

    page('C1', 'air_and_water', 'Air and Water', PAPER.C, [c1('C1.1'), c1('C1.2', { drop: ['Chemical Cells'] }), c1('C1.3'), c1('C1.4')]),
    page('C2', 'chemical_patterns', 'Chemical Patterns', PAPER.C, [c2('C2.1'), c2('C2.2'), c2('C2.3'), c2('C2.4')]),
    page('C3', 'chemicals_of_the_natural_environment', 'Chemicals of the Natural Environment', PAPER.C, [
      c3('C3.1'), c3('C3.2'), c3('C3.3'), c3('C3.4', { drop: ['Functional Groups', 'Reactions of Alkanes', 'Predicting Products'] }),
    ]),
    page('C4', 'material_choices', 'Material Choices', PAPER.C, [c4('C4.1'), c4('C4.3'), c4('C4.4'), c4('C4.5', { drop: ['Corrosion and', 'Preventing'] })], { swap: [['sports equipment, C4.4)', 'sports equipment, C4.3)']] }),
    page('C5', 'chemical_analysis', 'Chemical Analysis', PAPER.C, [c5('C5.1'), c5('C5.3', { drop: ['Theoretical', 'Moles and gas'] }), c5('C5.4')]),
    page('C6', 'making_useful_chemicals', 'Making Useful Chemicals', PAPER.C, [c6('C6.1'), c6('C6.2'), c6('C6.3')]),

    page('P1', 'radiation_and_waves', 'Radiation and Waves', PAPER.P, [
      p5('The Electromagnetic'),
      ['Radiation and Temperature', '<p><strong>All objects</strong> give out electromagnetic radiation. The hotter the object, the <strong>more</strong> radiation it gives out each second, and the <strong>shorter</strong> its main wavelength. A warm radiator gives out infrared, and a very hot metal also glows with visible light.</p>\n<p>The temperature of an object depends on the balance:</p>\n<ul>\n  <li>absorbs faster than it emits: its temperature <strong>rises</strong></li>\n  <li>emits faster than it absorbs: its temperature <strong>falls</strong></li>\n  <li>absorbs and emits at the same rate: its temperature <strong>stays the same</strong></li>\n</ul>\n<h3>The Earth</h3>\n<p>The Earth absorbs mostly visible light and other short wavelengths from the Sun. It gives out longer-wavelength infrared. Greenhouse gases in the atmosphere absorb some of this infrared and send part of it back to the surface, which keeps the Earth warm. More greenhouse gas means more energy is absorbed than is given out to space, so the mean temperature rises until the two rates match again.</p>'],
      p4('Transverse'), p4('Properties'), p4('Waves at a Boundary'), p4('Core Practical'), p5('Refraction of Light'), p5('Core Practical'), pb('P1')('Reflection (Law', { title: 'Reflection' }),
    ]),
    page('P2', 'sustainable_energy', 'Sustainable Energy', PAPER.P, [
      p3('Energy Stores'), p8('Power', { title: 'Power and Energy' }), p3('Efficiency and'), p3('Energy Resources'), pb('P2')('Trends in'), p10('Mains Electricity'), p13('How a Transformer'), p13('The National Grid', { drop: ['Worked Example 1'] }),
    ]),
    page('P3', 'electric_circuits', 'Electric Circuits', PAPER.P, [
      p10('Circuit Symbols'), p10('Current and Charge'), p10('Potential Difference'), p10('Series and Parallel'), p10('How Current Changes'), p10('Core Practical'), p10('Energy and Power'),
      a67('Poles of'), a67('Magnetic Fields'), a67("Earth's Magnetic", { title: "Earth's Magnetic Field" }), a67('Magnetic Field Around'), a67('Solenoids', { title: 'Solenoids and Electromagnets' }), a67('The Motor Effect'), a67('Electric Motors'),
    ]),
    page('P4', 'explaining_motion', 'Explaining Motion', PAPER.P, [
      p9('How Objects Interact'), p2('Weight'), p2('Distance, Displacement'), p2('Acceleration'), p9('Scalars'), p9('Resultant'), p2("Newton's Laws"), p2('Core Practical'), p2('Inertial Mass'), p2('Momentum'),
      p2('Stopping Distances'), p8('Work Done'), p8('Kinetic and'), p8('Power'),
    ]),
    page('P5', 'radioactive_materials', 'Radioactive Materials', PAPER.P, [
      p6('The Structure of the Atom'), a64('Development of the Model', { title: 'How the Model of the Atom Changed' }), p6('Isotopes'), p6('Electron Orbits'), a64('Radioactive Decay and'), a64('Nuclear Equations'), p6('Half-Life'), p6('Contamination'),
      ['Radiation in Medicine', '<ul>\n  <li><strong>Imaging:</strong> a small amount of a gamma source is put into the body as a tracer. The gamma rays pass out of the body and a camera shows where the source has gone. The source needs a <strong>short half-life</strong>, so that the dose to the patient is small.</li>\n  <li><strong>Treating cancer:</strong> beams of gamma rays are aimed at a tumour from many directions, or a source is placed inside or next to it. The ionising radiation kills the cancer cells.</li>\n</ul>\n<p>Radiation can also damage healthy cells, so doctors weigh the benefit against the risk.</p>'],
    ]),
    page('P6', 'matter_models_and_explanations', 'Matter: Models and Explanations', PAPER.P, [
      p14('Density', { drop: ['Why Objects Float'] }), p14('Core Practical: Density'), p14('Changes of State'), p14('Heating a System'), p14('Specific Heat Capacity'), p14('Specific Latent Heat'), p14('Core Practical: Specific'), p14('Gas Pressure'),
      p15('Stretching'), p15('Elastic'), p15('Force and'), p15('Work Done'), p15('Core Practical'),
    ]),
  ],
};
