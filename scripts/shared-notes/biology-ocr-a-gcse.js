// S = this course's earlier page, C = Combined Science OCR A, Q = Biology AQA, E = Biology Edexcel.
const base = 'scripts/shared-notes/base/biology-ocr-a-gcse';
module.exports = {
  folder: 'notes-biology-ocr-a-gcse', base,
  cssFrom: 'notes-combined-science-ocr-b-gcse/B1_you_and_your_genes.html',
  banned: 'AQA|Edexcel|Pearson|Biology only|1BI0|Combined Science|Trilogy|J260',
  sources: { S: base, C: 'notes-combined-science-ocr-a-gcse', Q: 'notes-biology-aqa-gcse', E: 'notes-biology-edexcel-gcse' },
  swap: require('./biology-swaps'),
  pages: [
    { id: 'B1.1', sections: ['S B1.1 # Eukaryotic', 'S B1.1 # Animal Cell', 'S B1.1 # Plant Cell', 'S B1.1 # Prokaryotic', 'S B1.1 # Specialised', 'C B1 # Microscopes', 'C B1 # Practical: Using', 'S B1.1 # Required'], swap: [['the formula in section 5', 'the magnification formula']] },
    { id: 'B1.2', sections: ['C B1 # DNA Structure', 'Q 4.6 # DNA Structure and Protein > Protein synthesis', 'S B1.2 # Enzymes', 'S B1.2 # The Lock', 'C B1 # Factors Affecting', 'C B1 # Enzymes in Digestion', 'C B1 # Calculating', 'C B1 # Practical: pH', 'S B1.2 # Required'], swap: [[/ \(Higher\)/g, '']] },
    { id: 'B1.3', sections: ['C B1 # Respiration', 'C B1 # Uses of Energy', 'S B1.3 # Anaerobic', 'S B1.3 # Exercise', 'C B1 # Investigating', 'S B1.3 # Metabolism', 'Q 4.2 # The Human Digestive > Food molecules and digestion', 'S B1.3 # Required'] },
    { id: 'B1.4', sections: ['C B1 # Photosynthesis', 'C B1 # Stages', 'E 6 # Leaf Structure', 'S B1.4 # Uses', 'C B1 # Limiting', 'C B1 # The Inverse', 'C B1 # Using Limiting', 'C B1 # Practical: Light', 'S B1.4 # Required'] },
    { id: 'B2.1', sections: ['C B2 # Transport Across', 'C B2 # Practical: Osmosis', 'C B2 # The Cell Cycle', 'C B2 # Mitosis', 'C B2 # Purposes', 'C B2 # Specialised', 'C B2 # Stem Cells', 'S B2.1 # Stem Cells', 'S B2.1 # Required'] },
    { id: 'B2.2', sections: ['C B2 # Surface-Area', 'C B2 # Why Multicellular', 'C B2 # Adaptations of Exchange', 'S B2.2 # The Lungs', 'C B2 # Adaptations of Alveoli', 'C B2 # Double', 'C B2 # The Structure', 'C B2 # Why the Left', 'C B2 # Blood Vessels', 'C B2 # Red Blood', 'C B2 # Plasma', 'C B2 # Root Hair', 'C B2 # Xylem', 'C B2 # Stomata', 'C B2 # Transpiration', 'C B2 # Factors', 'S B2.2 # Required'] },
    { id: 'B3.1', sections: ['C B3 # The Nervous', 'C B3 # Neurones', 'C B3 # Synapses', 'C B3 # The Reflex', 'E 2 # The Eye', 'E 2 # How the Eye', 'E 2 # Eye Defects', 'E 2 # The Brain', 'E 2 # Investigating', 'S B3.1 # Required'] },
    { id: 'B3.2', sections: ['C B3 # The Endocrine', 'C B3 # Major', 'C B3 # Key Hormones', 'C B3 # Feedback', 'S B3.2 # Adrenaline', 'C B3 # The Menstrual', 'C B3 # Role', 'C B3 # Hormonal', 'C B3 # Barrier', 'C B3 # Infertility', 'E 6 # Plant Hormones', 'E 6 # Tropisms', 'E 6 # Uses of Plant'] },
    { id: 'B3.3', sections: ['C B3 # Homeostasis', 'E 7 # Thermoregulation', 'C B3 # Blood Glucose', 'C B3 # Diabetes', 'E 7 # The Kidney', 'S B3.3 # ADH', 'E 7 # Kidney Failure', 'S B3.3 # Required'] },
    { id: 'B4.1', sections: ['C B4 # Ecology', 'C B4 # Levels', 'C B4 # Abiotic', 'C B4 # Biotic', 'C B4 # Interdependence', 'C B4 # Food Chains', 'S B4.1 # Predator', 'S B4.1 # Pyramids', 'E 9 # Energy Transfer', 'C B4 # The Carbon', 'C B4 # The Nitrogen', 'C B4 # The Water', 'E 9 # Decomposition', 'E 9 # Fieldwork on'] },
    { id: 'B5.1', sections: ['C B5 # The Genome', 'C B5 # Genotype', 'C B5 # Variation', 'C B5 # Mutations', 'E 3 # Sexual vs', 'C B5 # Meiosis', 'C B5 # Monohybrid', 'C B5 # Probability', 'C B5 # Sex Det', 'C B5 # Genetic Disorders', 'S B5.1 # Mendel'] },
    { id: 'B5.2', sections: ["C B5 # Darwin's", 'S B5.2 # Darwin and', 'C B5 # Evidence', 'C B5 # Fossils', 'C B5 # Antibiotic', 'S B5.2 # Speciation', 'C B5 # Classification', 'C B5 # The Three'] },
    { id: 'B6.1', sections: ['S B6.1 # Biodiversity', 'C B6 # Why Bio', 'C B6 # Sampling', 'C B6 # Distribution', 'C B6 # Practical: Quad', 'C B6 # Capture', 'S B6.1 # Indicator', 'C B6 # Human Imp', 'S B6.1 # Human Imp', 'C B6 # Eutro', 'C B6 # Conservation', 'S B6.1 # Sustainable', 'S B6.1 # Required'] },
    { id: 'B6.2', sections: ['E 9 # Food Security', 'S B6.2 # Improving', 'E 4 # Fertilisers', 'S B6.2 # Hydroponics', 'C B6 # Selective', 'C B6 # Genetic Eng', 'C B6 # Benefits', 'S B6.2 # Agrobacterium', 'E 4 # Tissue Culture in Plants', 'S B6.2 # Cloning Plants', 'S B6.2 # Cloning Animals'] },
    { id: 'B6.3', sections: ['C B6 # What is', 'C B6 # Pathogens', 'C B6 # Communicable', 'C B6 # Viral', 'C B6 # Bacterial', 'C B6 # Fungal', 'C B6 # Protist', 'C B6 # Sexually', 'S B6.3 # Plant Diseases', 'S B6.3 # Barley', "C B6 # The Human Body's", 'C B6 # The Immune System', 'C B6 # Platelets', 'C B6 # The Immune Resp', 'S B6.3 # Vaccination', 'C B6 # Antibiotics', 'Q 4.1 # Culturing', 'C B6 # Developing', 'S B6.3 # Monoclonal', 'C B6 # Non-Comm', 'C B6 # Treating', 'C B6 # Risk', 'C B6 # Cancer', 'C B6 # Uses, Risks', 'C B6 # Using the Human'] },
  ],
};
