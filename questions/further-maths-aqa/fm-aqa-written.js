const FM_AQA_WRITTEN = {
  '1.1': {
    name: 'Complex Numbers',
    green: [
      {
        q: 'Write \\(z = -1 + \\sqrt{3}\\,i\\) in modulus-argument form.',
        marks: 2,
        tier: 'green',
        modelAnswer: `Modulus: |z| = √((-1)² + (√3)²) = √(1+3) = 2
Argument: since Re(z) < 0 and Im(z) > 0, z is in second quadrant.
arg(z) = π − arctan(√3/1) = π − π/3 = 2π/3
So z = 2(cos(2π/3) + i sin(2π/3))`
      },
      {
        q: 'Find the complex conjugate of \\(z = 3 - 4i\\) and hence find \\(|z|^2\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `z* = 3 + 4i
|z|² = z·z* = (3 − 4i)(3 + 4i) = 9 + 16 = 25`
      },
      {
        q: 'Express \\(\\dfrac{2+i}{3-i}\\) in the form \\(a+bi\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Multiply numerator and denominator by conjugate (3+i):
(2+i)(3+i) / ((3−i)(3+i)) = (6 + 2i + 3i + i²) / (9 + 1)
= (6 + 5i − 1) / 10
= (5 + 5i) / 10
= 1/2 + (1/2)i`
      },
      {
        q: 'Show that \\(z = 1+i\\) is a root of \\(z^2 - 2z + 2 = 0\\) and state the other root.',
        marks: 3,
        tier: 'green',
        modelAnswer: `Substitute: (1+i)² − 2(1+i) + 2
= (1 + 2i + i²) − 2 − 2i + 2
= (1 + 2i − 1) − 2 − 2i + 2 = 0 ✓
By the conjugate root theorem, the other root is z = 1 − i.`
      }
    ],
    amber: [
      {
        q: 'Use de Moivre\'s theorem to show that \\(\\cos 3\\theta = 4\\cos^3\\theta - 3\\cos\\theta\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `By de Moivre: (cos θ + i sin θ)³ = cos 3θ + i sin 3θ
Expand LHS: cos³θ + 3cos²θ(i sinθ) + 3cosθ(i sinθ)² + (i sinθ)³
= cos³θ + 3i cos²θ sinθ − 3cosθ sin²θ − i sin³θ
Real part: cos 3θ = cos³θ − 3cosθ sin²θ
= cos³θ − 3cosθ(1 − cos²θ)
= 4cos³θ − 3cosθ ✓`
      },
      {
        q: 'Find all cube roots of \\(-8\\), giving your answers in modulus-argument form.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Write −8 = 8(cos π + i sin π)
Cube roots have modulus 8^(1/3) = 2 and arguments (π + 2kπ)/3 for k = 0, 1, 2.
k=0: 2(cos(π/3) + i sin(π/3))
k=1: 2(cos π + i sin π) = −2
k=2: 2(cos(5π/3) + i sin(5π/3)) = 2(cos(−π/3) + i sin(−π/3))`
      },
      {
        q: 'Describe the locus of \\(z\\) satisfying \\(|z - 2| = |z + 2i|\\) and sketch it on an Argand diagram.',
        marks: 4,
        tier: 'amber',
        hasDiagram: true,
        modelAnswer: `|z − 2| = |z + 2i| means z is equidistant from the point (2, 0) and the point (0, −2).
The locus is the perpendicular bisector of the segment joining (2, 0) and (0, −2).
Midpoint: (1, −1). Gradient of segment: (−2−0)/(0−2) = 1. Perpendicular gradient: −1.
Equation: y − (−1) = −1(x − 1) → y = −x (passes through origin with gradient −1).
Sketch: straight line y = −x through origin.`
      },
      {
        q: 'Given that \\(z = r(\\cos\\theta + i\\sin\\theta)\\), use Euler\'s formula to prove that \\(\\cos\\theta = \\dfrac{e^{i\\theta}+e^{-i\\theta}}{2}\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Euler's formula: e^(iθ) = cos θ + i sin θ
Replacing θ with −θ: e^(−iθ) = cos(−θ) + i sin(−θ) = cos θ − i sin θ
Adding: e^(iθ) + e^(−iθ) = 2 cos θ
Therefore cos θ = (e^(iθ) + e^(−iθ)) / 2 ✓`
      }
    ],
    red: [
      {
        q: 'The equation \\(z^4 - 2z^3 + 6z^2 - 8z + 8 = 0\\) has a root \\(z = 2i\\). Find all four roots and verify the conjugate root theorem.',
        marks: 7,
        tier: 'red',
        modelAnswer: `Since coefficients are real, z = −2i is also a root.
Factor: (z − 2i)(z + 2i) = z² + 4
Divide z⁴ − 2z³ + 6z² − 8z + 8 by (z² + 4):
z⁴ − 2z³ + 6z² − 8z + 8 = (z² + 4)(z² − 2z + 2)
Solve z² − 2z + 2 = 0: z = (2 ± √(4−8))/2 = 1 ± i
Four roots: z = 2i, −2i, 1+i, 1−i
Complex roots occur in conjugate pairs ✓ — conjugate root theorem verified.`
      },
      {
        q: 'Express \\(\\cos^5\\theta\\) as a sum of cosines of multiples of \\(\\theta\\). Hence find \\(\\int_0^{\\pi/2}\\cos^5\\theta\\,d\\theta\\).',
        marks: 8,
        tier: 'red',
        modelAnswer: `Let z = cos θ + i sin θ. Then z + z⁻¹ = 2 cos θ, so (2cos θ)⁵ = (z+z⁻¹)⁵.
Expand: z⁵ + 5z³ + 10z + 10z⁻¹ + 5z⁻³ + z⁻⁵
= (z⁵ + z⁻⁵) + 5(z³ + z⁻³) + 10(z + z⁻¹)
= 2cos5θ + 10cos3θ + 20cosθ
So 32cos⁵θ = 2cos5θ + 10cos3θ + 20cosθ
cos⁵θ = (1/16)(cos5θ + 5cos3θ + 10cosθ)

Integral: ∫₀^(π/2) cos⁵θ dθ = (1/16)[sin5θ/5 + 5sin3θ/3 + 10sinθ]₀^(π/2)
At θ = π/2: sin(5π/2) = 1, sin(3π/2) = −1, sin(π/2) = 1; at θ = 0 every term is 0.
= (1/16)[(1/5) + 5(−1)/3 + 10]
= (1/16)[(3/15) − (25/15) + 150/15]
= (1/16)(128/15) = 8/15`
      }
    ]
  },
  '1.2': {
    name: 'Matrices',
    green: [
      {
        q: 'Find the determinant of \\(A = \\begin{pmatrix}3 & -1 \\\\ 2 & 4\\end{pmatrix}\\) and hence find \\(A^{-1}\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `det(A) = (3)(4) − (−1)(2) = 12 + 2 = 14
A⁻¹ = (1/14) × [[4, 1], [−2, 3]]
= [[2/7, 1/14], [−1/7, 3/14]]`
      },
      {
        q: 'Write down the matrix that represents a reflection in the line \\(y = x\\), and verify it is its own inverse.',
        marks: 3,
        tier: 'green',
        modelAnswer: `Reflection in y = x: M = [[0, 1], [1, 0]]
M² = [[0,1],[1,0]] × [[0,1],[1,0]] = [[1,0],[0,1]] = I
So M⁻¹ = M (reflection is self-inverse). ✓`
      },
      {
        q: 'For the matrix \\(B = \\begin{pmatrix}2 & 0 \\\\ 0 & 3\\end{pmatrix}\\), state the geometrical transformation it represents and find the area scale factor.',
        marks: 2,
        tier: 'green',
        modelAnswer: `B represents a stretch: scale factor 2 in x-direction, scale factor 3 in y-direction.
Area scale factor = |det(B)| = |2×3 − 0| = 6`
      },
      {
        q: 'Show that \\(\\lambda = 2\\) is an eigenvalue of \\(\\begin{pmatrix}4 & 1 \\\\ 2 & 3\\end{pmatrix}\\) and find the corresponding eigenvector.',
        marks: 3,
        tier: 'green',
        modelAnswer: `(A − 2I)v = 0: [[4−2, 1],[2, 3−2]] = [[2,1],[2,1]]
Row reduce: 2x + y = 0 → y = −2x
Eigenvector: [1, −2] (or any scalar multiple)`
      }
    ],
    amber: [
      {
        q: 'Find the eigenvalues and eigenvectors of \\(M = \\begin{pmatrix}5 & 2 \\\\ 2 & 2\\end{pmatrix}\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Characteristic equation: det(M − λI) = 0
(5−λ)(2−λ) − 4 = 0
λ² − 7λ + 10 − 4 = 0
λ² − 7λ + 6 = 0
(λ−1)(λ−6) = 0 → λ = 1 or λ = 6

For λ=1: (M−I)v=0 → [[4,2],[2,1]]v=0 → 2x+y=0 → eigenvector [1,−2]
For λ=6: (M−6I)v=0 → [[−1,2],[2,−4]]v=0 → x=2y → eigenvector [2,1]`
      },
      {
        q: 'Use the inverse matrix method to solve the system: \\(2x + y = 5,\\; x - 3y = -4\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `A = [[2,1],[1,−3]], det(A) = −6−1 = −7
A⁻¹ = (1/−7)[[−3,−1],[−1,2]] = [[3/7, 1/7],[1/7, −2/7]]
[x,y]ᵀ = A⁻¹ [5,−4]ᵀ
x = (3/7)(5) + (1/7)(−4) = 15/7 − 4/7 = 11/7
y = (1/7)(5) + (−2/7)(−4) = 5/7 + 8/7 = 13/7`
      },
      {
        q: 'Verify the Cayley-Hamilton theorem for \\(A = \\begin{pmatrix}1 & 2 \\\\ 3 & 4\\end{pmatrix}\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Characteristic polynomial: det(A − λI) = (1−λ)(4−λ) − 6 = λ² − 5λ − 2
Cayley-Hamilton: A² − 5A − 2I = 0
A² = [[1,2],[3,4]]² = [[7,10],[15,22]]
5A = [[5,10],[15,20]]
A² − 5A = [[2,0],[0,2]] = 2I
A² − 5A − 2I = 0 ✓`
      },
      {
        q: 'Find the determinant of \\(M = \\begin{pmatrix}1 & 2 & -1 \\\\ 3 & 0 & 2 \\\\ -1 & 4 & 1\\end{pmatrix}\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Expand along first row:
det = 1×det[[0,2],[4,1]] − 2×det[[3,2],[−1,1]] + (−1)×det[[3,0],[−1,4]]
= 1×(0−8) − 2×(3+2) + (−1)×(12−0)
= −8 − 10 − 12 = −30`
      }
    ],
    red: [
      {
        q: 'The transformation \\(T\\) maps the unit square with vertices \\(O(0,0)\\), \\(A(1,0)\\), \\(B(1,1)\\), \\(C(0,1)\\) to a parallelogram. Given that \\(T\\) is represented by \\(M = \\begin{pmatrix}2 & 1 \\\\ -1 & 3\\end{pmatrix}\\), find the images of the vertices, the area of the image parallelogram, and describe the transformation fully.',
        marks: 7,
        tier: 'red',
        hasDiagram: true,
        modelAnswer: `Images: O'=(0,0), A'=(2,−1), B'=(3,2), C'=(1,3)
[By applying M to each vertex column vector]
det(M) = 6 − (−1) = 7
Area of image = |det(M)| × area of unit square = 7 × 1 = 7
The transformation is a linear transformation (shear + stretch combination) with area scale factor 7. It is not a rotation or reflection since det > 0 and |det| ≠ 1.`
      },
      {
        q: 'For the system \\(x + 2y + z = a\\), \\(2x - y + 3z = b\\), \\(4x + 3y + 5z = c\\), determine the value(s) of \\(a\\), \\(b\\), \\(c\\) for which the system is consistent, and describe the solution set.',
        marks: 8,
        tier: 'red',
        modelAnswer: `Matrix A = [[1,2,1],[2,−1,3],[4,3,5]]
det(A) = 1(−5−9) − 2(10−12) + 1(6+4) = −14 + 4 + 10 = 0
System is singular — infinite solutions or inconsistent.
Augmented matrix [A|b]: row reduce
R2 → R2−2R1: [0,−5,1|b−2a]
R3 → R3−4R1: [0,−5,1|c−4a]
R3 → R3−R2: [0,0,0|c−4a−(b−2a)] = [0,0,0|c−2a−b]
Consistent iff c − 2a − b = 0, i.e. c = 2a + b.
When consistent: infinitely many solutions forming a line in ℝ³.
Parametric: let z = t; from R2: −5y + t = b−2a → y = (t−b+2a)/5; x = a − 2y − z.`
      }
    ]
  },
  '1.3': {
    name: 'Further Algebra and Functions',
    green: [
      {
        q: 'A cubic equation has roots \\(\\alpha, \\beta, \\gamma\\) with \\(\\alpha+\\beta+\\gamma = 2\\), \\(\\alpha\\beta+\\beta\\gamma+\\gamma\\alpha = -1\\), \\(\\alpha\\beta\\gamma = -3\\). Write down the cubic equation.',
        marks: 2,
        tier: 'green',
        modelAnswer: `Using Vieta's formulas with leading coefficient 1:
z³ − (Σα)z² + (Σαβ)z − αβγ = 0
z³ − 2z² − z + 3 = 0`
      },
      {
        q: 'Express \\(\\dfrac{5x+1}{(x+1)(x-2)}\\) as partial fractions.',
        marks: 3,
        tier: 'green',
        modelAnswer: `(5x+1)/((x+1)(x−2)) = A/(x+1) + B/(x−2)
5x+1 = A(x−2) + B(x+1)
Let x = −1: −4 = −3A → A = 4/3
Let x = 2: 11 = 3B → B = 11/3
Answer: 4/(3(x+1)) + 11/(3(x−2))
Verify: [4(x−2)+11(x+1)]/(3(x+1)(x−2)) = [4x−8+11x+11]/(3...) = [15x+3]/(3(x+1)(x−2)) = (5x+1)/((x+1)(x−2)) ✓`
      },
      {
        q: 'Solve the inequality \\(\\dfrac{x+3}{x-1} > 2\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `(x+3)/(x−1) − 2 > 0
[(x+3) − 2(x−1)]/(x−1) > 0
[x+3 − 2x+2]/(x−1) > 0
(5−x)/(x−1) > 0
Critical values: x=5 and x=1.
Numerator 5−x: positive for x<5, negative for x>5.
Denominator x−1: positive for x>1.
(5−x)/(x−1) > 0 when both positive or both negative.
Both positive: x < 5 AND x > 1 → 1 < x < 5
Both negative: x > 5 AND x < 1 — impossible.
Solution: 1 < x < 5`
      },
      {
        q: 'Given that the roots of \\(x^2 - 5x + 3 = 0\\) are \\(\\alpha\\) and \\(\\beta\\), find the value of \\(\\alpha^2 + \\beta^2\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `α + β = 5, αβ = 3
α² + β² = (α+β)² − 2αβ = 25 − 6 = 19`
      }
    ],
    amber: [
      {
        q: 'The roots of \\(x^3 + px + q = 0\\) are \\(\\alpha, \\beta, \\gamma\\). Find a cubic equation whose roots are \\(\\alpha+1, \\beta+1, \\gamma+1\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Let y = x + 1, so x = y − 1. Substitute into x³ + px + q = 0:
(y−1)³ + p(y−1) + q = 0
y³ − 3y² + 3y − 1 + py − p + q = 0
y³ − 3y² + (3+p)y + (q − p − 1) = 0
The required equation is: y³ − 3y² + (3+p)y + (q−p−1) = 0`
      },
      {
        q: 'Express \\(\\dfrac{2x^2+x-1}{(x-1)(x^2+1)}\\) as partial fractions.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `(2x²+x−1)/((x−1)(x²+1)) = A/(x−1) + (Bx+C)/(x²+1)
2x²+x−1 = A(x²+1) + (Bx+C)(x−1)
x=1: 2+1−1 = 2A → A = 1
Expanding: 2x²+x−1 = x²+1 + Bx²−Bx+Cx−C
Compare x²: 2 = 1+B → B = 1
Compare x: 1 = −B+C = −1+C → C = 2
Compare const: −1 = 1−C = 1−2 = −1 ✓
Answer: 1/(x−1) + (x+2)/(x²+1)`
      },
      {
        q: 'Solve \\(|3x - 2| < |x + 4|\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Square both sides (both sides non-negative):
(3x−2)² < (x+4)²
9x²−12x+4 < x²+8x+16
8x²−20x−12 < 0
2x²−5x−3 < 0
(2x+1)(x−3) < 0
Critical values: x = −1/2 and x = 3
Parabola opens upward, so inequality holds between roots: −1/2 < x < 3`
      },
      {
        q: 'Given that \\(x^3 - 3x^2 + x + k = 0\\) has roots \\(\\alpha, \\beta, \\gamma\\), find the value of \\(\\alpha^2\\beta^2 + \\beta^2\\gamma^2 + \\gamma^2\\alpha^2\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `From Vieta's: α+β+γ = 3, αβ+βγ+γα = 1, αβγ = −k
α²β²+β²γ²+γ²α² = (αβ+βγ+γα)² − 2αβγ(α+β+γ)
= 1² − 2(−k)(3)
= 1 + 6k`
      }
    ],
    red: [
      {
        q: 'The equation \\(2x^3 - 7x^2 + 4x + 3 = 0\\) has roots \\(\\alpha, \\beta, \\gamma\\). Find the equation with roots \\(\\dfrac{1}{\\alpha}, \\dfrac{1}{\\beta}, \\dfrac{1}{\\gamma}\\), and verify using the sum of roots.',
        marks: 6,
        tier: 'red',
        modelAnswer: `For roots 1/α, 1/β, 1/γ, substitute x = 1/y into original:
2/y³ − 7/y² + 4/y + 3 = 0
Multiply by y³: 2 − 7y + 4y² + 3y³ = 0
3y³ + 4y² − 7y + 2 = 0

Verify sum: 1/α+1/β+1/γ = (βγ+γα+αβ)/(αβγ) = (4/2)/(−3/2) = 2×(−2/3) = −4/3
From new equation: −4/3 = −(coefficient of y²)/(leading coeff) = −4/3 ✓`
      },
      {
        q: 'Show that \\(\\dfrac{x^3+2x}{x^2-1}\\) can be written in the form \\(x + \\dfrac{Ax+B}{x^2-1}\\) and find \\(A\\) and \\(B\\). Hence express the original as partial fractions and find \\(\\int_2^3 \\dfrac{x^3+2x}{x^2-1}\\,dx\\).',
        marks: 8,
        tier: 'red',
        modelAnswer: `Polynomial long division: x³+2x ÷ (x²−1)
x³+2x = x(x²−1) + x + 2x = x(x²−1) + 3x
So (x³+2x)/(x²−1) = x + 3x/(x²−1)
A = 3, B = 0

Partial fractions of 3x/(x²−1) = 3x/((x−1)(x+1)):
3x/((x−1)(x+1)) = C/(x−1) + D/(x+1)
3x = C(x+1)+D(x−1)
x=1: 3 = 2C → C = 3/2
x=−1: −3 = −2D → D = 3/2
So integral becomes: ∫₂³ [x + 3/(2(x−1)) + 3/(2(x+1))] dx
= [x²/2 + (3/2)ln|x−1| + (3/2)ln|x+1|]₂³
= [9/2 + (3/2)ln2 + (3/2)ln4] − [2 + 0 + (3/2)ln3]
= 5/2 + (3/2)(ln2 + 2ln2 − ln3)
= 5/2 + (3/2)(3ln2 − ln3)
= 5/2 + (3/2)ln(8/3)`
      }
    ]
  },
  '1.4': {
    name: 'Series',
    green: [
      {
        q: 'Find \\(\\displaystyle\\sum_{r=1}^{n} r(r+2)\\) in terms of \\(n\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Σr(r+2) = Σr² + 2Σr
= n(n+1)(2n+1)/6 + 2·n(n+1)/2
= n(n+1)(2n+1)/6 + n(n+1)
= n(n+1)[(2n+1)/6 + 1]
= n(n+1)(2n+7)/6`
      },
      {
        q: 'Write down the Maclaurin series for \\(e^x\\) up to and including the \\(x^4\\) term, and use it to find the Maclaurin series for \\(e^{2x}\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `e^x = 1 + x + x²/2! + x³/3! + x⁴/4! + ...
Substitute x → 2x:
e^(2x) = 1 + 2x + 4x²/2 + 8x³/6 + 16x⁴/24 + ...
= 1 + 2x + 2x² + (4/3)x³ + (2/3)x⁴ + ...`
      },
      {
        q: 'Use the method of differences to find \\(\\displaystyle\\sum_{r=1}^{n} \\frac{1}{r(r+1)}\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Note 1/(r(r+1)) = 1/r − 1/(r+1) (partial fractions)
Σ from r=1 to n: telescopes as
(1 − 1/2) + (1/2 − 1/3) + ... + (1/n − 1/(n+1))
= 1 − 1/(n+1) = n/(n+1)`
      },
      {
        q: 'Prove by induction that \\(\\displaystyle\\sum_{r=1}^{n} r = \\frac{n(n+1)}{2}\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Base case n=1: LHS=1, RHS=1(2)/2=1 ✓
Assume true for n=k: Σr = k(k+1)/2
For n=k+1: Σ(r=1 to k+1) r = k(k+1)/2 + (k+1)
= (k+1)[k/2 + 1] = (k+1)(k+2)/2
This is the formula with n=k+1. ✓
By induction, true for all n≥1.`
      }
    ],
    amber: [
      {
        q: 'Find \\(\\displaystyle\\sum_{r=n+1}^{2n} r^2\\) in terms of \\(n\\), simplifying fully.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Σ(r=n+1 to 2n) r² = Σ(r=1 to 2n) r² − Σ(r=1 to n) r²
= 2n(2n+1)(4n+1)/6 − n(n+1)(2n+1)/6
= (n/6)(2n+1)[2(4n+1) − (n+1)]
= (n/6)(2n+1)[8n+2−n−1]
= (n/6)(2n+1)(7n+1)
= n(2n+1)(7n+1)/6`
      },
      {
        q: 'Find the Maclaurin series for \\(\\ln(1+\\sin x)\\) up to and including the \\(x^3\\) term.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `sin x = x − x³/6 + ...
Let u = sin x = x − x³/6 + ...
ln(1+u) = u − u²/2 + u³/3 − ...
u = x − x³/6
u² = x² − x⁴/3 + ... ≈ x² (to x³)
u³ ≈ x³ (to x³)
ln(1+sin x) = (x − x³/6) − x²/2 + x³/3 + ...
= x − x²/2 + (−1/6 + 1/3)x³ + ...
= x − x²/2 + x³/6 + ...`
      },
      {
        q: 'Prove by induction that \\(7^n - 1\\) is divisible by \\(6\\) for all positive integers \\(n\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Base case n=1: 7¹−1 = 6 = 6×1 ✓ divisible by 6.
Assume true for n=k: 7^k − 1 = 6m for some integer m.
For n=k+1: 7^(k+1) − 1 = 7·7^k − 1
= 7(7^k − 1) + 7 − 1
= 7(6m) + 6
= 6(7m + 1)
This is divisible by 6. ✓
By induction, 7^n − 1 is divisible by 6 for all n ≥ 1.`
      },
      {
        q: 'Show using the method of differences that \\(\\displaystyle\\sum_{r=1}^{n}\\frac{1}{(2r-1)(2r+1)} = \\frac{n}{2n+1}\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Partial fractions: 1/((2r−1)(2r+1)) = (1/2)[1/(2r−1) − 1/(2r+1)]
Σ(r=1 to n) = (1/2)[(1/1 − 1/3) + (1/3 − 1/5) + ... + (1/(2n−1) − 1/(2n+1))]
Telescopes: = (1/2)[1 − 1/(2n+1)]
= (1/2)[2n/(2n+1)]
= n/(2n+1) ✓`
      }
    ],
    red: [
      {
        q: 'Prove by induction that \\(\\begin{pmatrix}1 & 1 \\\\ 0 & 1\\end{pmatrix}^n = \\begin{pmatrix}1 & n \\\\ 0 & 1\\end{pmatrix}\\) for all positive integers \\(n\\).',
        marks: 6,
        tier: 'red',
        modelAnswer: `Base case n=1: LHS = [[1,1],[0,1]]¹ = [[1,1],[0,1]] = [[1,1],[0,1]] = RHS ✓
Assume true for n=k: [[1,1],[0,1]]^k = [[1,k],[0,1]]
For n=k+1: [[1,1],[0,1]]^(k+1) = [[1,k],[0,1]] × [[1,1],[0,1]]
= [[1×1+k×0, 1×1+k×1],[0×1+1×0, 0×1+1×1]]
= [[1, k+1],[0, 1]]
This equals the formula with n=k+1. ✓
By mathematical induction, the result holds for all n≥1.`
      },
      {
        q: 'Find the Taylor series of \\(\\tan x\\) about \\(x = \\pi/4\\) up to and including the term in \\((x-\\pi/4)^2\\). Hence find an approximation for \\(\\tan(46°)\\).',
        marks: 7,
        tier: 'red',
        modelAnswer: `f(x) = tan x, a = π/4
f(π/4) = 1
f'(x) = sec²x → f'(π/4) = sec²(π/4) = 2
f''(x) = 2sec²x·tanx → f''(π/4) = 2×2×1 = 4
Taylor series: tan x ≈ 1 + 2(x−π/4) + (4/2)(x−π/4)² = 1 + 2(x−π/4) + 2(x−π/4)²

46° = 45° + 1° = π/4 + π/180
Let h = π/180 ≈ 0.01745
tan(46°) ≈ 1 + 2(π/180) + 2(π/180)²
≈ 1 + 0.03491 + 2(0.000305)
≈ 1 + 0.03491 + 0.00061
≈ 1.0355 (actual: 1.0355) ✓`
      }
    ]
  },
  '1.5': {
    name: 'Further Calculus',
    green: [
      {
        q: 'Find \\(\\displaystyle\\int_0^1 \\frac{1}{\\sqrt{1-x^2}}\\,dx\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `∫ 1/√(1−x²) dx = arcsin(x) + C
[arcsin(x)]₀¹ = arcsin(1) − arcsin(0) = π/2 − 0 = π/2`
      },
      {
        q: 'Find the arc length of the curve \\(y = \\cosh x\\) from \\(x=0\\) to \\(x=1\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `dy/dx = sinh x
Arc length = ∫₀¹ √(1 + sinh²x) dx = ∫₀¹ √(cosh²x) dx = ∫₀¹ cosh x dx
= [sinh x]₀¹ = sinh(1) − 0 = sinh(1) = (e − e⁻¹)/2`
      },
      {
        q: 'Show that \\(\\displaystyle\\int_0^{\\infty} e^{-x}\\,dx\\) converges and find its value.',
        marks: 3,
        tier: 'green',
        modelAnswer: `∫₀^∞ e^(−x) dx = lim(t→∞) ∫₀ᵗ e^(−x) dx
= lim(t→∞) [−e^(−x)]₀ᵗ
= lim(t→∞) (−e^(−t) + 1)
= 0 + 1 = 1
The integral converges to 1.`
      },
      {
        q: 'Find the mean value of \\(f(x) = x^2\\) over the interval \\([1, 3]\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `Mean value = (1/(3−1)) ∫₁³ x² dx
= (1/2) [x³/3]₁³
= (1/2)(27/3 − 1/3)
= (1/2)(26/3) = 13/3`
      }
    ],
    amber: [
      {
        q: 'Use the reduction formula to find \\(I_n = \\displaystyle\\int_0^{\\pi/2} \\sin^n x\\,dx\\) in terms of \\(I_{n-2}\\), and hence evaluate \\(I_4\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Iₙ = ∫₀^(π/2) sinⁿx dx
IBP: u = sinⁿ⁻¹x, dv = sin x dx
du = (n−1)sinⁿ⁻²x cosx dx, v = −cosx
[−cosx sinⁿ⁻¹x]₀^(π/2) + (n−1)∫₀^(π/2) cos²x sinⁿ⁻²x dx
= 0 + (n−1)∫₀^(π/2) (1−sin²x)sinⁿ⁻²x dx
= (n−1)Iₙ₋₂ − (n−1)Iₙ
nIₙ = (n−1)Iₙ₋₂ → Iₙ = ((n−1)/n)Iₙ₋₂

I₄ = (3/4)I₂ = (3/4)(1/2)I₀ = (3/8)·π/2 = 3π/16`
      },
      {
        q: 'Find the surface area generated when the arc of \\(y = x^2\\) from \\(x=0\\) to \\(x=1\\) is rotated through \\(2\\pi\\) about the \\(y\\)-axis.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `dy/dx = 2x, so ds = √(1+(dy/dx)²) dx = √(1+4x²) dx
For rotation about the y-axis the radius of each circular strip is x:
SA = 2π ∫₀¹ x √(1+4x²) dx
Substitute u = 1+4x², du = 8x dx, so x dx = du/8; x=0 → u=1, x=1 → u=5
SA = 2π · (1/8) ∫₁⁵ √u du
= (π/4) · [ (2/3)u^(3/2) ]₁⁵
= (π/6)[ 5^(3/2) − 1 ]
= π(5√5 − 1)/6 ≈ 5.33`
      },
      {
        q: 'Find \\(\\displaystyle\\int \\frac{3x+2}{x^2+4x+5}\\,dx\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Complete the square: x²+4x+5 = (x+2)²+1
Write 3x+2 = A(2x+4) + B to match derivative of denominator.
3x+2 = A(2x+4)+B → 2A=3 → A=3/2; 4A+B=2 → B=2−6=−4
∫(3x+2)/(x²+4x+5) dx = (3/2)∫(2x+4)/(x²+4x+5) dx − 4∫1/((x+2)²+1) dx
= (3/2)ln(x²+4x+5) − 4arctan(x+2) + C`
      },
      {
        q: 'Establish the reduction formula \\(I_n = \\displaystyle\\int x^n e^x\\,dx = x^n e^x - n I_{n-1}\\) and use it to find \\(\\displaystyle\\int x^3 e^x\\,dx\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `IBP: u = xⁿ, dv = eˣdx → du = nxⁿ⁻¹dx, v = eˣ
Iₙ = xⁿeˣ − ∫nxⁿ⁻¹eˣdx = xⁿeˣ − nIₙ₋₁ ✓

I₃ = x³eˣ − 3I₂
I₂ = x²eˣ − 2I₁
I₁ = xeˣ − I₀ = xeˣ − eˣ
I₂ = x²eˣ − 2xeˣ + 2eˣ
I₃ = x³eˣ − 3(x²eˣ − 2xeˣ + 2eˣ)
= eˣ(x³ − 3x² + 6x − 6) + C`
      }
    ],
    red: [
      {
        q: 'Show that \\(\\displaystyle\\int_1^\\infty \\frac{1}{x^p}\\,dx\\) converges if and only if \\(p > 1\\). Find the value when \\(p = 2\\) and show the integral diverges when \\(p = 1\\).',
        marks: 6,
        tier: 'red',
        modelAnswer: `For p ≠ 1: ∫₁ᵀ x^(−p) dx = [x^(1−p)/(1−p)]₁ᵀ = (T^(1−p) − 1)/(1−p)
As T→∞: if p>1, 1−p<0, so T^(1−p)→0 → converges to 1/(p−1)
If p<1, 1−p>0, so T^(1−p)→∞ → diverges
For p=1: ∫₁ᵀ (1/x)dx = [ln x]₁ᵀ = ln T → ∞ as T→∞ → diverges
Therefore converges iff p > 1.

When p=2: value = 1/(2−1) = 1`
      },
      {
        q: 'Find the arc length of the parametric curve \\(x = t - \\sin t\\), \\(y = 1 - \\cos t\\) for \\(0 \\le t \\le 2\\pi\\) (one arch of a cycloid).',
        marks: 7,
        tier: 'red',
        modelAnswer: `dx/dt = 1 − cos t, dy/dt = sin t
(dx/dt)² + (dy/dt)² = (1−cos t)² + sin²t
= 1 − 2cos t + cos²t + sin²t
= 2 − 2cos t = 2(1 − cos t)
Using identity: 1−cos t = 2sin²(t/2)
√(2(1−cos t)) = √(4sin²(t/2)) = 2|sin(t/2)| = 2sin(t/2) for 0≤t≤2π

Arc length = ∫₀^(2π) 2sin(t/2) dt
= [−4cos(t/2)]₀^(2π)
= −4cos(π) + 4cos(0)
= 4 + 4 = 8`
      }
    ]
  },
  '1.6': {
    name: 'Further Vectors',
    green: [
      {
        q: 'Find the cross product \\(\\mathbf{a} \\times \\mathbf{b}\\) where \\(\\mathbf{a} = \\mathbf{i} + 2\\mathbf{j} - \\mathbf{k}\\) and \\(\\mathbf{b} = 3\\mathbf{i} - \\mathbf{j} + 2\\mathbf{k}\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `a × b = |i  j  k |
              |1  2  −1|
              |3  −1  2|
= i(2·2−(−1)(−1)) − j(1·2−(−1)·3) + k(1·(−1)−2·3)
= i(4−1) − j(2+3) + k(−1−6)
= 3i − 5j − 7k`
      },
      {
        q: 'Find the equation of the plane through the point \\((1, 2, 3)\\) with normal vector \\(\\mathbf{n} = 2\\mathbf{i} - \\mathbf{j} + 3\\mathbf{k}\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `Equation: n·(r − a) = 0
2(x−1) − (y−2) + 3(z−3) = 0
2x − 2 − y + 2 + 3z − 9 = 0
2x − y + 3z = 9`
      },
      {
        q: 'Find the distance from the point \\(P(3, 1, -2)\\) to the plane \\(2x + y - 2z = 5\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Distance = |ax₀+by₀+cz₀−d| / √(a²+b²+c²)
= |2(3)+1(1)−2(−2)−5| / √(4+1+4)
= |6+1+4−5| / 3
= |6| / 3 = 2`
      },
      {
        q: 'Find the scalar triple product \\([\\mathbf{a}, \\mathbf{b}, \\mathbf{c}]\\) where \\(\\mathbf{a}=(1,0,2)\\), \\(\\mathbf{b}=(−1,3,1)\\), \\(\\mathbf{c}=(0,2,1)\\) and hence find the volume of the parallelepiped they define.',
        marks: 3,
        tier: 'green',
        modelAnswer: `[a,b,c] = a·(b×c)
b×c = |i  j  k|
       |−1 3  1|
       |0  2  1|
= i(3−2)−j(−1−0)+k(−2−0) = i+j−2k
a·(b×c) = 1(1)+0(1)+2(−2) = 1+0−4 = −3
Volume = |−3| = 3`
      }
    ],
    amber: [
      {
        q: 'Find the shortest distance between the skew lines \\(\\mathbf{r} = (1,0,0) + s(1,1,0)\\) and \\(\\mathbf{r} = (0,1,0) + t(0,0,1)\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Direction vectors: d₁ = (1,1,0), d₂ = (0,0,1)
d₁ × d₂ = |i j k|
           |1 1 0|
           |0 0 1|
= i(1−0)−j(1−0)+k(0) = (1,−1,0)
|d₁×d₂| = √2
Vector between points: a₂−a₁ = (0,1,0)−(1,0,0) = (−1,1,0)
Shortest distance = |(a₂−a₁)·(d₁×d₂)| / |d₁×d₂|
= |(−1)(1)+(1)(−1)+(0)(0)| / √2
= |−2| / √2 = 2/√2 = √2`
      },
      {
        q: 'Find the angle between the planes \\(x + 2y - z = 4\\) and \\(2x - y + 3z = 1\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Normal vectors: n₁ = (1,2,−1), n₂ = (2,−1,3)
cos θ = |n₁·n₂| / (|n₁||n₂|)
n₁·n₂ = 2 − 2 − 3 = −3
|n₁| = √6, |n₂| = √14
cos θ = 3/√84 = 3/(2√21)
θ = arccos(3/(2√21)) ≈ 70.9°`
      },
      {
        q: 'Find the line of intersection of the planes \\(x + y + z = 6\\) and \\(2x - y + z = 3\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Normals: n₁=(1,1,1), n₂=(2,−1,1)
Direction of line = n₁×n₂:
|i j k|
|1 1 1|
|2 −1 1|
= i(1+1)−j(1−2)+k(−1−2) = (2,1,−3)

Find a point: let z=0: x+y=6, 2x−y=3 → add: 3x=9 → x=3, y=3
Point: (3,3,0)
Line: r = (3,3,0) + t(2,1,−3)`
      },
      {
        q: 'Find the area of the triangle with vertices \\(A(1,0,0)\\), \\(B(0,2,0)\\), \\(C(0,0,3)\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `AB = B−A = (−1,2,0)
AC = C−A = (−1,0,3)
AB × AC = |i  j  k|
           |−1 2  0|
           |−1 0  3|
= i(6−0)−j(−3−0)+k(0+2)
= (6,3,2)
|AB×AC| = √(36+9+4) = √49 = 7
Area = (1/2)|AB×AC| = 7/2`
      }
    ],
    red: [
      {
        q: 'Three planes are given by: \\(x+y+z=1\\), \\(2x-y+z=2\\), \\(3x+2z=k\\). Find the value of \\(k\\) for which the planes have a common line of intersection, and find the equation of that line.',
        marks: 7,
        tier: 'red',
        modelAnswer: `Coefficient matrix A = [[1,1,1],[2,−1,1],[3,0,2]].
det(A) = 1(−2−0) − 1(4−3) + 1(0+3) = −2 − 1 + 3 = 0, so the planes cannot meet in a unique point.
Row 3 of A is Row 1 + Row 2, so the system is consistent only when k = 1 + 2 = 3.
For k = 3 the third plane is a linear combination of the first two, so the three planes share the line in which planes 1 and 2 meet.

Direction of that line = n₁ × n₂ = (1,1,1) × (2,−1,1)
= i(1·1 − 1·(−1)) − j(1·1 − 1·2) + k(1·(−1) − 1·2)
= (2, 1, −3)

A point on the line: set z = 0 → x + y = 1 and 2x − y = 2; adding gives 3x = 3, so x = 1 and y = 0.
Point (1, 0, 0). Check in plane 3: 3(1) + 2(0) = 3 = k ✓

k = 3, and the line is r = (1, 0, 0) + t(2, 1, −3).`
      },
      {
        q: 'Given the line \\(\\ell: \\mathbf{r} = (2, -1, 3) + t(1, 2, -1)\\) and the plane \\(\\Pi: 3x - y + 2z = 10\\), find: (a) the point of intersection, (b) the angle between the line and the plane, (c) the reflection of the point \\(A(2,-1,3)\\) in the plane.',
        marks: 8,
        tier: 'red',
        modelAnswer: `(a) Substitute r = (2+t, −1+2t, 3−t) into plane:
3(2+t)−(−1+2t)+2(3−t) = 10
6+3t+1−2t+6−2t = 10
13 − t = 10 → t = 3
Point of intersection: (5, 5, 0)

(b) sin α = |d·n| / (|d||n|) where d=(1,2,−1), n=(3,−1,2)
d·n = 3−2−2 = −1
|d| = √6, |n| = √14
sin α = 1/√84 = 1/(2√21)
α = arcsin(1/(2√21)) ≈ 6.3°

(c) Reflection of A(2,−1,3) in plane:
Foot of perpendicular from A to plane: F = A + λn where λ = (10−(6+1+6))/(9+1+4) = (10−13)/14 = −3/14
F = (2−9/14, −1+3/14, 3−6/14) = (19/14, −11/14, 36/14)
A' = 2F − A = (19/7−2, −11/7+1, 36/7−3) = (5/7, −4/7, 15/7)`
      }
    ]
  },
  '1.7': {
    name: 'Polar Coordinates',
    green: [
      {
        q: 'Convert the polar point \\((4, \\pi/3)\\) to Cartesian coordinates.',
        marks: 2,
        tier: 'green',
        modelAnswer: `x = r cos θ = 4 cos(π/3) = 4 × 1/2 = 2
y = r sin θ = 4 sin(π/3) = 4 × √3/2 = 2√3
Cartesian: (2, 2√3)`
      },
      {
        q: 'Find the area enclosed by the cardioid \\(r = 1 + \\cos\\theta\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Area = (1/2)∫₀^(2π) r² dθ = (1/2)∫₀^(2π)(1+cosθ)² dθ
(1+cosθ)² = 1 + 2cosθ + cos²θ = 1 + 2cosθ + (1+cos2θ)/2 = 3/2 + 2cosθ + cos2θ/2
∫₀^(2π) [3/2 + 2cosθ + cos2θ/2] dθ = [3θ/2 + 2sinθ + sin2θ/4]₀^(2π) = 3π
Area = (1/2)(3π) = 3π/2`
      },
      {
        q: 'Sketch the polar curve \\(r = 2\\cos\\theta\\), identifying its key features.',
        marks: 3,
        tier: 'green',
        hasDiagram: true,
        modelAnswer: `r = 2cosθ is a circle.
Convert: r = 2cosθ → r² = 2r cosθ → x²+y² = 2x → (x−1)²+y²=1
Circle with centre (1,0) and radius 1.
Key features: passes through origin (r=0 when θ=π/2), maximum r=2 at θ=0.
Sketch: circle of radius 1 centred at (1,0).`
      },
      {
        q: 'Find the value of \\(\\theta\\) (for \\(0 \\le \\theta \\le \\pi\\)) at which the polar curve \\(r = 3 - 2\\sin\\theta\\) has its maximum and minimum values of \\(r\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `r = 3 − 2sinθ
On [0,π] we have sinθ ≥ 0, so the smallest value of sinθ on this interval is 0, at θ=0 and θ=π → r_max = 3
Minimum r: sinθ maximum on [0,π] is 1 at θ=π/2 → r_min = 1
Maximum r=3 at θ=0 (or π); minimum r=1 at θ=π/2.`
      }
    ],
    amber: [
      {
        q: 'Find the area of the region that lies inside \\(r = 3\\cos\\theta\\) and outside \\(r = 1 + \\cos\\theta\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Find intersections: 3cosθ = 1+cosθ → 2cosθ=1 → θ=±π/3
Area = 2×(1/2)∫₀^(π/3) [(3cosθ)²−(1+cosθ)²] dθ
= ∫₀^(π/3) [9cos²θ − (1+2cosθ+cos²θ)] dθ
= ∫₀^(π/3) [8cos²θ − 2cosθ − 1] dθ
= ∫₀^(π/3) [4(1+cos2θ) − 2cosθ − 1] dθ
= ∫₀^(π/3) [3 + 4cos2θ − 2cosθ] dθ
= [3θ + 2sin2θ − 2sinθ]₀^(π/3)
= π + 2sin(2π/3) − 2sin(π/3)
= π + √3 − √3 = π`
      },
      {
        q: 'Find the Cartesian equation of the polar curve \\(r^2 = 4\\cos 2\\theta\\) (lemniscate of Bernoulli) and sketch it.',
        marks: 4,
        tier: 'amber',
        hasDiagram: true,
        modelAnswer: `r² = 4cos2θ = 4(cos²θ − sin²θ) = 4(x²/r² − y²/r²) = 4(x²−y²)/r²
r⁴ = 4(x²−y²)
(x²+y²)² = 4(x²−y²)
The lemniscate is a figure-eight shaped curve symmetric about both axes.
It exists only where cos2θ ≥ 0, i.e., −π/4 ≤ θ ≤ π/4 and 3π/4 ≤ θ ≤ 5π/4.
Maximum r at θ=0: r=2. The curve passes through origin.`
      },
      {
        q: 'Find the angle \\(\\psi\\) that the tangent to \\(r = e^\\theta\\) makes with the initial line at the point \\(\\theta = 0\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `For polar curve, the angle ψ between radius and tangent satisfies tan ψ = r/(dr/dθ).
r = e^θ, dr/dθ = e^θ = r
tan ψ = r/r = 1 → ψ = π/4
At θ=0: the radius vector is along the initial line (angle 0).
The tangent makes angle ψ = π/4 with the radius, so angle with initial line = 0 + π/4 = π/4.`
      },
      {
        q: 'Find the total area enclosed by the rose curve \\(r = \\sin 2\\theta\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `r = sin2θ has 4 petals.
Area of one petal (e.g., 0 ≤ θ ≤ π/2):
A₁ = (1/2)∫₀^(π/2) sin²2θ dθ = (1/4)∫₀^(π/2)(1−cos4θ)dθ
= (1/4)[θ − sin4θ/4]₀^(π/2) = (1/4)(π/2) = π/8
Total area = 4 × π/8 = π/2`
      }
    ],
    red: [
      {
        q: 'The polar curve \\(r = a(1+\\cos\\theta)\\) (cardioid) and the circle \\(r = 3a/2\\) intersect. Find the area of the region inside the cardioid but outside the circle, for \\(a > 0\\).',
        marks: 7,
        tier: 'red',
        modelAnswer: `Intersection: a(1+cosθ) = 3a/2 → 1+cosθ = 3/2 → cosθ = 1/2 → θ = ±π/3
For |θ| < π/3: cosθ > 1/2, so 1+cosθ > 3/2 and the cardioid lies OUTSIDE the circle.
For π/3 < |θ| ≤ π: 1+cosθ < 3/2, so the cardioid lies inside the circle.

So the required region corresponds to −π/3 < θ < π/3, and by symmetry
Area = 2 × (1/2)∫₀^(π/3) [(a(1+cosθ))² − (3a/2)²] dθ
= a²∫₀^(π/3) [(1+cosθ)² − 9/4] dθ
= a²∫₀^(π/3) [1 + 2cosθ + cos²θ − 9/4] dθ
= a²∫₀^(π/3) [−5/4 + 2cosθ + (1+cos2θ)/2] dθ
= a²∫₀^(π/3) [−3/4 + 2cosθ + (1/2)cos2θ] dθ
= a²[−3θ/4 + 2sinθ + (1/4)sin2θ]₀^(π/3)
At θ = π/3: −π/4 + 2(√3/2) + (1/4)(√3/2) = −π/4 + √3 + √3/8 = −π/4 + 9√3/8
At θ = 0: 0

Area = a²(9√3/8 − π/4) ≈ 1.163a²`
      },
      {
        q: 'Find the points on the polar curve \\(r = 1 + 2\\cos\\theta\\) where the tangent is parallel to the initial line, and find the maximum distance from the pole.',
        marks: 8,
        tier: 'red',
        modelAnswer: `Tangent parallel to initial line: dy/dθ = 0
x = r cosθ = (1+2cosθ)cosθ, y = r sinθ = (1+2cosθ)sinθ
dy/dθ = d/dθ[(1+2cosθ)sinθ]
= −2sinθ·sinθ + (1+2cosθ)cosθ
= −2sin²θ + cosθ + 2cos²θ
= 2cos²θ − 2sin²θ + cosθ
= 2(2cos²θ−1) + cosθ... = 2cos2θ+cosθ
Set dy/dθ = 0: 2cos2θ+cosθ = 0 → 2(2cos²θ−1)+cosθ = 0
4cos²θ+cosθ−2 = 0
cosθ = (−1±√33)/8
cosθ = (−1+√33)/8 ≈ 0.593 → θ ≈ ±0.936 rad
cosθ = (−1−√33)/8 ≈ −0.843 → θ ≈ ±2.57 rad

For maximum r: dr/dθ = −2sinθ = 0 → θ = 0 or π
θ=0: r = 1+2 = 3 (maximum r = 3)
θ=π: r = 1−2 = −1 (|r|=1, point at (1,0))
Maximum distance from pole = 3, at θ=0.`
      }
    ]
  },
  '1.8': {
    name: 'Hyperbolic Functions',
    green: [
      {
        q: 'Show that \\(\\cosh^2 x - \\sinh^2 x = 1\\) using the exponential definitions.',
        marks: 3,
        tier: 'green',
        modelAnswer: `cosh x = (eˣ+e⁻ˣ)/2, sinh x = (eˣ−e⁻ˣ)/2
cosh²x = (eˣ+e⁻ˣ)²/4 = (e²ˣ+2+e⁻²ˣ)/4
sinh²x = (eˣ−e⁻ˣ)²/4 = (e²ˣ−2+e⁻²ˣ)/4
cosh²x − sinh²x = (e²ˣ+2+e⁻²ˣ−e²ˣ+2−e⁻²ˣ)/4 = 4/4 = 1 ✓`
      },
      {
        q: 'Differentiate \\(y = \\sinh(3x^2)\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `dy/dx = cosh(3x²) × 6x = 6x cosh(3x²)`
      },
      {
        q: 'Solve \\(\\cosh x = 2\\), giving the answer in logarithmic form.',
        marks: 3,
        tier: 'green',
        modelAnswer: `(eˣ + e⁻ˣ)/2 = 2 → eˣ + e⁻ˣ = 4
Let u = eˣ: u + 1/u = 4 → u² − 4u + 1 = 0
u = (4 ± √12)/2 = 2 ± √3
x = ln(2+√3) or x = ln(2−√3) = −ln(2+√3)
x = ±ln(2+√3)`
      },
      {
        q: 'Find \\(\\displaystyle\\int \\sinh(2x)\\,dx\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `∫ sinh(2x) dx = cosh(2x)/2 + C`
      }
    ],
    amber: [
      {
        q: 'Prove that \\(\\text{arcsinh}\\,x = \\ln\\left(x + \\sqrt{x^2+1}\\right)\\).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Let y = arcsinh x, so sinh y = x.
(eʸ − e⁻ʸ)/2 = x → eʸ − e⁻ʸ = 2x
Let u = eʸ: u − 1/u = 2x → u² − 2xu − 1 = 0
u = (2x ± √(4x²+4))/2 = x ± √(x²+1)
Since u = eʸ > 0 and √(x²+1) > |x|, take positive root:
eʸ = x + √(x²+1)
y = ln(x + √(x²+1)) ✓`
      },
      {
        q: 'Find \\(\\displaystyle\\int \\frac{1}{\\sqrt{x^2+4}}\\,dx\\) using a hyperbolic substitution.',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Let x = 2 sinh u, dx = 2 cosh u du
√(x²+4) = √(4sinh²u+4) = 2cosh u
∫ 1/(2cosh u) × 2cosh u du = ∫ 1 du = u + C
Since x = 2sinh u → u = arcsinh(x/2) = ln(x/2 + √(x²/4+1)) = ln((x+√(x²+4))/2)
Answer: ln(x + √(x²+4)) + C (absorbing ln2 into constant)`
      },
      {
        q: 'Show that \\(\\sinh 2x = 2\\sinh x\\cosh x\\) and use this to find \\(\\displaystyle\\int \\sinh^2 x\\,dx\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `sinh 2x = (e²ˣ − e⁻²ˣ)/2
2 sinh x cosh x = 2·(eˣ−e⁻ˣ)/2·(eˣ+e⁻ˣ)/2 = (e²ˣ−e⁻²ˣ)/2 ✓

For ∫sinh²x dx: use cosh 2x = 1 + 2sinh²x → sinh²x = (cosh2x−1)/2
∫sinh²x dx = (1/2)∫(cosh2x−1)dx = (1/2)[sinh2x/2 − x] + C
= sinh(2x)/4 − x/2 + C
= (1/2)sinhx coshx − x/2 + C (using sinh2x = 2sinhxcoshx)`
      },
      {
        q: 'Find the derivative of \\(y = \\text{artanh}\\,x\\) from first principles (using the logarithmic form).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `artanh x = (1/2)ln((1+x)/(1−x)) for |x|<1
dy/dx = (1/2) × d/dx[ln(1+x) − ln(1−x)]
= (1/2)[1/(1+x) + 1/(1−x)]
= (1/2)[(1−x+1+x)/((1+x)(1−x))]
= (1/2)[2/(1−x²)]
= 1/(1−x²) ✓`
      }
    ],
    red: [
      {
        q: 'Solve the equation \\(3\\cosh x - 2\\sinh x = 4\\), giving exact answers in logarithmic form.',
        marks: 6,
        tier: 'red',
        modelAnswer: `3(eˣ+e⁻ˣ)/2 − 2(eˣ−e⁻ˣ)/2 = 4
Multiply by 2: 3eˣ + 3e⁻ˣ − 2eˣ + 2e⁻ˣ = 8
eˣ + 5e⁻ˣ = 8
Let u = eˣ: u + 5/u = 8 → u² − 8u + 5 = 0
u = (8 ± √44)/2 = 4 ± √11
x = ln(4+√11) or x = ln(4−√11)
Note: 4−√11 ≈ 0.683 > 0, so both solutions valid.`
      },
      {
        q: 'Using Osborne\'s rule and hyperbolic identities, find \\(\\displaystyle\\int_0^1 \\cosh^4 x\\,dx\\). Give your answer in exact form.',
        marks: 7,
        tier: 'red',
        modelAnswer: `cosh2x = 2cosh²x − 1 → cosh²x = (1+cosh2x)/2
cosh⁴x = [(1+cosh2x)/2]² = (1+2cosh2x+cosh²2x)/4
cosh²2x = (1+cosh4x)/2
cosh⁴x = (1+2cosh2x+(1+cosh4x)/2)/4 = (3/2+2cosh2x+cosh4x/2)/4
= 3/8 + cosh2x/2 + cosh4x/8

∫₀¹ cosh⁴x dx = [3x/8 + sinh2x/4 + sinh4x/32]₀¹
= 3/8 + sinh2/4 + sinh4/32
= 3/8 + (e²−e⁻²)/8 + (e⁴−e⁻⁴)/64`
      }
    ]
  },
  '1.9': {
    name: 'Differential Equations',
    green: [
      {
        q: 'Solve the differential equation \\(\\dfrac{dy}{dx} = \\dfrac{x}{y}\\) with \\(y = 3\\) when \\(x = 0\\).',
        marks: 3,
        tier: 'green',
        modelAnswer: `Separate variables: y dy = x dx
∫y dy = ∫x dx → y²/2 = x²/2 + C
Apply IC: 9/2 = 0 + C → C = 9/2
y² = x² + 9 → y = √(x²+9) (taking positive root since y=3>0)`
      },
      {
        q: 'Write down the general solution of \\(\\dfrac{d^2y}{dx^2} - 5\\dfrac{dy}{dx} + 6y = 0\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `Auxiliary equation: m² − 5m + 6 = 0 → (m−2)(m−3) = 0 → m = 2, 3
General solution: y = Ae^(2x) + Be^(3x)`
      },
      {
        q: 'Solve \\(\\dfrac{dy}{dx} + 2y = e^x\\) using an integrating factor.',
        marks: 3,
        tier: 'green',
        modelAnswer: `IF = e^(∫2dx) = e^(2x)
Multiply: d/dx(e^(2x)y) = e^(3x)
Integrate: e^(2x)y = e^(3x)/3 + C
y = e^x/3 + Ce^(−2x)`
      },
      {
        q: 'Find the complementary function of \\(\\dfrac{d^2y}{dx^2} + 4y = \\cos x\\).',
        marks: 2,
        tier: 'green',
        modelAnswer: `Auxiliary equation: m² + 4 = 0 → m = ±2i
CF: y = A cos(2x) + B sin(2x)`
      }
    ],
    amber: [
      {
        q: 'Find the particular integral of \\(\\dfrac{d^2y}{dx^2} - 3\\dfrac{dy}{dx} + 2y = 4e^{3x}\\), and hence write the general solution.',
        marks: 5,
        tier: 'amber',
        modelAnswer: `CF: m²−3m+2=0 → (m−1)(m−2)=0 → m=1,2 → CF: Ae^x+Be^(2x)
PI: try y=ke^(3x), y'=3ke^(3x), y''=9ke^(3x)
9ke^(3x) − 9ke^(3x) + 2ke^(3x) = 4e^(3x)
2ke^(3x) = 4e^(3x) → k=2
PI: y = 2e^(3x)
GS: y = Ae^x + Be^(2x) + 2e^(3x)`
      },
      {
        q: 'Solve \\(\\dfrac{d^2y}{dx^2} + 2\\dfrac{dy}{dx} + 5y = 0\\) with \\(y(0) = 1\\), \\(y\'(0) = 1\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `Aux eqn: m²+2m+5=0 → m = (−2±√(4−20))/2 = −1±2i
GS: y = e^(−x)(A cos2x + B sin2x)
Apply y(0)=1: A = 1
y' = −e^(−x)(A cos2x+Bsin2x)+e^(−x)(−2Asin2x+2Bcos2x)
y'(0) = −A + 2B = 1 → −1 + 2B = 1 → B = 1
y = e^(−x)(cos2x + sin2x)`
      },
      {
        q: 'Find the particular integral of \\(\\dfrac{d^2y}{dx^2} - 2\\dfrac{dy}{dx} + y = e^x\\) (noting the failure case).',
        marks: 4,
        tier: 'amber',
        modelAnswer: `Aux eqn: m²−2m+1=0 → (m−1)²=0 → m=1 (repeated)
CF: (Ax+B)e^x
PI: eˣ is in CF, so try y=kx²eˣ
y' = k(2x+x²)eˣ, y'' = k(2+4x+x²)eˣ
Substitute: k(2+4x+x²)eˣ − 2k(2x+x²)eˣ + kx²eˣ = eˣ
k(2+4x+x²−4x−2x²+x²)eˣ = eˣ
2keˣ = eˣ → k = 1/2
PI: y = (x²/2)eˣ
GS: y = (Ax+B)eˣ + (x²/2)eˣ`
      },
      {
        q: 'Solve the coupled differential equations \\(\\dot{x} = 2x + y\\) and \\(\\dot{y} = x + 2y\\).',
        marks: 5,
        tier: 'amber',
        modelAnswer: `From first equation: y = ẋ − 2x
Differentiate: ẏ = ẍ − 2ẋ
Substitute into second: ẍ − 2ẋ = x + 2(ẋ−2x) = x + 2ẋ − 4x = 2ẋ − 3x
ẍ − 4ẋ + 3x = 0
Aux: m²−4m+3=0 → (m−1)(m−3)=0 → m=1,3
x = Ae^t + Be^(3t)
y = ẋ−2x = (Ae^t+3Be^(3t))−2(Ae^t+Be^(3t)) = −Ae^t+Be^(3t)`
      }
    ],
    red: [
      {
        q: 'Solve \\(\\dfrac{dy}{dx} + y\\cot x = \\cos x\\) for \\(0 < x < \\pi\\), given that \\(y = 0\\) when \\(x = \\pi/2\\).',
        marks: 7,
        tier: 'red',
        modelAnswer: `IF = e^(∫cot x dx) = e^(ln sin x) = sin x
Multiply: d/dx(y sin x) = cos x sin x = (1/2)sin 2x
Integrate: y sin x = −(1/4)cos 2x + C
Apply IC: y(π/2) = 0: 0×1 = −(1/4)cos π + C = 1/4 + C → C = −1/4
y sin x = −(1/4)cos 2x − 1/4 = −(1/4)(cos 2x + 1) = −(1/2)cos²x
y = −(1/2)cos²x / sin x = −(cos²x)/(2sinx)
Or: y = −(1/2)cosx cotx`
      },
      {
        q: 'A particle moves so that \\(\\ddot{x} + 4\\dot{x} + 4x = 8\\sin 2t\\). Find the general solution, and describe the long-term behaviour.',
        marks: 8,
        tier: 'red',
        modelAnswer: `CF: Aux eqn m²+4m+4=0 → (m+2)²=0 → m=−2 (repeated)
CF: (At+B)e^(−2t)

PI: try x = a cos2t + b sin2t
ẋ = −2a sin2t + 2b cos2t
ẍ = −4a cos2t − 4b sin2t
Substitute:
ẍ + 4ẋ + 4x = (−4a cos2t−4b sin2t) + 4(−2a sin2t+2b cos2t) + 4(a cos2t+b sin2t)
= (−4a+8b+4a)cos2t + (−4b−8a+4b)sin2t
= 8b cos2t − 8a sin2t = 8sin2t
Comparing: 8b = 0 → b = 0; −8a = 8 → a = −1
PI: x = −cos2t

GS: x = (At+B)e^(−2t) − cos2t

Long-term behaviour: As t→∞, e^(−2t)→0, so transient term (At+B)e^(−2t)→0.
The particle settles into steady-state oscillation x → −cos2t (amplitude 1, angular frequency 2).`
      }
    ]
  },
  'M1.1': {
    name: "Dimensional Analysis",
    green: [
      { q: "Find the dimensions of pressure, which is force per unit area.", marks: 2, tier: "green", modelAnswer: "\\([F]=MLT^{-2}\\) and \\([A]=L^2\\) (1)\n\\([p]=\\dfrac{MLT^{-2}}{L^2}=ML^{-1}T^{-2}\\) (1)" },
      { q: "Show that \\(mgh\\) and \\(\\tfrac12mv^2\\) have the same dimensions.", marks: 2, tier: "green", modelAnswer: "\\([mgh]=M\\times LT^{-2}\\times L=ML^2T^{-2}\\) (1)\n\\([\\tfrac12mv^2]=M\\times(LT^{-1})^2=ML^2T^{-2}\\), which is the same (1)" },
      { q: "The air resistance on a cyclist is \\(cv^2\\), where \\(v\\) is speed. Find the dimensions of \\(c\\) and state its SI units.", marks: 3, tier: "green", modelAnswer: "\\([c]=\\dfrac{MLT^{-2}}{(LT^{-1})^2}\\) (1)\n\\(=ML^{-1}\\) (1)\nUnits: kg m⁻¹ (1)" },
      { q: "Use dimensions to show that \\(s=ut+\\tfrac12at\\) cannot be correct.", marks: 3, tier: "green", modelAnswer: "\\([s]=L\\) and \\([ut]=LT^{-1}\\times T=L\\) (1)\n\\([at]=LT^{-2}\\times T=LT^{-1}\\) (1)\nThe dimensions of the last term are different, so the equation is not consistent and cannot be correct (1)" },
    ],
    amber: [
      { q: "The speed \\(v\\) of waves on deep water is modelled as \\(v=kg^{a}\\lambda^{b}\\), where \\(\\lambda\\) is the wavelength and \\(k\\) is dimensionless. Find \\(a\\) and \\(b\\), and state the effect on \\(v\\) of making the wavelength 4 times as long.", marks: 4, tier: "amber", modelAnswer: "\\(LT^{-1}=(LT^{-2})^{a}L^{b}\\) (1)\nT: \\(-2a=-1\\), so \\(a=\\tfrac12\\) (1)\nL: \\(a+b=1\\), so \\(b=\\tfrac12\\) (1)\n\\(v\\propto\\sqrt\\lambda\\), so \\(v\\) is doubled (1)" },
      { q: "Newton's law of gravitation is \\(F=\\dfrac{Gm_1m_2}{r^2}\\). Find the dimensions of \\(G\\), and hence show that \\(\\sqrt{\\dfrac{r^3}{Gm_1}}\\) has the dimensions of time.", marks: 4, tier: "amber", modelAnswer: "\\([G]=\\dfrac{MLT^{-2}\\times L^2}{M^2}\\) (1)\n\\(=M^{-1}L^3T^{-2}\\) (1)\n\\(\\left[\\dfrac{r^3}{Gm_1}\\right]=\\dfrac{L^3}{M^{-1}L^3T^{-2}\\times M}=T^2\\) (1)\nSo the square root has dimensions \\(T\\) (1)" },
      { q: "The volume \\(Q\\) of oil that flows each second through a pipe is modelled as \\(Q=kG^{a}r^{b}\\eta^{c}\\). Here \\(G\\) is the pressure gradient, with dimensions \\(ML^{-2}T^{-2}\\), \\(r\\) is the radius of the pipe, \\(\\eta\\) is viscosity, with dimensions \\(ML^{-1}T^{-1}\\), and \\(k\\) is dimensionless. Find \\(a\\), \\(b\\) and \\(c\\).", marks: 5, tier: "amber", modelAnswer: "\\(L^3T^{-1}=(ML^{-2}T^{-2})^{a}L^{b}(ML^{-1}T^{-1})^{c}\\) (1)\nM: \\(a+c=0\\) and T: \\(-2a-c=-1\\) (1)\n\\(a=1\\), \\(c=-1\\) (1)\nL: \\(-2a+b-c=3\\) (1)\n\\(b=4\\) (1)" },
      { q: "A stone falls from rest through a height \\(h\\). A model for the time taken is \\(t=km^{\\alpha}g^{\\beta}h^{\\gamma}\\), where \\(k\\) is dimensionless. Find \\(\\alpha\\), \\(\\beta\\) and \\(\\gamma\\). Then use \\(s=ut+\\tfrac12at^2\\) to find \\(k\\).", marks: 5, tier: "amber", modelAnswer: "\\(T=M^{\\alpha}(LT^{-2})^{\\beta}L^{\\gamma}\\) (1)\nM: \\(\\alpha=0\\) (1)\nT: \\(-2\\beta=1\\), so \\(\\beta=-\\tfrac12\\) (1)\nL: \\(\\beta+\\gamma=0\\), so \\(\\gamma=\\tfrac12\\) (1)\n\\(h=\\tfrac12gt^2\\) gives \\(t=\\sqrt{\\dfrac{2h}{g}}\\), so \\(k=\\sqrt2\\) (1)" },
    ],
    red: [
      { q: "The period \\(t\\) of a small drop of liquid that vibrates is modelled as \\(t=k\\rho^{a}r^{b}\\sigma^{c}\\). Here \\(\\rho\\) is density, \\(r\\) is the radius, \\(\\sigma\\) is surface tension (force per unit length) and \\(k\\) is dimensionless.\n(a) Find \\([\\sigma]\\).\n(b) Find \\(a\\), \\(b\\) and \\(c\\).\n(c) State the effect on \\(t\\) of making the radius 4 times as large.", marks: 7, tier: "red", modelAnswer: "(a) \\([\\sigma]=\\dfrac{MLT^{-2}}{L}=MT^{-2}\\) (1)\n(b) \\(T=(ML^{-3})^{a}L^{b}(MT^{-2})^{c}\\) (1)\nT: \\(-2c=1\\), so \\(c=-\\tfrac12\\) (1)\nM: \\(a+c=0\\), so \\(a=\\tfrac12\\) (1)\nL: \\(-3a+b=0\\), so \\(b=\\tfrac32\\) (1)\n(c) \\(t\\propto r^{3/2}\\) (1)\n\\(4^{3/2}=8\\), so \\(t\\) is multiplied by 8 (1)" },
      { q: "A parachutist of mass \\(m\\) falls through air of density \\(\\rho\\). The drag is modelled as \\(F=k\\rho^{a}A^{b}v^{c}\\), where \\(A\\) is the area of the parachute, \\(v\\) is speed and \\(k\\) is dimensionless.\n(a) Find \\(a\\), \\(b\\) and \\(c\\).\n(b) Find an expression for the terminal speed.\n(c) Show that your expression is dimensionally consistent.\n(d) State one thing that this method cannot tell you about the model.", marks: 8, tier: "red", modelAnswer: "(a) \\(MLT^{-2}=(ML^{-3})^{a}(L^2)^{b}(LT^{-1})^{c}\\) (1)\nM: \\(a=1\\) (1)\nT: \\(c=2\\) (1)\nL: \\(-3a+2b+c=1\\), so \\(b=1\\) (1)\n(b) \\(mg=k\\rho Av^2\\) (1)\n\\(v=\\sqrt{\\dfrac{mg}{k\\rho A}}\\) (1)\n(c) \\(\\dfrac{MLT^{-2}}{ML^{-3}\\times L^2}=L^2T^{-2}\\), and its square root is \\(LT^{-1}\\) (1)\n(d) The value of \\(k\\) (or whether the drag depends on the shape) (1)" },
    ],
  },
  'M1.2': {
    name: "Work, Energy and Power",
    green: [
      { q: "A 0.4 kg ball moves at 15 m s⁻¹. Find its kinetic energy.", marks: 2, tier: "green", modelAnswer: "\\(\\tfrac12\\times0.4\\times15^2\\) (1)\n\\(=45\\) J (1)" },
      { q: "An elastic string has natural length 0.8 m and modulus of elasticity 32 N. Find the tension when its length is 1.0 m.", marks: 2, tier: "green", modelAnswer: "Extension \\(=0.2\\) m (1)\n\\(T=\\dfrac{32\\times0.2}{0.8}=8\\) N (1)" },
      { q: "A particle of mass 2 kg is released from rest and falls 5 m. Use energy to find its speed. State one assumption.", marks: 3, tier: "green", modelAnswer: "\\(2\\times9.8\\times5=\\tfrac12\\times2v^2\\) (1)\n\\(v=\\sqrt{98}=9.90\\) m s⁻¹ (1)\nThere is no air resistance (1)" },
      { q: "A lorry travels at a constant 20 m s⁻¹ on a flat road. The resistance is 3500 N. Find the power of its engine in kW.", marks: 3, tier: "green", modelAnswer: "The speed is constant, so the driving force is 3500 N (1)\n\\(P=3500\\times20=70\\,000\\) W (1)\n\\(=70\\) kW (1)" },
    ],
    amber: [
      { q: "A 6 kg block is pushed 4 m up a rough slope at 25° by a force of 50 N parallel to the slope. It starts from rest. The friction is 15 N. Find its final speed.", marks: 4, tier: "amber", modelAnswer: "Work done by the push: \\(50\\times4=200\\) J (1)\nWork against friction: \\(15\\times4=60\\) J (1)\nGain in potential energy: \\(6\\times9.8\\times4\\sin25°=99.4\\) J (1)\n\\(\\tfrac12\\times6v^2=40.6\\), so \\(v=3.68\\) m s⁻¹ (1)" },
      { q: "A 1500 kg car travels up a hill with \\(\\sin\\alpha=\\tfrac1{15}\\). The resistance is 520 N and the engine works at 45 kW. Find the maximum speed of the car.", marks: 4, tier: "amber", modelAnswer: "Component of weight: \\(1500\\times9.8\\times\\tfrac1{15}=980\\) N (1)\nAt maximum speed, driving force \\(=980+520=1500\\) N (1)\n\\(v=\\dfrac{45\\,000}{1500}\\) (1)\n\\(=30\\) m s⁻¹ (1)" },
      { q: "A 0.5 kg particle is fixed to one end of a string with natural length 1 m and modulus of elasticity 24.5 N. The other end is fixed at \\(O\\). The particle is released from rest at \\(O\\). Find the greatest length of the string.", marks: 5, tier: "amber", modelAnswer: "Let the greatest extension be \\(x\\). The fall is \\(1+x\\) (1)\n\\(0.5\\times9.8(1+x)=\\dfrac{24.5x^2}{2}\\) (1)\n\\(12.25x^2-4.9x-4.9=0\\), or \\(5x^2-2x-2=0\\) (1)\n\\(x=\\dfrac{2+\\sqrt{44}}{10}=0.863\\) (1)\nGreatest length \\(=1.86\\) m (1)" },
      { q: "A particle of mass 3 kg moves along the \\(x\\)-axis under a single force of \\((10-2x)\\) N. Its speed is 2 m s⁻¹ at \\(x=0\\). Find its speed at \\(x=4\\), and find its greatest speed.", marks: 5, tier: "amber", modelAnswer: "\\(W=\\int_0^4(10-2x)\\,dx=40-16=24\\) J (1)\n\\(\\tfrac32v^2=\\tfrac32(4)+24\\), so \\(v=\\sqrt{20}=4.47\\) m s⁻¹ (1)\nThe greatest speed is where the force is zero: \\(x=5\\) (1)\n\\(\\int_0^5(10-2x)\\,dx=25\\) J (1)\n\\(\\tfrac32v^2=6+25\\), so \\(v=4.55\\) m s⁻¹ (1)" },
    ],
    red: [
      { q: "A 70 kg bungee jumper is tied to a light elastic rope of natural length 20 m and modulus of elasticity 2744 N. The jumper steps from a bridge from rest.\n(a) Find the speed when the rope first becomes tight.\n(b) Find the greatest length of the rope.\n(c) State one way to improve the model.", marks: 7, tier: "red", modelAnswer: "(a) \\(\\tfrac12v^2=9.8\\times20\\) (1)\n\\(v=\\sqrt{392}=19.8\\) m s⁻¹ (1)\n(b) \\(70\\times9.8(20+x)=\\dfrac{2744x^2}{40}\\) (1)\n\\(686(20+x)=68.6x^2\\), so \\(x^2-10x-200=0\\) (1)\n\\((x-20)(x+10)=0\\), so \\(x=20\\) (1)\nGreatest length \\(=40\\) m (1)\n(c) Include air resistance (or the mass of the rope, or the size of the jumper) (1)" },
      { q: "A car of mass 1000 kg has a maximum power of 48 kW. The resistance is modelled as \\(kv\\). On a flat road, its maximum speed is 40 m s⁻¹.\n(a) Show that \\(k=30\\).\n(b) Find the greatest acceleration when the car travels at 20 m s⁻¹ on a flat road.\n(c) Find the maximum speed up a hill where \\(\\sin\\alpha=\\tfrac{3}{49}\\).", marks: 8, tier: "red", modelAnswer: "(a) \\(D=\\dfrac{48\\,000}{40}=1200\\) N (1)\n\\(40k=1200\\), so \\(k=30\\) (1)\n(b) \\(D=\\dfrac{48\\,000}{20}=2400\\) N (1)\n\\(2400-600=1000a\\), so \\(a=1.8\\) m s⁻² (1)\n(c) Component of weight: \\(1000\\times9.8\\times\\tfrac3{49}=600\\) N (1)\n\\(\\dfrac{48\\,000}{v}=30v+600\\) (1)\n\\(v^2+20v-1600=0\\) (1)\n\\(v=-10+\\sqrt{1700}=31.2\\) m s⁻¹ (1)" },
    ],
  },
  'M1.3': {
    name: "Momentum and Collisions",
    green: [
      { q: "A 0.16 kg ball moves at 20 m s⁻¹. A bat sends it back along the same line at 30 m s⁻¹. Find the size of the impulse.", marks: 2, tier: "green", modelAnswer: "\\(0.16\\times(30-(-20))\\) (1)\n\\(=8\\) N s (1)" },
      { q: "State what is meant by the coefficient of restitution, and give its value for a perfectly elastic collision.", marks: 2, tier: "green", modelAnswer: "The ratio of the speed of separation to the speed of approach (1)\n\\(e=1\\) (1)" },
      { q: "A 5 kg particle at 3 m s⁻¹ hits a 2 kg particle that moves towards it at 4 m s⁻¹. They coalesce. Find their velocity.", marks: 3, tier: "green", modelAnswer: "\\(5\\times3-2\\times4=7v\\) (1)\n\\(v=1\\) m s⁻¹ (1)\nIn the direction of the 5 kg particle (1)" },
      { q: "A ball is dropped from 2.5 m onto a floor and rises to 1.6 m. Find the coefficient of restitution.", marks: 3, tier: "green", modelAnswer: "Impact speed \\(\\sqrt{2\\times9.8\\times2.5}=7\\) m s⁻¹ (1)\nRebound speed \\(\\sqrt{2\\times9.8\\times1.6}=5.6\\) m s⁻¹ (1)\n\\(e=\\dfrac{5.6}{7}=0.8\\) (1)" },
    ],
    amber: [
      { q: "Sphere A of mass 4 kg moves at 5 m s⁻¹ and hits sphere B of mass 1 kg, which is at rest. \\(e=0.5\\). Find the velocity of each sphere after the collision.", marks: 4, tier: "amber", modelAnswer: "Momentum: \\(20=4v_A+v_B\\) (1)\nRestitution: \\(v_B-v_A=2.5\\) (1)\n\\(v_A=3.5\\) m s⁻¹ (1)\n\\(v_B=6\\) m s⁻¹, both in the original direction (1)" },
      { q: "A force of \\((8-2t)\\) N acts on a 3 kg particle for \\(0\\le t\\le4\\), in the direction of motion. The particle starts at 2 m s⁻¹. Find its final speed.", marks: 4, tier: "amber", modelAnswer: "\\(I=\\int_0^4(8-2t)\\,dt\\) (1)\n\\(=[8t-t^2]_0^4=16\\) N s (1)\n\\(3v-3\\times2=16\\) (1)\n\\(v=7.33\\) m s⁻¹ (1)" },
      { q: "A smooth ball moving at 12 m s⁻¹ hits a smooth fixed wall at 50° to the wall. \\(e=0.75\\). Find the speed of the ball after the impact, and the angle between its path and the wall.", marks: 5, tier: "amber", modelAnswer: "Parallel: \\(12\\cos50°=7.713\\) (1)\nPerpendicular: \\(0.75\\times12\\sin50°=6.894\\) (1)\nSpeed \\(=\\sqrt{7.713^2+6.894^2}=10.3\\) m s⁻¹ (1)\n\\(\\tan\\beta=\\dfrac{6.894}{7.713}\\) (1)\n\\(\\beta=41.8°\\) (1)" },
      { q: "Particle P has mass 2 kg and velocity \\((4\\mathbf i-\\mathbf j)\\) m s⁻¹. Particle Q has mass 3 kg and velocity \\((-\\mathbf i+4\\mathbf j)\\) m s⁻¹. They collide and coalesce. Find the speed of the combined particle and the kinetic energy lost.", marks: 5, tier: "amber", modelAnswer: "\\(2(4\\mathbf i-\\mathbf j)+3(-\\mathbf i+4\\mathbf j)=5\\mathbf v\\) (1)\n\\(\\mathbf v=\\mathbf i+2\\mathbf j\\) (1)\nSpeed \\(=\\sqrt5=2.24\\) m s⁻¹ (1)\nBefore: \\(\\tfrac12(2)(17)+\\tfrac12(3)(17)=42.5\\) J; after: \\(\\tfrac12(5)(5)=12.5\\) J (1)\nLoss \\(=30\\) J (1)" },
    ],
    red: [
      { q: "Smooth spheres A and B have masses \\(m\\) and \\(4m\\). A moves at speed \\(u\\) and hits B, which is at rest. The coefficient of restitution is \\(e\\).\n(a) Find the velocities of A and B after the collision.\n(b) Find the values of \\(e\\) for which A reverses direction.\n(c) Given that \\(e=\\tfrac12\\), find the fraction of the kinetic energy that is lost.", marks: 7, tier: "red", modelAnswer: "(a) \\(u=v_A+4v_B\\) (1)\n\\(v_B-v_A=eu\\) (1)\n\\(v_A=\\dfrac{u(1-4e)}{5}\\) (1)\n\\(v_B=\\dfrac{u(1+e)}{5}\\) (1)\n(b) \\(1-4e<0\\), so \\(\\tfrac14<e\\le1\\) (1)\n(c) \\(v_A=-\\tfrac15u\\) and \\(v_B=\\tfrac{3}{10}u\\), so the energy after is \\(\\tfrac12m\\left(\\tfrac1{25}+\\tfrac{36}{100}\\right)u^2=\\tfrac12mu^2\\times0.4\\) (1)\nFraction lost \\(=0.6\\) (1)" },
      { q: "Smooth spheres A (1 kg) and B (2 kg) lie on a smooth floor. A moves at 9 m s⁻¹ towards B, which is at rest. \\(e=\\tfrac13\\). B then hits a wall that is perpendicular to its path. The coefficient of restitution between B and the wall is \\(\\tfrac14\\).\n(a) Find the velocities after A hits B.\n(b) Show that A and B collide again.\n(c) Find the impulse on B from the wall.", marks: 8, tier: "red", modelAnswer: "(a) \\(9=v_A+2v_B\\) (1)\n\\(v_B-v_A=3\\) (1)\n\\(v_A=1\\) m s⁻¹ (1)\n\\(v_B=4\\) m s⁻¹, both towards the wall (1)\n(b) B rebounds at \\(\\tfrac14\\times4=1\\) m s⁻¹ (1)\nA moves towards the wall and B moves away from it, so they meet (1)\n(c) \\(2\\times1-2\\times(-4)\\) (1)\n\\(=10\\) N s, away from the wall (1)" },
    ],
  },
  'M1.4': {
    name: "Circular Motion",
    green: [
      { q: "A disc turns at 90 revolutions per minute. Find its angular speed in rad s⁻¹.", marks: 2, tier: "green", modelAnswer: "\\(\\dfrac{90\\times2\\pi}{60}\\) (1)\n\\(=3\\pi=9.42\\) rad s⁻¹ (1)" },
      { q: "A particle moves in a circle of radius 1.5 m at 6 m s⁻¹. Find the size of its acceleration and state its direction.", marks: 2, tier: "green", modelAnswer: "\\(a=\\dfrac{36}{1.5}=24\\) m s⁻² (1)\nTowards the centre of the circle (1)" },
      { q: "A 0.3 kg particle on a smooth table is fixed to a string of length 0.6 m. The tension is 4.5 N. Find the angular speed.", marks: 3, tier: "green", modelAnswer: "\\(T=mr\\omega^2\\) (1)\n\\(4.5=0.3\\times0.6\\,\\omega^2\\), so \\(\\omega^2=25\\) (1)\n\\(\\omega=5\\) rad s⁻¹ (1)" },
      { q: "A car of mass 1100 kg goes round a flat bend of radius 50 m at 14 m s⁻¹. Find the friction force and the smallest value of \\(\\mu\\).", marks: 3, tier: "green", modelAnswer: "\\(F=\\dfrac{1100\\times14^2}{50}=4312\\) N (1)\n\\(\\mu\\ge\\dfrac{4312}{1100\\times9.8}\\) (1)\n\\(\\mu=0.4\\) (1)" },
    ],
    amber: [
      { q: "A conical pendulum has a string of length 1.2 m and a particle of mass 0.4 kg. The angular speed is 4 rad s⁻¹. Find the tension and the angle between the string and the vertical.", marks: 4, tier: "amber", modelAnswer: "\\(T\\sin\\theta=m(l\\sin\\theta)\\omega^2\\) (1)\n\\(T=0.4\\times1.2\\times16=7.68\\) N (1)\n\\(7.68\\cos\\theta=0.4\\times9.8\\) (1)\n\\(\\theta=59.3°\\) (1)" },
      { q: "A particle of mass \\(m\\) on a string of length \\(r\\) moves in a vertical circle. Show that its speed at the lowest point is at least \\(\\sqrt{5gr}\\) if it completes the circle.", marks: 4, tier: "amber", modelAnswer: "At the top, \\(T+mg=\\dfrac{mv^2}{r}\\) (1)\n\\(T\\ge0\\), so \\(v^2\\ge gr\\) (1)\nEnergy: \\(\\tfrac12mu^2=\\tfrac12mv^2+2mgr\\) (1)\n\\(u^2=v^2+4gr\\ge5gr\\), so \\(u\\ge\\sqrt{5gr}\\) (1)" },
      { q: "A 0.2 kg particle on a string of length 0.5 m moves in a vertical circle. Its speed at the lowest point is 6 m s⁻¹. Find its speed and the tension when the string makes 60° with the downward vertical.", marks: 5, tier: "amber", modelAnswer: "Height gained: \\(0.5(1-\\cos60°)=0.25\\) m (1)\n\\(v^2=36-2\\times9.8\\times0.25=31.1\\) (1)\n\\(v=5.58\\) m s⁻¹ (1)\n\\(T-0.2\\times9.8\\cos60°=\\dfrac{0.2\\times31.1}{0.5}\\) (1)\n\\(T=13.4\\) N (1)" },
      { q: "A particle moves so that \\(\\mathbf r=2\\cos3t\\,\\mathbf i+2\\sin3t\\,\\mathbf j\\). Show that it moves in a circle at constant speed, and that its acceleration points to the centre.", marks: 5, tier: "amber", modelAnswer: "\\(|\\mathbf r|=\\sqrt{4\\cos^23t+4\\sin^23t}=2\\), so the path is a circle of radius 2 (1)\n\\(\\mathbf v=-6\\sin3t\\,\\mathbf i+6\\cos3t\\,\\mathbf j\\) (1)\n\\(|\\mathbf v|=6\\), which is constant (1)\n\\(\\mathbf a=-18\\cos3t\\,\\mathbf i-18\\sin3t\\,\\mathbf j\\) (1)\n\\(\\mathbf a=-9\\mathbf r\\), so it points to the centre (1)" },
    ],
    red: [
      { q: "A particle P of mass 0.5 kg is fixed to two strings AP and BP, each of length 1 m. A is 1.2 m vertically above B. P moves in a horizontal circle at 5 rad s⁻¹, and both strings are tight. Find the tension in each string. Find also the smallest angular speed for which both strings are tight.", marks: 7, tier: "red", modelAnswer: "\\(\\cos\\theta=0.6\\), \\(\\sin\\theta=0.8\\) and \\(r=0.8\\) m (1)\nVertical: \\(0.6T_A-0.6T_B=4.9\\) (1)\nHorizontal: \\(0.8T_A+0.8T_B=0.5\\times0.8\\times25=10\\) (1)\n\\(T_A+T_B=12.5\\) and \\(T_A-T_B=8.17\\) (1)\n\\(T_A=10.3\\) N and \\(T_B=2.17\\) N (1)\nAt the smallest speed \\(T_B=0\\): \\(T_A=\\dfrac{4.9}{0.6}=8.17\\) and \\(0.8\\times8.17=0.4\\omega^2\\) (1)\n\\(\\omega=4.04\\) rad s⁻¹ (1)" },
      { q: "A particle of mass \\(m\\) is fixed to a string of length \\(a\\) with its other end at \\(O\\). It is sent from the lowest point with speed \\(\\sqrt{\\tfrac72ga}\\).\n(a) Show that when the string has turned through \\(\\theta\\), the tension is \\(\\tfrac32mg(1+2\\cos\\theta)\\).\n(b) Find the angle at which the string goes slack.\n(c) Find the speed at this moment.\n(d) Describe the motion after this.", marks: 8, tier: "red", modelAnswer: "(a) \\(v^2=\\tfrac72ga-2ga(1-\\cos\\theta)\\) (1)\n\\(T-mg\\cos\\theta=\\dfrac{mv^2}{a}\\) (1)\n\\(T=mg\\cos\\theta+mg\\left(\\tfrac32+2\\cos\\theta\\right)\\) (1)\n\\(=\\tfrac32mg(1+2\\cos\\theta)\\) (1)\n(b) \\(T=0\\), so \\(\\cos\\theta=-\\tfrac12\\) (1)\n\\(\\theta=120°\\) (1)\n(c) \\(v^2=\\tfrac32ga-ga=\\tfrac12ga\\), so \\(v=\\sqrt{\\tfrac12ga}\\) (1)\n(d) It moves freely under gravity as a projectile until the string becomes tight again (1)" },
    ],
  },
  'M1.5': {
    name: "Centres of Mass and Moments",
    green: [
      { q: "Particles of mass 3 kg and 2 kg are at \\((1,4)\\) and \\((6,-1)\\). Find the coordinates of their centre of mass.", marks: 2, tier: "green", modelAnswer: "\\(\\bar x=\\dfrac{3+12}{5}=3\\) (1)\n\\(\\bar y=\\dfrac{12-2}{5}=2\\) (1)" },
      { q: "State the two conditions for a rigid body to be in equilibrium.", marks: 2, tier: "green", modelAnswer: "The resultant force is zero (1)\nThe total moment about any point is zero (1)" },
      { q: "A uniform lamina is a rectangle of area 24 cm² with centre \\((3,2)\\), joined to a square of area 16 cm² with centre \\((8,2)\\). Find the centre of mass.", marks: 3, tier: "green", modelAnswer: "\\(\\bar x=\\dfrac{24\\times3+16\\times8}{40}\\) (1)\n\\(=5\\) (1)\n\\(\\bar y=2\\) by symmetry, so \\((5,2)\\) (1)" },
      { q: "A uniform cuboid has a square base of side 0.5 m and height 0.8 m. It stands on a slope that is rough enough to prevent sliding. Find the angle at which it topples.", marks: 3, tier: "green", modelAnswer: "\\(G\\) is 0.25 m from the lower edge and 0.4 m above the base (1)\n\\(\\tan\\alpha=\\dfrac{0.25}{0.4}\\) (1)\n\\(\\alpha=32.0°\\) (1)" },
    ],
    amber: [
      { q: "Use integration to find the centre of mass of the uniform lamina bounded by \\(y=4x-x^2\\) and the \\(x\\)-axis.", marks: 4, tier: "amber", modelAnswer: "By symmetry \\(\\bar x=2\\) (1)\nArea \\(=\\int_0^4(4x-x^2)\\,dx=\\tfrac{32}3\\) (1)\n\\(\\int_0^4\\tfrac12(4x-x^2)^2dx=\\tfrac{256}{15}\\) (1)\n\\(\\bar y=\\tfrac{256}{15}\\div\\tfrac{32}3=1.6\\) (1)" },
      { q: "Use integration to show that the centre of mass of a uniform solid cone of height \\(h\\) is \\(\\tfrac14h\\) from its base.", marks: 4, tier: "amber", modelAnswer: "Rotate \\(y=\\dfrac{rx}{h}\\) about the \\(x\\)-axis, with the vertex at the origin (1)\n\\(\\bar x=\\dfrac{\\int_0^hxy^2dx}{\\int_0^hy^2dx}\\) (1)\n\\(=\\dfrac{h^4/4}{h^3/3}=\\tfrac34h\\) from the vertex (1)\n\\(h-\\tfrac34h=\\tfrac14h\\) from the base (1)" },
      { q: "A uniform rectangle ABCD has AB = 12 cm and AD = 8 cm. A circle of radius 2 cm is cut out. Its centre is 9 cm from AD and 4 cm from AB. The lamina hangs freely from A. Find the angle between AB and the vertical.", marks: 5, tier: "amber", modelAnswer: "Distance from AD: \\(\\bar x=\\dfrac{96\\times6-4\\pi\\times9}{96-4\\pi}\\) (1)\n\\(=5.55\\) cm (1)\nDistance from AB: \\(\\bar y=4\\) cm by symmetry (1)\n\\(\\tan\\theta=\\dfrac4{5.55}\\) (1)\n\\(\\theta=35.8°\\) (1)" },
      { q: "A uniform block of weight 80 N has a base 0.6 m wide and is 1 m high. It stands on a rough floor with \\(\\mu=0.4\\). A horizontal force \\(P\\) acts at the middle of its top edge and slowly increases. Determine whether the block slides or tips first.", marks: 5, tier: "amber", modelAnswer: "Slides when \\(P=0.4\\times80=32\\) N (1)\nTips when \\(P\\times1=80\\times0.3\\) (1)\n\\(P=24\\) N (1)\n\\(24<32\\) (1)\nSo it tips first, when \\(P=24\\) N (1)" },
    ],
    red: [
      { q: "The region bounded by \\(y=\\sqrt x\\), the \\(x\\)-axis and \\(x=4\\) is rotated about the \\(x\\)-axis to make a uniform solid. The solid stands with its flat face on a rough slope with \\(\\mu=0.8\\). The angle of the slope slowly increases. Find the centre of mass of the solid, and decide whether it slides or topples first.", marks: 7, tier: "red", modelAnswer: "\\(\\bar x=\\dfrac{\\int_0^4x^2dx}{\\int_0^4x\\,dx}\\) (1)\n\\(=\\dfrac{64/3}{8}=\\tfrac83\\) from the vertex (1)\nHeight above the flat face \\(=4-\\tfrac83=\\tfrac43\\) (1)\nRadius of the flat face \\(=\\sqrt4=2\\) (1)\nTopples when \\(\\tan\\alpha=2\\div\\tfrac43=1.5\\) (1)\nSlides when \\(\\tan\\alpha=0.8\\) (1)\n\\(0.8<1.5\\), so it slides first, at \\(\\alpha=38.7°\\) (1)" },
      { q: "A uniform ladder AB of mass 25 kg and length 6 m rests with A on rough ground and B against a smooth vertical wall. It makes 65° with the ground. A person of mass 75 kg stands 4 m from A. The ladder is about to slip. Find the coefficient of friction between the ladder and the ground, and state two assumptions.", marks: 8, tier: "red", modelAnswer: "Up: \\(R=100g=980\\) N (1)\nAcross: \\(F=S\\) (1)\nMoments about A: \\(S\\times6\\sin65°=25g\\times3\\cos65°+75g\\times4\\cos65°\\) (1)\n\\(S=\\dfrac{375g\\cos65°}{6\\sin65°}\\) (1)\n\\(=286\\) N (1)\n\\(\\mu=\\dfrac{286}{980}=0.291\\) (1)\nThe person is a particle (1)\nThe ladder is a rigid rod that does not bend (1)" },
    ],
  },
  'S1.1': {
    name: "Discrete Random Variables",
    green: [
      { q: "\\(X\\) has \\(P(X=x)=k(4-x)\\) for \\(x=1,2,3\\). Find \\(k\\).", marks: 2, tier: "green", modelAnswer: "\\(3k+2k+k=1\\) (1)\n\\(k=\\tfrac16\\) (1)" },
      { q: "\\(E(X)=7\\) and \\(\\operatorname{Var}(X)=2\\). Find \\(E(3X+1)\\) and \\(\\operatorname{Var}(3X+1)\\).", marks: 2, tier: "green", modelAnswer: "\\(E(3X+1)=3\\times7+1=22\\) (1)\n\\(\\operatorname{Var}(3X+1)=9\\times2=18\\) (1)" },
      { q: "\\(X\\) takes the values 1, 2, 3 and 4 with probabilities 0.4, 0.3, 0.2 and 0.1. Find \\(E(X)\\) and \\(\\operatorname{Var}(X)\\).", marks: 3, tier: "green", modelAnswer: "\\(E(X)=0.4+0.6+0.6+0.4=2\\) (1)\n\\(E(X^2)=0.4+1.2+1.8+1.6=5\\) (1)\n\\(\\operatorname{Var}(X)=5-2^2=1\\) (1)" },
      { q: "A fair spinner shows the numbers 1 to 20. Name a suitable distribution for the score, and find its mean and variance.", marks: 3, tier: "green", modelAnswer: "The discrete uniform distribution on \\(\\{1,\\dots,20\\}\\) (1)\nMean \\(=\\dfrac{21}2=10.5\\) (1)\nVariance \\(=\\dfrac{20^2-1}{12}=33.25\\) (1)" },
    ],
    amber: [
      { q: "\\(X\\) is uniform on \\(\\{1,2,\\dots,n\\}\\). Prove that \\(\\operatorname{Var}(X)=\\dfrac{n^2-1}{12}\\). You may use \\(E(X)=\\dfrac{n+1}2\\).", marks: 4, tier: "amber", modelAnswer: "\\(E(X^2)=\\dfrac1n\\sum_{r=1}^nr^2=\\dfrac{(n+1)(2n+1)}6\\) (1)\n\\(\\operatorname{Var}(X)=\\dfrac{(n+1)(2n+1)}6-\\dfrac{(n+1)^2}4\\) (1)\n\\(=\\dfrac{(n+1)(4n+2-3n-3)}{12}\\) (1)\n\\(=\\dfrac{(n+1)(n-1)}{12}=\\dfrac{n^2-1}{12}\\) (1)" },
      { q: "\\(X\\) takes the values 1, 2 and 3 with probabilities 0.2, 0.5 and 0.3. Find \\(E(6X^{-1})\\) and \\(\\operatorname{Var}(6X^{-1})\\).", marks: 4, tier: "amber", modelAnswer: "The values of \\(\\dfrac6X\\) are 6, 3 and 2 (1)\n\\(E=1.2+1.5+0.6=3.3\\) (1)\n\\(E\\!\\left(\\dfrac{36}{X^2}\\right)=7.2+4.5+1.2=12.9\\) (1)\nVariance \\(=12.9-3.3^2=2.01\\) (1)" },
      { q: "\\(X\\) takes the values 0, 1, 2 and 3 with probabilities 0.1, \\(a\\), \\(b\\) and 0.2. \\(E(X)=1.6\\). Find \\(a\\), \\(b\\) and \\(\\operatorname{Var}(X)\\).", marks: 5, tier: "amber", modelAnswer: "\\(a+b=0.7\\) (1)\n\\(a+2b+0.6=1.6\\), so \\(a+2b=1\\) (1)\n\\(b=0.3\\) and \\(a=0.4\\) (1)\n\\(E(X^2)=0.4+1.2+1.8=3.4\\) (1)\n\\(\\operatorname{Var}(X)=3.4-1.6^2=0.84\\) (1)" },
      { q: "The prize in a game is £\\(X\\), where \\(P(X=0)=0.6\\), \\(P(X=2)=0.3\\) and \\(P(X=10)=0.1\\). It costs £1.80 to play. Find the mean and standard deviation of a player's profit, and decide whether the game is fair.", marks: 5, tier: "amber", modelAnswer: "\\(E(X)=0.6+1=1.6\\) (1)\n\\(E(X^2)=1.2+10=11.2\\), so \\(\\operatorname{Var}(X)=11.2-2.56=8.64\\) (1)\nMean profit \\(=1.6-1.8=-£0.20\\) (1)\nThe standard deviation is \\(\\sqrt{8.64}=£2.94\\), because subtracting a constant does not change it (1)\nThe game is not fair, because the expected profit is not zero. The player loses 20p a game on average (1)" },
    ],
    red: [
      { q: "Two fair four-sided dice, each numbered 1 to 4, are thrown. \\(D\\) is the positive difference between the two scores (0 if they are equal). (a) Find the probability distribution of \\(D\\). (b) Find \\(E(D)\\) and \\(\\operatorname{Var}(D)\\). (c) A player wins £\\((5-2D)\\). Find the mean and variance of the winnings.", marks: 7, tier: "red", modelAnswer: "(a) There are 16 equally likely outcomes (1)\n\\(P(D=0)=\\tfrac4{16}\\), \\(P(D=1)=\\tfrac6{16}\\) (1)\n\\(P(D=2)=\\tfrac4{16}\\), \\(P(D=3)=\\tfrac2{16}\\) (1)\n(b) \\(E(D)=\\dfrac{6+8+6}{16}=1.25\\) (1)\n\\(E(D^2)=\\dfrac{6+16+18}{16}=2.5\\), so \\(\\operatorname{Var}(D)=2.5-1.5625=0.9375\\) (1)\n(c) Mean \\(=5-2(1.25)=£2.50\\) (1)\nVariance \\(=4\\times0.9375=3.75\\) (1)" },
      { q: "\\(X\\) is equally likely to be any of the \\(n\\) even numbers \\(2,4,6,\\dots,2n\\). (a) Prove that \\(E(X)=n+1\\) and \\(\\operatorname{Var}(X)=\\dfrac{n^2-1}3\\). (b) Given that \\(\\operatorname{Var}(X)=33\\), find \\(P(X>E(X))\\). (c) A student uses this model for the total score on two fair dice, using only even totals. Comment on the model.", marks: 8, tier: "red", modelAnswer: "(a) \\(X=2Y\\), where \\(Y\\) is uniform on \\(\\{1,\\dots,n\\}\\) (1)\n\\(E(X)=2\\times\\dfrac{n+1}2=n+1\\) (1)\n\\(\\operatorname{Var}(X)=4\\times\\dfrac{n^2-1}{12}\\) (1)\n\\(=\\dfrac{n^2-1}3\\) (1)\n(b) \\(n^2=100\\), so \\(n=10\\) (1)\n\\(P(X>11)\\) includes 12, 14, 16, 18 and 20 (1)\n\\(=\\tfrac5{10}=0.5\\) (1)\n(c) The model is not suitable, because the even totals are not equally likely. For example, 6 is more likely than 2 (1)" },
    ],
  },
  'S1.2': {
    name: "Poisson and Exponential Distributions",
    green: [
      { q: "Letters arrive at an office. State two conditions that are needed for the number of letters that arrive in an hour to have a Poisson distribution.", marks: 2, tier: "green", modelAnswer: "The letters arrive independently of each other (1)\nThey arrive at a constant average rate (1)\nOr: they arrive one at a time (1)\nMaximum 2 marks" },
      { q: "\\(T\\) is exponential with parameter 0.25. Write down the mean and the variance of \\(T\\).", marks: 2, tier: "green", modelAnswer: "Mean \\(=\\dfrac1{0.25}=4\\) (1)\nVariance \\(=\\dfrac1{0.25^2}=16\\) (1)" },
      { q: "Customers enter a shop at an average rate of 9 per hour. Find the probability that at most 3 customers enter in 20 minutes.", marks: 3, tier: "green", modelAnswer: "\\(\\lambda=9\\times\\tfrac13=3\\) (1)\n\\(P(X\\le3)\\) with \\(X\\sim\\operatorname{Po}(3)\\) (1)\n\\(=0.647\\) (1)" },
      { q: "The time between calls to a helpline is exponential with mean 8 minutes. Find the probability that the next call comes within 2 minutes.", marks: 3, tier: "green", modelAnswer: "\\(\\lambda=\\tfrac18\\) per minute (1)\n\\(P(T<2)=1-e^{-2/8}\\) (1)\n\\(=0.221\\) (1)" },
    ],
    amber: [
      { q: "A road has had an average of 10 accidents a year. After new lights are fitted there are 4 accidents in a year. Test at the 5% significance level whether the mean number of accidents has fallen.", marks: 4, tier: "amber", modelAnswer: "\\(H_0:\\lambda=10\\), \\(H_1:\\lambda<10\\), where \\(\\lambda\\) is the mean number of accidents a year (1)\n\\(X\\sim\\operatorname{Po}(10)\\), \\(P(X\\le4)=0.0293\\) (1)\n\\(0.0293<0.05\\), so reject \\(H_0\\) (1)\nThere is evidence that the mean number of accidents has fallen (1)" },
      { q: "\\(T\\) is exponential with parameter \\(\\lambda\\). Prove that \\(E(T)=\\dfrac1\\lambda\\).", marks: 4, tier: "amber", modelAnswer: "\\(E(T)=\\int_0^\\infty t\\lambda e^{-\\lambda t}\\,dt\\) (1)\nBy parts: \\(\\Big[-te^{-\\lambda t}\\Big]_0^\\infty+\\int_0^\\infty e^{-\\lambda t}\\,dt\\) (1)\nThe first term is 0, because \\(te^{-\\lambda t}\\to0\\) as \\(t\\to\\infty\\) (1)\n\\(\\Big[-\\tfrac1\\lambda e^{-\\lambda t}\\Big]_0^\\infty=\\dfrac1\\lambda\\) (1)" },
      { q: "A café sells an average of 2.4 muffins and 3 scones each hour, independently, at random. (a) Find the probability that it sells more than 3 of these cakes in total in an hour. (b) Find the probability that no muffin is sold in the next 30 minutes.", marks: 5, tier: "amber", modelAnswer: "(a) Total \\(\\sim\\operatorname{Po}(5.4)\\) (1)\n\\(1-P(X\\le3)\\) (1)\n\\(=1-0.2133=0.787\\) (1)\n(b) \\(\\lambda=1.2\\) for 30 minutes, or \\(P(T>0.5)\\) with rate 2.4 (1)\n\\(e^{-1.2}=0.301\\) (1)" },
      { q: "The lifetime of a battery is exponential. 20% of the batteries last longer than 40 hours. (a) Find the mean lifetime. (b) A battery has lasted 40 hours. Find the probability that it lasts for at least another 10 hours.", marks: 5, tier: "amber", modelAnswer: "(a) \\(e^{-40\\lambda}=0.2\\) (1)\n\\(\\lambda=\\dfrac{\\ln5}{40}=0.0402\\) (1)\nMean \\(=\\dfrac1\\lambda=24.9\\) hours (1)\n(b) The exponential distribution has no memory, so find \\(P(T>10)\\) (1)\n\\(=e^{-10\\lambda}=0.2^{1/4}=0.669\\) (1)" },
    ],
    red: [
      { q: "A website has crashed at an average rate of 6 times a month. A new system is fitted. (a) Find the critical region for a test at the 5% level of whether the mean number of crashes in one month has fallen. (b) State the actual significance level. (c) In the first month there are 2 crashes. State the conclusion in context. (d) State one assumption about the crashes and explain why it may not be true.", marks: 7, tier: "red", modelAnswer: "(a) \\(H_0:\\lambda=6\\), \\(H_1:\\lambda<6\\) (1)\n\\(P(X\\le1)=0.0174\\) and \\(P(X\\le2)=0.0620\\) (1)\nCritical region \\(X\\le1\\) (1)\n(b) 1.74% (1)\n(c) 2 is not in the critical region, so do not reject \\(H_0\\). There is not enough evidence that the mean number of crashes has fallen (1)\n(d) Crashes happen independently (1)\nOne crash may cause another, for example if the first fault is not fully repaired (1)" },
      { q: "\\(T\\) is exponential with parameter \\(\\lambda\\). (a) Use integration to prove that \\(E(T^2)=\\dfrac2{\\lambda^2}\\). You may use \\(E(T)=\\dfrac1\\lambda\\). (b) Hence find \\(\\operatorname{Var}(T)\\). (c) Repairs happen at random at an average rate of 0.5 per week. Find the probability that the time to the next repair is within one standard deviation of its mean.", marks: 8, tier: "red", modelAnswer: "(a) \\(E(T^2)=\\int_0^\\infty t^2\\lambda e^{-\\lambda t}\\,dt\\) (1)\n\\(=\\Big[-t^2e^{-\\lambda t}\\Big]_0^\\infty+\\int_0^\\infty2te^{-\\lambda t}\\,dt\\) (1)\n\\(=0+\\dfrac2\\lambda\\int_0^\\infty t\\lambda e^{-\\lambda t}\\,dt\\) (1)\n\\(=\\dfrac2\\lambda\\times\\dfrac1\\lambda=\\dfrac2{\\lambda^2}\\) (1)\n(b) \\(\\dfrac2{\\lambda^2}-\\dfrac1{\\lambda^2}=\\dfrac1{\\lambda^2}\\) (1)\n(c) Mean and standard deviation are both 2 weeks (1)\n\\(P(0<T<4)=1-e^{-0.5\\times4}\\) (1)\n\\(=1-e^{-2}=0.865\\) (1)" },
    ],
  },
  'S1.3': {
    name: "Continuous Random Variables",
    green: [
      { q: "\\(f(x)=k(3-x)\\) for \\(0\\le x\\le3\\), and 0 otherwise. Find \\(k\\).", marks: 2, tier: "green", modelAnswer: "\\(k\\Big[3x-\\tfrac{x^2}2\\Big]_0^3=1\\) (1)\n\\(4.5k=1\\), so \\(k=\\tfrac29\\) (1)" },
      { q: "\\(X\\) is rectangular on 5 to 11. Find \\(P(X>9)\\) and \\(\\operatorname{Var}(X)\\).", marks: 2, tier: "green", modelAnswer: "\\(P(X>9)=\\tfrac26=\\tfrac13\\) (1)\n\\(\\operatorname{Var}(X)=\\tfrac{36}{12}=3\\) (1)" },
      { q: "\\(F(x)=\\tfrac1{36}x^2\\) for \\(0\\le x\\le6\\). Find the interquartile range of \\(X\\).", marks: 3, tier: "green", modelAnswer: "\\(\\tfrac{q_1^2}{36}=0.25\\), so \\(q_1=3\\) (1)\n\\(\\tfrac{q_3^2}{36}=0.75\\), so \\(q_3=5.196\\) (1)\nInterquartile range \\(=2.20\\) (1)" },
      { q: "\\(f(x)=\\tfrac{x^2}9\\) for \\(0\\le x\\le3\\). Find \\(E(X)\\) and explain why the median is greater than 2.", marks: 3, tier: "green", modelAnswer: "\\(E(X)=\\int_0^3\\tfrac{x^3}9\\,dx=\\tfrac94\\) (1)\n\\(P(X<2)=\\tfrac8{27}=0.296\\) (1)\nThis is less than 0.5, so the median is greater than 2 (1)" },
    ],
    amber: [
      { q: "\\(X\\) is rectangular on \\(a\\) to \\(b\\). Prove that \\(\\operatorname{Var}(X)=\\dfrac{(b-a)^2}{12}\\). You may use \\(E(X)=\\dfrac{a+b}2\\).", marks: 4, tier: "amber", modelAnswer: "\\(E(X^2)=\\int_a^b\\dfrac{x^2}{b-a}\\,dx\\) (1)\n\\(=\\dfrac{b^3-a^3}{3(b-a)}=\\dfrac{a^2+ab+b^2}3\\) (1)\n\\(\\operatorname{Var}(X)=\\dfrac{a^2+ab+b^2}3-\\dfrac{(a+b)^2}4\\) (1)\n\\(=\\dfrac{4a^2+4ab+4b^2-3a^2-6ab-3b^2}{12}=\\dfrac{(b-a)^2}{12}\\) (1)" },
      { q: "\\(f(x)=\\tfrac x3\\) for \\(0\\le x\\le2\\) and \\(f(x)=\\tfrac13\\) for \\(2<x\\le3\\). Find the cdf of \\(X\\).", marks: 4, tier: "amber", modelAnswer: "\\(F(x)=\\tfrac{x^2}6\\) for \\(0\\le x\\le2\\) (1)\n\\(F(2)=\\tfrac23\\) (1)\n\\(F(x)=\\tfrac23+\\tfrac13(x-2)=\\tfrac x3\\) for \\(2<x\\le3\\) (1)\n\\(F(x)=0\\) for \\(x<0\\) and \\(F(x)=1\\) for \\(x>3\\) (1)" },
      { q: "\\(f(x)=\\tfrac3{16}(4-x^2)\\) for \\(0\\le x\\le2\\). Find the mean and variance of \\(X\\).", marks: 5, tier: "amber", modelAnswer: "\\(E(X)=\\tfrac3{16}\\int_0^2(4x-x^3)\\,dx\\) (1)\n\\(=\\tfrac3{16}\\times4=\\tfrac34\\) (1)\n\\(E(X^2)=\\tfrac3{16}\\int_0^2(4x^2-x^4)\\,dx=\\tfrac3{16}\\times\\tfrac{64}{15}\\) (1)\n\\(=\\tfrac45\\) (1)\n\\(\\operatorname{Var}(X)=\\tfrac45-\\tfrac9{16}=\\tfrac{19}{80}=0.2375\\) (1)" },
      { q: "The time, \\(X\\) minutes, to serve a customer has \\(f(x)=\\tfrac x8\\) for \\(0\\le x\\le4\\). The cost is \\(C=3+2X\\) pounds. Find the mean and standard deviation of \\(C\\), and of the total cost of 5 customers served independently.", marks: 5, tier: "amber", modelAnswer: "\\(E(X)=\\tfrac83\\) and \\(E(X^2)=8\\) (1)\n\\(\\operatorname{Var}(X)=\\tfrac89\\) (1)\n\\(E(C)=\\tfrac{25}3=8.33\\) and \\(\\operatorname{Var}(C)=\\tfrac{32}9\\), so the standard deviation is 1.89 (1)\nTotal mean \\(=\\tfrac{125}3=41.67\\) (1)\nTotal variance \\(=5\\times\\tfrac{32}9\\), so the standard deviation is 4.22 (1)" },
    ],
    red: [
      { q: "The time, \\(X\\) hours, that a machine runs has cdf \\(F(x)=k(12x^2-x^3)\\) for \\(0\\le x\\le8\\), with \\(F(x)=0\\) for \\(x<0\\) and \\(F(x)=1\\) for \\(x>8\\). (a) Find \\(k\\). (b) Find the pdf and the mode. (c) Find \\(E(X)\\). (d) Show that the median is between 3.9 and 4.1.", marks: 7, tier: "red", modelAnswer: "(a) \\(k(768-512)=1\\), so \\(k=\\tfrac1{256}\\) (1)\n(b) \\(f(x)=\\tfrac1{256}(24x-3x^2)\\) for \\(0\\le x\\le8\\), and 0 otherwise (1)\n\\(f'(x)=0\\) gives \\(24-6x=0\\), so the mode is 4 (1)\n(c) \\(E(X)=\\tfrac1{256}\\int_0^8(24x^2-3x^3)\\,dx\\) (1)\n\\(=\\tfrac1{256}(4096-3072)=4\\) (1)\n(d) \\(F(3.9)=0.481\\) and \\(F(4.1)=0.519\\) (1)\n\\(F\\) is continuous and increasing, and 0.5 is between these values, so the median is between 3.9 and 4.1 (1)" },
      { q: "A rod of length 12 cm is cut at a random point. \\(X\\) cm is the length of the left-hand piece. (a) State the distribution of \\(X\\), with its mean and variance. (b) The two pieces make two sides of a rectangle. Find the mean area of the rectangle. (c) Find the probability that the area is greater than 32 cm². (d) Give a reason why the model may not be exact when a person cuts the rod.", marks: 8, tier: "red", modelAnswer: "(a) Rectangular on 0 to 12 (1)\nMean 6 and variance 12 (1)\n(b) Area \\(=X(12-X)\\), so \\(E(\\text{area})=12E(X)-E(X^2)\\) (1)\n\\(E(X^2)=12+36=48\\) (1)\nMean area \\(=72-48=24\\) cm² (1)\n(c) \\(X^2-12X+32<0\\), so \\(4<X<8\\) (1)\nProbability \\(=\\tfrac4{12}=\\tfrac13\\) (1)\n(d) A person may be more likely to cut near the middle than very near an end, so the points are not equally likely (1)" },
    ],
  },
  'S1.4': {
    name: "Chi-Squared Tests for Association",
    green: [
      { q: "A chi-squared test is used to see if favourite subject depends on year group. State the null and alternative hypotheses.", marks: 2, tier: "green", modelAnswer: "\\(H_0\\): there is no association between favourite subject and year group (1)\n\\(H_1\\): there is an association between favourite subject and year group (1)" },
      { q: "A table has 5 rows and 3 columns. Two of the rows are combined. Find the number of degrees of freedom for the new table.", marks: 2, tier: "green", modelAnswer: "The new table is 4 × 3 (1)\n\\(\\nu=3\\times2=6\\) (1)" },
      { q: "In a sample of 240 people, 90 are under 30 and 80 own a bicycle. 42 people under 30 own a bicycle. Find the expected frequency for this cell and its contribution to \\(X^2\\) (without a correction).", marks: 3, tier: "green", modelAnswer: "\\(E=\\dfrac{90\\times80}{240}\\) (1)\n\\(=30\\) (1)\n\\(\\dfrac{(42-30)^2}{30}=4.8\\) (1)" },
      { q: "Explain when and why rows or columns of a contingency table are combined.", marks: 3, tier: "green", modelAnswer: "When an expected frequency is 5 or less (1)\nThe \\(\\chi^2\\) distribution is then a poor approximation to the distribution of \\(X^2\\) (1)\nRows or columns that are alike are combined, so that every expected frequency is greater than 5 (1)" },
    ],
    amber: [
      { q: "A 2 × 2 table has rows 60, 40 and 45, 55. Calculate \\(X^2\\) with Yates' correction.", marks: 4, tier: "amber", modelAnswer: "Expected: 52.5 and 47.5 in each row (1)\n\\(|O-E|-0.5=7.5-0.5=7\\) (1)\n\\(X^2=2\\times\\dfrac{49}{52.5}+2\\times\\dfrac{49}{47.5}\\) (1)\n\\(=3.93\\) (1)" },
      { q: "A test for association between region and favourite snack gives \\(X^2=11.3\\) from a table with 3 rows and 4 columns. No cells were combined. Complete the test at the 10% level and at the 5% level. The critical values for \\(\\nu=6\\) are 10.645 (10%) and 12.592 (5%).", marks: 4, tier: "amber", modelAnswer: "\\(H_0\\): no association between region and favourite snack. \\(H_1\\): there is an association (1)\n\\(\\nu=2\\times3=6\\) (1)\n10%: \\(11.3>10.645\\), so reject \\(H_0\\). There is evidence of an association at this level (1)\n5%: \\(11.3<12.592\\), so do not reject \\(H_0\\). There is not enough evidence at this level (1)" },
      { q: "In a random sample, 26 of 40 people who run every week and 34 of 80 who do not said that they sleep well. Test at the 5% level for an association between running and sleeping well.", marks: 5, tier: "amber", modelAnswer: "\\(H_0\\): no association between running and sleeping well. \\(H_1\\): there is an association (1)\nExpected: 20, 20 and 40, 40 (1)\nYates: \\(\\dfrac{5.5^2}{20}\\times2+\\dfrac{5.5^2}{40}\\times2\\) (1)\n\\(=4.54\\) (1)\n\\(\\nu=1\\) and \\(4.54>3.841\\), so reject \\(H_0\\). There is evidence of an association between running and sleeping well (1)" },
      { q: "A student tests for an association between gender and transport. They use percentages in the table, and one of the expected values is 4. They write, \"\\(X^2=9.1>5.991\\), so gender causes people to choose different transport.\" Identify and correct three mistakes.", marks: 5, tier: "amber", modelAnswer: "Percentages must not be used (1)\nUse the frequencies, because the size of the sample changes \\(X^2\\) (1)\nAn expected value of 4 is too small, so combine columns and find the new \\(\\nu\\) (1)\nAn association does not show a cause (1)\nWrite \"there is evidence of an association between gender and choice of transport\" (1)" },
    ],
    red: [
      { q: "A gym asks a random sample of 180 members how satisfied they are.\nMorning: low 8, medium 22, high 30\nAfternoon: low 16, medium 24, high 20\nEvening: low 24, medium 20, high 16\nTest at the 5% level for an association between time of visit and satisfaction. Describe the main sources of any association. The critical value for \\(\\nu=4\\) is 9.488.", marks: 7, tier: "red", modelAnswer: "\\(H_0\\): no association between time of visit and satisfaction. \\(H_1\\): there is an association (1)\nExpected in every row: 16, 22, 22 (1)\nContributions: 4, 0, 2.909; 0, 0.182, 0.182; 4, 0.182, 1.636 (1)\n\\(X^2=13.1\\) (1)\n\\(\\nu=4\\) and \\(13.1>9.488\\), so reject \\(H_0\\). There is evidence of an association (1)\nThe largest contributions are for low satisfaction in the morning and the evening (1)\nFewer morning members than expected have low satisfaction (8, not 16) and more evening members than expected do (24, not 16) (1)" },
      { q: "A company compares two designs of a web page. Design A was shown to 50 visitors and 30 of them bought something. Design B was shown to 50 other visitors and 15 of them bought something. (a) Test at the 1% level for an association between design and buying. The critical value for \\(\\nu=1\\) is 6.635. (b) The same percentages are found with 10 visitors for each design. Explain why the test should not be used. (c) The manager says that the test proves that design A makes people buy. Comment on this.", marks: 8, tier: "red", modelAnswer: "(a) \\(H_0\\): no association between design and buying. \\(H_1\\): there is an association (1)\nExpected: 22.5 bought and 27.5 did not, for each design (1)\n\\(|O-E|-0.5=7\\) (1)\n\\(X^2=2\\times\\dfrac{49}{22.5}+2\\times\\dfrac{49}{27.5}=7.92\\) (1)\n\\(7.92>6.635\\), so reject \\(H_0\\). There is evidence of an association between design and buying (1)\n(b) The expected number of buyers would be 4.5 for each design, which is less than 5, and a 2 × 2 table cannot be combined further (1)\n(c) A test gives evidence, not proof (1)\nIt shows an association, but another factor could explain it unless visitors were given a design at random (1)" },
    ],
  },
  'S1.5': {
    name: "Errors, Power, t-Tests and Confidence Intervals",
    green: [
      { q: "A company tests whether the mean life of its batteries is less than 20 hours. Describe a Type I error and a Type II error in context.", marks: 2, tier: "green", modelAnswer: "Type I: deciding that the mean life is less than 20 hours when it is not (1)\nType II: finding no evidence that the mean life is less than 20 hours when it is (1)" },
      { q: "State two assumptions that are needed for a one-sample t-test.", marks: 2, tier: "green", modelAnswer: "The sample is random (1)\nThe population is normally distributed (1)" },
      { q: "\\(\\bar x=18.2\\), \\(\\sigma=3.5\\) and \\(n=50\\). Find a 95% confidence interval for \\(\\mu\\).", marks: 3, tier: "green", modelAnswer: "\\(18.2\\pm z\\times\\dfrac{3.5}{\\sqrt{50}}\\) (1)\n\\(z=1.96\\) (1)\n\\((17.2,19.2)\\) (1)" },
      { q: "\\(X\\sim B(12,p)\\). \\(H_0:p=0.5\\) is rejected if \\(X\\le2\\). Find the probability of a Type I error, and the power when \\(p=0.25\\).", marks: 3, tier: "green", modelAnswer: "\\(P(X\\le2)\\) with \\(p=0.5\\) is \\(0.0193\\) (1)\nPower \\(=P(X\\le2)\\) with \\(p=0.25\\) (1)\n\\(=0.391\\) (1)" },
    ],
    amber: [
      { q: "The number of faults a week has a Poisson distribution with mean 6. A test uses one week to see if the mean has risen. The critical region is \\(X\\ge11\\). (a) Find the probability of a Type I error. (b) The mean is really 9. Find the power.", marks: 4, tier: "amber", modelAnswer: "(a) \\(P(X\\ge11)\\) with \\(\\lambda=6\\) (1)\n\\(=0.0426\\) (1)\n(b) \\(P(X\\ge11)\\) with \\(\\lambda=9\\) (1)\n\\(=0.294\\) (1)" },
      { q: "\\(\\sigma=12\\). Find the smallest sample size that gives a 95% confidence interval with a width of less than 5.", marks: 4, tier: "amber", modelAnswer: "Width \\(=2\\times1.96\\times\\dfrac{12}{\\sqrt n}<5\\) (1)\n\\(\\sqrt n>9.408\\) (1)\n\\(n>88.5\\) (1)\n\\(n=89\\) (1)" },
      { q: "The times, in minutes, of a random sample of 9 bus journeys are 31, 28, 35, 33, 30, 36, 32, 34 and 29. Times are normally distributed. Test at the 5% level whether the mean time is more than 30 minutes. The critical value for \\(\\nu=8\\) is 1.860.", marks: 5, tier: "amber", modelAnswer: "\\(H_0:\\mu=30\\), \\(H_1:\\mu>30\\) (1)\n\\(\\bar x=32\\) and \\(s=2.739\\) (1)\n\\(t=\\dfrac{32-30}{2.739/\\sqrt9}=2.19\\) (1)\n\\(2.19>1.860\\), so reject \\(H_0\\) (1)\nThere is evidence that the mean journey time is more than 30 minutes (1)" },
      { q: "A random sample of 7 tomatoes has \\(\\sum x=36.5\\) and \\(\\sum x^2=190.87\\), where \\(x\\) cm is the diameter. Diameters are normally distributed. Find a 95% confidence interval for the mean, and comment on the claim that the mean is 5 cm. \\(t_6=2.447\\).", marks: 5, tier: "amber", modelAnswer: "\\(\\bar x=5.214\\) (1)\n\\(s^2=\\tfrac16\\left(190.87-\\tfrac{36.5^2}7\\right)=0.0914\\) (1)\n\\(5.214\\pm2.447\\times\\sqrt{\\dfrac{0.0914}7}\\) (1)\n\\((4.93,5.49)\\) (1)\n5 is inside the interval, so the data agree with the claim (1)" },
    ],
    red: [
      { q: "The mass of a chocolate bar is normal with standard deviation 5 g. The mean should be 60 g. A manager takes a random sample of 16 bars to test, at the 5% level, whether the mean is less than 60 g. (a) Find the critical region for \\(\\bar x\\). (b) The mean is really 57 g. Find the power of the test. (c) Give one way to increase the power that does not make a Type I error more likely.", marks: 7, tier: "red", modelAnswer: "(a) \\(H_0:\\mu=60\\), \\(H_1:\\mu<60\\) (1)\nStandard error \\(=\\tfrac54=1.25\\) (1)\n\\(\\bar x<60-1.645\\times1.25\\), so \\(\\bar x<57.94\\) (1)\n(b) Power \\(=P(\\bar X<57.94)\\) with \\(\\bar X\\sim N(57,1.25^2)\\) (1)\n\\(=P(Z<0.755)\\) (1)\n\\(=0.775\\) (1)\n(c) Use a larger sample (1)" },
      { q: "A random sample of 10 loaves has these masses in grams: 802, 798, 805, 810, 799, 807, 804, 801, 803 and 808. (a) Test at the 5% level whether the population mean mass is different from 800 g. \\(t_9=2.262\\). (b) Find a 95% confidence interval for the population mean mass. (c) Explain how your interval agrees with the test. (d) State an assumption that you made.", marks: 8, tier: "red", modelAnswer: "(a) \\(H_0:\\mu=800\\), \\(H_1:\\mu\\ne800\\) (1)\n\\(\\bar x=803.7\\) and \\(s=3.889\\) (1)\n\\(t=\\dfrac{3.7}{3.889/\\sqrt{10}}=3.01\\) (1)\n\\(3.01>2.262\\), so reject \\(H_0\\). There is evidence that the mean mass is not 800 g (1)\n(b) \\(803.7\\pm2.262\\times\\dfrac{3.889}{\\sqrt{10}}\\) (1)\n\\((800.9,806.5)\\) (1)\n(c) 800 is outside the interval, so \\(H_0\\) is rejected at the 5% level (1)\n(d) The masses are normally distributed (1)" },
    ],
  },
  'D1.1': {
    name: "Graphs",
    green: [
      { q: "Explain why a graph cannot have exactly three vertices with an odd degree.", marks: 2, tier: "green", modelAnswer: "The sum of the degrees is twice the number of edges, so it is even (1)\nThree odd numbers and any even numbers add up to an odd number, so this is not possible (1)" },
      { q: "A connected planar graph has 11 vertices and 16 edges. Find the number of faces.", marks: 2, tier: "green", modelAnswer: "\\(11-16+F=2\\) (1)\n\\(F=7\\) (1)" },
      { q: "A graph has vertices A, B, C, D, E and edges AB, AC, BC, CD, CE and DE. State the degree of each vertex, and decide whether the graph is Eulerian.", marks: 3, tier: "green", modelAnswer: "A 2, B 2, C 4, D 2, E 2 (1)\nThe graph is connected and every degree is even (1)\nSo it is Eulerian (1)" },
      { q: "\\(K_n\\) has 55 edges. Find \\(n\\), and state with a reason whether \\(K_n\\) is Eulerian.", marks: 3, tier: "green", modelAnswer: "\\(\\tfrac12n(n-1)=55\\) (1)\n\\(n=11\\) (1)\nEvery vertex has degree 10, which is even, so it is Eulerian (1)" },
    ],
    amber: [
      { q: "Use Euler's formula to prove that \\(K_5\\) is not planar.", marks: 4, tier: "amber", modelAnswer: "\\(K_5\\) has \\(V=5\\) and \\(E=10\\). If it is planar, \\(F=2-5+10=7\\) (1)\nEach face has at least 3 edges, because the graph is simple (1)\nEach edge is on two faces, so \\(3F\\le2E\\) (1)\n\\(21\\le20\\) is false, so \\(K_5\\) is not planar (1)" },
      { q: "\\(G\\) has edges AB, BC, CD, DA, AC. \\(H\\) has edges PQ, QR, RS, SP, QS. Show that \\(G\\) and \\(H\\) are isomorphic.", marks: 4, tier: "amber", modelAnswer: "\\(G\\) has degrees A 3, B 2, C 3, D 2, and \\(H\\) has degrees P 2, Q 3, R 2, S 3 (1)\nMatch A ↔ Q, C ↔ S, B ↔ P, D ↔ R (1)\nAB ↔ QP, BC ↔ PS, CD ↔ SR, DA ↔ RQ (1)\nAC ↔ QS, so every edge matches and the graphs are isomorphic (1)" },
      { q: "\\(G\\) is the complete bipartite graph \\(K_{2,4}\\). (a) State the number of vertices and edges. (b) Is \\(G\\) Eulerian? (c) Explain why \\(G\\) has no Hamiltonian cycle. (d) Is \\(G\\) planar?", marks: 5, tier: "amber", modelAnswer: "(a) 6 vertices and 8 edges (1)\n(b) The degrees are 4, 4, 2, 2, 2, 2. All are even, so it is Eulerian (1)\n(c) A cycle must go from one set to the other at each step, so it uses the same number of vertices from each set (1)\nThe sets have 2 and 4 vertices, so no cycle visits them all (1)\n(d) Yes. Put the four vertices in a line with one of the two others on each side (1)" },
      { q: "A simple connected planar graph has \\(V\\ge3\\) vertices and \\(E\\) edges. Prove that \\(E\\le3V-6\\).", marks: 5, tier: "amber", modelAnswer: "Each face has at least 3 edges (1)\nEach edge is counted on two faces, so \\(3F\\le2E\\) (1)\nEuler: \\(F=2-V+E\\) (1)\n\\(3(2-V+E)\\le2E\\) (1)\n\\(E\\le3V-6\\) (1)" },
    ],
    red: [
      { q: "\\(G\\) has vertices A, B, C, X, Y, Z and P. Its edges are AY, AZ, BX, BY, BZ, CX, CY, CZ, AP, PX and BP. (a) State the number of edges and show that the rule \\(E\\le3V-6\\) does not decide whether \\(G\\) is planar. (b) State Kuratowski's theorem. (c) Use it to show that \\(G\\) is not planar.", marks: 7, tier: "red", modelAnswer: "(a) 11 edges (1)\n\\(3V-6=15\\) and \\(11\\le15\\), so \\(G\\) may or may not be planar (1)\n(b) A graph is planar if and only if it has no subgraph that is \\(K_5\\), \\(K_{3,3}\\) or a subdivision of either (1)\n(c) Remove the edge BP (1)\nThe path APX is the edge AX with a new vertex P on it (1)\nThe edges AY, AZ, BX, BY, BZ, CX, CY, CZ and the path APX join each of A, B, C to each of X, Y, Z (1)\nThis is a subdivision of \\(K_{3,3}\\), so \\(G\\) is not planar (1)" },
      { q: "A connected planar graph has every vertex of degree 4, and every face has 3 edges. (a) Find \\(V\\), \\(E\\) and \\(F\\). (b) Decide whether the graph is Eulerian. (c) One edge is removed. State how each of \\(V\\), \\(E\\) and \\(F\\) changes, and classify the new graph as Eulerian, semi-Eulerian or neither.", marks: 8, tier: "red", modelAnswer: "(a) \\(4V=2E\\), so \\(V=\\tfrac12E\\) (1)\n\\(3F=2E\\), so \\(F=\\tfrac23E\\) (1)\n\\(\\tfrac12E-E+\\tfrac23E=2\\) (1)\n\\(E=12\\), \\(V=6\\) and \\(F=8\\) (1)\n(b) It is connected and every degree is even, so it is Eulerian (1)\n(c) \\(V\\) stays at 6 and \\(E\\) falls to 11 (1)\n\\(F\\) falls to 7, because two faces become one (1)\nTwo vertices now have degree 3, so the graph is semi-Eulerian (1)" },
    ],
  },
  'D1.2': {
    name: "Networks and Network Flows",
    green: [
      { q: "State two differences between Prim's algorithm and Kruskal's algorithm.", marks: 2, tier: "green", modelAnswer: "Prim's starts from a vertex, but Kruskal's starts from the edge with the smallest weight (1)\nIn Prim's the chosen edges are always connected, but in Kruskal's they may not be. Or: Kruskal's needs a check for cycles (1)" },
      { q: "A network has a total weight of 95 and exactly two odd vertices. The shortest path between them is 12. Find the length of the shortest closed route that uses every edge.", marks: 2, tier: "green", modelAnswer: "Repeat the shortest path between the odd vertices (1)\n\\(95+12=107\\) (1)" },
      { q: "A network has edges PQ 5, PR 8, QR 4, QS 9, RS 6, RT 7 and ST 3. Use Kruskal's algorithm to find the minimum spanning tree. State the order of the edges and the total.", marks: 3, tier: "green", modelAnswer: "ST 3, QR 4, PQ 5 (1)\nRS 6 (1)\nTotal 18, with 4 edges for 5 vertices (1)" },
      { q: "A flow of 23 goes from \\(S\\) to \\(T\\). A student finds a cut with value 23. Explain what the student can conclude.", marks: 3, tier: "green", modelAnswer: "No flow can be greater than the value of any cut (1)\nThe flow of 23 is equal to the value of this cut (1)\nSo 23 is the maximum flow, and this is a minimum cut (1)" },
    ],
    amber: [
      { q: "The odd vertices in a network are A, B, D and E. The shortest paths are AB 7, AD 6, AE 15, BD 9, BE 8 and DE 10. The total weight is 55. Find the length of the shortest closed inspection route.", marks: 4, tier: "amber", modelAnswer: "AB + DE \\(=17\\) (1)\nAD + BE \\(=14\\) and AE + BD \\(=24\\) (1)\nRepeat AD and BE (1)\n\\(55+14=69\\) (1)" },
      { q: "An arc in a flow network is marked \\((4,9)\\). (a) Explain what this means. (b) Arcs \\((3,12)\\) and \\((0,8)\\) go from the \\(S\\) side of a cut to the \\(T\\) side, and \\((4,9)\\) goes the other way. Find the value of the cut, and explain why 4 is used and not 9.", marks: 4, tier: "amber", modelAnswer: "(a) The flow must be at least 4 and at most 9 (1)\n(b) \\(12+8-4\\) (1)\n\\(=16\\) (1)\nThe flow back must be at least 4, and the net flow across the cut is greatest when it is as small as possible (1)" },
      { q: "The shortest distances between five towns are PQ 14, PR 10, PS 17, PT 12, QR 11, QS 9, QT 16, RS 13, RT 8, ST 15. (a) Use the nearest neighbour algorithm from P. (b) Find a lower bound by deleting R.", marks: 5, tier: "amber", modelAnswer: "(a) P–R–T–S–Q–P (1)\n\\(10+8+15+9+14=56\\) (1)\n(b) MST of P, Q, S, T: QS 9, PT 12, PQ 14 \\(=35\\) (1)\nAdd the two smallest at R: \\(8+10\\) (1)\nLower bound \\(=53\\) (1)" },
      { q: "Arcs and capacities are SA 14, SB 12, AB 4, AC 9, BC 5, BD 7, CD 3, CT 11, DT 12. (a) Find the value of the cut {S, A, B, C} | {D, T}. (b) A flow has SA 13, SB 8, AB 4, AC 9, BC 5, BD 7, CD 3, CT 11, DT 10. Show that it obeys the rule at A, B, C and D. (c) Explain why the flow is maximum.", marks: 5, tier: "amber", modelAnswer: "(a) \\(7+3+11=21\\) (1)\n(b) A: \\(13=4+9\\). B: \\(8+4=5+7\\) (1)\nC: \\(9+5=3+11\\). D: \\(7+3=10\\) (1)\n(c) The flow is \\(13+8=21\\) (1)\nIt is equal to the value of a cut, so by the maximum flow–minimum cut theorem it is maximum (1)" },
    ],
    red: [
      { q: "Arcs and capacities are SA 20, SB 15, AC 12, AD 6, BC 5, BD 9, CT 14, DT 16. (a) Start with the flows SAC T 12, SAD T 6 and SBD T 9. State the total flow. (b) Find an augmenting path and the new total. (c) Prove that this flow is maximum. (d) One arc can have its capacity increased by 4. State which arc gives the greatest increase in the maximum flow.", marks: 7, tier: "red", modelAnswer: "(a) \\(12+6+9=27\\) (1)\n(b) SBCT can carry more: SB has 6 left, BC has 5 left and CT has 2 left (1)\nIncrease by 2, to a total of 29 (1)\n(c) The cut {S, A, B, C} | {D, T} has value \\(14+6+9=29\\) (1)\nThe flow is equal to a cut, so it is maximum by the maximum flow–minimum cut theorem (1)\n(d) CT (1)\nCT, AD and BD are the arcs in the cut. With CT at 18, SBCT carries 3 more, so the flow is 32. AD can add only 1 and BD can add only 1, because DT then has a flow of 16 (1)" },
      { q: "The shortest distances between five villages are AB 8, AC 5, AD 9, AE 12, BC 6, BD 7, BE 10, CD 4, CE 11, DE 8. (a) Use the nearest neighbour algorithm from A and from E. (b) Find lower bounds by deleting A and by deleting E. (c) Write the best interval for the shortest tour. (d) Give one reason why a driver may not choose the shortest tour.", marks: 8, tier: "red", modelAnswer: "(a) A–C–D–B–E–A \\(=38\\) (1)\nE–D–C–A–B–E \\(=35\\) (1)\n(b) Delete A: MST of the rest \\(=4+6+8=18\\) (1)\n\\(18+5+8=31\\) (1)\nDelete E: \\(4+5+6=15\\), and \\(15+8+10=33\\) (1)\n(c) The best upper bound is 35 and the best lower bound is 33 (1)\n\\(33\\le\\text{tour}\\le35\\) (1)\n(d) The shortest distance may not take the shortest time, for example because of traffic (1)" },
    ],
  },
  'D1.3': {
    name: "Critical Path Analysis",
    green: [
      { q: "Activity M has earliest start 7, duration 5 and latest finish 15. Find its float and state whether it is critical.", marks: 2, tier: "green", modelAnswer: "\\(15-5-7=3\\) (1)\nIt is not critical, because its float is not 0 (1)" },
      { q: "Explain what a critical activity is, and why a manager should watch it closely.", marks: 2, tier: "green", modelAnswer: "An activity with no float (1)\nIf it is late, the whole project is late (1)" },
      { q: "Activities: P 4 (no predecessors), Q 6 (no predecessors), R 3 (after P), S 5 (after P and Q). Find the earliest start of each activity and the minimum completion time.", marks: 3, tier: "green", modelAnswer: "P 0 and Q 0 (1)\nR 4 and S 6 (1)\nCompletion time \\(=\\max(4+3,6+5)=11\\) (1)" },
      { q: "The total work for a project is 58 worker-days, and the minimum completion time is 15 days. Find a lower limit for the number of workers. Explain why more may be needed.", marks: 3, tier: "green", modelAnswer: "\\(58\\div15=3.87\\) (1)\nAt least 4 workers (1)\nThe precedences or the critical activities may need more workers at some times (1)" },
    ],
    amber: [
      { q: "Use the project P 4 (–), Q 6 (–), R 3 (P), S 5 (P, Q), which takes 11 days. Find the latest finish and the float of each activity, and state the critical path.", marks: 4, tier: "amber", modelAnswer: "Latest finish: R 11 and S 11 (1)\nP: the smaller of \\(11-3=8\\) and \\(11-5=6\\), so 6. Q: 6 (1)\nFloats: P 2, Q 0, R 4, S 0 (1)\nCritical path QS (1)" },
      { q: "In a project, D (2 workers), C (1 worker) and E (1 worker) all happen from day 5 to day 7. Only 3 workers are available. D is critical. C has earliest start 3, duration 4 and latest finish 11. E has earliest start 5, duration 2 and latest finish 13. Explain how to schedule the work without a delay to the project.", marks: 4, tier: "amber", modelAnswer: "4 workers are needed from day 5 to day 7, which is over the limit (1)\nD cannot move, because it is critical (1)\nE has a float of \\(13-2-5=6\\) days (1)\nStart E on day 7 or later, when C has finished, so that at most 3 workers are used (1)" },
      { q: "A project has these activities: A 5 (–), B 4 (–), C 3 (A), D 6 (B), E 4 (A, B), F 2 (C, E). Find the minimum completion time, the critical path or paths, and the float of C.", marks: 5, tier: "amber", modelAnswer: "Earliest starts: A 0, B 0, C 5, D 4, E 5, F 9 (1)\nD ends on day 10 and F ends on day 11, so the project takes 11 days (1)\nLatest finishes: F 11, D 11, C 9, E 9, A 5, B 5 (1)\nCritical path AEF (1)\nFloat of C \\(=9-3-5=1\\) (1)" },
      { q: "In the project A 5 (–), B 4 (–), C 3 (A), D 6 (B), E 4 (A, B), F 2 (C, E), which takes 11 days, activity B is delayed so that it takes 7 days. (a) Find the new completion time. (b) State the new critical path or paths. (c) State the float of A now.", marks: 5, tier: "amber", modelAnswer: "(a) D now starts on day 7 and E on day 7 (1)\nD ends on day 13. F starts on day 11 and ends on day 13, so the project takes 13 days (1)\n(b) BD (1)\nand BEF (1)\n(c) E must start by day 7, and C by day 8, so the latest finish of A is 7 and its float is 2 (1)" },
    ],
    red: [
      { q: "A project has activities A 3 (–, 2 workers), B 5 (–, 1), C 4 (A, 1), D 6 (A and B, 2), E 2 (B, 1), F 5 (C and D, 2) and G 3 (D and E, 1). (a) Find the minimum completion time and the critical path. (b) Show that 2 workers cannot finish in this time. (c) All activities start as early as possible. Find the greatest number of workers needed, and when. (d) Show how 3 workers can finish in the minimum time.", marks: 7, tier: "red", modelAnswer: "(a) Earliest starts: A 0, B 0, C 3, D 5, E 5, F 11, G 11 (1)\n16 days (1)\nCritical path BDF (1)\n(b) Total work is \\(6+5+4+12+2+10+3=42\\) worker-days, and \\(2\\times16=32<42\\) (1)\n(c) 4 workers, from day 5 to day 7, for C, D and E (1)\n(d) Start E on day 7, and leave the other activities at their earliest starts (1)\nDays 5 to 7 then use C and D (3 workers), days 7 to 9 use D and E (3 workers), and no other time needs more than 3 (1)" },
      { q: "A project has activities A 4 (–), B 6 (–), C 5 (A), D 3 (A), E \\(x\\) (B), F 7 (C) and G 4 (D and E). (a) Find the length of each path. (b) Find the completion time and the critical path when \\(x=4\\). (c) Find the values of \\(x\\) for which E is critical, and the completion time in terms of \\(x\\) for these values. (d) Give one reason why the completion time in practice may be longer.", marks: 8, tier: "red", modelAnswer: "(a) ACF \\(=16\\) and ADG \\(=11\\) (1)\nBEG \\(=x+10\\) (1)\n(b) BEG \\(=14\\), so the completion time is 16 (1)\nCritical path ACF (1)\n(c) \\(x+10\\ge16\\) (1)\n\\(x\\ge6\\) (1)\nCompletion time \\(x+10\\) (1)\n(d) The durations are estimates, so an activity may take longer, for example because a delivery is late (1)" },
    ],
  },
  'D1.4': {
    name: "Linear Programming and Game Theory",
    green: [
      { q: "A shop sells \\(x\\) red and \\(y\\) blue lamps. It must sell at least twice as many blue lamps as red lamps, and at most 60 lamps in total. Write two inequalities.", marks: 2, tier: "green", modelAnswer: "\\(y\\ge2x\\) (1)\n\\(x+y\\le60\\) (1)" },
      { q: "In a zero-sum game, Rose's row minimums are −2, 1 and −3, and the column maximums are 4, 2 and 5. Show that there is no stable solution.", marks: 2, tier: "green", modelAnswer: "The largest row minimum is 1, and the smallest column maximum is 2 (1)\n\\(1\\ne2\\), so there is no stable solution (1)" },
      { q: "Maximise \\(P=4x+3y\\) on a region with vertices \\((0,0)\\), \\((8,0)\\), \\((6,4)\\) and \\((0,9)\\).", marks: 3, tier: "green", modelAnswer: "\\(P\\) is 0, 32, 36 and 27 (1)\nThe greatest value is 36 (1)\nat \\(x=6\\), \\(y=4\\) (1)" },
      { q: "Rose's pay-off matrix has rows A \\((1,3,4)\\) and B \\((4,0,1)\\) against X, Y and Z. Show that one of Colin's choices is dominated, and write down the smaller matrix.", marks: 3, tier: "green", modelAnswer: "Colin wants small numbers. \\(4>3\\) and \\(1>0\\), so Z is worse for him than Y in both rows (1)\nZ is dominated by Y, so remove column Z (1)\nThe new matrix has rows A \\((1,3)\\) and B \\((4,0)\\) (1)" },
    ],
    amber: [
      { q: "Maximise \\(P=5x+4y\\) subject to \\(x+y\\le6\\), \\(2x+y\\le10\\), \\(x\\ge0\\), \\(y\\ge0\\) with the Simplex algorithm. Write the first tableau, and carry out <strong>one</strong> iteration.", marks: 4, tier: "amber", modelAnswer: "Rows: \\(P-5x-4y=0\\), \\(x+y+s=6\\), \\(2x+y+t=10\\) (1)\nPivot column \\(x\\). Ratios are 6 and 5, so the pivot is the 2 (1)\nNew rows: \\(x+\\tfrac12y+\\tfrac12t=5\\) and \\(\\tfrac12y+s-\\tfrac12t=1\\) (1)\n\\(P-\\tfrac32y+\\tfrac52t=25\\) (1)" },
      { q: "Rose's pay-off matrix has rows A \\((5,-1)\\) and B \\((-3,2)\\). Find her best mixed strategy and the value of the game.", marks: 4, tier: "amber", modelAnswer: "Let A have probability \\(p\\). Column 1: \\(5p-3(1-p)=8p-3\\) (1)\nColumn 2: \\(-p+2(1-p)=2-3p\\) (1)\n\\(8p-3=2-3p\\), so \\(p=\\tfrac5{11}\\) (1)\nA with probability \\(\\tfrac5{11}\\), B with probability \\(\\tfrac6{11}\\), and value \\(\\tfrac7{11}\\) (1)" },
      { q: "A baker makes \\(x\\) trays of bread and \\(y\\) trays of cakes. A tray of bread uses 3 kg of flour and 1 hour. A tray of cakes uses 2 kg of flour and 2 hours. There are 24 kg of flour and 16 hours. The profit is £6 for bread and £7 for cakes. Write this as a linear programming problem, and find the best numbers of trays.", marks: 5, tier: "amber", modelAnswer: "Maximise \\(P=6x+7y\\) (1)\n\\(3x+2y\\le24\\), \\(x+2y\\le16\\), \\(x\\ge0\\), \\(y\\ge0\\) (1)\nThe lines meet at \\((4,6)\\) (1)\n\\(P\\) is 48 at \\((8,0)\\), 66 at \\((4,6)\\) and 56 at \\((0,8)\\) (1)\n4 trays of bread and 6 trays of cakes, for a profit of £66 (1)" },
      { q: "A final tableau for a maximum problem has these rows (\\(P,x,y,s,t\\) | value): (1, 0, 0, 2, 1 | 40), (0, 0, 1, 1, −1 | 5) and (0, 1, 0, −1, 2 | 6). (a) Explain how you know that it is optimal. (b) State the values of \\(P\\), \\(x\\), \\(y\\), \\(s\\) and \\(t\\). (c) \\(s\\) is for machine hours. Interpret \\(s\\). (d) Show that \\(P\\) falls if \\(s\\) becomes 1.", marks: 5, tier: "amber", modelAnswer: "(a) There are no negative numbers in the objective row (1)\n(b) \\(P=40\\), \\(x=6\\), \\(y=5\\) (1)\n\\(s=0\\) and \\(t=0\\) (1)\n(c) All the machine hours are used (1)\n(d) \\(P=40-2s-t\\), so \\(P=38\\) when \\(s=1\\) and \\(t=0\\) (1)" },
    ],
    red: [
      { q: "Rose's pay-off matrix has rows A \\((6,-2,1)\\) and B \\((-3,4,2)\\) against X, Y and Z. (a) Show that there is no stable solution. (b) Find Rose's best mixed strategy and the value of the game. (c) Explain why Colin should never play Z when both play their best.", marks: 7, tier: "red", modelAnswer: "(a) Row minimums are −2 and −3, and column maximums are 6, 4 and 2. \\(-2\\ne2\\), so there is no stable solution (1)\n(b) With probability \\(p\\) for A: X gives \\(9p-3\\), Y gives \\(4-6p\\) and Z gives \\(2-p\\) (1)\nThe lowest lines are X, then Y. X and Y meet when \\(15p=7\\) (1)\n\\(p=\\tfrac7{15}\\) (1)\nThere X and Y give \\(\\tfrac65\\), and Z gives \\(\\tfrac{23}{15}\\), which is higher (1)\nThe value is \\(\\tfrac65\\) (1)\n(c) Against Rose's best strategy, Z gives Rose \\(\\tfrac{23}{15}\\), which is more than \\(\\tfrac65\\). So Colin's best strategy never uses Z (1)" },
      { q: "A factory makes \\(x\\) standard and \\(y\\) deluxe toys each hour. \\(P=3x+2y\\) is the profit in pounds, with \\(x+y\\le7\\) (cutting) and \\(2x+y\\le10\\) (painting). (a) Write the first Simplex tableau. (b) Complete the algorithm. (c) Interpret the final tableau.", marks: 8, tier: "red", modelAnswer: "(a) \\(P-3x-2y=0\\), \\(x+y+s=7\\), \\(2x+y+t=10\\) (1)\n(b) First pivot: the 2 in the \\(x\\) column, because \\(5<7\\) (1)\n\\(x+\\tfrac12y+\\tfrac12t=5\\), \\(\\tfrac12y+s-\\tfrac12t=2\\) (1)\n\\(P-\\tfrac12y+\\tfrac32t=15\\) (1)\nSecond pivot: the \\(\\tfrac12\\) in the \\(s\\) row, because \\(4<10\\) (1)\n\\(y+2s-t=4\\), \\(x-s+t=3\\) and \\(P+s+t=17\\) (1)\n(c) Make 3 standard and 4 deluxe toys an hour, for a profit of £17 an hour (1)\n\\(s=t=0\\), so all the cutting and painting time is used (1)" },
    ],
  },
  'D1.5': {
    name: "Binary Operations and Groups",
    green: [
      { q: "The operation \\(*\\) on the integers is \\(a*b=a-2b\\). Show that \\(*\\) is not commutative.", marks: 2, tier: "green", modelAnswer: "\\(1*0=1\\) (1)\n\\(0*1=-2\\), and \\(1\\ne-2\\), so \\(*\\) is not commutative (1)" },
      { q: "A group has order 20. Explain why it cannot have a subgroup of order 6.", marks: 2, tier: "green", modelAnswer: "By Lagrange's theorem, the order of a subgroup is a factor of the order of the group (1)\n6 is not a factor of 20 (1)" },
      { q: "Find the period of each of 2, 4 and 6 in \\(\\{1,2,3,4,5,6\\}\\) under \\(\\times_7\\).", marks: 3, tier: "green", modelAnswer: "\\(2,4,1\\): the period of 2 is 3 (1)\n\\(4,2,1\\): the period of 4 is 3 (1)\n\\(6,1\\): the period of 6 is 2 (1)" },
      { q: "\\(a*b=a+b-3\\) for integers. Find the identity and the inverse of \\(a\\).", marks: 3, tier: "green", modelAnswer: "\\(a+e-3=a\\) (1)\n\\(e=3\\) (1)\n\\(a+b-3=3\\), so \\(a^{-1}=6-a\\) (1)" },
    ],
    amber: [
      { q: "Show that \\(\\{1,3,7,9\\}\\) is a group under \\(\\times_{10}\\). You may assume that \\(\\times_{10}\\) is associative.", marks: 4, tier: "amber", modelAnswer: "The products are: \\(3\\times3=9\\), \\(3\\times7=1\\), \\(3\\times9=7\\), \\(7\\times7=9\\), \\(7\\times9=3\\), \\(9\\times9=1\\), and 1 changes nothing. They are all in the set, so it is closed (1)\nThe identity is 1 (1)\n3 and 7 are inverses of each other, and 1 and 9 are their own inverses (1)\nThe operation is associative, so all four axioms are true and it is a group (1)" },
      { q: "\\(a*b=a+b+ab\\) for real numbers. Show that \\(*\\) is associative, and explain why the set of all real numbers is not a group under \\(*\\).", marks: 4, tier: "amber", modelAnswer: "\\((a*b)*c=a+b+ab+c+(a+b+ab)c=a+b+c+ab+ac+bc+abc\\) (1)\n\\(a*(b*c)=a+b+c+bc+a(b+c+bc)\\), which is the same (1)\nThe identity is 0 (1)\n\\(-1*b=-1+b-b=-1\\), which is never 0, so \\(-1\\) has no inverse (1)" },
      { q: "\\(G=\\{1,2,4,5,7,8\\}\\) is a group under \\(\\times_9\\). (a) Show that \\(G\\) is cyclic. (b) Find a subgroup of order 3 and a subgroup of order 2.", marks: 5, tier: "amber", modelAnswer: "(a) \\(2,4,8,7,5,1\\) are the powers of 2 modulo 9 (1)\n2 has period 6, which is the order of \\(G\\) (1)\nSo 2 is a generator, and \\(G\\) is cyclic (1)\n(b) \\(\\{1,4,7\\}\\) (1)\n\\(\\{1,8\\}\\) (1)" },
      { q: "\\(G=\\{1,2,3,4\\}\\) under \\(\\times_5\\) and \\(H=\\{1,5,7,11\\}\\) under \\(\\times_{12}\\) are groups. Decide whether they are isomorphic.", marks: 5, tier: "amber", modelAnswer: "\\(G\\): \\(2^2=4\\), \\(2^3=3\\), \\(2^4=1\\), so 2 has period 4 (1)\n\\(H\\): \\(5^2=25=1\\) (1)\n\\(7^2=49=1\\) and \\(11^2=121=1\\), all modulo 12 (1)\n\\(H\\) has no member of period 4 (1)\nIsomorphic groups have members with the same periods, so \\(G\\) and \\(H\\) are not isomorphic (1)" },
    ],
    red: [
      { q: "\\(G\\) is the group of symmetries of a square. (a) State the order of \\(G\\). (b) Describe a cyclic subgroup of order 4, and prove that it is cyclic. (c) Find a subgroup of order 4 that is not cyclic. (d) Explain why \\(G\\) has no subgroup of order 3.", marks: 7, tier: "red", modelAnswer: "(a) 8 (1)\n(b) The rotations through 0°, 90°, 180° and 270° (1)\nLet \\(r\\) be the rotation through 90°. Its powers are \\(r\\), \\(r^2\\), \\(r^3\\) and \\(r^4=e\\) (1)\nSo \\(r\\) generates all four rotations, and the subgroup is cyclic (1)\n(c) The identity, the rotation through 180° and the reflections in the lines that join the midpoints of opposite sides (1)\nEach member except the identity has period 2, so no member has period 4, and it is not cyclic (1)\n(d) By Lagrange's theorem, the order must be a factor of 8, and 3 is not a factor (1)" },
      { q: "\\(M\\) is the set of matrices \\(\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}\\), where \\(n\\) is an integer. (a) Prove that \\(M\\) is a group under matrix multiplication. (b) Is \\(M\\) Abelian? (c) Prove that \\(M\\) is isomorphic to the integers under addition.", marks: 8, tier: "red", modelAnswer: "(a) \\(\\begin{pmatrix}1&m\\\\0&1\\end{pmatrix}\\begin{pmatrix}1&n\\\\0&1\\end{pmatrix}=\\begin{pmatrix}1&m+n\\\\0&1\\end{pmatrix}\\) (1)\n\\(m+n\\) is an integer, so \\(M\\) is closed (1)\nMatrix multiplication is associative (1)\n\\(n=0\\) gives the identity matrix, which is in \\(M\\) (1)\nThe inverse has \\(-n\\) in place of \\(n\\), which is an integer, so it is in \\(M\\) (1)\n(b) Yes, because \\(m+n=n+m\\) (1)\n(c) Match the matrix with \\(n\\) in it to the integer \\(n\\). This matches every member of \\(M\\) with exactly one integer (1)\nThe product of the matrices for \\(m\\) and \\(n\\) is the matrix for \\(m+n\\), so the operations match and the groups are isomorphic (1)" },
    ],
  },
};
