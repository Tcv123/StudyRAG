// S = this course's earlier page, E = Biology Edexcel GCSE, Q = Biology AQA GCSE.
const base = 'scripts/shared-notes/base/biology-edexcel-igcse';
module.exports = {
  folder: 'notes-biology-edexcel-igcse', base,
  cssFrom: 'notes-combined-science-ocr-b-gcse/B1_you_and_your_genes.html',
  banned: 'AQA|OCR|1BI0|Biology only|Edexcel GCSE|Core Practical',
  sources: { S: base, E: 'notes-biology-edexcel-gcse', Q: 'notes-biology-aqa-gcse', C: 'notes-combined-science-ocr-b-gcse' },
  swap: require('./biology-swaps'),
  pages: [
    { id: '2.2', sections: ['S 2.2 # *', 'E 1 # Enzymes — Lock', 'E 1 # Factors', 'E 1 # Calculating', 'E 1 # Food Tests'] },
    { id: '2.3', sections: ['S 2.3 # Three', 'E 1 # Transport Across', 'S 2.3 # Diffusion', 'E 8 # Surface-Area', 'C B3 # Practical: Osmosis'] },
    { id: '2.4', sections: ['E 6 # Photosynthesis', 'E 6 # Leaf', 'E 6 # Limiting', 'C B3 # Practical: Light', 'S 2.4 # Human', 'Q 4.2 # The Human Digestive', 'S 2.4 # Measuring'] },
    { id: '2.5', sections: ['S 2.5 # What', 'E 8 # Respiration', 'E 8 # Uses', 'S 2.5 # Oxygen', 'E 8 # Investigating'] },
    { id: '2.6', sections: ['S 2.6 # Gas exchange in a leaf', 'E 6 # Leaf', 'E 6 # Stomata', 'E 8 # The Human Gas', 'E 8 # Ventilation', 'E 8 # Adaptations of Alveoli', 'S 2.6 # Effects'] },
    { id: '2.7', sections: ['E 8 # Why Multi', 'E 6 # Xylem', 'E 6 # Root Hair', 'E 6 # Transpiration', 'E 6 # Factors', 'E 8 # Components', 'E 8 # Red', 'E 8 # White', 'E 8 # Platelets', 'E 8 # Plasma', 'E 5 # The Immune System', 'E 5 # The Immune Response', 'E 5 # Vaccines', 'E 8 # Double', 'E 8 # The Structure', 'E 8 # Why the Left', 'E 8 # Blood Vessels', 'S 2.7 # Coronary'] },
    { id: '2.8', sections: ['S 2.8 # What', 'E 7 # Urea', 'S 2.8 # The urinary', 'E 7 # The Kidney', 'E 7 # ADH', 'S 2.8 # ADH', 'S 2.8 # Kidney'] },
    { id: '2.9', sections: ['Q 4.5 # Homeostasis', 'S 2.9 # Plant', 'E 6 # Plant Hormones', 'E 6 # Tropisms', 'E 2 # The Nervous', 'E 2 # Neurones', 'E 2 # Synapses', 'E 2 # The Reflex', 'E 2 # The Eye', 'E 2 # How the Eye', 'E 7 # Thermo', 'E 7 # The Endocrine', 'E 7 # Major', 'E 7 # Key Hormones', 'E 7 # Blood Glucose', 'S 2.9 # Hormones'] },
    { id: '3.1', sections: ['E 3 # Sexual vs', 'S 3.1 # Flowering', 'W flowering-plants', 'S 3.1 # Human', 'E 7 # The Menstrual', 'E 7 # Role', 'S 3.1 # The Placenta', 'S 3.1 # STIs'] },
    { id: '3.2', sections: ['S 3.2 # Key terms', 'E 3 # DNA Structure', 'E 3 # The Genome', 'Q 4.6 # DNA Structure and Protein > Protein synthesis', 'E 3 # Genotype', 'E 3 # Monohybrid', 'S 3.2 # Codominance', 'E 3 # Pedigree', 'E 3 # Probability', 'E 3 # Sex Det', 'E 2 # The Cell Cycle', 'E 2 # Mitosis', 'E 3 # Meiosis', 'E 3 # Variation', 'E 3 # Mutations', "E 4 # Darwin's", 'E 4 # Antibiotic'], swap: [[/ \(Higher\)/g, '']] },
    { id: '4.1', sections: ['E 9 # Key Ecology', 'E 9 # Abiotic', 'E 9 # Biotic', 'E 9 # Sampling', 'E 9 # Distribution', 'S 4.1 # Sampling', 'S 4.1 # Worked', 'S 4.1 # Why', 'E 9 # Why Bio'] },
    { id: '4.2', sections: ['E 9 # Food Chains', 'E 9 # Interdep', 'E 9 # Pyramids', 'S 4.2 # Energy loss', 'E 9 # Energy Transfer', 'S 4.2 # Why food', 'S 4.2 # Bioacc'] },
    { id: '4.3', sections: ['E 9 # The Water', 'E 9 # The Carbon', 'E 9 # The Nitrogen', 'E 9 # Decomposition'] },
    { id: '4.4', sections: ['S 4.4 # Air', 'S 4.4 # Acid', 'E 9 # Greenhouse', 'S 4.4 # Ozone', 'S 4.4 # Eutro', 'E 9 # Eutro', 'Q 4.7 # Deforestation', 'S 4.4 # Deforestation', 'E 9 # Human Imp', 'E 9 # Conservation', 'S 4.4 # Sustainable'] },
    { id: '5.1', sections: ['S 5.1 # Crops', 'S 5.1 # Glasshouses', 'E 6 # Using Limiting', 'E 4 # Fertilisers', 'W fermenters', 'S 5.1 # Microorganisms', 'S 5.1 # Fish'] },
    { id: '5.2', sections: ['E 4 # Selective', 'S 5.2 # *'] },
    { id: '5.3', sections: ['S 5.3 # What', 'E 4 # Genetic Eng', 'S 5.3 # Producing', 'E 4 # Examples', 'E 4 # Benefits', 'S 5.3 # Transgenic'] },
    { id: '5.4', sections: ['S 5.4 # What', 'E 4 # Tissue Culture in Plants', 'S 5.4 # Plant', 'S 5.4 # Animal', 'S 5.4 # Embryo', 'S 5.4 # Advantages'] },
  ],
};
