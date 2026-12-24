// Core Pure sections shared by the OCR A and OCR B (MEI) Further Maths notes.
// A = AQA Further Maths, E = Edexcel Further Maths (see build-shared-notes.js).
exports.sources = { A: 'notes-further-maths-aqa-alevel', E: 'notes-further-maths-edexcel-alevel' };

exports.swap = [
  [/AQA Exam Tip:/g, 'Exam tip:'], ['AQA often uses', 'Exam questions often use'], ['recommended AQA method', 'recommended method'],
  ['given in the AQA formula booklet', 'given in the OCR formulae booklet'], ['ARE given in the Edexcel formula booklet', 'are given in the OCR formulae booklet'],
  [/ in section [0-9]+/g, ' above'],
  [/ <em>\(FP1( form)?\)<\/em>/g, ''],
  ['A rod of length 2 m has mass per unit length \\(3x\\). Find \\(\\bar x\\).', 'A uniform solid cone has height 8 m. How far is \\(G\\) from its base?'],
  ['(1) \\(8\\div6=\\tfrac43\\) m.', '(1) \\(8\\div4=2\\) m.'],
  ['The Edexcel mark scheme', 'The mark scheme'], ['In Edexcel, each activity is an', 'Each activity is an'],
  [/<div class="exam-tip">\s*<strong>AQA Exam Technique — Matrices:[\s\S]*?<\/div>/, '<div class="exam-tip"><strong>Exam tip:</strong> \\(\\mathbf{ST}\\) means apply \\(\\mathbf{T}\\) first, then \\(\\mathbf{S}\\). Read from right to left.</div>'],
  [', which is the same as finding the eigenvalue 1 eigenvectors (if they exist)', ''],
];

exports.complex = [
  'E CP1.1 # Introduction', 'E CP1.1 # Arithmetic', 'E CP1.1 # Modulus and Argument', 'E CP1.1 # Solving Quadratic', 'E CP1.1 # Solving Cubic',
  'E CP1.1 # Equating', 'E CP1.2 # Argand', 'E CP1.2 # Modulus-Argument', 'E CP1.2 # Multiplying', 'E CP2.1 # Exponential (Euler)', 'E CP2.1 # De Moivre',
  'E CP2.1 # Applications', 'E CP2.1 # Expressing', 'E CP2.1 # nth Roots of a Complex', 'E CP2.1 # nth Roots of Unity', 'E CP2.1 # Geometric',
  'E CP1.2 # Loci', 'E CP1.2 # Inequalities', 'E CP1.2 # Summary Table', 'E CP2.1 # Exam-Style'];
exports.matrices = [
  'E CP1.6 # *', 'E CP1.7 # Representing', 'E CP1.7 # Standard', 'E CP1.7 # Unit Square', 'E CP1.7 # Combining', 'E CP1.7 # Finding Images', 'E CP1.7 # Invariant',
  'E CP1.7 # 3D', 'A 1.2 # Geometric Interpretation', 'A 1.2 # The Three Inconsistency'];
exports.roots = ['E CP1.4 # *'];
exports.calculus = [
  'E CP2.3 # Improper', 'E CP2.3 # Mean Value', 'E CP2.3 # Differentiation of Inverse', 'E CP2.3 # Integration Using Inverse Trig', 'E CP2.3 # Partial Fractions',
  'E CP1.5 # The Core Idea > Volumes of Revolution: The Core Idea', 'E CP1.5 # Volume About the x', 'E CP1.5 # Volume About the y', 'E CP1.5 # Region Between', 'E CP2.4 # Volume of Revolution — Parametric',
  'E CP1.5 # Common', 'E CP2.3 # Exam-Style'];
exports.vectors = [
  'E CP1.9 # 3D Vector', 'E CP1.9 # Scalar', 'A 1.6 # Vector (Cross) Product', 'E CP1.9 # Equation of a Line', 'E CP1.9 # Equation of a Plane', 'E CP1.9 # Angles',
  'E CP1.9 # Intersections', 'E CP1.9 # Distance', 'A 1.6 # Skew Lines', 'A 1.6 # Closest Point', 'A 1.6 # Reflection of a Point', 'A 1.6 # Three Planes', 'E CP1.9 # Summary'];
exports.polar = [
  'E CP2.5 # Introduction', 'E CP2.5 # Converting', 'A 1.7 # Common Polar Curves', 'E CP2.5 # Sketching', 'A 1.7 # Tangents at the Pole', 'E CP2.5 # Tangents to', 'E CP2.5 # Area Enclosed',
  'A 1.7 # Finding Areas', 'E CP2.5 # Area Between', 'E CP2.5 # Exam-Style'];
exports.hyperbolic = [
  'E CP2.6 # Definitions', 'E CP2.6 # Graphs', 'E CP2.6 # Hyperbolic Identities', "A 1.8 # Osborn's Rule", 'A 1.8 # Solving Hyperbolic Equations', 'A 1.8 # Solving Hyperbolic Equations @2',
  'E CP2.6 # Inverse', 'A 1.8 # Inverse Hyperbolic Functions — Log Forms', 'E CP2.6 # Derivatives of Hyp', 'E CP2.6 # Integration of', 'E CP2.6 # Derivatives of Inverse', 'E CP2.6 # Integration Using',
  'E CP2.6 # Hyperbolic Substitutions', 'E CP2.6 # Summary', 'E CP2.6 # Exam-Style'];
exports.odes = [
  'E CP2.7 # First-Order', 'E CP2.7 # Second-Order Hom', 'E CP2.7 # Second-Order Non', 'E CP2.7 # Applying', 'E CP2.7 # Summary', 'E CP2.8 # Simple Harmonic', 'E CP2.8 # Damped',
  'E CP2.8 # Forced', 'E CP2.8 # Coupled', 'E CP2.8 # Predator', 'E CP2.8 # Other', 'E CP2.8 # Summary', 'E CP2.7 # Exam-Style', 'E CP2.8 # Exam-Style'];
exports.series = [
  'E CP1.3 # *', 'E CP2.2 # Maclaurin Series', 'E CP2.2 # Standard Maclaurin', 'E CP2.2 # Deriving', 'E CP2.2 # Combining', 'E CP2.2 # Working', 'A 1.4 # Convergence'];
exports.induction = ['E CP1.8 # *', 'A 1.4 # Induction — Inequality', 'A 1.4 # Proof by Induction — Divisibility'];
exports.wep = ['E FM1.2 # *', 'A M1.2 # Work done by a variable', "E FM1.3 # Hooke", 'E FM1.3 # Equilibrium', 'E FM1.3 # Elastic potential', 'E FM1.3 # Energy problems', 'E FM1.3 # Common', 'E FM1.3 # Quick'];
exports.restitution = ["E FM1.4 # Newton's law", 'E FM1.4 # Impact with', 'E FM1.4 # Successive direct'];
