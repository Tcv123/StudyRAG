/*
 * OCR Gateway GCSE Combined Science A (J250). Topic numbers are OCR's own.
 * CS7 (practical skills) is assessed inside the other topics, so it has no
 * topic of its own here. A topic's own `never` drops questions that belong in another topic.
 */
const A = 'aqa', E = 'edexcel';
const TRANSPORT = /diffus|osmos|active transport|partially permeable|potato|root hair|speciali[sz]ed|sperm cell|egg cell|cilia/i;
const PHOTO = /photosynth|limiting factor|light intensity|pondweed|uses? of glucose|chloroplast/i;
const RESPIRE = /respir|lactic|oxygen debt|ferment|mitochond|metaboli/i;
const CANCER = /cancer|tumour/i;
const GENETECH = /selective(ly)? breed|genetic(ally)? (engineer|modif)|\bGM\b|bred\b|breeder|plasmid|vector/i;
const FIELD = /quadrat|transect|biodivers|conserv|eutroph|fish farm|deforest|human (activit|impact)|non-indigenous|pollut|breeding programme|reforest|land use|waste|sampl/i;
const POWER = /\bpower\b|efficien|watt|lubricat|insulat|dissipat|wasted|conductivity/i;
const REACTIVITY = /reactivity series|displace|reactiv/i;
const EXTRACT = /extract|\bore\b|ores\b|bioleach|phyto|recycl|life[- ]cycle|LCA/i;
const REDOX = /oxidation|reduction|oxidi[sz]ed|reduced|redox|electrons? (is|are) (lost|gained)/i;

module.exports = {
  title: 'OCR GCSE (9-1) Gateway Combined Science A (J250)',
  // Edexcel-only and AQA-only content, and names from their specifications.
  never: /kJ m⁻²|positron|beta[- ]plus|β\+|background (radiation|count)|percentile|Ardi\b|Lucy\b|Leakey|stone tool|Haber|\bbile\b|palisade|spongy|Leslie|matt black|\bAQA\b|Edexcel|Trilogy|ductile|Chalara|induc(ed|ing|es)? (a |an )?(p\.?d|potential|voltage|current)|electromagnetic induction|V[pₚ]|I[pₚ] ?×|cross-section|formulae sheet|equation sheet/i,
  swap: [[/\b(core|required) practical\b/g, 'practical'], [/\b(Core|Required) [Pp]ractical\b/g, 'Practical']],
  topics: [
    { id: 'B1', never: /stent|embryo screen|pre-implantation|sex of (a|the) baby|small intestine.{0,40}exchange|genetic diagnosis|water split|therapeutic|fertiliser in greenhouses/i, name: 'Cell Level Systems', pick: [[E, 'B1', null, TRANSPORT], [E, 'B6', PHOTO, /transpir|xylem|stomata|root/i], [E, 'B8', RESPIRE], [A, '4.1', /microscop|magnif|prokary|eukary|nucleus|ribosom|plasmid|cell wall|resolution/i, /stem|mitosis|chromosome/i], [A, '4.4'], [E, 'B3', /DNA|nucleotide|double helix|base pair/i, /mutation|inherit|genome|meiosis/i], [A, '4.2', /enzyme|amylase|protease|lipase/i]] },
    { id: 'B2', never: /What is a gene\?|amino acids\?|sugar solution as a drip/i, name: 'Scaling Up', pick: [[E, 'B1', TRANSPORT], [E, 'B2', /mitosis|cell cycle|stem cell|differentiat|meristem|growth|chromosome/i, /neuron|reflex|cancer|tumour|synap/i], [E, 'B8', null, RESPIRE], [E, 'B6', null, PHOTO], [A, '4.1', /diffus|osmos|active|stem|mitosis|chromosome|differentiat|speciali/i], [A, '4.2', /heart|blood|vein|arter|capillar|alveol|xylem|phloem|transpir|transloc/i, /coronary|statin|stent|cancer|tumour|risk/i]] },
    { id: 'B3', never: /\bBMI\b|body mass index/i, name: 'Organism Level Systems', pick: [[E, 'B7'], [E, 'B2', /neuron|reflex|synap|nervous|receptor|myelin/i], [A, '4.5']] },
    { id: 'B4', name: 'Community Level Systems', pick: [['extra', 'ecosystems'], [E, 'B9', null, FIELD], [A, '4.7', null, FIELD]] },
    { id: 'B5', never: /base pairs with|insulin|benefit of the Human Genome/i, name: 'Genes, Inheritance and Selection', pick: [[E, 'B3'], [E, 'B4', null, GENETECH], [A, '4.6', null, GENETECH]] },
    { id: 'B6', never: /trophic|efficiency|enhanced greenhouse/i, name: 'Global Challenges', pick: [['biology/edexcel', '9', /Lincoln/], [E, 'B5'], [E, 'B9', FIELD], [E, 'B4', GENETECH], [A, '4.3'], [A, '4.7', FIELD], [E, 'B2', CANCER], [A, '4.2', /coronary|statin|stent|cancer|tumour|risk factor|lifestyle/i], [A, '4.6', GENETECH]] },

    { id: 'C1', name: 'Particles', pick: [['extra', 'particles'], [E, 'C2', /particle|melt|boil|solid|liquid|gas\b|state/i, /distil|chromatog|filtrat|crystalli|pure\b|potable|water treat|mixture|separat/i], [A, '5.1', /atom|proton|neutron|electron|isotope|nucle|plum|Rutherford|Bohr|Chadwick/i, /group|period|halogen|alkali|noble|config|shell|mixture|separat|filtrat|distil|chromatog/i], [E, 'C1', /proton|neutron|isotope|nucleus|mass number|atomic number/i, /bond|config|period|mole|group/i], [A, '5.2', /state|melt|particle/i, /ionic|covalent|metallic|polymer|graphite|diamond|nano/i], [A, '6.4', /atom|electron|plum|Rutherford|Bohr|Chadwick|isotope/i, /decay|half-life|radiation|radioact|alpha|beta|gamma|emit/i]] },
    { id: 'C2', name: 'Elements, Compounds and Mixtures', pick: [[E, 'C1', null, /\bmoles?\b|limiting|concentration|Avogadro/i], [E, 'C2', /distil|chromatog|filtrat|crystalli|pure\b|mixture|separat/i, /potable|drinking|sewage|chlorin/i], [A, '5.2'], [A, '5.8', /pure|formulation|chromatog|Rf/i], [A, '5.1', /group|period|config|shell|mixture|separat|filtrat|distil|chromatog|Mendeleev/i]] },
    { id: 'C3', name: 'Chemical Reactions', pick: [[E, 'C3'], [E, 'C7', /exotherm|endotherm|bond energ|energy change|activation energy|reaction profile|bonds? (break|mak)/i, /catalys|rate/i], [A, '5.3'], [A, '5.4', null, EXTRACT], [A, '5.5'], [E, 'C1', /\bmoles?\b|limiting|concentration|Avogadro/i], [A, '5.8', /test for|splint|limewater|litmus/i], [E, 'C4', REDOX, EXTRACT]] },
    { id: 'C4', never: /electroly|methylbenzene|Mendeleev|litmus/i, name: 'Predicting and Identifying Reactions and Products', pick: [[E, 'C6'], [E, 'C4', REACTIVITY, EXTRACT], [A, '5.1', /halogen|alkali metal|noble gas|group (0|1|7)/i], [A, '5.4', REACTIVITY, EXTRACT]] },
    { id: 'C5', name: 'Monitoring and Controlling Chemical Reactions', pick: [[E, 'C7', null, /bond energ|exotherm|endotherm/i], [A, '5.6'], [E, 'C4', /equilibri|reversible/i]] },
    { id: 'C6', name: 'Global Challenges', pick: [[E, 'C8'], [E, 'C4', EXTRACT], [A, '5.7', null, /polymer|alkene/i], [A, '5.9'], [A, '5.10'], [A, '5.4', EXTRACT], [E, 'C2', /potable|drinking|sewage|chlorin|desalin/i]] },

    { id: 'P1', name: 'Matter', pick: [[A, '6.3'], [E, 'P14'], [A, '6.4', /plum|Rutherford|Bohr|Chadwick|Dalton|radius|size of/i, /decay|half-life/i]] },
    { id: 'P2', name: 'Forces', pick: [[E, 'P2', null, /stopping|thinking|braking|reaction time|seat ?belt|air ?bag|crumple/i], [E, 'P15'], [E, 'P9'], [A, '6.5', null, /stopping|thinking|braking|reaction time|seat ?belt|air ?bag|crumple/i]] },
    { id: 'P3', never: /National Grid|transmission lines|\bkWh?\b.{0,20}hour|kWh|transformer/i, name: 'Electricity and Magnetism', pick: [['extra', 'static'], ['physics/ocr-a', 'P3', /static electricity/i], [E, 'P10', null, /mains|\bplug\b|earth wire|live wire|fuse|50 Hz|a\.?c\.? /i], [A, '6.7'], [E, 'P12'], [A, '6.2', null, /mains|\bplug\b|earth wire|live wire|fuse|National Grid|transformer|50 Hz/i]] },
    { id: 'P4', name: 'Waves and Radioactivity', pick: [[A, '6.4', null, /plum|Rutherford|Bohr|Chadwick/i], [E, 'P4'], [E, 'P5'], [E, 'P6', null, /plum|Rutherford|Bohr/i], [A, '6.6']] },
    { id: 'P5', never: /National Grid|transformer|kWh/i, name: 'Energy', pick: [[E, 'P8'], [E, 'P3', null, /renewable|fossil|wind|solar|tidal|nuclear|hydro|biofuel|resource/i], [A, '6.1', null, /renewable|fossil|wind (turbine|power|farm)|solar|tidal|nuclear|hydro|biofuel|energy resource/i]] },
    { id: 'P6', name: 'Global Challenges', pick: [[E, 'P2', /stopping|thinking|braking|reaction time|seat ?belt|air ?bag|crumple|typical/i], [E, 'P3', /renewable|fossil|wind|solar|tidal|nuclear|hydro|biofuel|resource/i], [E, 'P10', /mains|\bplug\b|earth wire|live wire|fuse|50 Hz/i], [E, 'P13', /transform|grid/i], [A, '6.1', /renewable|fossil|wind|solar|tidal|nuclear|hydro|biofuel|resource/i], [A, '6.2', /mains|\bplug\b|earth wire|live wire|fuse|National Grid|transformer|50 Hz/i], [A, '6.5', /stopping|thinking|braking|reaction time|typical/i]] },
  ],
};
