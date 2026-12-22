/*
 * Edexcel GCSE Combined Science (1SC0). Topic numbers are Edexcel's own, with
 * B, C or P for the science. Chemistry 5 and 9 and Physics 7 and 11 are only in
 * the separate sciences.
 */
const T = (id, name, science) => ({ id, name, from: [science, id.slice(1)] });
module.exports = {
  title: 'Edexcel GCSE (9-1) Combined Science (1SC0)',
  topics: [
    T('B1', 'Key Concepts in Biology', 'biology'),
    T('B2', 'Cells and Control', 'biology'),
    T('B3', 'Genetics', 'biology'),
    T('B4', 'Natural Selection and Genetic Modification', 'biology'),
    T('B5', 'Health, Disease and the Development of Medicines', 'biology'),
    T('B6', 'Plant Structures and Their Functions', 'biology'),
    T('B7', 'Animal Coordination, Control and Homeostasis', 'biology'),
    T('B8', 'Exchange and Transport in Animals', 'biology'),
    T('B9', 'Ecosystems and Material Cycles', 'biology'),
    T('C1', 'Key Concepts in Chemistry', 'chemistry'),
    T('C2', 'States of Matter and Mixtures', 'chemistry'),
    T('C3', 'Chemical Changes', 'chemistry'),
    T('C4', 'Extracting Metals and Equilibria', 'chemistry'),
    T('C6', 'Groups in the Periodic Table', 'chemistry'),
    T('C7', 'Rates of Reaction and Energy Changes', 'chemistry'),
    T('C8', 'Fuels and Earth Science', 'chemistry'),
    T('P1', 'Key Concepts of Physics', 'physics'),
    T('P2', 'Motion and Forces', 'physics'),
    T('P3', 'Conservation of Energy', 'physics'),
    T('P4', 'Waves', 'physics'),
    T('P5', 'Light and the Electromagnetic Spectrum', 'physics'),
    T('P6', 'Radioactivity', 'physics'),
    T('P8', 'Energy: Forces Doing Work', 'physics'),
    T('P9', 'Forces and Their Effects', 'physics'),
    T('P10', 'Electricity and Circuits', 'physics'),
    T('P12', 'Magnetism and the Motor Effect', 'physics'),
    T('P13', 'Electromagnetic Induction', 'physics'),
    T('P14', 'Particle Model', 'physics'),
    T('P15', 'Forces and Matter', 'physics'),
  ],
};
