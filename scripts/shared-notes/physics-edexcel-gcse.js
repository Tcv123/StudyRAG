// S = this course's earlier page, C = Combined Science Edexcel, Q = Physics AQA, O = Physics OCR A.
const base = 'scripts/shared-notes/base/physics-edexcel-gcse';
module.exports = {
  folder: 'notes-physics-edexcel-gcse', base,
  cssFrom: 'notes-combined-science-edexcel-gcse/P1_key_concepts_of_physics.html',
  banned: 'AQA|OCR|Triple|triple science|Required Practical|1SC0|Combined Science',
  sources: { S: base, C: 'notes-combined-science-edexcel-gcse', Q: 'notes-physics-aqa-gcse', O: 'notes-physics-ocr-a-gcse' },
  swap: [
    [/ \((?:Higher ?\/ ?)?Triple[^)]*\)/g, ''],
    ['(9.8 N/kg)', '(10 N/kg)'],
    [/ \(Separate Science(, Higher)?\)/g, ''],
    [/<p>The core practical for specific heat capacity[\s\S]*?<\/p>/g, ''],
    [/<h3>Required Practical 9:/g, '<h3>Practical work:'],
  ],
  pages: [
    { id: '1', sections: ['S 1 # *'] },
    { id: '2', sections: ['C P2 # Distance', 'S 2 # Distance-Time', 'C P2 # Acceleration', 'C P2 # Newton', 'C P2 # Core', 'C P2 # Weight', 'S 2 # Terminal', 'C P2 # Inertial', 'C P2 # Momentum', 'S 2 # Momentum', 'C P2 # Stopping', 'S 2 # Key'] },
    { id: '3', sections: ['C P3 # *'] },
    { id: '4', sections: ['C P4 # Transverse', 'C P4 # Properties', 'C P4 # Waves at', 'C P4 # Core', 'S 4 # Sonar', 'Q 4.6 # Sound', 'Q 4.6 # Ultrasound', 'Q 4.6 # Seismic', 'S 4 # Ultrasound', 'S 4 # Key'] },
    { id: '5', sections: ['Q 4.6 # Reflection', 'W critical-angle', 'C P5 # Core', 'Q 4.6 # Visible', 'Q 4.6 # Lenses', 'S 5 # The EM > The Electromagnetic Spectrum', 'C P5 # The Electromagnetic', 'Q 4.6 # Black Body > Radiation and temperature', 'S 5 # Radiation > Radiation and temperature', 'S 5 # Key'] },
    { id: '6', sections: ['C P6 # The Structure', 'C P6 # Isotopes', 'C P6 # Electron', 'C P6 # How the', 'C P6 # Nuclear Radiation', 'C P6 # Background', 'C P6 # Nuclear Equations', 'C P6 # Half', 'C P6 # Contamination', 'S 6 # Uses', 'Q 4.4 # Nuclear Fission', 'Q 4.4 # Nuclear Fusion', 'S 6 # Bohr', 'S 6 # Key'] },
    { id: '7', sections: ['Q 4.8 # Our', 'S 7 # Models', 'Q 4.8 # Orbital', 'S 7 # Satellites', 'Q 4.8 # Formation', 'Q 4.8 # Life', 'Q 4.8 # Red', 'Q 4.8 # The Big', 'S 7 # Key'] },
    { id: '8', sections: ['C P8 # *', 'S 8 # Energy and'] },
    { id: '9', sections: ['C P9 # How', 'C P9 # Scalars', 'C P9 # Resultant', 'C P9 # Resolving', 'Q 4.5 # Moments', 'S 9 # Centre', 'C P9 # Reducing', 'S 9 # Key'] },
    { id: '10', sections: ['C P10 # *', 'S 10 # The National'] },
    { id: '11', sections: ['O P3 # Static', 'S 11 # Charging', 'S 11 # Forces', 'W static-electricity', 'S 11 # Sparks', 'S 11 # Uses', 'S 11 # Lightning', 'S 11 # Insecticide', 'S 11 # Key'] },
    { id: '12', sections: ['C P12 # Magnets', 'C P12 # Magnetic', 'C P12 # The Field', 'C P12 # Solenoids', 'C P12 # The Motor', 'Q 4.7 # Electric Motor', 'S 12 # Loudspeakers', 'S 12 # Key'] },
    { id: '13', sections: ['C P13 # Inducing', 'Q 4.7 # Induced', 'Q 4.7 # A.C.', 'Q 4.7 # Loudspeakers', 'C P13 # How', 'Q 4.7 # Transformers', 'C P13 # Transformer Power', 'C P13 # The National', 'S 13 # National', 'S 13 # Everyday', 'S 13 # Key'] },
    { id: '14', sections: ['C P14 # *'] },
    { id: '15', sections: ['C P15 # Stretching', 'C P15 # Elastic', 'C P15 # Force', 'C P15 # Work', 'C P15 # Core', 'Q 4.5 # Pressure > Pressure in Fluids', 'S 15 # Pressure', 'S 15 # Upthrust', 'S 15 # Hydraulic', 'S 15 # Key'] },
  ],
};
