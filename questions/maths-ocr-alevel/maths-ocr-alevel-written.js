/*
 * OCR A-Level Mathematics (H240) — Written (long-answer) Question Bank
 * Keyed by H240 top-level topic (1.1-1.10 Pure, 2.1 Statistics, 2.2 Mechanics).
 * Each entry: { green: [{ q, marks, marks_scheme }], amber: [...], red: [...] }.
 * The diagnostic swaps one MCQ for a written question from a randomly chosen tier,
 * so every topic carries at least one question in each tier.
 */

const MATHS_OCR_ALEVEL_WRITTEN = {

  '1.1': {
    green: [
    { q: 'Prove by deduction that the product of two consecutive integers is even.', marks: 3, marks_scheme: '1 mark: let the integers be n and n+1. 1 mark: one of n, n+1 must be even. 1 mark: a product with an even factor is even.' },
    { q: 'Prove by deduction that the sum of any two consecutive integers is odd.', marks: 3, marks_scheme: '1 mark: Let the integers be n and n + 1. 1 mark: Sum = 2n + 1. 1 mark: 2n is even so 2n + 1 is odd, as required.' },
      { q: 'Disprove by counter-example the claim that \\(n^2+n+11\\) is prime for every positive integer \\(n\\).', marks: 3, modelAnswer: 'Try values of \\(n\\) until the claim fails. At \\(n=10\\): \\(10^2+10+11=121=11\\times11\\), which is not prime. One counter-example is enough, so the claim is false. (\\(n=11\\) also works: \\(121+11+11=143=11\\times13\\).)' },
      { q: 'Prove by exhaustion that no square number ends in the digit 7.', marks: 3, modelAnswer: 'The last digit of \\(n^2\\) depends only on the last digit of \\(n\\), so there are ten cases to check. The last digits \\(0,1,2,3,4,5,6,7,8,9\\) give squares ending in \\(0,1,4,9,6,5,6,9,4,1\\). None of these is 7, and every possible case has been checked, so no square number ends in 7.' },
    ],
    amber: [
    { q: 'Prove by contradiction that √2 is irrational.', marks: 5, marks_scheme: '1 mark: assume √2 = p/q in lowest terms. 1 mark: 2q² = p² so p² even ⇒ p even. 1 mark: let p = 2k so q² = 2k² ⇒ q² even ⇒ q even. 1 mark: both p and q even contradicts lowest terms. 1 mark: therefore √2 is irrational.' },
    { q: 'Prove that the difference between the squares of any two consecutive integers is odd.', marks: 3, marks_scheme: '1 mark: Let the integers be n and n + 1. 1 mark: (n + 1)² − n² = 2n + 1. 1 mark: 2n is even so 2n + 1 is odd.' },
      { q: 'Prove that \\(n^3-n\\) is divisible by 6 for every integer \\(n\\geq2\\).', marks: 4, modelAnswer: 'Factorise: \\(n^3-n=n(n^2-1)=(n-1)n(n+1)\\), the product of three consecutive integers. Among any two consecutive integers one is even, so the product is divisible by 2. Among any three consecutive integers one is a multiple of 3, so the product is divisible by 3. Since 2 and 3 have no common factor, the product is divisible by \\(2\\times3=6\\).' },
      { q: 'Prove by contradiction that if \\(n^2\\) is odd then \\(n\\) is odd, where \\(n\\) is an integer.', marks: 4, modelAnswer: 'Assume the opposite: \\(n^2\\) is odd but \\(n\\) is even. Then \\(n=2k\\) for some integer \\(k\\). So \\(n^2=4k^2=2(2k^2)\\), which is even. This contradicts the fact that \\(n^2\\) is odd. The assumption is therefore false, so \\(n\\) must be odd.' },
    ],
    red: [
    { q: 'Prove that the sum of the interior angles of any triangle is 180°, using parallel lines.', marks: 4, marks_scheme: '1 mark: Draw a line through one vertex parallel to the opposite side. 1 mark: The two alternate angle pairs are equal. 1 mark: These two angles and the included angle form a straight line. 1 mark: So the three interior angles total 180°.' },
      { q: 'Prove by contradiction that there are infinitely many prime numbers.', marks: 6, modelAnswer: 'Assume there are only finitely many primes, \\(p_1,p_2,\\dots,p_n\\). Let \\(N=p_1p_2\\cdots p_n+1\\). Dividing \\(N\\) by any prime in the list leaves remainder 1, so none of them divides \\(N\\). But every integer greater than 1 has at least one prime factor, so \\(N\\) has a prime factor that is not in the list (possibly \\(N\\) itself). This contradicts the assumption that the list contained every prime. Hence there are infinitely many primes.' },
    ],
  },

  '1.2': {
    green: [
    { q: 'Factorise 2x² + 7x − 15.', marks: 2, marks_scheme: '1 mark: identify factors (2x − 3)(x + 5). 1 mark: verify by expansion.' },
    { q: 'Simplify (3x²y³)⁴ ÷ (9x³y²), leaving your answer in index form.', marks: 3, marks_scheme: '1 mark: (3x²y³)⁴ = 81x⁸y¹². 1 mark: Divide by 9x³y². 1 mark: = 9x⁵y¹⁰.' },
      { q: 'Use the factor theorem to show that \\((x + 2)\\) is a factor of \\(f(x) = x^3 - x^2 - 4x + 4\\).', marks: 2, modelAnswer: 'Substitute \\(x = -2\\):\n\\(f(-2) = (-2)^3 - (-2)^2 - 4(-2) + 4\\)\n\\(= -8 - 4 + 8 + 4 = 0\\)\n\nSince \\(f(-2) = 0\\), by the Factor Theorem, \\((x+2)\\) is a factor of \\(f(x)\\).' },
      { q: 'Write \\(x^2 + 6x + 2\\) in completed square form.', marks: 2, modelAnswer: '\\((x+3)^2 - 9 + 2 = (x+3)^2 - 7\\).' },
    ],
    amber: [
    { q: 'Solve |x + 2| < 6.', marks: 3, marks_scheme: '1 mark: −6 < x + 2 < 6. 1 mark: Subtract 2 throughout. 1 mark: −8 < x < 4.' },
    { q: 'Given f(x) = x² and g(x) = x + 3, find fg(x) and gf(x).', marks: 3, marks_scheme: '1 mark: fg(x) = f(x + 3) = (x + 3)². 1 mark: gf(x) = g(x²) = x² + 3. 1 mark: The two are different, so composition is not commutative.' },
      { q: 'Express \\(\\dfrac{7x - 1}{(x+2)(x-3)}\\) as partial fractions.', marks: 4, modelAnswer: '$$\\frac{7x-1}{(x+2)(x-3)} = \\frac{A}{x+2} + \\frac{B}{x-3}$$\n\nMultiply both sides by \\((x+2)(x-3)\\):\n\\(7x - 1 = A(x-3) + B(x+2)\\)\n\nLet \\(x = 3\\): \\(20 = 5B \\Rightarrow B = 4\\)\nLet \\(x = -2\\): \\(-15 = -5A \\Rightarrow A = 3\\)\n\n$$\\frac{7x-1}{(x+2)(x-3)} = \\frac{3}{x+2} + \\frac{4}{x-3}$$' },
      { q: 'Find the values of \\(k\\) for which \\(x^2 + kx + 9 = 0\\) has two distinct real roots.', marks: 4, modelAnswer: '\\(\\Delta > 0\\): \\(k^2 - 36 > 0\\). \\(k^2>36\\). So \\(k>6\\) or \\(k<-6\\).' },
    ],
    red: [
    { q: 'Find the set of values of x for which x² > 3x + 10.', marks: 4, marks_scheme: '1 mark: Rearrange: x² − 3x − 10 > 0. 1 mark: Factorise: (x − 5)(x + 2) > 0. 1 mark: Critical values −2 and 5. 1 mark: x < −2 or x > 5.' },
      { q: 'Solve the inequality \\(|2x-1| \\leq |x+3|\\).', marks: 6, modelAnswer: 'Square both sides (both sides non-negative):\n\\((2x-1)^2 \\leq (x+3)^2\\)\n\\(4x^2-4x+1 \\leq x^2+6x+9\\)\n\\(3x^2-10x-8 \\leq 0\\)\n\\((3x+2)(x-4) \\leq 0\\)\n\nCritical values: \\(x=-\\dfrac{2}{3}\\) and \\(x=4\\).\nThe quadratic \\((3x+2)(x-4)\\) is \\(\\leq 0\\) between the roots.\n\nSolution: \\(-\\dfrac{2}{3} \\leq x \\leq 4\\).' },
    ],
  },

  '1.3': {
    green: [
    { q: 'Find the equation of the circle with centre (2, −1) and radius 4.', marks: 2, marks_scheme: '1 mark: (x−2)² + (y+1)² form. 1 mark: = 16.' },
    { q: 'Find the equation of the line through (2, 5) and (6, 13), giving your answer in the form y = mx + c.', marks: 3, marks_scheme: '1 mark: Gradient = (13 − 5)/(6 − 2) = 2. 1 mark: y − 5 = 2(x − 2). 1 mark: y = 2x + 1.' },
      { q: 'The circle has equation \\((x-3)^2+(y+1)^2=16\\). State the centre and radius.', marks: 2, modelAnswer: 'Centre \\((3,-1)\\), radius \\(4\\).' },
      { q: 'A curve has parametric equations \\(x = 2t\\), \\(y = t^2\\). Find the Cartesian equation.', marks: 2, modelAnswer: '\\(t = \\frac{x}{2}\\). \\(y = \\left(\\frac{x}{2}\\right)^2 = \\frac{x^2}{4}\\).' },
    ],
    amber: [
    { q: 'The points A(0, 0), B(6, 0) and C(6, 8) form a triangle. Show that a circle through all three has AC as a diameter.', marks: 4, marks_scheme: '1 mark: Gradient AB = 0 and gradient BC is undefined, so angle ABC = 90°. 1 mark: The angle in a semicircle is 90°. 1 mark: So AC must be a diameter. 1 mark: Centre is the midpoint of AC, (3, 4).' },
    { q: 'Find the equation of the line parallel to y = 4x − 1 passing through (2, 3).', marks: 3, marks_scheme: '1 mark: Parallel lines share gradient 4. 1 mark: y − 3 = 4(x − 2). 1 mark: y = 4x − 5.' },
      { q: 'Show that the line \\(y=3x+10\\) is a tangent to the circle \\(x^2+y^2=10\\). Find the point of tangency.', marks: 5, modelAnswer: 'Sub: \\(x^2+(3x+10)^2=10\\). \\(10x^2+60x+90=0\\). \\(x^2+6x+9=0\\). \\((x+3)^2=0\\). One solution \\(x=-3\\), \\(y=1\\). Point of tangency: \\((-3,1)\\).' },
      { q: 'Show that the parametric curve \\(x=1+2\\cos t\\), \\(y=3+2\\sin t\\) is a circle. State its centre and radius.', marks: 4, modelAnswer: '\\((x-1)^2+(y-3)^2=4\\cos^2 t+4\\sin^2 t=4\\). Circle, centre \\((1,3)\\), radius 2.' },
    ],
    red: [
    { q: 'Find the equation of the circle with (1, 2) and (7, 10) as the ends of a diameter.', marks: 4, marks_scheme: '1 mark: Centre is the midpoint, (4, 6). 1 mark: Radius = half the distance = ½√(36 + 64) = 5. 1 mark: (x − 4)² + (y − 6)² = 25. 1 mark: Equation stated correctly.' },
      { q: 'Find the equation of the circle passing through \\(A(1,1)\\), \\(B(4,2)\\) and \\(C(1,5)\\).', marks: 7, modelAnswer: 'Form: \\(x^2+y^2+Dx+Ey+F=0\\). \\(A(1,1)\\): \\(2+D+E+F=0\\) ...(1). \\(B(4,2)\\): \\(20+4D+2E+F=0\\) ...(2). \\(C(1,5)\\): \\(26+D+5E+F=0\\) ...(3). (2)−(1): \\(18+3D+E=0\\) ...(4). (3)−(1): \\(24+4E=0\\), \\(E=-6\\). From (4): \\(18+3D-6=0\\), \\(D=-4\\). From (1): \\(F=-2+4+6=8\\)... \\(2+(-4)+(-6)+F=0\\), \\(F=8\\). Equation: \\(x^2+y^2-4x-6y+8=0\\). \\((x-2)^2+(y-3)^2=5\\).' },
    ],
  },

  '1.4': {
    green: [
    { q: 'Find the sum of the first 20 terms of an arithmetic sequence with first term 3 and common difference 5.', marks: 3, marks_scheme: '1 mark: S_n = n/2(2a + (n-1)d). 1 mark: substitute a = 3, d = 5, n = 20. 1 mark: S_20 = 10(6 + 95) = 1010.' },
    { q: 'An arithmetic sequence has first term 7 and common difference 4. Find the 20th term.', marks: 3, marks_scheme: '1 mark: uₙ = a + (n − 1)d. 1 mark: u₂₀ = 7 + 19 × 4. 1 mark: = 83.' },
      { q: 'A geometric series has first term 3 and common ratio \\(\\frac{1}{2}\\). Find the sum to infinity.', marks: 2, modelAnswer: '\\(S_\\infty = \\frac{a}{1-r} = \\frac{3}{1-\\frac{1}{2}} = 6\\)' },
      { q: 'A geometric sequence has first term 4 and common ratio 3. Find the 6th term.', marks: 2, modelAnswer: '\\(u_6 = 4 \\times 3^5 = 972\\)' },
    ],
    amber: [
    { q: 'A sequence is defined by u(n+1) = uₙ + 4 with u₁ = 2. Describe the sequence and find uₙ.', marks: 3, marks_scheme: '1 mark: Each term increases by 4, so it is arithmetic. 1 mark: a = 2 and d = 4. 1 mark: uₙ = 4n − 2.' },
    { q: 'Use a binomial expansion to estimate 1.02⁶ to 4 decimal places.', marks: 4, marks_scheme: '1 mark: Write as (1 + 0.02)⁶. 1 mark: ≈ 1 + 6(0.02) + 15(0.02)² + 20(0.02)³. 1 mark: = 1 + 0.12 + 0.006 + 0.00016. 1 mark: ≈ 1.1262.' },
      { q: 'Find the first four terms of the expansion of \\((1-2x)^{-2}\\). State the range of validity.', marks: 5, modelAnswer: '\\(1 + 4x + 12x^2 + 32x^3 + \\cdots\\)  Valid for \\(|x|<\\frac{1}{2}\\).' },
      { q: 'A GP has first term 8 and \\(S_\\infty = 24\\). Find \\(r\\) and \\(S_4\\).', marks: 5, modelAnswer: '\\(r = \\frac{2}{3}\\). \\(S_4 = \\frac{520}{27}\\).' },
    ],
    red: [
    { q: 'Prove that the sum of an arithmetic series is (n/2)(2a + (n − 1)d).', marks: 4, marks_scheme: '1 mark: Write S forwards and backwards. 1 mark: Add the two, pairing terms. 1 mark: Each of the n pairs totals 2a + (n − 1)d. 1 mark: So 2S = n[2a + (n − 1)d], giving the result.' },
      { q: 'Expand \\((1-2x)^{1/2}\\) to the term in \\(x^3\\). By substituting \\(x=0.01\\), find \\(\\sqrt{0.98}\\) to 6 significant figures.', marks: 7, modelAnswer: '\\(1 - x - \\frac{x^2}{2} - \\frac{x^3}{2} - \\cdots\\)\n\nAt \\(x=0.01\\): \\(1-0.01-0.00005-0.0000005 = 0.9899495\\), so \\(\\sqrt{0.98} \\approx 0.989949\\) to 6 s.f.' },
    ],
  },

  '1.5': {
    green: [
    { q: 'Solve sin(x) = √3/2 for 0 ≤ x < 2π.', marks: 3, marks_scheme: '1 mark: principal value x = π/3. 1 mark: symmetric second solution x = π − π/3 = 2π/3. 1 mark: confirm no other solutions in range.' },
    { q: 'Convert 135° to radians, giving an exact answer.', marks: 2, marks_scheme: '1 mark: Multiply by π/180. 1 mark: 135π/180 = 3π/4.' },
      { q: 'A sector has radius 8 cm and angle \\(\\frac{\\pi}{3}\\) rad. Find the arc length.', marks: 2, modelAnswer: '\\(l = r\\theta = 8 \\times \\frac{\\pi}{3} = \\frac{8\\pi}{3}\\) cm' },
      { q: 'Find the exact value of \\(\\cos 15°\\) using the subtraction formula.', marks: 3, modelAnswer: '\\(\\cos 15°=\\cos(45°-30°)=\\cos 45°\\cos 30°+\\sin 45°\\sin 30°=\\frac{\\sqrt{6}+\\sqrt{2}}{4}\\).' },
    ],
    amber: [
    { q: 'Solve 2cos²x − cos x − 1 = 0 for 0° ≤ x ≤ 360°.', marks: 4, marks_scheme: '1 mark: Factorise: (2cos x + 1)(cos x − 1) = 0. 1 mark: cos x = −1/2 gives x = 120° or 240°. 1 mark: cos x = 1 gives x = 0° or 360°. 1 mark: All four values stated.' },
    { q: 'State the maximum and minimum values of 7sin x + 24cos x, and the value of x giving the maximum.', marks: 4, marks_scheme: '1 mark: R = √(49 + 576) = 25. 1 mark: Maximum 25 and minimum −25. 1 mark: Maximum when sin(x + α) = 1 with tan α = 24/7. 1 mark: α = 73.7°, so x = 16.3°.' },
      { q: 'Prove that \\(\\dfrac{\\sin 2\\theta}{1+\\cos 2\\theta} \\equiv \\tan\\theta\\).', marks: 4, modelAnswer: 'LHS\\(= \\frac{2\\sin\\theta\\cos\\theta}{1+(2\\cos^2\\theta-1)} = \\frac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta\\). \\(\\square\\)' },
      { q: 'Solve \\(3\\cos\\theta + 4\\sin\\theta = 3\\) for \\(0 \\leq \\theta \\leq 360°\\) (1 d.p.).', marks: 5, modelAnswer: '\\(R=5\\), \\(\\tan\\alpha=\\frac{4}{3}\\), \\(\\alpha=53.13°\\). \\(5\\cos(\\theta-53.13°)=3\\). \\(\\theta-53.13°=\\pm 53.13°\\). \\(\\theta=0°, 106.3°\\) (and \\(360°\\)).' },
    ],
    red: [
    { q: 'Prove that (1 − cos 2θ)/sin 2θ = tan θ.', marks: 4, marks_scheme: '1 mark: Use 1 − cos 2θ = 2sin²θ. 1 mark: Use sin 2θ = 2 sin θ cos θ. 1 mark: The ratio is 2sin²θ/(2 sin θ cos θ). 1 mark: = sin θ/cos θ = tan θ.' },
      { q: 'Solve \\(\\sqrt{3}\\cos 2\\theta + \\sin 2\\theta = 1\\) for \\(0 \\leq \\theta \\leq \\pi\\).', marks: 7, modelAnswer: 'Write as \\(2\\cos(2\\theta-\\frac{\\pi}{6})=1\\). \\(\\cos(2\\theta-\\frac{\\pi}{6})=\\frac{1}{2}\\). \\(2\\theta-\\frac{\\pi}{6}=\\frac{\\pi}{3},\\frac{5\\pi}{3}\\). \\(\\theta=\\frac{\\pi}{4}, \\frac{11\\pi}{12}\\).' },
    ],
  },

  '1.6': {
    green: [
    { q: 'Solve 2^(x+1) = 32.', marks: 2, marks_scheme: '1 mark: 32 = 2⁵ so x + 1 = 5. 1 mark: x = 4.' },
    { q: 'Sketch y = 2ˣ, stating the y-intercept and the equation of the asymptote.', marks: 3, marks_scheme: '1 mark: Increasing curve, always positive. 1 mark: Passes through (0, 1). 1 mark: Horizontal asymptote y = 0.' },
      { q: 'Simplify \\(\\log_a x^3 - \\log_a x\\).', marks: 2, modelAnswer: '\\(\\log_a x^3 - \\log_a x = \\log_a x^2 = 2\\log_a x\\).' },
      { q: 'Solve \\(3^x = 20\\), giving your answer to 3 s.f.', marks: 3, modelAnswer: '\\(x=\\frac{\\ln20}{\\ln3}=\\frac{\\log20}{\\log3}\\approx2.73\\).' },
    ],
    amber: [
    { q: 'Differentiate y = ln(5x).', marks: 3, marks_scheme: '1 mark: Write as ln 5 + ln x. 1 mark: The derivative of ln 5 is 0. 1 mark: dy/dx = 1/x.' },
    { q: 'The value of a car is V = 18000 × 0.85^t. Find its value after 5 years.', marks: 3, marks_scheme: '1 mark: V = 18000 × 0.85⁵. 1 mark: 0.85⁵ = 0.4437. 1 mark: V ≈ £7987.' },
      { q: 'Solve \\(2\\ln x - \\ln(x-1) = \\ln 4\\).', marks: 5, modelAnswer: '\\(\\ln\\frac{x^2}{x-1}=\\ln4\\). \\(x^2=4x-4\\). \\(x^2-4x+4=0\\). \\((x-2)^2=0\\). \\(x=2\\). Check: \\(x-1=1>0\\checkmark\\).' },
      { q: 'A quantity decays as \\(Q=Q_0 e^{-0.3t}\\). Find the time for \\(Q\\) to halve.', marks: 4, modelAnswer: '\\(\\frac{1}{2}=e^{-0.3t}\\). \\(\\ln\\frac{1}{2}=-0.3t\\). \\(t=\\frac{\\ln2}{0.3}\\approx2.31\\).' },
    ],
    red: [
    { q: 'Data fits y = ab^x. A graph of log y against x gives gradient 0.3 and intercept 1.2. Find a and b.', marks: 4, marks_scheme: '1 mark: The intercept is log a = 1.2. 1 mark: a = 10^1.2 = 15.8. 1 mark: The gradient is log b = 0.3. 1 mark: b = 10^0.3 = 2.00.' },
      { q: 'Solve \\(e^{2x}-3e^x-4=0\\). Hence solve \\(e^{2y}-3e^y-4=0\\) where \\(y=\\ln t\\).', marks: 7, modelAnswer: 'Let \\(u=e^x\\): \\(u^2-3u-4=0\\). \\((u-4)(u+1)=0\\). \\(u=4\\) (reject \\(u=-1\\)). \\(x=\\ln4\\). For \\(y=\\ln t\\): \\(e^y=t\\). Equation becomes \\(t^2-3t-4=0\\), \\((t-4)(t+1)=0\\), \\(t=4\\) (reject negative). So \\(\\ln t = \\ln 4\\), \\(t=4\\).' },
    ],
  },

  '1.7': {
    green: [
    { q: 'Find dy/dx if y = 3x³ − 4x² + 5x − 7.', marks: 2, marks_scheme: '1 mark: apply power rule termwise. 1 mark: dy/dx = 9x² − 8x + 5.' },
    { q: 'Differentiate y = 4x³ − 2x² + 7x − 1.', marks: 3, marks_scheme: '1 mark: Differentiate term by term. 1 mark: 4x³ gives 12x² and −2x² gives −4x. 1 mark: dy/dx = 12x² − 4x + 7.' },
      { q: 'Differentiate \\(y = x^2 e^x\\) using the product rule.', marks: 3, modelAnswer: '\\(\\frac{dy}{dx}=2xe^x+x^2e^x=xe^x(2+x)\\).' },
      { q: 'Find the equation of the tangent to \\(y=x^2+3x\\) at \\(x=1\\).', marks: 4, modelAnswer: '\\(y(1)=1+3=4\\). \\(\\frac{dy}{dx}=2x+3\\). At \\(x=1\\): gradient \\(=5\\). Tangent: \\(y-4=5(x-1)\\), i.e. \\(y=5x-1\\).' },
    ],
    amber: [
    { q: 'Find the point of inflection of y = x³ − 3x² + 2x.', marks: 4, marks_scheme: '1 mark: dy/dx = 3x² − 6x + 2. 1 mark: d²y/dx² = 6x − 6. 1 mark: Set to zero: x = 1. 1 mark: y = 0, so the inflection is at (1, 0).' },
    { q: 'Find dy/dx for the implicit relation x² + y² = 25.', marks: 3, marks_scheme: '1 mark: Differentiate both sides with respect to x. 1 mark: 2x + 2y(dy/dx) = 0. 1 mark: dy/dx = −x/y.' },
      { q: 'A spherical balloon is inflated so that its volume increases at \\(10\\) cm\\(^3\\)s\\(^{-1}\\). Find the rate of increase of radius when \\(r=5\\) cm.', marks: 4, modelAnswer: '\\(V=\\frac{4}{3}\\pi r^3\\), \\(\\frac{dV}{dr}=4\\pi r^2\\). \\(\\frac{dr}{dt}=\\frac{dV/dt}{dV/dr}=\\frac{10}{4\\pi(25)}=\\frac{1}{10\\pi}\\) cm/s.' },
      { q: 'Find the stationary points of \\(y=x^3-3x^2-9x+2\\) and classify them.', marks: 6, modelAnswer: '\\(\\frac{dy}{dx}=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1)=0\\). \\(x=3\\) or \\(x=-1\\). \\(\\frac{d^2y}{dx^2}=6x-6\\). At \\(x=3\\): \\(12>0\\) — min. At \\(x=-1\\): \\(-12<0\\) — max. Points: \\((3,-25)\\) min, \\((-1,7)\\) max.' },
    ],
    red: [
    { q: 'Find dy/dx for x² + xy + y² = 7.', marks: 4, marks_scheme: '1 mark: Differentiate: 2x + [y + x(dy/dx)] + 2y(dy/dx) = 0. 1 mark: Group the dy/dx terms. 1 mark: (x + 2y)(dy/dx) = −2x − y. 1 mark: dy/dx = −(2x + y)/(x + 2y).' },
      { q: 'A closed box has a square base of side \\(x\\) and height \\(h\\). Total surface area \\(=150\\) cm². Show that \\(V=\\frac{x(150-2x^2)}{4}\\) and find the maximum volume.', marks: 8, modelAnswer: 'SA: \\(2x^2+4xh=150\\). \\(h=\\frac{150-2x^2}{4x}\\). \\(V=x^2h=x^2\\cdot\\frac{150-2x^2}{4x}=\\frac{x(150-2x^2)}{4}\\). \\(\\frac{dV}{dx}=\\frac{150-6x^2}{4}=0\\). \\(x^2=25\\). \\(x=5\\). \\(V_{\\max}=\\frac{5(150-50)}{4}=\\frac{500}{4}=125\\) cm³.' },
    ],
  },

  '1.8': {
    green: [
    { q: 'Evaluate ∫_1^3 (2x + 1) dx.', marks: 3, marks_scheme: '1 mark: antiderivative x² + x. 1 mark: apply limits. 1 mark: [9 + 3] − [1 + 1] = 10.' },
    { q: 'Find ∫(3x² + 4x − 5) dx.', marks: 3, marks_scheme: '1 mark: Raise each power by one and divide. 1 mark: 3x² gives x³ and 4x gives 2x². 1 mark: = x³ + 2x² − 5x + c.' },
      { q: 'Use integration by parts to find \\(\\int xe^x\\,dx\\).', marks: 3, modelAnswer: '\\(u=x\\), \\(dv=e^x\\,dx\\). \\(\\int xe^x\\,dx=xe^x-\\int e^x\\,dx=xe^x-e^x+c=e^x(x-1)+c\\).' },
      { q: 'Find \\(\\displaystyle\\int \\frac{1}{x^2}\\,dx\\).', marks: 2, modelAnswer: '\\(\\int x^{-2}\\,dx=-x^{-1}+c=-\\frac{1}{x}+c\\).' },
    ],
    amber: [
    { q: 'Find the area between the curve y = x² and the line y = x.', marks: 4, marks_scheme: '1 mark: They meet where x² = x, so x = 0 and x = 1. 1 mark: Area = ∫ from 0 to 1 of (x − x²) dx. 1 mark: = [x²/2 − x³/3] = 1/2 − 1/3. 1 mark: = 1/6.' },
    { q: 'Evaluate ∫ from 0 to π/2 of cos x dx.', marks: 3, marks_scheme: '1 mark: Integral is sin x. 1 mark: = sin(π/2) − sin 0. 1 mark: = 1.' },
      { q: 'Solve the separable DE \\(\\frac{dy}{dx}=xy\\) with \\(y(0)=1\\).', marks: 5, modelAnswer: '\\(\\frac{dy}{y}=x\\,dx\\). \\(\\ln|y|=\\frac{x^2}{2}+c\\). At \\(x=0\\), \\(y=1\\): \\(c=0\\). \\(y=e^{x^2/2}\\).' },
      { q: 'Use the substitution \\(u=\\sin x\\) to evaluate \\(\\int_0^{\\pi/2}\\sin^3 x\\cos x\\,dx\\).', marks: 5, modelAnswer: '\\(du=\\cos x\\,dx\\). \\(\\int_0^1 u^3\\,du=\\left[\\frac{u^4}{4}\\right]_0^1=\\frac{1}{4}\\).' },
    ],
    red: [
    { q: 'Use the substitution u = 3x − 1 to evaluate ∫ from 1 to 2 of (3x − 1)⁵ dx.', marks: 4, marks_scheme: '1 mark: du = 3 dx, so dx = du/3. 1 mark: Limits become u = 2 and u = 5. 1 mark: (1/3)[u⁶/6] from 2 to 5. 1 mark: = (15625 − 64)/18 = 15561/18 = 1729/2 = 864.5.' },
      { q: 'Find the area enclosed between \\(y=x^2-2x\\) and \\(y=3x-x^2\\).', marks: 7, modelAnswer: 'Intersect: \\(x^2-2x=3x-x^2\\), \\(2x^2-5x=0\\), \\(x(2x-5)=0\\), \\(x=0\\) or \\(x=\\frac{5}{2}\\). Area \\(=\\int_0^{5/2}(3x-x^2-x^2+2x)dx=\\int_0^{5/2}(5x-2x^2)dx=[\\frac{5x^2}{2}-\\frac{2x^3}{3}]_0^{5/2}=\\frac{5\\times25/4}{2}-\\frac{2\\times125/8}{3}=\\frac{125}{8}-\\frac{125}{12}=\\frac{375-250}{24}=\\frac{125}{24}\\).' },
    ],
  },

  '1.9': {
    green: [
    { q: 'Using Newton-Raphson, find one iteration from x₀ = 2 for f(x) = x³ − 5.', marks: 3, marks_scheme: '1 mark: f(2) = 3 and f\'(2) = 12. 1 mark: x₁ = 2 − 3/12. 1 mark: x₁ = 1.75.' },
    { q: 'Show that f(x) = x³ − x − 1 has a root between x = 1 and x = 2.', marks: 3, marks_scheme: '1 mark: f(1) = 1 − 1 − 1 = −1. 1 mark: f(2) = 8 − 2 − 1 = 5. 1 mark: There is a sign change and f is continuous, so a root lies between them.' },
      { q: 'Apply Newton-Raphson once to \\(f(x)=x^2-7\\) starting at \\(x_0=3\\).', marks: 3, modelAnswer: '\\(f\'(x)=2x\\). \\(x_1=3-\\frac{9-7}{6}=3-\\frac{1}{3}=\\frac{8}{3}\\approx 2.667\\).' },
      { q: 'Perform 3 iterations of the fixed-point iteration \\(x_{n+1}=\\sqrt[3]{2x_n+5}\\) starting from \\(x_0=2\\).', marks: 3, modelAnswer: '\\(x_1=\\sqrt[3]{9}\\approx 2.080\\). \\(x_2=\\sqrt[3]{9.160}\\approx 2.088\\). \\(x_3=\\sqrt[3]{9.176}\\approx 2.089\\).' },
    ],
    amber: [
    { q: 'Use Newton-Raphson once on f(x) = x³ − x − 1 with x_0 = 1.5.', marks: 4, marks_scheme: '1 mark: f(1.5) = 0.875 and f\'(x) = 3x² − 1. 1 mark: f\'(1.5) = 5.75. 1 mark: x_1 = 1.5 − 0.875/5.75. 1 mark: x_1 = 1.3478 to 4 d.p.' },
    { q: 'Use the trapezium rule with 4 strips to estimate ∫ from 1 to 3 of 1/x dx.', marks: 4, marks_scheme: '1 mark: h = 0.5 with ordinates 1, 0.6667, 0.5, 0.4 and 0.3333. 1 mark: (h/2)[first + last + 2(middle)]. 1 mark: = 0.25[1.3333 + 2(1.5667)]. 1 mark: = 1.1167 to 4 d.p.' },
      { q: 'Use Newton-Raphson to find the root of \\(f(x)=x^3+2x-7\\) to 3 d.p., starting from \\(x_0=1.5\\).', marks: 5, modelAnswer: '\\(f\'(x)=3x^2+2\\). \\(x_1=1.5-\\frac{1.375+3-7}{6.75+2}=1.5-\\frac{-2.625}{8.75}=1.5+0.300=1.800\\). \\(x_2=1.8-\\frac{5.832+3.6-7}{9.72+2}=1.8-\\frac{2.432}{11.72}=1.8-0.208=1.592\\). Continue: \\(x_3\\approx 1.570\\). \\(x_4\\approx 1.569\\).' },
      { q: 'Show that the iteration \\(x_{n+1}=\\sqrt[3]{2-x_n}\\) converges to a root of \\(x^3+x-2=0\\) near \\(x=1\\). Perform 4 iterations from \\(x_0=0.8\\).', marks: 5, modelAnswer: 'Rearrange: \\(x^3=2-x\\), so \\(x=\\sqrt[3]{2-x}\\). The root is \\(x=1\\) (since \\(1+1-2=0\\)).\n\nConvergence: \\(g(x)=(2-x)^{1/3}\\), \\(g\'(x)=-\\frac{1}{3}(2-x)^{-2/3}\\), so \\(|g\'(1)|=\\frac{1}{3}<1\\) — the iteration converges.\n\n\\(x_1=\\sqrt[3]{1.2}=1.0627\\), \\(x_2=\\sqrt[3]{0.9373}=0.9787\\), \\(x_3=\\sqrt[3]{1.0213}=1.0071\\), \\(x_4=\\sqrt[3]{0.9929}=0.9976\\). The values oscillate about, and close in on, \\(x=1\\).' },
    ],
    red: [
    { q: 'For x_(n+1) = (x_n² + 3)/4, decide which fixed point attracts nearby iterates.', marks: 4, marks_scheme: '1 mark: g\'(x) = x/2. 1 mark: At x = 1, |g\'| = 0.5 which is less than 1. 1 mark: At x = 3, |g\'| = 1.5 which is greater than 1. 1 mark: So x = 1 attracts and x = 3 repels.' },
      { q: 'Find the root of \\(f(x)=e^x-2\\cos x=0\\) to 4 d.p. using Newton-Raphson.', marks: 7, modelAnswer: '\\(f(0)=1-2=-1<0\\). \\(f(1)=e-2\\cos 1\\approx 2.718-1.080=1.638>0\\). Root in \\((0,1)\\).\n\\(f\'(x)=e^x+2\\sin x\\). \\(x_0=0.5\\): \\(f(0.5)=e^{0.5}-2\\cos(0.5)\\approx 1.649-1.755=-0.106\\). \\(f\'(0.5)=1.649+0.959=2.608\\). \\(x_1=0.5+0.041=0.541\\). Continue: \\(x\\approx 0.5418\\).' },
    ],
  },

  '1.10': {
    green: [
    { q: 'Find the magnitude of the vector a = 2i − 3j + 6k.', marks: 2, marks_scheme: '1 mark: |a|² = 4 + 9 + 36. 1 mark: |a| = 7.' },
    { q: 'Given a = 3i + 4j, find |a|.', marks: 3, marks_scheme: '1 mark: Use |a| = √(x² + y²). 1 mark: = √(9 + 16) = √25. 1 mark: = 5.' },
      { q: 'Find the unit vector in the direction of \\(\\mathbf{a} = 2\\mathbf{i}+1\\mathbf{j}-2\\mathbf{k}\\).', marks: 2, modelAnswer: '\\(|\\mathbf{a}|=3\\). Unit vector: \\(\\frac{1}{3}(2\\mathbf{i}+\\mathbf{j}-2\\mathbf{k})\\).' },
      { q: 'Points \\(A = (1,2,3)\\) and \\(B = (4,-1,7)\\). Find \\(\\vec{AB}\\).', marks: 2, modelAnswer: '\\(\\vec{AB}=\\mathbf{b}-\\mathbf{a}=(3,-3,4)\\).' },
    ],
    amber: [
    { q: 'Points P(2, −1, 3) and Q(5, 3, 3) are given. Find PQ and |PQ|.', marks: 4, marks_scheme: '1 mark: PQ = (3, 4, 0). 1 mark: |PQ| = √(9 + 16 + 0). 1 mark: = √25. 1 mark: = 5.' },
    { q: 'OACB is a parallelogram with OA = a and OB = b. Express OC and AB in terms of a and b.', marks: 3, marks_scheme: '1 mark: OC = OA + AC = a + b. 1 mark: AB = OB − OA. 1 mark: AB = b − a.' },
      { q: 'The point \\(P\\) divides \\(AB\\) in ratio \\(2:1\\). \\(A\\) has position vector \\(\\mathbf{i}+3\\mathbf{j}\\) and \\(B\\) has position vector \\(7\\mathbf{i}\\). Find the position vector of \\(P\\).', marks: 4, modelAnswer: '\\(\\overrightarrow{OP}=\\overrightarrow{OA}+\\frac{2}{3}\\overrightarrow{AB}\\). \\(\\overrightarrow{AB}=6\\mathbf{i}-3\\mathbf{j}\\). \\(\\overrightarrow{OP}=\\mathbf{i}+3\\mathbf{j}+4\\mathbf{i}-2\\mathbf{j}=5\\mathbf{i}+\\mathbf{j}\\).' },
      { q: 'The vectors \\(\\mathbf{a}=\\begin{pmatrix}t\\\\6\\end{pmatrix}\\) and \\(\\mathbf{b}=\\begin{pmatrix}2\\\\t+1\\end{pmatrix}\\) are parallel. Find the possible values of \\(t\\).', marks: 4, modelAnswer: 'Parallel vectors are multiples of each other, so the ratios of their components are equal: \\(\\frac{t}{2}=\\frac{6}{t+1}\\). Then \\(t(t+1)=12\\), so \\(t^2+t-12=0\\) and \\((t+4)(t-3)=0\\). So \\(t=3\\) or \\(t=-4\\). Check: \\(t=3\\) gives \\(\\begin{pmatrix}3\\\\6\\end{pmatrix}\\) and \\(\\begin{pmatrix}2\\\\4\\end{pmatrix}\\), which are parallel.' },
    ],
    red: [
      { q: 'In the diagram, \\(OABC\\) is a parallelogram. \\(\\overrightarrow{OA}=\\mathbf{a}\\), \\(\\overrightarrow{OC}=\\mathbf{c}\\). \\(M\\) is the midpoint of \\(BC\\) and \\(N\\) divides \\(OB\\) in ratio \\(2:1\\). Show that \\(A\\), \\(N\\), \\(M\\) are collinear.', marks: 8, modelAnswer: '\\(\\overrightarrow{OB}=\\mathbf{a}+\\mathbf{c}\\). \\(N\\) divides \\(OB\\) in \\(2:1\\): \\(\\overrightarrow{ON}=\\frac{2}{3}(\\mathbf{a}+\\mathbf{c})\\). \\(M\\) midpoint of \\(BC\\): \\(B=\\mathbf{a}+\\mathbf{c}\\), \\(C=\\mathbf{c}\\), so \\(M=\\frac{\\mathbf{a}+2\\mathbf{c}}{2}\\). \\(\\overrightarrow{AN}=\\overrightarrow{ON}-\\mathbf{a}=\\frac{2\\mathbf{a}+2\\mathbf{c}-3\\mathbf{a}}{3}=\\frac{-\\mathbf{a}+2\\mathbf{c}}{3}\\). \\(\\overrightarrow{AM}=\\frac{\\mathbf{a}+2\\mathbf{c}}{2}-\\mathbf{a}=\\frac{-\\mathbf{a}+2\\mathbf{c}}{2}\\). \\(\\overrightarrow{AM}=\\frac{3}{2}\\overrightarrow{AN}\\). Parallel + share point \\(A\\) → collinear. \\(\\square\\)', diagram: 'true' },
      { q: '\\(A(1,2,2)\\), \\(B(3,3,4)\\) and \\(C(2,4,0)\\). (a) Show that triangle \\(ABC\\) is isosceles and right-angled. (b) Find its exact area. (c) \\(ABDC\\) is a square. Find the coordinates of \\(D\\).', marks: 7, modelAnswer: '(a) \\(\\overrightarrow{AB}=(2,1,2)\\), so \\(AB=3\\). \\(\\overrightarrow{AC}=(1,2,-2)\\), so \\(AC=3\\). \\(\\overrightarrow{BC}=(-1,1,-4)\\), so \\(BC=\\sqrt{18}\\). \\(AB=AC\\), so it is isosceles, and \\(AB^2+AC^2=9+9=18=BC^2\\), so the angle at \\(A\\) is a right angle by the converse of Pythagoras. (b) Area \\(=\\frac12\\times3\\times3=\\frac92\\). (c) \\(\\overrightarrow{BD}=\\overrightarrow{AC}\\), so \\(D=(3+1,\\,3+2,\\,4-2)=(4,5,2)\\).' },
    ],
  },

  '2.1': {
    green: [
    { q: 'For X ~ B(10, 0.4), calculate P(X = 3).', marks: 3, marks_scheme: '1 mark: use binomial formula. 1 mark: 10C3 · 0.4³ · 0.6⁷. 1 mark: ≈ 0.2150.' },
    { q: 'Explain what is meant by a census and by a sample.', marks: 2, marks_scheme: '1 mark: A census collects data from every member of the population. 1 mark: A sample collects data from only part of the population.' },
      { q: 'A data set has \\(\\sum x = 180\\) and \\(n = 12\\). Calculate the mean.', marks: 2, modelAnswer: '\\(\\bar{x} = \\frac{\\sum x}{n} = \\frac{180}{12} = 15\\).' },
      { q: 'Events A and B: \\(P(A)=0.4\\), \\(P(B)=0.3\\), \\(P(A\\cup B)=0.6\\). Find \\(P(A\\cap B)\\).', marks: 2, modelAnswer: 'Addition rule: \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\). So \\(0.6=0.7-P(A\\cap B)\\), giving \\(P(A\\cap B)=0.1\\).' },
    ],
    amber: [
    { q: 'For a data set with Q1 = 12 and Q3 = 20, determine whether 34 is an outlier.', marks: 4, marks_scheme: '1 mark: IQR = 8. 1 mark: Upper fence = 20 + 1.5 × 8. 1 mark: = 32. 1 mark: 34 exceeds 32, so it is an outlier.' },
    { q: 'Explain why correlation does not imply causation, with an example.', marks: 3, marks_scheme: '1 mark: Two variables may both be influenced by a third factor. 1 mark: For example ice cream sales and drowning incidents both rise in summer. 1 mark: The link is temperature, not a causal connection between them.' },
      { q: '\\(X\\sim N(\\mu, 49)\\). Given \\(P(X<30)=0.1587\\), find \\(\\mu\\).', marks: 4, modelAnswer: '\\(\\sigma=7\\). \\(P(X<30)=0.1587=P(Z<-1)\\). So \\(Z=-1\\) corresponds to \\(x=30\\).\n\\(\\frac{30-\\mu}{7}=-1 \\Rightarrow 30-\\mu=-7 \\Rightarrow \\mu=37\\).' },
      { q: 'Box: 5 red and 3 blue counters. Two drawn without replacement. (a) Draw tree diagram. (b) Find \\(P(\\text{both same colour})\\). (c) Find \\(P(\\text{first red}|\\text{different colours})\\).', marks: 6, modelAnswer: '(a) First R:5/8, B:3/8. Given R: R:4/7,B:3/7. Given B: R:5/7,B:2/7.\n(b) P(RR)=20/56, P(BB)=6/56. P(same)=26/56=13/28.\n(c) P(diff)=15/28. P(first R ∩ diff)=P(RB)=15/56. P(first R|diff)=15/56÷15/28=1/2.', diagram: 'true' },
    ],
    red: [
    { q: 'A coin is tossed 20 times giving 15 heads. Test at the 5% level whether it is biased towards heads.', marks: 4, marks_scheme: '1 mark: H0: p = 0.5 and H1: p > 0.5. 1 mark: Assuming H0, X ~ B(20, 0.5). 1 mark: P(X ≥ 15) = 0.0207, which is less than 0.05. 1 mark: Reject H0: there is evidence the coin is biased towards heads.' },
      { q: 'Find the two-tailed critical region for \\(H_0:p=0.3\\), \\(H_1:p\\neq0.3\\) at the 5% significance level with \\(X\\sim B(25,0.3)\\). State the actual significance level.', marks: 7, modelAnswer: 'Two-tailed: 2.5% in each tail under B(25,0.3).\n\nLower tail: largest c₁ with P(X≤c₁)≤0.025.\nP(X≤3)=0.0332>0.025; P(X≤2)=0.0090≤0.025. Lower critical: X≤2.\n\nUpper tail: smallest c₂ with P(X≥c₂)≤0.025, i.e. P(X≤c₂−1)≥0.975.\nP(X≤11)=0.9558<0.975; P(X≤12)=0.9825≥0.975. Upper critical: X≥13.\n\nCritical region: X≤2 or X≥13.\n\nActual significance level = P(X≤2)+P(X≥13) = 0.0090+(1−0.9825) = 0.0090+0.0175 = 0.0265 = 2.65%.' },
    ],
  },

  '2.2': {
    green: [
    { q: 'A particle starts from rest and accelerates at 2 m/s² for 5 s. Find its velocity and displacement.', marks: 4, marks_scheme: '1 mark: v = u + at. 1 mark: v = 10 m/s. 1 mark: s = ut + ½at². 1 mark: s = 25 m.' },
    { q: 'A ball is dropped from rest and falls for 3 seconds. Find its speed on landing, taking g = 9.8 m/s².', marks: 3, marks_scheme: '1 mark: v = u + at with u = 0 and a = 9.8. 1 mark: v = 9.8 × 3. 1 mark: v = 29.4 m/s.' },
      { q: 'A uniform beam AB of length 4 m and weight 60 N is supported at its midpoint. A load of 40 N is placed at A. Find the additional load \\(F\\) needed at B for equilibrium.', marks: 3, modelAnswer: 'Taking moments about the midpoint (support): Anticlockwise = clockwise. \\(40 \\times 2 = F \\times 2\\). So \\(F = 40\\) N.', diagram: 'true' },
      { q: 'A ball is thrown horizontally from the top of a cliff 45 m high with speed 20 m/s. Find the time of flight. (\\(g = 9.8\\) m/s²)', marks: 3, modelAnswer: 'Vertical motion from rest: \\(s = \\frac{1}{2}g t^2\\). \\(45 = \\frac{1}{2}(9.8)t^2\\). \\(t^2 = \\dfrac{90}{9.8} = \\dfrac{450}{49}\\). \\(t = \\dfrac{\\sqrt{450}}{7} = \\dfrac{15\\sqrt{2}}{7} \\approx 3.03\\) s.', diagram: 'true' },
    ],
    amber: [
    { q: 'A 5 kg mass hangs at rest on a light string. Find the tension, g = 9.8.', marks: 3, marks_scheme: '1 mark: The mass is in equilibrium so T = W. 1 mark: W = mg = 5 × 9.8. 1 mark: T = 49 N.' },
    { q: 'Two masses of 3 kg and 5 kg hang over a smooth pulley on a light string. Find the acceleration, g = 9.8.', marks: 4, marks_scheme: '1 mark: For the 5 kg mass: 5g − T = 5a. 1 mark: For the 3 kg mass: T − 3g = 3a. 1 mark: Adding: 2g = 8a. 1 mark: a = 2.45 m/s².' },
      { q: 'A particle of mass 5 kg slides down a rough inclined plane (angle \\(30°\\), \\(\\mu = 0.2\\)). Find the acceleration. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Normal reaction: \\(R = mg\\cos 30° = 5 \\times 9.8 \\times \\frac{\\sqrt{3}}{2} = 49 \\times \\frac{\\sqrt{3}}{2} \\approx 42.44\\) N. Friction (opposing motion, so acting up slope): \\(F = \\mu R = 0.2 \\times 42.44 = 8.49\\) N. Driving force down slope: \\(mg\\sin 30° = 49 \\times 0.5 = 24.5\\) N. Net force down slope: \\(24.5 - 8.49 = 16.01\\) N. Acceleration: \\(a = \\dfrac{16.01}{5} \\approx 3.20\\) m/s².', diagram: 'true' },
      { q: 'A uniform beam AB of length 8 m and weight 200 N rests on supports at A and at C (4 m from A). A person of weight 700 N stands a distance \\(x\\) metres from A. Find the reactions at A and C as functions of \\(x\\) (where \\(0 \\leq x \\leq 4\\)).', marks: 5, modelAnswer: 'Taking moments about A: \\(R_C \\times 4 = 200 \\times 4 + 700x\\). So \\(R_C = \\dfrac{800 + 700x}{4} = 200 + 175x\\) N. Resolving: \\(R_A = 200 + 700 - R_C = 900 - (200+175x) = 700 - 175x\\) N.', diagram: 'true' },
    ],
    red: [
    { q: 'A 4 kg mass on a smooth table is connected over a pulley to a 2 kg hanging mass. Find the acceleration, g = 9.8.', marks: 4, marks_scheme: '1 mark: For the hanging mass: 2g − T = 2a. 1 mark: For the table mass: T = 4a. 1 mark: Adding: 2g = 6a. 1 mark: a = 3.27 m/s² to 3 s.f.' },
      { q: 'A 4 kg block rests on a rough horizontal surface (\\(\\mu = 0.25\\)) and is connected by a string over a pulley to a 6 kg hanging mass. Find the acceleration of the system and the tension in the string. (\\(g = 9.8\\) m/s²)', marks: 6, modelAnswer: 'Normal reaction on 4 kg block: \\(R = 4g = 39.2\\) N. Friction force: \\(F = \\mu R = 0.25 \\times 39.2 = 9.8\\) N. For 6 kg (down): \\(6g - T = 6a\\). For 4 kg (horizontal): \\(T - F = 4a\\), so \\(T - 9.8 = 4a\\). Adding: \\(6g - 9.8 = 10a\\), \\(58.8 - 9.8 = 10a\\), \\(a = \\dfrac{49}{10} = 4.9\\) m/s². \\(T = 9.8 + 4 \\times 4.9 = 9.8 + 19.6 = 29.4\\) N.', diagram: 'true' },
    ],
  },

};

if (typeof module !== 'undefined') { module.exports = MATHS_OCR_ALEVEL_WRITTEN; }
