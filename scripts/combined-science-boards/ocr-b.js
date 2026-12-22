/*
 * OCR Twenty First Century GCSE Combined Science B (J260). The 18 topics are
 * OCR's own chapters. Chapters 7 and 8 (ideas about science, practical skills)
 * are assessed inside the others, so they have no topic of their own here.
 * A topic's own `never` drops questions that belong in another topic.
 */
const A = 'aqa', E = 'edexcel', BB = 'biology/ocr-b', CB = 'chemistry/ocr-b', PB = 'physics/ocr-b';
const TRANSPORT = /diffus|osmos|active transport|partially permeable|potato|root hair/i;
const PHOTO = /photosynth|limiting factor|light intensity|pondweed|uses? of glucose|chloroplast/i;
const RESPIRE = /respir|lactic|oxygen debt|ferment|metaboli/i;
const CELLS = /microscop|magnif|prokary|eukary|mitochond|ribosom|organelle|resolution|cell wall|nucleus/i;
const GENETECH = /genetic(ally)? (engineer|modif)|\bGM\b|plasmid|vector|restriction|sticky end/i;
const FIELD = /quadrat|transect|sampl|Lincoln|recapture/i;
const DIVERSITY = /biodivers|conserv|fish farm|deforest|non-indigenous|breeding programme|reforest|land use|peat|habitat/i;
const REPLACE = /selective(ly)? breed|\bbred\b|breeder/i;
const MAINS = /mains|\bplug\b|earth wire|live wire|fuse|National Grid|transformer|50 Hz/i;
const EXTRACT = /extract|\bore\b|ores\b|bioleach|phyto/i;
const END = /recycl|life[- ]cycle|LCA/i;
const RATES = /\brate\b|catalys|collision/i;
const SPRING = /spring|elastic|stretch|extension|Hooke/i;

module.exports = {
  title: 'OCR GCSE (9-1) Twenty First Century Combined Science B (J260)',
  // Content of the separate sciences or of other boards, and other boards' names.
  never: /kJ m⁻²|positron|beta[- ]plus|β\+|background (radiation|count)|percentile|Ardi\b|Lucy\b|Leakey|stone tool|Haber|\bbile\b|palisade|spongy|Leslie|matt black|\bAQA\b|Edexcel|Trilogy|Chalara|induc(ed|ing|es)? (a |an )?(p\.?d|potential|voltage|current)|electromagnetic induction|V[pₚ]|I[pₚ] ?×|cross-section|formulae sheet|equation sheet|static electricity|charged (rod|balloon)|\bmoments?\b.{0,20}(force|N ?m)|fission|fusion|kidney|dialysis|CRISPR|gene therapy|Dolly|knockout|iPS|germline|designer bab|fingerprint|clon(e|ing)|monoclonal|flame test|alkene|alcohol|transition metal|fuel cell|nitrogen[- ]fix|nitrif|nitrogen cycle|root nodule|speed of sound in (steel|water)|ultrasound|seismic|lens|upthrust|Big Bang|chemical cell|room temperature and pressure|\bRTP\b|percentage yield|atom economy|sonar|refractive index|methylbenzene|lead iodide|insoluble salt/i,
  swap: [[/\b(core|required) practical\b/g, 'practical'], [/\b(Core|Required) [Pp]ractical\b/g, 'Practical']],
  topics: [
    { id: 'B1', name: 'You and Your Genes', never: /meiosis|ABO|co-dominan|codominan|X-linked|single gene fix|banding|small number of|patent|MRSA|fossil|three-domain|natural selection|insulin (bind|injection)/i, pick: [[BB, 'B1.1'], [E, 'B3', null, /meiosis/i], [BB, 'B1.3', null, REPLACE], [BB, 'B1.2'], [E, 'B4', GENETECH], [A, '4.6', /DNA|allele|genotype|genome|Punnett|recessive|dominant|engineer|modif/i, REPLACE]] },
    { id: 'B2', name: 'Keeping Healthy', never: /semilunar|valve/i, pick: [[E, 'B5'], [A, '4.3'], [BB, 'B2.1'], [A, '4.2', /coronary|statin|stent|risk factor|lifestyle|correlat/i], [BB, 'B2.5'], [BB, 'B2.3']] },
    { id: 'B3', name: 'Living Together: Food and Ecosystems', never: /climate change|global warming|greenhouse effect|alveol|anaerobic respiration in yeast|What is a pathogen|compost|nitrate defic|potable/i, pick: [[E, 'B6'], [E, 'B9', null, DIVERSITY], [E, 'B1', TRANSPORT], [E, 'B1', /enzyme|amylase|protease|lipase|active site/i], [BB, 'B3.4'], [A, '4.7', null, DIVERSITY], [A, '4.4', PHOTO], [BB, 'B3.2'], [BB, 'B3.3']] },
    { id: 'B4', name: 'Using Food and Controlling Growth', never: /neuron|reflex|synap|role of the liver|Potato/i, pick: [[E, 'B8', RESPIRE], [E, 'B1', CELLS, TRANSPORT], [E, 'B2', /mitosis|cell cycle|stem cell|differentiat|meristem|growth|chromosome|cancer|tumour/i], [A, '4.4', RESPIRE], [E, 'B3', /meiosis|gamete/i], [A, '4.1', null, TRANSPORT], [BB, 'B4.1'], [BB, 'B4.2']] },
    { id: 'B5', name: 'The Human Body: Staying Alive', never: /xylem|phloem|stomata/i, pick: [[E, 'B8', null, RESPIRE], [E, 'B2', /neuron|reflex|synap|nervous|receptor|myelin/i], [E, 'B7'], [A, '4.5'], [A, '4.2', /heart|blood|vein|arter|capillar|alveol/i, /coronary|statin|stent|cancer|tumour|risk/i]] },
    { id: 'B6', name: 'Life on Earth: Past, Present and Future', never: /Punnett|insulin|plasmid|restriction/i, pick: [[E, 'B4', null, GENETECH], [E, 'B9', DIVERSITY], [A, '4.6', /evolution|fossil|natural selection|classif|Linnae|domain|extinct|resistan|selective/i, GENETECH], [A, '4.7', DIVERSITY], [BB, 'B6.1'], [BB, 'B6.3']] },

    { id: 'C1', name: 'Air and Water', never: /metal be recycled/i, pick: [['extra', 'particles'], [E, 'C2', /particle|melt|boil|solid|liquid|gas\b|state/i, /distil|chromatog|filtrat|crystalli|pure\b|mixture|separat/i], [A, '5.9'], [E, 'C8', null, /alkane|fraction|crack|homologous|crude|bitumen|viscos/i], [E, 'C7', /exotherm|endotherm|bond energ|energy change|activation energy|reaction profile|bonds? (break|mak)/i, /catalys|rate/i], [A, '5.5'], [CB, 'C1'], [E, 'C2', /potable|drinking|sewage|chlorin|desalin/i], [A, '5.10', /potable|water/i, /LCA|life[- ]cycle|bag|bottle/i], [A, '5.8', /test for|splint|limewater|litmus/i]] },
    { id: 'C2', name: 'Chemical Patterns', never: /diamond|graphite|graphene|polymer|chromatog|distil|filtrat|electrolys/i, pick: [[A, '5.1', null, /mixture|separat|crystalli/i], [E, 'C1', /proton|neutron|isotope|nucleus|mass number|atomic number|config|period|ionic|\bions?\b|formula of|state symbol|balanc/i, /\bmoles?\b|limiting|concentration|Avogadro/i], [E, 'C6'], [A, '5.2', /ionic|\bions?\b|sodium chloride/i], [CB, 'C2']] },
    { id: 'C3', name: 'Chemicals of the Natural Environment', never: /graphene|graphite|diamond|nano/i, pick: [[E, 'C4', null, /equilibri|reversible|recycl|life[- ]cycle|LCA/i], [E, 'C8', /alkane|fraction|crack|homologous|crude|bitumen|viscos|hydrocarbon/i, /greenhouse|climate|atmosphere/i], [E, 'C3', /electroly|electrode|cathode|anode/i], [A, '5.4', null, /\bpH\b|neutralis|salt is|soluble salt|titrat|weak acid|strong acid/i], [A, '5.7'], [E, 'C1', /covalent/i], [A, '5.2', /metallic|delocalised|small molecule|intermolecular|alloy/i, /polymer/i], [CB, 'C3']] },
    { id: 'C4', name: 'Material Choices', pick: [[CB, 'C4', null, /addition polymer|condensation|monomer|amino|DNA|thermoset|sacrificial|rust|corro|galvani/i], [A, '5.2', null, /dot and cross|electron transfer|charge on/i], [E, 'C4', END], [A, '5.10', END], [A, '5.4', /oxidi[sz]|reduc/i, /electroly|\bpH\b/i]] },
    { id: 'C5', name: 'Chemical Analysis', pick: [[E, 'C2', /distil|chromatog|filtrat|crystalli|pure\b|mixture|separat|Rf/i, /potable|drinking|sewage/i], [CB, 'C5', null, /precipitat|\bion test|cation|anion|sulfate ions|carbonate ions|halide|spectroscop|instrumental|emission/i], [A, '5.3'], [A, '5.8', /pure|formulation|chromatog|Rf/i], [E, 'C1', /\bmoles?\b|limiting|concentration|Avogadro|formula mass|Mᵣ|conservation of mass/i], [E, 'C3', /neutralis|alkali|titrat/i, /electroly/i]] },
    { id: 'C6', name: 'Making Useful Chemicals', never: /electroly|bond energ|fertiliser/i, pick: [[E, 'C3', /acid|salt|\bpH\b|alkali|base\b/i], [E, 'C7', null, /bond energ|exotherm|endotherm|temperature (rise|change)/i], [A, '5.6'], [A, '5.4', /acid|salt|\bpH\b/i, /extract/i], [E, 'C4', /equilibri|reversible/i], [CB, 'C6', null, /Haber|atom economy|yield|molar|industrial/i]] },

    { id: 'P1', name: 'Radiation and Waves', pick: [['extra', 'radiation'], [E, 'P5'], [E, 'P4'], [A, '6.6'], [PB, 'P1']] },
    { id: 'P2', name: 'Sustainable Energy', pick: [[E, 'P3'], [A, '6.1', /renewable|fossil|wind|solar|tidal|nuclear|hydro|biofuel|resource|power|efficien|dissipat|insulat|lubricat/i, /specific heat|kinetic/i], [E, 'P10', MAINS], [PB, 'P2'], [E, 'P13', /transform|grid/i, /coil|core|turns/i], [A, '6.2', MAINS], [E, 'P8', /efficien|power/i]] },
    { id: 'P3', name: 'Electric Circuits', pick: [[E, 'P10', null, /mains|\bplug\b|earth wire|live wire|fuse|50 Hz|a\.?c\.? /i], [A, '6.7'], [E, 'P12'], [A, '6.2', null, MAINS], [PB, 'P3', null, MAINS]] },
    { id: 'P4', name: 'Explaining Motion', pick: [[E, 'P2'], [A, '6.5', null, SPRING], [E, 'P9'], [E, 'P8', null, /efficien/i], [A, '6.1', /kinetic|gravitational potential|\bGPE\b|\bKE\b/i, SPRING]] },
    { id: 'P5', name: 'Radioactive Materials', pick: [[A, '6.4'], [E, 'P6'], [PB, 'P5']] },
    { id: 'P6', name: 'Matter: Models and Explanations', never: /Rutherford|plum/i, pick: [[A, '6.3'], [E, 'P15'], [E, 'P14'], [A, '6.5', SPRING], [A, '6.1', /specific heat|elastic/i]] },
  ],
};
