/*
 * OCR B (MEI) A-Level Mathematics (H640) — Written (long-answer) Question Bank
 * Single A-Level entry: AS (H630) content is folded into the same topic ids.
 * Keyed by topic id. Each entry: { green: [{ q, marks, marks_scheme }], amber: [...], red: [...] }.
 * The diagnostic swaps one MCQ for a written question from a randomly chosen tier,
 * so every topic should carry at least one question in each tier.
 */

const MATHS_OCR_B_ALEVEL_WRITTEN = {

  '1.1': {
    green: [
      { q: 'Prove by deduction that the sum of any two consecutive integers is odd.', marks: 3, marks_scheme: '1 mark: let the integers be n and n + 1. 1 mark: sum = 2n + 1. 1 mark: 2n is even, so 2n + 1 is odd. Conclusion stated.' },
      { q: 'Disprove by counter-example the claim that \\(n^2+n+11\\) is prime for every positive integer \\(n\\).', marks: 3, modelAnswer: 'At \\(n=10\\): \\(10^2+10+11=121=11\\times11\\), which is not prime. One counter-example is enough, so the claim is false.' },
      { q: 'Prove by exhaustion that no square number ends in the digit 7.', marks: 3, modelAnswer: 'The last digit of \\(n^2\\) depends only on the last digit of \\(n\\), so there are ten cases. The last digits \\(0\\) to \\(9\\) give squares ending in \\(0,1,4,9,6,5,6,9,4,1\\). None is 7 and every case has been checked, so no square number ends in 7.' },
      { q: 'Find a counter-example to show that the statement “if \\(a>b\\) then \\(a^2>b^2\\)” is false for real numbers.', marks: 2, modelAnswer: 'Take \\(a=1\\) and \\(b=-3\\). Then \\(a>b\\), but \\(a^2=1\\) and \\(b^2=9\\), so \\(a^2<b^2\\). The statement is false.' },
    ],
    amber: [
      { q: 'Prove by contradiction that √2 is irrational.', marks: 5, marks_scheme: '1 mark: assume √2 = p/q with p, q integers and the fraction in lowest terms. 1 mark: 2q² = p², so p² is even and hence p is even. 1 mark: write p = 2k, giving q² = 2k², so q² is even and hence q is even. 1 mark: p and q are both even, contradicting "lowest terms". 1 mark: conclude √2 is irrational.' },
      { q: 'Prove that \\(n^3-n\\) is divisible by 6 for every integer \\(n\\geq2\\).', marks: 4, modelAnswer: '\\(n^3-n=(n-1)n(n+1)\\), the product of three consecutive integers. At least one of any two consecutive integers is even and exactly one of any three consecutive integers is a multiple of 3. The product is divisible by both 2 and 3, and so by 6.' },
      { q: 'Prove by contradiction that if \\(n^2\\) is odd then \\(n\\) is odd, where \\(n\\) is an integer.', marks: 4, modelAnswer: 'Assume \\(n^2\\) is odd but \\(n\\) is even. Then \\(n=2k\\) for some integer \\(k\\), so \\(n^2=4k^2=2(2k^2)\\), which is even. This contradicts \\(n^2\\) being odd, so \\(n\\) must be odd.' },
      { q: 'Prove that the sum of the squares of any two consecutive odd numbers is 2 more than a multiple of 8.', marks: 4, modelAnswer: 'Let the numbers be \\(2n-1\\) and \\(2n+1\\). The sum of squares is \\((4n^2-4n+1)+(4n^2+4n+1)=8n^2+2\\). Since \\(8n^2\\) is a multiple of 8, the sum is 2 more than a multiple of 8.' },
    ],
    red: [
      { q: 'Prove that there are infinitely many prime numbers.', marks: 6, marks_scheme: '1 mark: assume for contradiction there are finitely many primes p₁, p₂, …, p_n. 1 mark: define N = p₁p₂⋯p_n + 1. 1 mark: state that N leaves remainder 1 on division by each p_i. 1 mark: so no p_i divides N. 1 mark: therefore N is either prime itself or has a prime factor not in the list. 1 mark: either case contradicts the list being complete; conclude there are infinitely many primes.' },
      { q: 'Prove that \\(\\log_2 3\\) is irrational.', marks: 5, modelAnswer: 'Assume \\(\\log_2 3\\) is rational. It is positive because \\(3>1\\), so \\(\\log_2 3=\\frac{p}{q}\\) for positive integers \\(p\\) and \\(q\\). Then \\(2^{p/q}=3\\), so \\(2^p=3^q\\). The left side is even because \\(p\\geq1\\), but the right side is a product of odd numbers and so is odd. This is a contradiction, so \\(\\log_2 3\\) is irrational.' },
    ],
  },

  '1.2': {
    green: [
      { q: 'Solve the quadratic equation 2x² + 7x − 15 = 0 by factorising.', marks: 3, marks_scheme: '1 mark: factorise as (2x − 3)(x + 5). 1 mark: set each factor to zero. 1 mark: x = 3/2 or x = −5.' },
      { q: 'Solve \\(x^2 + 5x + 6 = 0\\) by factorising.', marks: 2, modelAnswer: '\\((x+2)(x+3)=0\\), so \\(x=-2\\) or \\(x=-3\\).' },
      { q: 'Factorise \\(x^2 + 7x + 12\\).', marks: 2, modelAnswer: 'Find two numbers that multiply to 12 and add to 7: 3 and 4. So \\((x+3)(x+4)\\).' },
      { q: 'Write \\(x^2 + 6x + 2\\) in completed square form.', marks: 2, modelAnswer: '\\((x+3)^2 - 9 + 2 = (x+3)^2 - 7\\).' },
    ],
    amber: [
      { q: 'Express 1/(3 + √5) with a rational denominator, giving your answer in simplest form.', marks: 3, marks_scheme: '1 mark: multiply numerator and denominator by the conjugate 3 − √5. 1 mark: denominator becomes 9 − 5 = 4. 1 mark: answer (3 − √5)/4.' },
      { q: 'Express \\(\\dfrac{3x^2 + x - 2}{x(x-1)(x+2)}\\) in partial fractions.', marks: 5, modelAnswer: '$$\\frac{3x^2+x-2}{x(x-1)(x+2)} = \\frac{A}{x} + \\frac{B}{x-1} + \\frac{C}{x+2}$$\n\nMultiply through: \\(3x^2+x-2 = A(x-1)(x+2)+Bx(x+2)+Cx(x-1)\\)\n\nLet \\(x=0\\): \\(-2 = A(-1)(2) = -2A \\Rightarrow A=1\\)\nLet \\(x=1\\): \\(2 = B(1)(3) = 3B \\Rightarrow B = \\tfrac{2}{3}\\)\nLet \\(x=-2\\): \\(8 = C(-2)(-3) = 6C \\Rightarrow C = \\tfrac{4}{3}\\)\n\n$$= \\frac{1}{x} + \\frac{2}{3(x-1)} + \\frac{4}{3(x+2)}$$' },
      { q: 'Find the values of \\(k\\) for which \\(x^2 + kx + 9 = 0\\) has two distinct real roots.', marks: 4, modelAnswer: '\\(\\Delta > 0\\): \\(k^2 - 36 > 0\\). \\(k^2>36\\). So \\(k>6\\) or \\(k<-6\\).' },
      { q: 'Rationalise the denominator of \\(\\dfrac{3}{\\sqrt{5}-2}\\).', marks: 4, modelAnswer: 'Multiply by \\(\\dfrac{\\sqrt{5}+2}{\\sqrt{5}+2}\\): \\(\\dfrac{3(\\sqrt{5}+2)}{5-4} = 3(\\sqrt{5}+2) = 3\\sqrt{5}+6\\).' },
    ],
    red: [
      { q: 'Find the set of values of k for which kx² + (k + 3)x + 4 = 0 has no real roots.', marks: 5, marks_scheme: '1 mark: state the condition discriminant < 0. 1 mark: form (k + 3)² − 16k < 0. 1 mark: expand to k² − 10k + 9 < 0. 1 mark: factorise as (k − 1)(k − 9) < 0. 1 mark: conclude 1 < k < 9.' },
      { q: 'Show that \\(\\dfrac{(\\sqrt{5}+\\sqrt{3})^2}{\\sqrt{5}-\\sqrt{3}} = a\\sqrt{5}+b\\sqrt{3}\\), finding the values of \\(a\\) and \\(b\\).', marks: 6, modelAnswer: 'Numerator: \\((\\sqrt{5}+\\sqrt{3})^2 = 5+2\\sqrt{15}+3 = 8+2\\sqrt{15}\\). Rationalise by multiplying top and bottom by \\(\\sqrt{5}+\\sqrt{3}\\): the denominator becomes \\((\\sqrt{5})^2-(\\sqrt{3})^2 = 2\\). Expand the numerator: \\(8\\sqrt{5}+8\\sqrt{3}+2\\sqrt{15}\\cdot\\sqrt{5}+2\\sqrt{15}\\cdot\\sqrt{3}\\), and \\(2\\sqrt{15}\\cdot\\sqrt{5}=2\\sqrt{75}=10\\sqrt{3}\\), \\(2\\sqrt{15}\\cdot\\sqrt{3}=2\\sqrt{45}=6\\sqrt{5}\\). Total numerator: \\((8+6)\\sqrt{5}+(8+10)\\sqrt{3} = 14\\sqrt{5}+18\\sqrt{3}\\). Divide by 2: \\(7\\sqrt{5}+9\\sqrt{3}\\), so \\(a=7\\) and \\(b=9\\).' },
    ],
  },

  '1.3': {
    green: [
      { q: 'The function f is defined by f(x) = 2x + 5. Find f⁻¹(x).', marks: 3, marks_scheme: '1 mark: write y = 2x + 5 and rearrange for x. 1 mark: x = (y − 5)/2. 1 mark: state f⁻¹(x) = (x − 5)/2.' },
      { q: 'Find the inverse of \\(f(x) = 3x - 5\\) and state its domain.', marks: 3, modelAnswer: 'Let \\(y = 3x-5\\). Rearrange for \\(x\\):\n\\(y+5=3x \\Rightarrow x=\\dfrac{y+5}{3}\\)\n\nSo \\(f^{-1}(x) = \\dfrac{x+5}{3}\\)\n\nThe domain of \\(f^{-1}\\) equals the range of \\(f\\). Since \\(f\\) is defined for all real \\(x\\), the range of \\(f\\) is \\(\\mathbb{R}\\).\nDomain of \\(f^{-1}\\): \\(x \\in \\mathbb{R}\\).' },
      { q: 'Given \\(f(x) = 2x + 1\\) and \\(g(x) = x^2 - 3\\), find \\(fg(x)\\) and \\(gf(x)\\).', marks: 3, modelAnswer: '\\(fg(x) = f(g(x)) = f(x^2-3) = 2(x^2-3)+1 = 2x^2 - 5\\)\n\n\\(gf(x) = g(f(x)) = g(2x+1) = (2x+1)^2 - 3 = 4x^2+4x+1-3 = 4x^2+4x-2\\)' },
      { q: 'Given \\(f(x) = x^2 + 1\\) for \\(x \\geq 0\\) and \\(g(x) = 2x - 3\\), find \\(gf(x)\\) and state its range.', marks: 3, modelAnswer: '\\(gf(x) = g(f(x)) = g(x^2+1) = 2(x^2+1)-3 = 2x^2-1\\)\n\nSince \\(x \\geq 0\\), the minimum of \\(x^2\\) is 0, so the minimum of \\(2x^2-1\\) is \\(-1\\).\nRange: \\(gf(x) \\geq -1\\).' },
    ],
    amber: [
      { q: 'Show that (x + 3) is a factor of f(x) = x³ + 2x² − 5x − 6, and hence factorise f(x) completely.', marks: 5, marks_scheme: '1 mark: apply the factor theorem by evaluating f(−3). 1 mark: f(−3) = −27 + 18 + 15 − 6 = 0, so (x + 3) is a factor. 1 mark: divide to obtain the quadratic x² − x − 2. 1 mark: factorise as (x − 2)(x + 1). 1 mark: f(x) = (x + 3)(x − 2)(x + 1).' },
      { q: 'Solve \\(|x^2 - 4| = 3x\\) algebraically. Check all solutions.', marks: 5, modelAnswer: 'Case 1: \\(x^2-4=3x \\Rightarrow x^2-3x-4=0 \\Rightarrow (x-4)(x+1)=0 \\Rightarrow x=4\\) or \\(x=-1\\).\nCheck \\(x=4\\): \\(|12|=12=12\\) ✓. Check \\(x=-1\\): \\(|-3|=3\\) but \\(3(-1)=-3\\) ✗.\n\nCase 2: \\(x^2-4=-3x \\Rightarrow x^2+3x-4=0 \\Rightarrow (x+4)(x-1)=0 \\Rightarrow x=-4\\) or \\(x=1\\).\nCheck \\(x=-4\\): \\(|12|=12\\) but \\(3(-4)=-12\\) ✗. Check \\(x=1\\): \\(|-3|=3=3\\) ✓.\n\nSolutions: \\(x=4\\) or \\(x=1\\).' },
      { q: 'Find the range of \\(h(x) = \\dfrac{3}{x^2+1}\\) for \\(x \\in \\mathbb{R}\\).', marks: 3, modelAnswer: 'The minimum of \\(x^2+1\\) occurs at \\(x=0\\): minimum value 1. As \\(x \\to \\pm\\infty\\), \\(x^2+1 \\to \\infty\\).\n\nSo \\(h(x)\\) has maximum \\(\\dfrac{3}{1}=3\\) and approaches 0 but never reaches it.\n\nRange: \\(0 < h(x) \\leq 3\\).' },
      { q: 'Fully factorise \\(f(x) = x^3 + x^2 - 4x - 4\\).', marks: 4, modelAnswer: 'Test factors: \\(f(2) = 8 + 4 - 8 - 4 = 0\\), so \\((x-2)\\) is a factor.\n\nDivide: \\(x^3+x^2-4x-4 = (x-2)(x^2+3x+2)\\).\n\nFactorise quadratic: \\(x^2+3x+2 = (x+1)(x+2)\\).\n\nFull factorisation: \\(f(x) = (x-2)(x+1)(x+2)\\).' },
    ],
    red: [
      { q: 'Solve the inequality |2x − 3| < |x|.', marks: 5, marks_scheme: '1 mark: square both sides (valid as both are non-negative). 1 mark: 4x² − 12x + 9 < x². 1 mark: rearrange to 3x² − 12x + 9 < 0, i.e. x² − 4x + 3 < 0. 1 mark: factorise (x − 1)(x − 3) < 0. 1 mark: conclude 1 < x < 3.' },
      { q: 'Find the inverse of \\(f(x) = \\dfrac{2x+3}{x-1}\\), \\(x \\neq 1\\), and state its domain and range.', marks: 6, modelAnswer: 'Let \\(y=\\dfrac{2x+3}{x-1}\\).\n\\(y(x-1)=2x+3 \\Rightarrow yx-y=2x+3 \\Rightarrow x(y-2)=y+3 \\Rightarrow x=\\dfrac{y+3}{y-2}\\)\n\n\\(f^{-1}(x) = \\dfrac{x+3}{x-2}\\)\n\nDomain of \\(f^{-1}\\) = range of \\(f\\). Since \\(f(x)=\\dfrac{2x+3}{x-1}\\), the horizontal asymptote is \\(y=2\\), so the range of \\(f\\) is \\(y\\neq 2\\).\nDomain of \\(f^{-1}\\): \\(x \\in \\mathbb{R},\\; x\\neq 2\\).\nRange of \\(f^{-1}\\) = domain of \\(f\\): \\(x\\neq 1\\).' },
    ],
  },

  '1.4': {
    green: [
      { q: 'Describe the single transformation that maps the graph of y = f(x) onto y = f(x − 4).', marks: 2, marks_scheme: '1 mark: identify it as a translation. 1 mark: 4 units in the positive x-direction, i.e. by the vector (4, 0).' },
      { q: 'Describe the transformation that maps \\(y=f(x)\\) to \\(y=f(x)+3\\).', marks: 2, modelAnswer: 'Translation by \\(\\begin{pmatrix}0\\\\3\\end{pmatrix}\\) (3 units upward).' },
      { q: 'Describe the transformation from \\(y=f(x)\\) to \\(y=f(2x)\\).', marks: 2, modelAnswer: 'Stretch of scale factor \\(\\frac{1}{2}\\) parallel to the x-axis (horizontal stretch).' },
      { q: 'Describe the transformation from \\(y=f(x)\\) to \\(y=-f(x)\\).', marks: 2, modelAnswer: 'Reflection in the x-axis.' },
    ],
    amber: [
      { q: 'The curve y = f(x) has a maximum at (2, 5). State the coordinates of the maximum of y = 3f(x + 1) − 2.', marks: 3, marks_scheme: '1 mark: the translation x → x + 1 moves the point 1 unit left, giving x = 1. 1 mark: the stretch of factor 3 parallel to the y-axis gives y = 15. 1 mark: the translation 2 down gives the maximum at (1, 13).' },
      { q: 'The graph of \\(y=f(x)\\) has a maximum at \\((2,5)\\). Find the coordinates of the maximum of \\(y=3f(x-1)\\).', marks: 4, modelAnswer: 'Step 1 — horizontal shift right 1: \\((3,5)\\). Step 2 — vertical stretch \\(\\times 3\\): \\((3,15)\\).' },
      { q: 'Sketch \\(y=|2x-6|\\), showing the vertex and intercepts.', marks: 4, modelAnswer: 'Vertex when \\(2x-6=0\\): \\(x=3\\), so vertex \\((3,0)\\). y-intercept: \\(x=0\\), \\(y=6\\), so \\((0,6)\\). Slopes \\(\\pm 2\\).', diagram: 'true' },
      { q: 'Solve \\(|x+1|=|2x-3|\\).', marks: 4, modelAnswer: 'Square both sides: \\((x+1)^2=(2x-3)^2\\). \\(x^2+2x+1=4x^2-12x+9\\). \\(3x^2-14x+8=0\\). \\((3x-2)(x-4)=0\\). \\(x=\\frac{2}{3}\\) or \\(x=4\\).' },
    ],
    red: [
      { q: 'Sketch the curve y = x/(x − 1), stating the equations of both asymptotes and the coordinates of any intersections with the axes.', marks: 5, marks_scheme: '1 mark: vertical asymptote x = 1 (denominator zero). 1 mark: horizontal asymptote y = 1 (behaviour as x → ±∞). 1 mark: passes through the origin (0, 0), the only axis intercept. 1 mark: correct branch shape for x < 1. 1 mark: correct branch shape for x > 1.' },
      { q: 'The curve \\(C\\) has equation \\(y=x^3-4x\\). (a) Sketch \\(C\\). (b) Write down the equation of the curve obtained from \\(C\\) by a reflection in the y-axis followed by a translation of \\(\\begin{pmatrix}1\\\\0\\end{pmatrix}\\). (c) Find the x-intercepts of the new curve.', marks: 7, modelAnswer: '(a) Roots at \\(x=0,\\pm 2\\), local max/min at \\(x=\\pm\\frac{2}{\\sqrt{3}}\\). Cubic through origin. (b) Reflect in y-axis: \\(y=(-x)^3-4(-x)=-x^3+4x\\). Translate right 1 by replacing \\(x\\) with \\(x-1\\): \\(y=-(x-1)^3+4(x-1)\\). Expanding, \\(-(x^3-3x^2+3x-1)+4x-4 = -x^3+3x^2+x-3\\). (c) Set \\(y=0\\): \\(-(x-1)^3+4(x-1)=0\\). Let \\(u=x-1\\): \\(-u^3+4u=0\\), \\(u(-u^2+4)=0\\), \\(u=0,\\pm2\\). So \\(x=1,-1,3\\).', diagram: 'true' },
    ],
  },

  '1.5': {
    green: [
      { q: 'Find the centre and radius of the circle (x − 4)² + (y + 1)² = 36.', marks: 2, marks_scheme: '1 mark: centre (4, −1). 1 mark: radius 6.' },
      { q: 'Find the equation of the line through \\((2,3)\\) and \\((4,7)\\).', marks: 3, modelAnswer: 'Gradient \\(m=\\frac{7-3}{4-2}=2\\). Equation: \\(y-3=2(x-2)\\), so \\(y=2x-1\\).' },
      { q: 'A curve has \\(x = t+1\\), \\(y = t^2-1\\). Find the Cartesian equation.', marks: 2, modelAnswer: '\\(t=x-1\\). \\(y=(x-1)^2-1=x^2-2x\\).' },
      { q: 'Find the midpoint of \\((1,4)\\) and \\((5,10)\\).', marks: 2, modelAnswer: '\\(M = \\left(\\frac{1+5}{2}, \\frac{4+10}{2}\\right) = (3,7)\\).' },
    ],
    amber: [
      { q: 'Find the centre and radius of the circle x² + y² − 6x + 4y − 12 = 0.', marks: 4, marks_scheme: '1 mark: complete the square in x to give (x − 3)² − 9. 1 mark: complete the square in y to give (y + 2)² − 4. 1 mark: rearrange to (x − 3)² + (y + 2)² = 25. 1 mark: centre (3, −2), radius 5.' },
      { q: 'Find the equation of the tangent to the circle \\(x^2+y^2=25\\) at the point \\((3,4)\\).', marks: 5, modelAnswer: 'Radius to \\((3,4)\\) has gradient \\(\\frac{4}{3}\\). Tangent is perpendicular: gradient \\(-\\frac{3}{4}\\). Equation: \\(y-4=-\\frac{3}{4}(x-3)\\). \\(4y-16=-3x+9\\). \\(3x+4y=25\\).' },
      { q: 'The endpoints of a diameter of a circle are \\(A(1,3)\\) and \\(B(5,7)\\). Find the equation of the circle.', marks: 4, modelAnswer: 'Centre: \\((3,5)\\). Radius: \\(\\frac{1}{2}\\sqrt{(5-1)^2+(7-3)^2}=\\frac{1}{2}\\sqrt{32}=2\\sqrt{2}\\). Equation: \\((x-3)^2+(y-5)^2=8\\).' },
      { q: 'Show that the parametric curve \\(x=1+2\\cos t\\), \\(y=3+2\\sin t\\) is a circle. State its centre and radius.', marks: 4, modelAnswer: '\\((x-1)^2+(y-3)^2=4\\cos^2 t+4\\sin^2 t=4\\). Circle, centre \\((1,3)\\), radius 2.' },
    ],
    red: [
      { q: 'A curve has parametric equations x = 2 + 3cos θ, y = −1 + 3sin θ. Find its Cartesian equation and describe the curve.', marks: 4, marks_scheme: '1 mark: rearrange to cos θ = (x − 2)/3 and sin θ = (y + 1)/3. 1 mark: use the identity sin²θ + cos²θ = 1. 1 mark: obtain (x − 2)² + (y + 1)² = 9. 1 mark: describe as a circle, centre (2, −1), radius 3.' },
      { q: 'Find the equation of the circle passing through \\(A(1,1)\\), \\(B(4,2)\\) and \\(C(1,5)\\).', marks: 7, modelAnswer: 'Form: \\(x^2+y^2+Dx+Ey+F=0\\). \\(A(1,1)\\): \\(2+D+E+F=0\\) ...(1). \\(B(4,2)\\): \\(20+4D+2E+F=0\\) ...(2). \\(C(1,5)\\): \\(26+D+5E+F=0\\) ...(3). (2)−(1): \\(18+3D+E=0\\) ...(4). (3)−(1): \\(24+4E=0\\), \\(E=-6\\). From (4): \\(18+3D-6=0\\), \\(D=-4\\). From (1): \\(F=-2+4+6=8\\)... \\(2+(-4)+(-6)+F=0\\), \\(F=8\\). Equation: \\(x^2+y^2-4x-6y+8=0\\). \\((x-2)^2+(y-3)^2=5\\).' },
    ],
  },

  '1.6': {
    green: [
      { q: 'Find the sum of the first 20 terms of the arithmetic series with first term 3 and common difference 5.', marks: 3, marks_scheme: '1 mark: quote S_n = (n/2)(2a + (n − 1)d). 1 mark: substitute a = 3, d = 5, n = 20. 1 mark: S₂₀ = 10(6 + 95) = 1010.' },
      { q: 'An arithmetic sequence has first term \\(a = 5\\) and common difference \\(d = 3\\). Find the 20th term.', marks: 2, modelAnswer: '\\(u_{20} = 5 + 19(3) = 62\\)' },
      { q: 'Expand \\((1+x)^4\\) using the binomial theorem, giving all terms.', marks: 3, modelAnswer: '\\(1 + 4x + 6x^2 + 4x^3 + x^4\\)' },
      { q: 'A geometric series has first term 3 and common ratio \\(\\frac{1}{2}\\). Find the sum to infinity.', marks: 2, modelAnswer: '\\(S_\\infty = \\frac{a}{1-r} = \\frac{3}{1-\\frac{1}{2}} = 6\\)' },
    ],
    amber: [
      { q: 'Find the coefficient of x³ in the binomial expansion of (1 + 2x)⁵.', marks: 3, marks_scheme: '1 mark: identify the required term as ⁵C₃(2x)³. 1 mark: ⁵C₃ = 10 and (2x)³ = 8x³. 1 mark: coefficient = 80.' },
      { q: 'Find the first four terms of the expansion of \\((1-2x)^{-2}\\). State the range of validity.', marks: 5, modelAnswer: '\\(1 + 4x + 12x^2 + 32x^3 + \\cdots\\)  Valid for \\(|x|<\\frac{1}{2}\\).' },
      { q: 'Find the term independent of \\(x\\) in \\(\\left(x + \\frac{2}{x}\\right)^6\\).', marks: 4, modelAnswer: 'General term: \\(\\binom{6}{r}2^r x^{6-2r}\\). Set \\(6-2r=0 \\Rightarrow r=3\\). Term: \\(\\binom{6}{3} \\cdot 8 = 160\\).' },
      { q: 'A GP has first term 8 and \\(S_\\infty = 24\\). Find \\(r\\) and \\(S_4\\).', marks: 5, modelAnswer: '\\(r = \\frac{2}{3}\\). \\(S_4 = \\frac{520}{27}\\).' },
    ],
    red: [
      { q: 'Expand (1 + 2x)^(1/2) in ascending powers of x up to and including the term in x², and state the range of values of x for which the expansion is valid.', marks: 5, marks_scheme: '1 mark: apply the binomial series with n = 1/2 and term 2x. 1 mark: first-order term (1/2)(2x) = x. 1 mark: second-order term [(1/2)(−1/2)/2](2x)² = −x²/2. 1 mark: expansion 1 + x − x²/2. 1 mark: valid for |2x| < 1, i.e. |x| < 1/2.' },
      { q: 'Expand \\(\\dfrac{1+x}{\\sqrt{1-x}}\\) up to \\(x^3\\). State the range of validity.', marks: 7, modelAnswer: '\\((1-x)^{-1/2}(1+x) = \\left(1+\\frac{x}{2}+\\frac{3x^2}{8}+\\frac{5x^3}{16}+\\cdots\\right)(1+x)\\)\n\\(= 1 + \\frac{3x}{2} + \\frac{7x^2}{8} + \\frac{11x^3}{16} + \\cdots\\)  Valid for \\(|x|<1\\).' },
    ],
  },

  '1.7': {
    green: [
      { q: 'Solve sin x = √3/2 for 0 ≤ x < 2π, giving exact answers.', marks: 3, marks_scheme: '1 mark: principal value x = π/3. 1 mark: second solution from symmetry x = π − π/3 = 2π/3. 1 mark: state both and confirm no others in the interval.' },
      { q: 'Using the addition formula for \\(\\sin\\), find the exact value of \\(\\sin 75°\\).', marks: 3, modelAnswer: '\\(\\sin 75°=\\sin(45°+30°)=\\sin 45°\\cos 30°+\\cos 45°\\sin 30°=\\frac{\\sqrt{2}}{2}\\cdot\\frac{\\sqrt{3}}{2}+\\frac{\\sqrt{2}}{2}\\cdot\\frac{1}{2}=\\frac{\\sqrt{6}+\\sqrt{2}}{4}\\).' },
      { q: 'A sector has radius 5 cm and angle \\(1.2\\) rad. Find the area of the sector.', marks: 2, modelAnswer: '\\(A = \\frac{1}{2}r^2\\theta = \\frac{1}{2}(25)(1.2) = 15\\) cm\\(^2\\)' },
      { q: 'A sector has radius 8 cm and angle \\(\\frac{\\pi}{3}\\) rad. Find the arc length.', marks: 2, modelAnswer: '\\(l = r\\theta = 8 \\times \\frac{\\pi}{3} = \\frac{8\\pi}{3}\\) cm' },
    ],
    amber: [
      { q: 'Express 3 sin x + 4 cos x in the form R sin(x + α), where R > 0 and 0 < α < π/2. Hence state the maximum value of the expression.', marks: 5, marks_scheme: '1 mark: R = √(3² + 4²). 1 mark: R = 5. 1 mark: tan α = 4/3. 1 mark: α = 0.927 radians (3 s.f.). 1 mark: maximum value is 5, occurring when sin(x + α) = 1.' },
      { q: 'Prove that \\(\\dfrac{\\sin 2\\theta}{1+\\cos 2\\theta} \\equiv \\tan\\theta\\).', marks: 4, modelAnswer: 'LHS\\(= \\frac{2\\sin\\theta\\cos\\theta}{1+(2\\cos^2\\theta-1)} = \\frac{2\\sin\\theta\\cos\\theta}{2\\cos^2\\theta} = \\frac{\\sin\\theta}{\\cos\\theta} = \\tan\\theta\\). \\(\\square\\)' },
      { q: 'Solve \\(3\\cos\\theta + 4\\sin\\theta = 3\\) for \\(0 \\leq \\theta \\leq 360°\\) (1 d.p.).', marks: 5, modelAnswer: '\\(R=5\\), \\(\\tan\\alpha=\\frac{4}{3}\\), \\(\\alpha=53.13°\\). \\(5\\cos(\\theta-53.13°)=3\\). \\(\\theta-53.13°=\\pm 53.13°\\). \\(\\theta=0°, 106.3°\\) (and \\(360°\\)).' },
      { q: 'Using small angle approximations, simplify \\(\\dfrac{\\cos 2\\theta - 1}{\\theta\\sin\\theta}\\) for small \\(\\theta\\).', marks: 4, modelAnswer: '\\(\\cos 2\\theta-1 \\approx -2\\theta^2\\), \\(\\sin\\theta \\approx \\theta\\). So \\(\\frac{-2\\theta^2}{\\theta^2} = -2\\).' },
    ],
    red: [
      { q: 'Solve 3 cos 2x + sin x = 2 for 0 ≤ x < 2π.', marks: 6, marks_scheme: '1 mark: use cos 2x = 1 − 2sin²x. 1 mark: substitute to get 3 − 6sin²x + sin x = 2. 1 mark: rearrange to 6sin²x − sin x − 1 = 0. 1 mark: factorise (3 sin x + 1)(2 sin x − 1) = 0. 1 mark: sin x = 1/2 gives x = π/6, 5π/6. 1 mark: sin x = −1/3 gives x = 3.481, 5.943 radians (3 d.p.).' },
      { q: 'Solve \\(\\sqrt{3}\\cos 2\\theta + \\sin 2\\theta = 1\\) for \\(0 \\leq \\theta \\leq \\pi\\).', marks: 7, modelAnswer: 'Write as \\(2\\cos(2\\theta-\\frac{\\pi}{6})=1\\). \\(\\cos(2\\theta-\\frac{\\pi}{6})=\\frac{1}{2}\\). \\(2\\theta-\\frac{\\pi}{6}=\\frac{\\pi}{3},\\frac{5\\pi}{3}\\). \\(\\theta=\\frac{\\pi}{4}, \\frac{11\\pi}{12}\\).' },
    ],
  },

  '1.8': {
    green: [
      { q: 'Solve 3^(x) = 20, giving your answer to 3 decimal places.', marks: 3, marks_scheme: '1 mark: take logarithms of both sides, x log 3 = log 20. 1 mark: x = log 20 / log 3. 1 mark: x = 2.727 (3 d.p.).' },
      { q: 'Write \\(\\log_2 8 + \\log_2 4\\) as a single logarithm.', marks: 2, modelAnswer: '\\(\\log_2 8 + \\log_2 4 = \\log_2 32 = 5\\).' },
      { q: 'Simplify \\(\\log_a x^3 - \\log_a x\\).', marks: 2, modelAnswer: '\\(\\log_a x^3 - \\log_a x = \\log_a x^2 = 2\\log_a x\\).' },
      { q: 'Write down the value of \\(\\ln e^5\\).', marks: 1, modelAnswer: '\\(\\ln e^5 = 5\\).' },
    ],
    amber: [
      { q: 'Solve log₂ x + log₂(x − 2) = 3.', marks: 4, marks_scheme: '1 mark: combine using the addition law to give log₂(x(x − 2)) = 3. 1 mark: x² − 2x = 8. 1 mark: solve x² − 2x − 8 = 0 to give x = 4 or x = −2. 1 mark: reject x = −2 since the logarithm requires x > 2; x = 4.' },
      { q: 'Solve \\(2\\ln x - \\ln(x-1) = \\ln 4\\).', marks: 5, modelAnswer: '\\(\\ln\\frac{x^2}{x-1}=\\ln4\\). \\(x^2=4x-4\\). \\(x^2-4x+4=0\\). \\((x-2)^2=0\\). \\(x=2\\). Check: \\(x-1=1>0\\checkmark\\).' },
      { q: 'Solve \\(e^{2x}-5e^x+4=0\\).', marks: 5, modelAnswer: 'Let \\(u=e^x\\): \\(u^2-5u+4=0\\). \\((u-1)(u-4)=0\\). \\(e^x=1\\Rightarrow x=0\\); \\(e^x=4\\Rightarrow x=\\ln4\\).' },
      { q: 'Solve \\(3^{x+1}=5^{2x}\\). Give your answer to 3 s.f.', marks: 5, modelAnswer: 'Take logs: \\((x+1)\\ln3=2x\\ln5\\). \\(x\\ln3+\\ln3=2x\\ln5\\). \\(x(2\\ln5-\\ln3)=\\ln3\\). \\(x=\\frac{\\ln3}{2\\ln5-\\ln3}=\\frac{1.0986}{2(1.6094)-1.0986}\\approx\\frac{1.0986}{2.1203}\\approx0.518\\).' },
    ],
    red: [
      { q: 'Experimental data are believed to satisfy y = axⁿ. Explain how a graph may be used to estimate a and n, and state which quantities should be plotted.', marks: 5, marks_scheme: '1 mark: take logarithms of both sides. 1 mark: log y = log a + n log x. 1 mark: state this is linear in log x. 1 mark: plot log y (vertical) against log x (horizontal). 1 mark: gradient gives n and the vertical intercept gives log a, so a = 10^(intercept).' },
      { q: 'Solve \\(e^{2x}-3e^x-4=0\\). Hence solve \\(e^{2y}-3e^y-4=0\\) where \\(y=\\ln t\\).', marks: 7, modelAnswer: 'Let \\(u=e^x\\): \\(u^2-3u-4=0\\). \\((u-4)(u+1)=0\\). \\(u=4\\) (reject \\(u=-1\\)). \\(x=\\ln4\\). For \\(y=\\ln t\\): \\(e^y=t\\). Equation becomes \\(t^2-3t-4=0\\), \\((t-4)(t+1)=0\\), \\(t=4\\) (reject negative). So \\(\\ln t = \\ln 4\\), \\(t=4\\).' },
    ],
  },

  '1.9': {
    green: [
      { q: 'Differentiate y = 3x³ − 4x² + 5x − 7.', marks: 2, marks_scheme: '1 mark: apply the power rule term by term. 1 mark: dy/dx = 9x² − 8x + 5.' },
      { q: 'Find the equation of the tangent to \\(y=x^2+3x\\) at \\(x=1\\).', marks: 4, modelAnswer: '\\(y(1)=1+3=4\\). \\(\\frac{dy}{dx}=2x+3\\). At \\(x=1\\): gradient \\(=5\\). Tangent: \\(y-4=5(x-1)\\), i.e. \\(y=5x-1\\).' },
      { q: 'Differentiate \\(y = x^2 e^x\\) using the product rule.', marks: 3, modelAnswer: '\\(\\frac{dy}{dx}=2xe^x+x^2e^x=xe^x(2+x)\\).' },
      { q: 'Differentiate \\(y = (3x^2+1)^5\\) using the chain rule.', marks: 2, modelAnswer: '\\(\\frac{dy}{dx}=5(3x^2+1)^4 \\cdot 6x = 30x(3x^2+1)^4\\).' },
    ],
    amber: [
      { q: 'Find the coordinates of the stationary points of y = x³ − 3x and determine their nature.', marks: 5, marks_scheme: '1 mark: dy/dx = 3x² − 3. 1 mark: set to zero to give x = 1 and x = −1. 1 mark: corresponding points (1, −2) and (−1, 2). 1 mark: d²y/dx² = 6x. 1 mark: at x = 1 second derivative is 6 > 0 so minimum; at x = −1 it is −6 < 0 so maximum.' },
      { q: 'Find the stationary points of \\(y=x^3-3x^2-9x+2\\) and classify them.', marks: 6, modelAnswer: '\\(\\frac{dy}{dx}=3x^2-6x-9=3(x^2-2x-3)=3(x-3)(x+1)=0\\). \\(x=3\\) or \\(x=-1\\). \\(\\frac{d^2y}{dx^2}=6x-6\\). At \\(x=3\\): \\(12>0\\) — min. At \\(x=-1\\): \\(-12<0\\) — max. Points: \\((3,-25)\\) min, \\((-1,7)\\) max.' },
      { q: 'A spherical balloon is inflated so that its volume increases at \\(10\\) cm\\(^3\\)s\\(^{-1}\\). Find the rate of increase of radius when \\(r=5\\) cm.', marks: 4, modelAnswer: '\\(V=\\frac{4}{3}\\pi r^3\\), \\(\\frac{dV}{dr}=4\\pi r^2\\). \\(\\frac{dr}{dt}=\\frac{dV/dt}{dV/dr}=\\frac{10}{4\\pi(25)}=\\frac{1}{10\\pi}\\) cm/s.' },
      { q: 'Find \\(\\frac{dy}{dx}\\) given \\(x^3+xy+y^2=7\\).', marks: 4, modelAnswer: '\\(3x^2+y+x\\frac{dy}{dx}+2y\\frac{dy}{dx}=0\\). \\(\\frac{dy}{dx}=\\frac{-(3x^2+y)}{x+2y}\\).' },
    ],
    red: [
      { q: 'Differentiate y = x² from first principles.', marks: 4, marks_scheme: '1 mark: state the definition as the limit as h → 0 of ((x + h)² − x²)/h. 1 mark: expand the numerator to 2xh + h². 1 mark: divide by h to give 2x + h. 1 mark: take the limit as h → 0 to obtain dy/dx = 2x.' },
      { q: 'A ladder 5 m long leans against a wall. If the foot slides away at 1 m/s, find the rate at which the top slides down when the foot is 3 m from the wall.', marks: 6, modelAnswer: '\\(x^2+y^2=25\\). \\(2x\\frac{dx}{dt}+2y\\frac{dy}{dt}=0\\). At \\(x=3\\): \\(y=4\\). \\(\\frac{dy}{dt}=\\frac{-x}{y}\\cdot\\frac{dx}{dt}=\\frac{-3}{4}\\cdot 1=-\\frac{3}{4}\\) m/s (sliding down).', diagram: 'true' },
    ],
  },

  '1.10': {
    green: [
      { q: 'Evaluate ∫ from 1 to 3 of (2x + 1) dx.', marks: 3, marks_scheme: '1 mark: antiderivative x² + x. 1 mark: substitute the limits, (9 + 3) − (1 + 1). 1 mark: value 10.' },
      { q: 'Find \\(\\displaystyle\\int \\frac{1}{x^2}\\,dx\\).', marks: 2, modelAnswer: '\\(\\int x^{-2}\\,dx=-x^{-1}+c=-\\frac{1}{x}+c\\).' },
      { q: 'Use integration by parts to find \\(\\int xe^x\\,dx\\).', marks: 3, modelAnswer: '\\(u=x\\), \\(dv=e^x\\,dx\\). \\(\\int xe^x\\,dx=xe^x-\\int e^x\\,dx=xe^x-e^x+c=e^x(x-1)+c\\).' },
      { q: 'Use the substitution \\(u=x^2+1\\) to evaluate \\(\\int 2x\\sqrt{x^2+1}\\,dx\\).', marks: 3, modelAnswer: '\\(du=2x\\,dx\\). \\(\\int\\sqrt{u}\\,du=\\frac{2}{3}u^{3/2}+c=\\frac{2}{3}(x^2+1)^{3/2}+c\\).' },
    ],
    amber: [
      { q: 'Find the area enclosed between the curve y = x² and the line y = 2x.', marks: 5, marks_scheme: '1 mark: find intersections by solving x² = 2x, giving x = 0 and x = 2. 1 mark: set up ∫ from 0 to 2 of (2x − x²) dx. 1 mark: antiderivative x² − x³/3. 1 mark: substitute limits to give 4 − 8/3. 1 mark: area = 4/3.' },
      { q: 'Solve the separable DE \\(\\frac{dy}{dx}=xy\\) with \\(y(0)=1\\).', marks: 5, modelAnswer: '\\(\\frac{dy}{y}=x\\,dx\\). \\(\\ln|y|=\\frac{x^2}{2}+c\\). At \\(x=0\\), \\(y=1\\): \\(c=0\\). \\(y=e^{x^2/2}\\).' },
      { q: 'Find \\(\\int\\ln x\\,dx\\).', marks: 4, modelAnswer: 'IBP: \\(u=\\ln x\\), \\(dv=dx\\). \\(=x\\ln x-\\int x\\cdot\\frac{1}{x}\\,dx=x\\ln x-x+c\\).' },
      { q: 'Use the substitution \\(u=\\sin x\\) to evaluate \\(\\int_0^{\\pi/2}\\sin^3 x\\cos x\\,dx\\).', marks: 5, modelAnswer: '\\(du=\\cos x\\,dx\\). \\(\\int_0^1 u^3\\,du=\\left[\\frac{u^4}{4}\\right]_0^1=\\frac{1}{4}\\).' },
    ],
    red: [
      { q: 'Find ∫x²eˣ dx.', marks: 6, marks_scheme: '1 mark: apply integration by parts with u = x², dv = eˣ dx. 1 mark: obtain x²eˣ − ∫2xeˣ dx. 1 mark: apply parts a second time to ∫2xeˣ dx with u = 2x. 1 mark: obtain 2xeˣ − ∫2eˣ dx. 1 mark: ∫2eˣ dx = 2eˣ. 1 mark: answer eˣ(x² − 2x + 2) + c.' },
      { q: 'Find the area enclosed between \\(y=x^2-2x\\) and \\(y=3x-x^2\\).', marks: 7, modelAnswer: 'Intersect: \\(x^2-2x=3x-x^2\\), \\(2x^2-5x=0\\), \\(x(2x-5)=0\\), \\(x=0\\) or \\(x=\\frac{5}{2}\\). Area \\(=\\int_0^{5/2}(3x-x^2-x^2+2x)dx=\\int_0^{5/2}(5x-2x^2)dx=[\\frac{5x^2}{2}-\\frac{2x^3}{3}]_0^{5/2}=\\frac{5\\times25/4}{2}-\\frac{2\\times125/8}{3}=\\frac{125}{8}-\\frac{125}{12}=\\frac{375-250}{24}=\\frac{125}{24}\\).' },
    ],
  },

  '1.11': {
    green: [
      { q: 'Solve the differential equation dy/dx = 6x², given that y = 4 when x = 1.', marks: 3, marks_scheme: '1 mark: integrate to give y = 2x³ + c. 1 mark: substitute x = 1, y = 4 to give 4 = 2 + c. 1 mark: c = 2, so y = 2x³ + 2.' },
      { q: 'The rate of increase of a population \\(P\\) at time \\(t\\) is proportional to \\(P\\). Write down a differential equation for \\(P\\) and state what the constant represents.', marks: 2, modelAnswer: '\\(\\frac{dP}{dt}=kP\\), where \\(k\\) is a positive constant. It is the growth rate per unit of population (the bigger \\(k\\) is, the faster the population grows).' },
      { q: 'Find the general solution of \\(\\frac{dy}{dx}=3y\\).', marks: 3, modelAnswer: 'Separate the variables: \\(\\int\\frac{1}{y}\\,dy=\\int3\\,dx\\). So \\(\\ln|y|=3x+c\\), which gives \\(y=Ae^{3x}\\), where \\(A\\) is a constant.' },
      { q: 'Verify that \\(y=5e^{-2x}\\) satisfies \\(\\frac{dy}{dx}+2y=0\\).', marks: 2, modelAnswer: '\\(\\frac{dy}{dx}=-10e^{-2x}\\). Then \\(\\frac{dy}{dx}+2y=-10e^{-2x}+10e^{-2x}=0\\), as required.' },
    ],
    amber: [
      { q: 'Solve dy/dx = xy given that y = 1 when x = 0.', marks: 5, marks_scheme: '1 mark: separate the variables to give (1/y) dy = x dx. 1 mark: integrate both sides. 1 mark: ln y = x²/2 + c. 1 mark: substitute x = 0, y = 1 to give c = 0. 1 mark: y = e^(x²/2).' },
      { q: 'Solve \\(\\frac{dy}{dx}=\\frac{x}{y}\\) given that \\(y=3\\) when \\(x=0\\) and \\(y>0\\).', marks: 4, modelAnswer: 'Separate: \\(\\int y\\,dy=\\int x\\,dx\\), so \\(\\frac{1}{2}y^2=\\frac{1}{2}x^2+c\\). At \\(x=0,\\ y=3\\): \\(c=\\frac{9}{2}\\). So \\(y^2=x^2+9\\), and since \\(y>0\\), \\(y=\\sqrt{x^2+9}\\).' },
      { q: 'Water leaks from a tank so that the depth \\(h\\) metres after \\(t\\) minutes satisfies \\(\\frac{dh}{dt}=-0.2\\sqrt{h}\\). The depth is 4 m at \\(t=0\\). Find how long the tank takes to empty.', marks: 5, modelAnswer: 'Separate: \\(\\int h^{-1/2}\\,dh=\\int-0.2\\,dt\\), so \\(2\\sqrt{h}=-0.2t+c\\). At \\(t=0,\\ h=4\\): \\(c=4\\). The tank is empty when \\(h=0\\): \\(0=-0.2t+4\\), so \\(t=20\\) minutes.' },
      { q: 'Solve \\(\\frac{dy}{dx}=y^2\\cos x\\) given that \\(y=1\\) when \\(x=0\\).', marks: 5, modelAnswer: 'Separate: \\(\\int y^{-2}\\,dy=\\int\\cos x\\,dx\\), so \\(-\\frac{1}{y}=\\sin x+c\\). At \\(x=0,\\ y=1\\): \\(c=-1\\). So \\(\\frac{1}{y}=1-\\sin x\\) and \\(y=\\frac{1}{1-\\sin x}\\).' },
    ],
    red: [
      { q: "A body cools according to Newton's law of cooling, dθ/dt = −k(θ − 20), where θ is in °C. Given θ = 100 when t = 0, solve the equation and state the long-term temperature.", marks: 6, marks_scheme: '1 mark: separate to give dθ/(θ − 20) = −k dt. 1 mark: integrate to ln(θ − 20) = −kt + c. 1 mark: rearrange to θ − 20 = Ae^(−kt). 1 mark: substitute t = 0, θ = 100 to give A = 80. 1 mark: θ = 20 + 80e^(−kt). 1 mark: as t → ∞ the exponential tends to 0, so the long-term temperature is 20 °C (the surrounding temperature).' },
      { q: 'A population \\(P\\) (in thousands) at time \\(t\\) years satisfies \\(\\frac{dP}{dt}=\\frac{1}{10}P(5-P)\\), with \\(P=1\\) when \\(t=0\\). Solve the differential equation and state what happens to the population in the long term.', marks: 8, modelAnswer: 'Separate: \\(\\int\\frac{1}{P(5-P)}\\,dP=\\int\\frac{1}{10}\\,dt\\). In partial fractions \\(\\frac{1}{P(5-P)}=\\frac{1}{5}\\left(\\frac{1}{P}+\\frac{1}{5-P}\\right)\\). Integrate: \\(\\frac{1}{5}\\ln\\frac{P}{5-P}=\\frac{t}{10}+c\\), so \\(\\frac{P}{5-P}=Ae^{t/2}\\). At \\(t=0,\\ P=1\\): \\(A=\\frac{1}{4}\\). Then \\(4P=(5-P)e^{t/2}\\), giving \\(P=\\frac{5e^{t/2}}{4+e^{t/2}}=\\frac{5}{1+4e^{-t/2}}\\). As \\(t\\to\\infty\\), \\(e^{-t/2}\\to0\\) and \\(P\\to5\\), so the population levels off at 5000.' },
    ],
  },

  '1.12': {
    green: [
      { q: 'Using the Newton-Raphson method with f(x) = x³ − 5 and x₀ = 2, carry out one iteration.', marks: 3, marks_scheme: "1 mark: f(2) = 3 and f'(2) = 12. 1 mark: apply x₁ = 2 − 3/12. 1 mark: x₁ = 1.75." },
      { q: 'Show that \\(f(x)=x^3-2x-5\\) has a root between \\(x=2\\) and \\(x=3\\).', marks: 2, modelAnswer: '\\(f(2)=8-4-5=-1<0\\). \\(f(3)=27-6-5=16>0\\). Sign change \\(\\Rightarrow\\) root in \\((2,3)\\).' },
      { q: 'Apply Newton-Raphson once to \\(f(x)=x^2-7\\) starting at \\(x_0=3\\).', marks: 3, modelAnswer: '\\(f\'(x)=2x\\). \\(x_1=3-\\frac{9-7}{6}=3-\\frac{1}{3}=\\frac{8}{3}\\approx 2.667\\).' },
      { q: 'Perform 3 iterations of the fixed-point iteration \\(x_{n+1}=\\sqrt[3]{2x_n+5}\\) starting from \\(x_0=2\\).', marks: 3, modelAnswer: '\\(x_1=\\sqrt[3]{9}\\approx 2.080\\). \\(x_2=\\sqrt[3]{9.160}\\approx 2.088\\). \\(x_3=\\sqrt[3]{9.176}\\approx 2.089\\).' },
    ],
    amber: [
      { q: 'Show that the equation x³ − 2x − 5 = 0 has a root between x = 2 and x = 3.', marks: 3, marks_scheme: '1 mark: evaluate f(2) = 8 − 4 − 5 = −1. 1 mark: evaluate f(3) = 27 − 6 − 5 = 16. 1 mark: f changes sign and f is continuous on [2, 3], so there is a root in the interval.' },
      { q: 'Use Newton-Raphson to find the root of \\(f(x)=x^3+2x-7\\) to 3 d.p., starting from \\(x_0=1.5\\).', marks: 5, modelAnswer: '\\(f\'(x)=3x^2+2\\). \\(x_1=1.5-\\frac{1.375+3-7}{6.75+2}=1.5-\\frac{-2.625}{8.75}=1.5+0.300=1.800\\). \\(x_2=1.8-\\frac{5.832+3.6-7}{9.72+2}=1.8-\\frac{2.432}{11.72}=1.8-0.208=1.592\\). Continue: \\(x_3\\approx 1.570\\). \\(x_4\\approx 1.569\\).' },
      { q: 'Explain why Newton-Raphson fails when applied to \\(f(x)=x^{1/3}\\) starting at \\(x_0=1\\).', marks: 3, modelAnswer: '\\(f\'(x)=\\frac{1}{3}x^{-2/3}\\). \\(x_1=1-\\frac{1}{1/3}=1-3=-2\\). \\(x_2=-2-\\frac{(-2)^{1/3}}{\\frac{1}{3}(-2)^{-2/3}}=-2-3(-2)=-2+6=4\\). The method diverges; iterates move away from the root \\(x=0\\).' },
      { q: 'Use the iteration \\(x_{n+1}=\\sqrt[3]{3x_n+5}\\) to find the root of \\(x^3=3x+5\\) to 3 d.p., starting from \\(x_0=2\\).', marks: 5, modelAnswer: '\\(x_1=\\sqrt[3]{11}=2.2240\\), \\(x_2=\\sqrt[3]{11.672}=2.2684\\), \\(x_3=\\sqrt[3]{11.805}=2.2770\\), \\(x_4=2.2786\\), \\(x_5=2.2789\\), \\(x_6=2.2790\\).\n\nThe root is \\(x=2.279\\) to 3 d.p. (Check: \\(2.279^3=11.837\\) and \\(3(2.279)+5=11.837\\) ✓.)' },
    ],
    red: [
      { q: 'Explain two distinct circumstances in which a change of sign method fails to locate a root correctly, giving an example of each.', marks: 6, marks_scheme: '1 mark: first case — the curve touches the x-axis without crossing it. 1 mark: example such as f(x) = (x − 2)², where f never changes sign despite a root at x = 2. 1 mark: explanation that a repeated root produces no sign change. 1 mark: second case — a vertical asymptote in the interval. 1 mark: example such as f(x) = 1/(x − 2), where f(1) = −1 and f(3) = 1. 1 mark: explanation that the sign change is caused by the discontinuity, not a root. (Accept as an alternative second case: several roots in the interval, so signs at the endpoints agree.)' },
      { q: 'Find the root of \\(f(x)=e^x-2\\cos x=0\\) to 4 d.p. using Newton-Raphson.', marks: 7, modelAnswer: '\\(f(0)=1-2=-1<0\\). \\(f(1)=e-2\\cos 1\\approx 2.718-1.080=1.638>0\\). Root in \\((0,1)\\).\n\\(f\'(x)=e^x+2\\sin x\\). \\(x_0=0.5\\): \\(f(0.5)=e^{0.5}-2\\cos(0.5)\\approx 1.649-1.755=-0.106\\). \\(f\'(0.5)=1.649+0.959=2.608\\). \\(x_1=0.5+0.041=0.541\\). Continue: \\(x\\approx 0.5418\\).' },
    ],
  },

  '1.13': {
    green: [
      { q: 'Find the magnitude of the vector a = 2i − 3j + 6k.', marks: 2, marks_scheme: '1 mark: |a|² = 4 + 9 + 36 = 49. 1 mark: |a| = 7.' },
      { q: 'Find the unit vector in the direction of \\(\\mathbf{a} = 2\\mathbf{i}+1\\mathbf{j}-2\\mathbf{k}\\).', marks: 2, modelAnswer: '\\(|\\mathbf{a}|=3\\). Unit vector: \\(\\frac{1}{3}(2\\mathbf{i}+\\mathbf{j}-2\\mathbf{k})\\).' },
      { q: 'Points \\(A = (1,2,3)\\) and \\(B = (4,-1,7)\\). Find \\(\\vec{AB}\\).', marks: 2, modelAnswer: '\\(\\vec{AB}=\\mathbf{b}-\\mathbf{a}=(3,-3,4)\\).' },
      { q: 'Find \\(3\\mathbf{a}-2\\mathbf{b}\\) where \\(\\mathbf{a}=\\begin{pmatrix}1\\\\2\\end{pmatrix}\\) and \\(\\mathbf{b}=\\begin{pmatrix}-1\\\\3\\end{pmatrix}\\).', marks: 2, modelAnswer: '\\(\\begin{pmatrix}3\\\\6\\end{pmatrix}-\\begin{pmatrix}-2\\\\6\\end{pmatrix}=\\begin{pmatrix}5\\\\0\\end{pmatrix}\\).' },
    ],
    amber: [
      { q: 'The points A and B have position vectors 2i + j and 6i + 4j. Find the vector AB, its magnitude, and a unit vector in the direction of AB.', marks: 5, marks_scheme: '1 mark: AB = b − a. 1 mark: AB = 4i + 3j. 1 mark: |AB|² = 16 + 9 = 25. 1 mark: |AB| = 5. 1 mark: unit vector = (4i + 3j)/5, i.e. 0.8i + 0.6j.' },
      { q: 'The point \\(P\\) divides \\(AB\\) in ratio \\(2:1\\). \\(A\\) has position vector \\(\\mathbf{i}+3\\mathbf{j}\\) and \\(B\\) has position vector \\(7\\mathbf{i}\\). Find the position vector of \\(P\\).', marks: 4, modelAnswer: '\\(\\overrightarrow{OP}=\\overrightarrow{OA}+\\frac{2}{3}\\overrightarrow{AB}\\). \\(\\overrightarrow{AB}=6\\mathbf{i}-3\\mathbf{j}\\). \\(\\overrightarrow{OP}=\\mathbf{i}+3\\mathbf{j}+4\\mathbf{i}-2\\mathbf{j}=5\\mathbf{i}+\\mathbf{j}\\).' },
      { q: 'The vectors \\(\\mathbf{a}=\\begin{pmatrix}t\\\\6\\end{pmatrix}\\) and \\(\\mathbf{b}=\\begin{pmatrix}2\\\\t+1\\end{pmatrix}\\) are parallel. Find the possible values of \\(t\\).', marks: 4, modelAnswer: 'Parallel vectors are multiples of each other, so the ratios of their components are equal: \\(\\frac{t}{2}=\\frac{6}{t+1}\\). Then \\(t(t+1)=12\\), so \\(t^2+t-12=0\\) and \\((t+4)(t-3)=0\\). So \\(t=3\\) or \\(t=-4\\). Check: \\(t=3\\) gives \\(\\begin{pmatrix}3\\\\6\\end{pmatrix}\\) and \\(\\begin{pmatrix}2\\\\4\\end{pmatrix}\\), which are parallel.' },
      { q: 'Show that \\(\\overrightarrow{AB}\\) is parallel to \\(\\overrightarrow{CD}\\) where \\(A(1,2)\\), \\(B(3,6)\\), \\(C(2,0)\\), \\(D(4,4)\\).', marks: 3, modelAnswer: '\\(\\overrightarrow{AB}=\\begin{pmatrix}2\\\\4\\end{pmatrix}\\), \\(\\overrightarrow{CD}=\\begin{pmatrix}2\\\\4\\end{pmatrix}\\). Identical — hence parallel (and equal in this case). \\(\\square\\)' },
    ],
    red: [
      { q: 'The points A, B and C have position vectors i + j, 3i + 5j and 5i + 9j. Show that A, B and C are collinear.', marks: 4, marks_scheme: '1 mark: AB = b − a = 2i + 4j. 1 mark: BC = c − b = 2i + 4j. 1 mark: state that BC is a scalar multiple of AB (here BC = AB), so the vectors are parallel. 1 mark: since AB and BC are parallel and share the common point B, the three points are collinear.' },
      { q: 'In the diagram, \\(OABC\\) is a parallelogram. \\(\\overrightarrow{OA}=\\mathbf{a}\\), \\(\\overrightarrow{OC}=\\mathbf{c}\\). \\(M\\) is the midpoint of \\(BC\\) and \\(N\\) divides \\(OB\\) in ratio \\(2:1\\). Show that \\(A\\), \\(N\\), \\(M\\) are collinear.', marks: 8, modelAnswer: '\\(\\overrightarrow{OB}=\\mathbf{a}+\\mathbf{c}\\). \\(N\\) divides \\(OB\\) in \\(2:1\\): \\(\\overrightarrow{ON}=\\frac{2}{3}(\\mathbf{a}+\\mathbf{c})\\). \\(M\\) midpoint of \\(BC\\): \\(B=\\mathbf{a}+\\mathbf{c}\\), \\(C=\\mathbf{c}\\), so \\(M=\\frac{\\mathbf{a}+2\\mathbf{c}}{2}\\). \\(\\overrightarrow{AN}=\\overrightarrow{ON}-\\mathbf{a}=\\frac{2\\mathbf{a}+2\\mathbf{c}-3\\mathbf{a}}{3}=\\frac{-\\mathbf{a}+2\\mathbf{c}}{3}\\). \\(\\overrightarrow{AM}=\\frac{\\mathbf{a}+2\\mathbf{c}}{2}-\\mathbf{a}=\\frac{-\\mathbf{a}+2\\mathbf{c}}{2}\\). \\(\\overrightarrow{AM}=\\frac{3}{2}\\overrightarrow{AN}\\). Parallel + share point \\(A\\) → collinear. \\(\\square\\)', diagram: 'true' },
    ],
  },

  '2.1': {
    green: [
      { q: 'Explain the difference between a population and a sample, and give one reason why a sample is often used in preference to a census.', marks: 3, marks_scheme: '1 mark: population is the entire group under study. 1 mark: a sample is a subset of that population. 1 mark: any valid reason, e.g. a census is too costly or time-consuming, or testing is destructive.' },
      { q: 'State the meaning of the term <em>sampling frame</em> and give one example.', marks: 2, modelAnswer: 'A sampling frame is a complete list of all members of the population from which a sample can be drawn. Example: an electoral register (list of all registered voters in a constituency).' },
      { q: 'Describe how to carry out <strong>systematic sampling</strong> from a population of 300 when a sample of 15 is required.', marks: 3, modelAnswer: 'Step 1: Calculate the sampling interval: \\(k = \\frac{300}{15} = 20\\). Step 2: Select a random starting point between 1 and 20 (e.g. 7). Step 3: Select every 20th person after that: 7, 27, 47, 67, … up to the 15th selection.' },
      { q: 'A school has 480 students. A stratified sample of 40 students is required. The school has three year groups: Year 10 has 180 students, Year 11 has 160 students, and Year 12 has 140 students. Calculate the number of students to be sampled from Year 10.', marks: 2, modelAnswer: 'Number from Year 10 \\(= \\frac{180}{480} \\times 40 = \\frac{180 \\times 40}{480} = \\frac{7200}{480} = 15\\). So 15 students should be sampled from Year 10.' },
    ],
    amber: [
      { q: 'A school has 480 students in Year 12 and 320 in Year 13. Describe how to take a stratified sample of 120 students, stating how many should be taken from each year group.', marks: 4, marks_scheme: '1 mark: total population is 800, so the sampling fraction is 120/800 = 0.15. 1 mark: Year 12 gives 480 × 0.15 = 72. 1 mark: Year 13 gives 320 × 0.15 = 48. 1 mark: state that within each year group the students are then selected at random.' },
      { q: 'Compare <strong>stratified sampling</strong> and <strong>quota sampling</strong>. State one similarity and two differences.', marks: 5, modelAnswer: 'Similarity: Both methods divide the population into subgroups and take a proportion from each group, ensuring representation of different types within the population.\n\nDifference 1: In stratified sampling, individuals are selected randomly within each stratum; in quota sampling, the researcher chooses individuals non-randomly until the quota for each group is filled.\n\nDifference 2: Stratified sampling requires a complete sampling frame; quota sampling does not require a sampling frame, making it easier and cheaper to carry out.' },
      { q: 'A researcher interviews shoppers leaving a supermarket on a Tuesday morning. Give two reasons why this sample is likely to be biased.', marks: 4, modelAnswer: 'Reason 1: Only people who shop on Tuesday mornings are included. This excludes people who work full-time on weekdays, so the sample is likely to over-represent retired people or those not in full-time employment.\n\nReason 2: Only people who use that particular supermarket are included. This may exclude people in different income groups or locations who shop elsewhere.\n\nBoth reasons mean the sample is unlikely to be representative of the general population.' },
      { q: 'A school uses systematic sampling to select 25 students from a list of 500 students. The random starting number is 12.\n(a) State the sampling interval.\n(b) Write down the first three students selected.', marks: 4, modelAnswer: '(a) Sampling interval \\(k = \\frac{500}{25} = 20\\).\n\n(b) Start at 12, then add 20 each time:\nFirst student: 12\nSecond student: 12 + 20 = 32\nThird student: 32 + 20 = 52\n\nSo the first three students selected are numbers 12, 32, and 52.' },
    ],
    red: [
      { q: 'A supermarket surveys shoppers on a Tuesday morning to estimate the mean weekly spending of all its customers. Identify two distinct sources of bias and suggest one improvement.', marks: 5, marks_scheme: '1 mark: first source — the time of day means only shoppers available on a weekday morning can be selected. 1 mark: explanation that these may differ systematically, e.g. fewer people in full-time work. 1 mark: second source — surveying at a single store, or non-response from those in a hurry. 1 mark: explanation of why this distorts the estimate. 1 mark: a sensible improvement, e.g. sample across several days, times and stores.' },
      { q: 'A university wants to investigate the study habits of its 12,000 students. It decides to use a sample of 120 students. The university has faculties: Arts (3000), Science (4800), Engineering (2400), Social Science (1800).\n(a) Explain why stratified sampling is more appropriate than simple random sampling for this investigation.\n(b) Calculate the sample size from each faculty.\n(c) Describe how simple random sampling should be used within each faculty.', marks: 8, modelAnswer: '(a) Stratified sampling is more appropriate because the faculties differ substantially in size and students in different faculties may have very different study habits. Stratified sampling ensures that each faculty is proportionally represented, giving a more representative sample than simple random sampling, which might by chance under- or over-represent a faculty.\n\n(b) Total = 12000, sample = 120.\nArts: \\(\\frac{3000}{12000} \\times 120 = 30\\)\nScience: \\(\\frac{4800}{12000} \\times 120 = 48\\)\nEngineering: \\(\\frac{2400}{12000} \\times 120 = 24\\)\nSocial Science: \\(\\frac{1800}{12000} \\times 120 = 18\\)\nCheck: 30 + 48 + 24 + 18 = 120 ✓\n\n(c) Within each faculty, number all students from 1 to the faculty size. Use a random number generator to produce the required number of distinct values in the appropriate range. Select the students with those numbers.' },
    ],
  },

  '2.2': {
    green: [
      { q: 'State what the area of each bar in a histogram represents, and explain how this differs from a frequency chart.', marks: 3, marks_scheme: '1 mark: in a histogram the area of each bar is proportional to frequency. 1 mark: the vertical axis is therefore frequency density, that is frequency ÷ class width. 1 mark: a frequency chart has equal width bars with frequency itself on the vertical axis.' },
      { q: 'Given: \\(Q_1 = 14\\), \\(Q_2 = 22\\), \\(Q_3 = 31\\). Calculate the interquartile range (IQR).', marks: 2, modelAnswer: '\\(\\text{IQR} = Q_3 - Q_1 = 31 - 14 = 17\\).' },
      { q: 'A data set has \\(\\sum x = 180\\) and \\(n = 12\\). Calculate the mean.', marks: 2, modelAnswer: '\\(\\bar{x} = \\frac{\\sum x}{n} = \\frac{180}{12} = 15\\).' },
      { q: 'The following data shows the ages of 10 employees: 23, 25, 28, 31, 31, 35, 38, 42, 45, 52. Calculate the mean and median age.', marks: 3, modelAnswer: 'Mean: \\(\\bar{x} = \\frac{23+25+28+31+31+35+38+42+45+52}{10} = \\frac{350}{10} = 35\\).\n\nMedian: With 10 values, the median is the mean of the 5th and 6th values. Sorted: 23, 25, 28, 31, 31, 35, 38, 42, 45, 52. Median \\(= \\frac{31+35}{2} = 33\\).' },
    ],
    amber: [
      { q: 'A data set has mean 50 and standard deviation 4. A second data set is formed by adding 10 to every value. State the mean and standard deviation of the new set, justifying your answers.', marks: 4, marks_scheme: '1 mark: new mean is 60. 1 mark: justification that adding a constant translates every value, so the mean increases by the same amount. 1 mark: standard deviation is unchanged at 4. 1 mark: justification that the spread about the mean is unaffected by a translation.' },
      { q: 'Two classes took the same test. Class A: mean = 58, standard deviation = 12. Class B: mean = 65, standard deviation = 5. Compare the performance of the two classes.', marks: 4, modelAnswer: 'Class B has a higher mean (65 > 58), so on average Class B performed better.\n\nClass A has a larger standard deviation (12 > 5), meaning Class A\'s scores are more spread out — there is more variation in performance.\n\nClass B\'s smaller standard deviation indicates their scores are more consistent and clustered close to the mean.\n\nOverall, Class B performed better on average and more consistently than Class A.' },
      { q: 'A data set has \\(Q_1 = 18\\), \\(Q_3 = 34\\). A value of 58 appears in the data set. Determine whether 58 is an outlier and explain what you would do with it.', marks: 4, modelAnswer: 'IQR = \\(Q_3 - Q_1 = 34 - 18 = 16\\).\n\nUpper outlier fence = \\(Q_3 + 1.5 \\times \\text{IQR} = 34 + 1.5(16) = 34 + 24 = 58\\).\n\nSince 58 = 58 (equal to the upper fence), whether 58 is classified as an outlier depends on convention. Using the strict inequality (> 58), it is not an outlier. Using ≥ 58, it is.\n\nIn practice, I would investigate whether 58 is a genuine extreme value or a recording error. If it is genuine data, it should be kept but noted; if it appears to be an error, it could be removed and the source data checked.' },
      { q: 'A data set has minimum 4, \\(Q_1=11\\), median 17 and \\(Q_3=25\\). Its two largest values are 38 and 49. Using the rule that an outlier is more than \\(1.5\\times\\text{IQR}\\) beyond the quartiles, describe the box plot, including how any outliers are shown.', marks: 5, modelAnswer: 'IQR \\(=25-11=14\\). Upper limit \\(=25+1.5(14)=46\\). Lower limit \\(=11-1.5(14)=-10\\). Since \\(49>46\\), 49 is an outlier; 38 and 4 are not. Draw a box from 11 to 25 with a line at the median, 17. The left whisker goes to 4 and the right whisker goes to 38, the largest value that is not an outlier. Mark 49 with a cross.', diagram: 'true' },
    ],
    red: [
      { q: 'A data set of 10 values has Σx = 200 and Sxx = 360. Calculate the sample mean and the sample standard deviation, and determine whether the value 64 is an outlier using the 2-standard-deviation criterion.', marks: 6, marks_scheme: '1 mark: mean = 200/10 = 20. 1 mark: sample variance = Sxx/(n − 1) = 360/9. 1 mark: variance = 40. 1 mark: standard deviation = √40 ≈ 6.32. 1 mark: two standard deviations above the mean is 20 + 12.65 = 32.6 (3 s.f.). 1 mark: 64 lies well beyond this, so it is an outlier by this criterion.' },
      { q: 'Two data sets are summarised below:\nSet A: \\(n=30\\), \\(\\sum x = 720\\), \\(\\sum x^2 = 18500\\)\nSet B: \\(n=20\\), \\(\\sum x = 440\\), \\(\\sum x^2 = 10800\\)\n\n(a) Calculate the mean and standard deviation for each set.\n(b) Compare the two sets in terms of location and spread.\n(c) Calculate the combined mean of both data sets.', marks: 8, modelAnswer: '(a) Set A:\n\\(\\bar{x}_A = \\frac{720}{30} = 24\\)\n\\(\\sigma_A^2 = \\frac{18500}{30} - 24^2 = 616.67 - 576 = 40.67\\)\n\\(\\sigma_A = \\sqrt{40.67} \\approx 6.38\\)\n\nSet B:\n\\(\\bar{x}_B = \\frac{440}{20} = 22\\)\n\\(\\sigma_B^2 = \\frac{10800}{20} - 22^2 = 540 - 484 = 56\\)\n\\(\\sigma_B = \\sqrt{56} \\approx 7.48\\)\n\n(b) Set A has a higher mean (24 vs 22), so typical values are higher in Set A. Set B has a larger standard deviation (7.48 vs 6.38), so Set B is more spread out / less consistent.\n\n(c) Combined mean \\(= \\frac{720+440}{30+20} = \\frac{1160}{50} = 23.2\\).' },
    ],
  },

  '2.3': {
    green: [
      { q: 'Events A and B are independent with P(A) = 0.4 and P(B) = 0.5. Find P(A ∩ B) and P(A ∪ B).', marks: 3, marks_scheme: '1 mark: for independent events P(A ∩ B) = P(A) × P(B) = 0.2. 1 mark: use P(A ∪ B) = P(A) + P(B) − P(A ∩ B). 1 mark: P(A ∪ B) = 0.4 + 0.5 − 0.2 = 0.7.' },
      { q: 'Events A and B: \\(P(A)=0.4\\), \\(P(B)=0.3\\), \\(P(A\\cup B)=0.6\\). Find \\(P(A\\cap B)\\).', marks: 2, modelAnswer: 'Addition rule: \\(P(A\\cup B)=P(A)+P(B)-P(A\\cap B)\\). So \\(0.6=0.7-P(A\\cap B)\\), giving \\(P(A\\cap B)=0.1\\).' },
      { q: 'Mutually exclusive events: \\(P(A)=0.35\\), \\(P(B)=0.25\\). Find \\(P(A\\cup B)\\).', marks: 2, modelAnswer: '\\(P(A\\cap B)=0\\). \\(P(A\\cup B)=0.35+0.25=0.60\\).' },
      { q: '\\(P(A)=0.6\\), \\(P(B)=0.4\\), \\(P(A\\cap B)=0.24\\). Find \\(P(A|B)\\) and state whether A and B are independent.', marks: 3, modelAnswer: '\\(P(A|B)=\\frac{0.24}{0.4}=0.6\\). Since \\(P(A|B)=P(A)=0.6\\), knowing B has occurred does not change the probability of A, so A and B ARE independent.' },
    ],
    amber: [
      { q: 'A bag contains 5 red and 3 blue balls. Two balls are drawn at random without replacement. Find the probability that exactly one is red.', marks: 4, marks_scheme: '1 mark: identify the two cases, red then blue and blue then red. 1 mark: P(red then blue) = (5/8)(3/7) = 15/56. 1 mark: P(blue then red) = (3/8)(5/7) = 15/56. 1 mark: total = 30/56 = 15/28.' },
      { q: '\\(P(A)=0.45\\), \\(P(B)=0.30\\), \\(P(A\\cap B)=0.12\\). Find (a)\\(P(A|B)\\), (b)\\(P(B|A)\\), (c) are A, B independent?', marks: 5, modelAnswer: '(a) \\(P(A|B)=\\frac{0.12}{0.30}=0.4\\). (b) \\(P(B|A)=\\frac{0.12}{0.45}=\\frac{4}{15}\\approx 0.267\\). (c) For independence \\(P(A|B)=P(A)\\), but \\(0.4\\neq 0.45\\), so NOT independent.' },
      { q: 'Box: 5 red and 3 blue counters. Two drawn without replacement. (a) Draw tree diagram. (b) Find \\(P(\\text{both same colour})\\). (c) Find \\(P(\\text{first red}|\\text{different colours})\\).', marks: 6, modelAnswer: '(a) First R:5/8, B:3/8. Given R: R:4/7,B:3/7. Given B: R:5/7,B:2/7.\n(b) P(RR)=20/56, P(BB)=6/56. P(same)=26/56=13/28.\n(c) P(diff)=15/28. P(first R ∩ diff)=P(RB)=15/56. P(first R|diff)=15/56÷15/28=1/2.', diagram: 'true' },
      { q: 'A disease affects 1% of a population. A test gives a positive result for 95% of people who have the disease and for 2% of people who do not. A person chosen at random tests positive. Find the probability that they have the disease.', marks: 6, modelAnswer: 'P(D)=0.01, P(D′)=0.99.\nP(+|D)=0.95, P(+|D′)=0.02 (since specificity=0.98).\nP(+)=0.95(0.01)+0.02(0.99)=0.0095+0.0198=0.0293.\nP(D|+)=P(+|D)P(D)/P(+)=0.0095/0.0293≈0.324.\nOnly about 32.4% of positive tests indicate true disease.' },
    ],
    red: [
      { q: 'A screening test is 95% accurate in both directions, and 1% of the population has the condition. Find the probability that a person who tests positive actually has the condition, and comment on your answer.', marks: 6, marks_scheme: '1 mark: P(has condition and tests positive) = 0.01 × 0.95 = 0.0095. 1 mark: P(no condition and tests positive) = 0.99 × 0.05 = 0.0495. 1 mark: P(tests positive) = 0.0095 + 0.0495 = 0.059. 1 mark: apply conditional probability P(condition | positive) = 0.0095/0.059. 1 mark: probability ≈ 0.161. 1 mark: comment that despite the test being 95% accurate, most positives are false positives because the condition is rare.' },
      { q: 'Prove that if A and B are independent, then A and B′ are also independent.', marks: 6, modelAnswer: 'Need: P(A∩B′)=P(A)P(B′).\nBy partition: P(A)=P(A∩B)+P(A∩B′).\nSo P(A∩B′)=P(A)−P(A∩B)=P(A)−P(A)P(B)=P(A)(1−P(B))=P(A)P(B′). ✓' },
    ],
  },

  '2.4': {
    green: [
      { q: 'For X ~ B(10, 0.4), calculate P(X = 3) and state the mean of X.', marks: 3, marks_scheme: '1 mark: use the binomial probability ¹⁰C₃ (0.4)³ (0.6)⁷. 1 mark: P(X = 3) ≈ 0.215. 1 mark: mean = np = 10 × 0.4 = 4.' },
      { q: '\\(X\\sim B(10,0.3)\\). Find \\(P(X=4)\\).', marks: 3, modelAnswer: '\\(P(X=4)=\\binom{10}{4}(0.3)^4(0.7)^6=210\\times0.0081\\times0.117649\\approx 0.2001\\).' },
      { q: '\\(X\\sim N(40,25)\\). Find \\(P(X<45)\\).', marks: 3, modelAnswer: 'Standardise: \\(Z=\\frac{X-\\mu}{\\sigma}=\\frac{45-40}{5}=1\\).\n\\(P(X<45)=P(Z<1)=0.8413\\) (from standard normal tables).' },
      { q: '\\(X\\sim N(60,16)\\). Find \\(P(X>64)\\).', marks: 3, modelAnswer: '\\(\\sigma=4\\). \\(Z=\\frac{64-60}{4}=1\\).\n\\(P(X>64)=P(Z>1)=1-P(Z<1)=1-0.8413=0.1587\\).' },
    ],
    amber: [
      { q: 'State three conditions that must hold for a situation to be modelled by a binomial distribution.', marks: 3, marks_scheme: '1 mark: a fixed number of trials. 1 mark: exactly two outcomes per trial, success and failure. 1 mark: the probability of success is the same each trial and the trials are independent. (Accept independence as a separate third condition in place of constant probability.)' },
      { q: '\\(X\\sim N(\\mu, 49)\\). Given \\(P(X<30)=0.1587\\), find \\(\\mu\\).', marks: 4, modelAnswer: '\\(\\sigma=7\\). \\(P(X<30)=0.1587=P(Z<-1)\\). So \\(Z=-1\\) corresponds to \\(x=30\\).\n\\(\\frac{30-\\mu}{7}=-1 \\Rightarrow 30-\\mu=-7 \\Rightarrow \\mu=37\\).' },
      { q: '\\(X\\sim N(120, 25)\\). Find \\(P(115<X<130)\\).', marks: 4, modelAnswer: '\\(\\sigma=5\\).\n\\(Z_1=\\frac{115-120}{5}=-1\\), \\(Z_2=\\frac{130-120}{5}=2\\).\n\\(P(-1<Z<2)=P(Z<2)-P(Z<-1)=0.9772-0.1587=0.8185\\).' },
      { q: '\\(X\\sim B(15,0.3)\\). Find (a)\\(P(X\\geq5)\\), (b)\\(P(3\\leq X\\leq7)\\).', marks: 5, modelAnswer: '(a) P(X≤4)=0.5155. P(X≥5)=1−0.5155=0.4845.\n(b) P(X≤7)=0.9500, P(X≤2)=0.1268. P(3≤X≤7)=0.9500−0.1268=0.8232.' },
    ],
    red: [
      { q: 'The random variable X has X ~ N(50, 16) and Y = 3X + 2. State the distribution of Y, justifying the mean and variance. Explain also why the points of inflection of the curve of X lie at 46 and 54.', marks: 6, marks_scheme: '1 mark: a linear transformation of a Normal variable is Normal. 1 mark: mean of Y = 3 × 50 + 2 = 152. 1 mark: variance of Y = 3² × 16 = 144. 1 mark: state Y ~ N(152, 144). 1 mark: the points of inflection of a Normal curve lie one standard deviation either side of the mean. 1 mark: σ = √16 = 4, so they are at 50 ± 4, i.e. 46 and 54.' },
      { q: '\\(X\\sim N(\\mu,\\sigma^2)\\). Given \\(P(X<25)=0.3\\) and \\(P(X>45)=0.15\\), find \\(\\mu\\) and \\(\\sigma\\).', marks: 7, modelAnswer: 'P(X<25)=0.30 → z=−0.5244.\nP(X>45)=0.15 → P(X<45)=0.85 → z=1.0364.\n\n\\(\\frac{25-\\mu}{\\sigma}=-0.5244\\) ...(i)\n\\(\\frac{45-\\mu}{\\sigma}=1.0364\\) ...(ii)\n\n(ii)−(i): \\(\\frac{20}{\\sigma}=1.5608 \\Rightarrow \\sigma=12.81\\).\nFrom (i): \\(\\mu=25+0.5244\\times12.81=25+6.717=31.72\\approx31.7\\).' },
    ],
  },

  '2.5': {
    green: [
      { q: 'A coin is suspected of being biased towards heads. State suitable null and alternative hypotheses, and say whether the test is one-tailed or two-tailed.', marks: 3, marks_scheme: '1 mark: H₀: p = 0.5. 1 mark: H₁: p > 0.5. 1 mark: the test is one-tailed, since a direction of bias is specified.' },
      { q: 'State the difference between a one-tailed and a two-tailed hypothesis test in the context of the binomial distribution.', marks: 2, modelAnswer: 'A one-tailed test tests whether the parameter has increased (H₁: p>p₀) or decreased (H₁: p<p₀) — in a specific direction.\n\nA two-tailed test tests whether the parameter has changed in either direction (H₁: p≠p₀), so the critical region is split between both tails.' },
      { q: 'A coin is suspected of being biased towards heads. A researcher flips it 20 times and observes 14 heads. State \\(H_0\\) and \\(H_1\\) for a one-tailed test.', marks: 2, modelAnswer: '\\(H_0: p=0.5\\) (the coin is fair).\n\\(H_1: p>0.5\\) (the coin is biased towards heads).\n\nThis is a one-tailed test because we are specifically testing whether p is greater than 0.5.' },
      { q: 'State what is meant by the <em>significance level</em> of a hypothesis test.', marks: 2, modelAnswer: 'The significance level is the probability of rejecting the null hypothesis when it is actually true (a Type I error). It is set before the test is conducted and defines how extreme the data must be to reject H₀. Common significance levels are 5% (0.05) and 1% (0.01).' },
    ],
    amber: [
      { q: 'Explain what is meant by the significance level of a hypothesis test, and state what it means to reject the null hypothesis at the 5% level.', marks: 4, marks_scheme: '1 mark: the significance level is the probability of incorrectly rejecting the null hypothesis when it is in fact true. 1 mark: at the 5% level the critical region has probability at most 0.05 under H₀. 1 mark: rejecting H₀ means the observed result is unlikely, with probability at most 0.05, if H₀ were true. 1 mark: state that this is evidence against H₀, not proof that it is false.' },
      { q: 'Find the critical region for a test of \\(H_0:p=0.35\\), \\(H_1:p<0.35\\) at the 5% significance level, where \\(X\\sim B(20,0.35)\\). State the actual significance level.', marks: 5, modelAnswer: 'Lower tail: need largest c such that P(X≤c)≤0.05.\n\nP(X≤3)=0.0444 ≤ 0.05 ✓\nP(X≤4)=0.1182 > 0.05 ✗\n\nCritical region: X≤3.\n\nActual significance level = P(X≤3) = 0.0444 = 4.44%.' },
      { q: 'A medical treatment is known to be effective in 40% of cases. A researcher develops a new treatment and tests it on 20 patients. 11 recover.\n\nTest at the 5% significance level whether the new treatment is more effective.', marks: 6, modelAnswer: '\\(H_0:p=0.4\\) (same effectiveness as old treatment).\n\\(H_1:p>0.4\\) (new treatment is more effective).\n\nSignificance level: 5%. X~B(20,0.4) under H₀.\n\np-value = P(X≥11) = 1−P(X≤10) = 1−0.8725 = 0.1275.\n\n0.1275 > 0.05, so we do NOT reject H₀.\n\nConclusion: There is insufficient evidence at the 5% significance level to conclude that the new treatment is more effective than the original.' },
      { q: 'The PMCC for a sample of n=18 pairs is r=0.52. Test at the 5% significance level whether there is a positive linear correlation between the two variables in the population.', marks: 5, modelAnswer: 'H₀: ρ=0 (no linear correlation). H₁: ρ>0. One-tailed test, n=18, 5% level.\n\nCritical value from table: for n=18, 5% one-tailed, critical value=0.4000.\n\nSince r=0.52>0.4000, we reject H₀.\n\nConclusion: There is sufficient evidence at the 5% significance level of positive linear correlation between the two variables in the population.' },
    ],
    red: [
      { q: 'A random sample of 25 observations is drawn from a population modelled by N(μ, 100). Test, at the 5% significance level, the hypotheses H₀: μ = 40 against H₁: μ > 40, given a sample mean of 44.', marks: 6, marks_scheme: '1 mark: under H₀ the sample mean is Normally distributed with mean 40. 1 mark: variance of the sample mean = 100/25 = 4, so the standard deviation is 2. 1 mark: calculate the test statistic z = (44 − 40)/2. 1 mark: z = 2. 1 mark: compare with the one-tailed 5% critical value 1.645, and note 2 > 1.645. 1 mark: reject H₀; there is evidence at the 5% level that the population mean exceeds 40.' },
      { q: 'Find the two-tailed critical region for \\(H_0:p=0.3\\), \\(H_1:p\\neq0.3\\) at the 5% significance level with \\(X\\sim B(25,0.3)\\). State the actual significance level.', marks: 7, modelAnswer: 'Two-tailed: 2.5% in each tail under B(25,0.3).\n\nLower tail: largest c₁ with P(X≤c₁)≤0.025.\nP(X≤3)=0.0332>0.025; P(X≤2)=0.0090≤0.025. Lower critical: X≤2.\n\nUpper tail: smallest c₂ with P(X≥c₂)≤0.025, i.e. P(X≤c₂−1)≥0.975.\nP(X≤11)=0.9558<0.975; P(X≤12)=0.9825≥0.975. Upper critical: X≥13.\n\nCritical region: X≤2 or X≥13.\n\nActual significance level = P(X≤2)+P(X≥13) = 0.0090+(1−0.9825) = 0.0090+0.0175 = 0.0265 = 2.65%.' },
    ],
  },

  '3.1': {
    green: [
      { q: 'Explain what is meant by modelling an object as a particle, and state one situation in which this assumption would be unreasonable.', marks: 3, marks_scheme: '1 mark: a particle has mass but negligible size. 1 mark: so all forces may be taken to act at a single point and rotation is ignored. 1 mark: any reasonable situation where size or rotation matters, e.g. a ladder leaning against a wall, or a spinning ball.' },
      { q: 'A ball is modelled as a particle. State what this assumption means in terms of the physical properties of the ball.', marks: 2, modelAnswer: 'A particle is a point mass — it has mass but no size or dimensions. This means the ball\'s shape and rotational effects are ignored, and all forces act through a single point.' },
      { q: 'A string is described as light and inextensible. State the meaning of each of these two properties.', marks: 2, modelAnswer: 'Light means the string has negligible mass so its weight is ignored. Inextensible means the string does not stretch, so all connected particles have the same speed and acceleration.' },
      { q: 'State what is meant by a smooth surface in a mechanics problem.', marks: 2, modelAnswer: 'A smooth surface has no friction — it exerts only a normal reaction force perpendicular to the surface on the object in contact with it.' },
    ],
    amber: [
      { q: 'A string in a pulley problem is described as "light and inextensible" and the pulley as "smooth". Explain what each of these three assumptions allows you to deduce.', marks: 4, marks_scheme: '1 mark: light means the string has negligible mass. 1 mark: so the tension is unchanged along its length. 1 mark: inextensible means the connected particles have accelerations of equal magnitude. 1 mark: smooth means there is no friction at the pulley, so the tension is the same on both sides.' },
      { q: 'A car is modelled as a particle moving along a straight road. State two limitations of this model.', marks: 4, modelAnswer: '(1) Modelling as a particle ignores the size of the car, so effects such as the distribution of the car\'s weight across its four wheels cannot be considered — moments and turning effects are lost. (2) The model ignores air resistance and the shape of the car, which in reality significantly affect the motion at higher speeds. Other valid answers: ignores the car\'s turning/rotation, assumes constant cross-section of road, ignores internal forces within the car.' },
      { q: 'A string connecting two particles over a pulley is modelled as light and inextensible. Explain how the results of the calculation would differ if the string had mass.', marks: 4, modelAnswer: 'If the string had mass, the tension would not be constant throughout — it would vary along the string because the weight of the string contributes to the net force at each point. The equation of motion would need to account for the string\'s weight, making the problem significantly more complex. The calculated acceleration would be smaller than predicted by the light-string model because additional force is needed to accelerate the string\'s own mass. The tension at the top of the string would be greater than at the bottom.' },
      { q: 'A ball is dropped from a tall building and modelled as a particle with no air resistance. State two ways in which this model is unrealistic and explain the effect of each on the predicted motion.', marks: 4, modelAnswer: '(1) Air resistance is ignored: in reality air resistance increases with speed, opposing the motion, so the real ball reaches a terminal velocity and falls more slowly than predicted — the model overestimates the final speed. (2) The ball is treated as a point particle with no size: in reality the ball has volume and experiences aerodynamic drag based on its cross-sectional area and shape, which again reduces its acceleration.' },
    ],
    red: [
      { q: 'A speed is quoted as 36 km h⁻¹. Convert it to SI base units, showing your working, and state the SI unit of force in terms of base units.', marks: 4, marks_scheme: '1 mark: 36 km = 36000 m and 1 hour = 3600 s. 1 mark: divide to obtain 36000/3600. 1 mark: speed = 10 m s⁻¹. 1 mark: the newton is equivalent to kg m s⁻².' },
      { q: 'A parcel is dropped from a hovering helicopter. In a first model it is a particle falling freely under gravity. (a) State two assumptions in this model. (b) The parcel is dropped from 40 m. Find the predicted time to reach the ground, using \\(g=9.8\\) m s\\(^{-2}\\). (c) The measured time is 3.4 s. Explain which assumption is most likely to be responsible and suggest a refinement to the model.', marks: 7, modelAnswer: '(a) There is no air resistance, and the parcel has no size so rotation can be ignored (also: \\(g\\) is constant; there is no wind). (b) \\(40=\\frac12(9.8)t^2\\), so \\(t^2=8.163\\) and \\(t=2.86\\) s. (c) The real time is longer, so the real acceleration must be smaller than \\(g\\). Air resistance acts upwards on the parcel and reduces the resultant force. The model could be refined by including a resistance force, for example one proportional to the speed, so that \\(m\\frac{dv}{dt}=mg-kv\\).' },
    ],
  },

  '3.2': {
    green: [
      { q: 'A particle starts from rest and accelerates uniformly at 2 m s⁻² for 5 s. Find its final velocity and the distance travelled.', marks: 4, marks_scheme: '1 mark: use v = u + at with u = 0. 1 mark: v = 10 m s⁻¹. 1 mark: use s = ut + ½at². 1 mark: s = 25 m.' },
      { q: 'A particle starts from rest and accelerates uniformly at \\(3 \\text{ m s}^{-2}\\). Find its velocity after \\(5\\) seconds.', marks: 2, modelAnswer: 'Using \\(v = u + at\\): \\(u = 0\\), \\(a = 3\\) m s\\(^{-2}\\), \\(t = 5\\) s. \\(v = 0 + 3 \\times 5 = 15 \\text{ m s}^{-1}\\).' },
      { q: 'A car accelerates from \\(10 \\text{ m s}^{-1}\\) to \\(30 \\text{ m s}^{-1}\\) in \\(8\\) seconds. Find: (a) the acceleration, (b) the distance travelled.', marks: 4, modelAnswer: '(a) \\(v = u + at\\): \\(30 = 10 + 8a\\) so \\(a = \\dfrac{20}{8} = 2.5 \\text{ m s}^{-2}\\). (b) \\(s = ut + \\tfrac{1}{2}at^2 = 10(8) + \\tfrac{1}{2}(2.5)(64) = 80 + 80 = 160 \\text{ m}\\). Check: \\(v^2 = u^2 + 2as \\Rightarrow 900 = 100 + 5s \\Rightarrow s = 160\\) m. Confirmed.' },
      { q: 'A ball is thrown vertically upward with initial speed \\(14.7 \\text{ m s}^{-1}\\). Find the time taken to reach maximum height. Use \\(g = 9.8 \\text{ m s}^{-2}\\).', marks: 3, modelAnswer: 'At maximum height, \\(v = 0\\). Taking upward as positive: \\(u = 14.7\\), \\(a = -9.8\\), \\(v = 0\\). \\(v = u + at\\): \\(0 = 14.7 - 9.8t\\) so \\(t = \\dfrac{14.7}{9.8} = 1.5 \\text{ s}\\).' },
    ],
    amber: [
      { q: 'A car travelling at 20 m s⁻¹ decelerates uniformly at 4 m s⁻² until it stops. Find the time taken and the distance travelled.', marks: 4, marks_scheme: '1 mark: use v = u + at with v = 0, u = 20, a = −4. 1 mark: t = 5 s. 1 mark: use s = ½(u + v)t or v² = u² + 2as. 1 mark: s = 50 m.' },
      { q: 'A particle accelerates from rest at \\(3 \\text{ m s}^{-2}\\) for \\(10\\) s, then decelerates uniformly to rest. The total distance covered is \\(300\\) m. Find the deceleration.', marks: 5, modelAnswer: 'Phase 1: \\(u=0, a=3, t=10\\). \\(v_1 = 0 + 3(10) = 30 \\text{ m s}^{-1}\\). \\(s_1 = \\tfrac{1}{2}(3)(100) = 150\\) m. Phase 2: \\(u_2=30, v_2=0, s_2 = 300 - 150 = 150\\) m. \\(v^2 = u^2 + 2as\\): \\(0 = 900 + 2a(150)\\). \\(300a = -900\\). \\(a = -3 \\text{ m s}^{-2}\\). Deceleration = \\(3 \\text{ m s}^{-2}\\).' },
      { q: 'A stone is thrown vertically downward from the top of a cliff with speed \\(5 \\text{ m s}^{-1}\\). It hits the sea below after \\(3\\) seconds. Find: (a) the height of the cliff, (b) the speed of impact. Use \\(g = 9.8 \\text{ m s}^{-2}\\).', marks: 5, modelAnswer: 'Taking downward as positive, \\(u = 5\\), \\(a = 9.8\\). (a) \\(s = ut + \\tfrac{1}{2}at^2 = 5(3) + \\tfrac{1}{2}(9.8)(9) = 15 + 44.1 = 59.1\\) m. (b) \\(v = u + at = 5 + 9.8(3) = 5 + 29.4 = 34.4 \\text{ m s}^{-1}\\). Check: \\(v^2 = 25 + 2(9.8)(59.1) = 25 + 1158.36 = 1183.36\\), \\(v = 34.4\\) m s\\(^{-1}\\). Confirmed.' },
      { q: 'A particle moves with velocity \\(v = 3t^2 - 6t\\) m/s. When \\(t = 0\\), the particle is at the origin. Find the displacement at \\(t = 4\\).', marks: 4, modelAnswer: 'Integrate: \\(s = \\int (3t^2 - 6t)\\, dt = t^3 - 3t^2 + C\\). At \\(t = 0\\), \\(s = 0\\), so \\(C = 0\\). At \\(t = 4\\): \\(s = 64 - 48 = 16\\) m.' },
    ],
    red: [
      { q: 'A particle moves so that its displacement from the origin is s = t³ − 6t² + 9t metres at time t seconds. Find the times at which it is instantaneously at rest, and the total distance travelled between t = 0 and t = 4.', marks: 6, marks_scheme: '1 mark: differentiate to get v = 3t² − 12t + 9. 1 mark: set v = 0 and factorise to 3(t − 1)(t − 3) = 0. 1 mark: at rest at t = 1 and t = 3. 1 mark: evaluate s at t = 0, 1, 3, 4 giving 0, 4, 0, 4. 1 mark: recognise the direction reverses, so add the magnitudes 4 + 4 + 4. 1 mark: total distance = 12 m (note the displacement is only 4 m).' },
      { q: 'Particle P is projected vertically upward from ground level with speed \\(25 \\text{ m s}^{-1}\\) at time \\(t = 0\\). Particle Q is projected vertically upward from the same point with speed \\(15 \\text{ m s}^{-1}\\) at time \\(t = T\\). They collide at height \\(10\\) m, with Q still moving upwards. Find \\(T\\) and the time of collision. Use \\(g = 9.8 \\text{ m s}^{-2}\\).', marks: 8, modelAnswer: 'First check Q can reach 10 m: the maximum height of Q is \\(\\dfrac{15^2}{2(9.8)} = 11.48\\) m \\(>10\\) m, so a collision at 10 m is possible.\n\nParticle P at height 10 m: \\(10 = 25t_P - 4.9t_P^2\\), so \\(4.9t_P^2 - 25t_P + 10 = 0\\) and \\(t_P = \\dfrac{25 \\pm \\sqrt{625-196}}{9.8} = \\dfrac{25 \\pm \\sqrt{429}}{9.8}\\). This gives \\(t_P = 0.438\\) s (going up) or \\(t_P = 4.664\\) s (coming down).\n\nParticle Q at height 10 m, \\(\\tau\\) seconds after its own launch: \\(4.9\\tau^2 - 15\\tau + 10 = 0\\), so \\(\\tau = \\dfrac{15 \\pm \\sqrt{225-196}}{9.8} = \\dfrac{15 \\pm \\sqrt{29}}{9.8}\\). Q is still going up, so \\(\\tau = 0.981\\) s.\n\nSince \\(T = t_P - \\tau\\) must be positive, \\(t_P\\) must be the larger root: \\(t_P = 4.664\\) s (P is on the way down).\n\n\\(T = 4.664 - 0.981 = 3.68\\) s (3 s.f.), and the collision occurs at \\(t = 4.66\\) s after P was launched.' },
    ],
  },

  '3.3': {
    green: [
      { q: 'A particle has position vector r = 3t i + t² j. Find its velocity and its speed when t = 2.', marks: 4, marks_scheme: '1 mark: differentiate to get v = 3i + 2t j. 1 mark: at t = 2, v = 3i + 4j. 1 mark: speed = √(3² + 4²). 1 mark: speed = 5.' },
      { q: 'A particle has velocity \\(\\mathbf{v}=6\\mathbf{i}-8\\mathbf{j}\\) m s\\(^{-1}\\). Find its speed and the angle its direction of motion makes with the \\(\\mathbf{i}\\) direction.', marks: 3, modelAnswer: 'Speed \\(=\\sqrt{6^2+(-8)^2}=10\\) m s\\(^{-1}\\). The angle is \\(\\tan^{-1}\\frac{8}{6}=53.1°\\), below the \\(\\mathbf{i}\\) direction.' },
      { q: 'A particle starts at the origin with velocity \\((2\\mathbf{i}+\\mathbf{j})\\) m s\\(^{-1}\\) and has constant acceleration \\((\\mathbf{i}-2\\mathbf{j})\\) m s\\(^{-2}\\). Find its velocity after 3 seconds.', marks: 2, modelAnswer: '\\(\\mathbf{v}=\\mathbf{u}+\\mathbf{a}t=(2\\mathbf{i}+\\mathbf{j})+3(\\mathbf{i}-2\\mathbf{j})=5\\mathbf{i}-5\\mathbf{j}\\) m s\\(^{-1}\\).' },
      { q: 'The position vector of a particle is \\(\\mathbf{r}=t^3\\mathbf{i}+4t\\mathbf{j}\\) metres at time \\(t\\) seconds. Find its acceleration when \\(t=2\\).', marks: 3, modelAnswer: '\\(\\mathbf{v}=3t^2\\mathbf{i}+4\\mathbf{j}\\) and \\(\\mathbf{a}=6t\\mathbf{i}\\). When \\(t=2\\), \\(\\mathbf{a}=12\\mathbf{i}\\) m s\\(^{-2}\\).' },
    ],
    amber: [
      { q: 'A particle has position vector r = 2t i + (t² − 1) j. Find the Cartesian equation of its path and describe the curve.', marks: 4, marks_scheme: '1 mark: write x = 2t and y = t² − 1. 1 mark: rearrange to t = x/2. 1 mark: substitute to give y = x²/4 − 1. 1 mark: describe as a parabola.' },
      { q: 'A particle has velocity \\(\\mathbf{v}=(2t-6)\\mathbf{i}+3t^2\\mathbf{j}\\) m s\\(^{-1}\\) and is at the point with position vector \\(5\\mathbf{i}\\) metres when \\(t=0\\). Find its position vector when \\(t=2\\).', marks: 4, modelAnswer: 'Integrate: \\(\\mathbf{r}=(t^2-6t)\\mathbf{i}+t^3\\mathbf{j}+\\mathbf{c}\\). At \\(t=0\\), \\(\\mathbf{r}=5\\mathbf{i}\\), so \\(\\mathbf{c}=5\\mathbf{i}\\). At \\(t=2\\): \\(\\mathbf{r}=(4-12+5)\\mathbf{i}+8\\mathbf{j}=-3\\mathbf{i}+8\\mathbf{j}\\) metres.' },
      { q: 'A particle has position vector \\(\\mathbf{r}=(t^2-4t)\\mathbf{i}+(t^2+1)\\mathbf{j}\\) metres. Find the time at which it is moving parallel to \\(\\mathbf{j}\\), and its speed at that time.', marks: 4, modelAnswer: '\\(\\mathbf{v}=(2t-4)\\mathbf{i}+2t\\mathbf{j}\\). It moves parallel to \\(\\mathbf{j}\\) when the \\(\\mathbf{i}\\) component is zero: \\(2t-4=0\\), so \\(t=2\\). Then \\(\\mathbf{v}=4\\mathbf{j}\\), so the speed is 4 m s\\(^{-1}\\).' },
      { q: 'A particle has position vector \\(\\mathbf{r}=2t\\mathbf{i}+(6t-t^2)\\mathbf{j}\\) metres. Find the cartesian equation of its path and its greatest displacement in the \\(\\mathbf{j}\\) direction.', marks: 5, modelAnswer: '\\(x=2t\\), so \\(t=\\frac{x}{2}\\). Then \\(y=6\\left(\\frac{x}{2}\\right)-\\frac{x^2}{4}=3x-\\frac{x^2}{4}\\). \\(\\frac{dy}{dt}=6-2t=0\\) when \\(t=3\\), giving \\(y=18-9=9\\) metres.' },
    ],
    red: [
      { q: 'Particle A has position vector (t + 1)i + 2t j and particle B has position vector (3t − 1)i + (t + 1)j. Show that they collide, and state the time and position of the collision.', marks: 5, marks_scheme: '1 mark: equate the i-components, t + 1 = 3t − 1. 1 mark: solve to give t = 1. 1 mark: equate the j-components, 2t = t + 1, also giving t = 1. 1 mark: state that both components agree at the same time, so a collision occurs at t = 1. 1 mark: substitute to find the position 2i + 2j.' },
      { q: 'Ship A has position vector \\((2t\\mathbf{i}+3t\\mathbf{j})\\) km and ship B has position vector \\(((20-2t)\\mathbf{i}+(5+t)\\mathbf{j})\\) km, where \\(t\\) is in hours. Find the time at which the ships are closest and the distance between them at that time.', marks: 8, modelAnswer: '\\(\\overrightarrow{AB}=(20-4t)\\mathbf{i}+(5-2t)\\mathbf{j}\\). So \\(d^2=(20-4t)^2+(5-2t)^2=20t^2-180t+425\\). Differentiate: \\(\\frac{d(d^2)}{dt}=40t-180=0\\), so \\(t=4.5\\) hours. This is a minimum because the coefficient of \\(t^2\\) is positive. At \\(t=4.5\\): \\(\\overrightarrow{AB}=2\\mathbf{i}-4\\mathbf{j}\\), so \\(d=\\sqrt{4+16}=2\\sqrt5\\approx4.47\\) km.' },
    ],
  },

  '3.4': {
    green: [
      { q: 'State three standard modelling assumptions used for projectile motion.', marks: 3, marks_scheme: '1 mark: there is no air resistance. 1 mark: the projectile is modelled as a particle. 1 mark: gravity is constant in magnitude and always acts in the same direction (accept either as the third).' },
      { q: 'A ball is thrown horizontally from the top of a cliff 45 m high with speed 20 m/s. Find the time of flight. (\\(g = 9.8\\) m/s²)', marks: 3, modelAnswer: 'Vertical motion from rest: \\(s = \\frac{1}{2}g t^2\\). \\(45 = \\frac{1}{2}(9.8)t^2\\). \\(t^2 = \\dfrac{90}{9.8} = \\dfrac{450}{49}\\). \\(t = \\dfrac{\\sqrt{450}}{7} = \\dfrac{15\\sqrt{2}}{7} \\approx 3.03\\) s.', diagram: 'true' },
      { q: 'A stone is thrown horizontally at 15 m/s from a height of 20 m. Find the horizontal range. (\\(g = 9.8\\) m/s²)', marks: 4, modelAnswer: 'First find time: \\(20 = \\frac{1}{2}(9.8)t^2\\), so \\(t^2 = \\dfrac{40}{9.8}\\), \\(t = \\sqrt{\\dfrac{40}{9.8}} \\approx 2.020\\) s. Horizontal range: \\(R = 15t = 15 \\times 2.020 \\approx 30.3\\) m.', diagram: 'true' },
      { q: 'A ball is projected at \\(30°\\) to the horizontal with speed 20 m/s. Find the maximum height reached. (\\(g = 9.8\\) m/s²)', marks: 3, modelAnswer: 'Vertical component: \\(u_y = 20\\sin 30° = 10\\) m/s. At max height, \\(v_y = 0\\). Use \\(v^2 = u^2 - 2gs\\): \\(0 = 100 - 2(9.8)H\\), so \\(H = \\dfrac{100}{19.6} \\approx 5.10\\) m.' },
    ],
    amber: [
      { q: 'A ball is projected at 20 m s⁻¹ at 30° above the horizontal from level ground. Taking g = 9.8, find the maximum height reached and the time of flight.', marks: 5, marks_scheme: '1 mark: vertical component of initial velocity = 20 sin 30° = 10 m s⁻¹. 1 mark: at maximum height the vertical velocity is zero, so use v² = u² + 2as. 1 mark: maximum height = 10²/(2 × 9.8) = 5.10 m (3 s.f.). 1 mark: time of flight = 2u sin θ/g. 1 mark: time of flight = 20/9.8 = 2.04 s (3 s.f.).' },
      { q: 'A particle is projected from ground level at speed 30 m/s at angle \\(40°\\) to the horizontal. Find (a) the maximum height, (b) the range. (\\(g = 9.8\\) m/s²)', marks: 6, modelAnswer: '\\(u_x = 30\\cos 40° \\approx 22.98\\) m/s; \\(u_y = 30\\sin 40° \\approx 19.28\\) m/s. (a) Max height: \\(H = \\dfrac{u_y^2}{2g} = \\dfrac{19.28^2}{19.6} \\approx \\dfrac{371.7}{19.6} \\approx 18.97\\) m. (b) Time of flight: \\(T = \\dfrac{2u_y}{g} = \\dfrac{2 \\times 19.28}{9.8} \\approx 3.935\\) s. Range: \\(R = u_x T \\approx 22.98 \\times 3.935 \\approx 90.4\\) m.', diagram: 'true' },
      { q: 'A ball is projected from a point on a cliff 60 m above the sea at an angle of \\(30°\\) above the horizontal with speed 20 m/s. Find the time of flight until it hits the sea. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Taking upward as positive, downward displacement = 60 m. \\(u_y = 20\\sin 30° = 10\\) m/s. Vertical: \\(-60 = 10t - \\frac{1}{2}(9.8)t^2\\). Rearrange: \\(4.9t^2 - 10t - 60 = 0\\). Discriminant: \\(100 + 4(4.9)(60) = 100 + 1176 = 1276\\). \\(t = \\dfrac{10 + \\sqrt{1276}}{9.8} = \\dfrac{10 + 35.72}{9.8} \\approx \\dfrac{45.72}{9.8} \\approx 4.67\\) s.', diagram: 'true' },
      { q: 'A particle is projected with speed 25 m/s at \\(35°\\) to the horizontal. Find the time(s) when the particle is at a height of 10 m. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: '\\(u_y = 25\\sin 35° \\approx 14.34\\) m/s. Vertical: \\(10 = 14.34t - 4.9t^2\\). Rearrange: \\(4.9t^2 - 14.34t + 10 = 0\\). Discriminant: \\(14.34^2 - 4(4.9)(10) = 205.6 - 196 = 9.6\\). \\(t = \\dfrac{14.34 \\pm \\sqrt{9.6}}{9.8} = \\dfrac{14.34 \\pm 3.098}{9.8}\\). So \\(t \\approx 1.78\\) s or \\(t \\approx 1.15\\) s.' },
    ],
    red: [
      { q: 'A projectile is launched from the origin at speed u and angle θ. Derive the Cartesian equation of its path, and hence explain why the path is a parabola.', marks: 6, marks_scheme: '1 mark: horizontal displacement x = u cos θ · t. 1 mark: vertical displacement y = u sin θ · t − ½gt². 1 mark: rearrange the first to t = x/(u cos θ). 1 mark: substitute into the second. 1 mark: obtain y = x tan θ − gx²/(2u² cos²θ). 1 mark: this is a quadratic in x with a negative x² coefficient, so the path is a parabola.' },
      { q: 'Show that the range of a projectile on a horizontal plane is maximised when \\(\\theta = 45°\\). (\\(g = 9.8\\) m/s²)', marks: 6, modelAnswer: 'Range: \\(R = \\dfrac{U^2 \\sin 2\\theta}{g}\\). To maximise \\(R\\), we maximise \\(\\sin 2\\theta\\). The maximum value of \\(\\sin 2\\theta\\) is 1, which occurs when \\(2\\theta = 90°\\), i.e. \\(\\theta = 45°\\). Maximum range: \\(R_{\\max} = \\dfrac{U^2}{g}\\). QED.' },
    ],
  },

  '3.5': {
    green: [
      { q: 'A block of mass 5 kg rests on a rough horizontal surface with coefficient of friction 0.4. Taking g = 9.8, find the normal reaction and the maximum possible frictional force.', marks: 4, marks_scheme: '1 mark: resolve vertically, R = mg. 1 mark: R = 49 N. 1 mark: maximum friction = μR. 1 mark: maximum friction = 0.4 × 49 = 19.6 N.' },
      { q: 'A block of mass 5 kg rests on a rough horizontal surface. The coefficient of friction is \\(\\mu = 0.3\\). Find the maximum friction force. (\\(g = 9.8\\) m/s²)', marks: 2, modelAnswer: 'Normal reaction: \\(R = mg = 5 \\times 9.8 = 49\\) N. Maximum friction: \\(F = \\mu R = 0.3 \\times 49 = 14.7\\) N.' },
      { q: 'A particle of mass 8 kg is on a rough horizontal surface (\\(\\mu = 0.4\\)). A horizontal force of 20 N is applied. Find the friction force and state whether the particle moves. (\\(g = 9.8\\) m/s²)', marks: 3, modelAnswer: 'Normal reaction: \\(R = 8 \\times 9.8 = 78.4\\) N. Max friction: \\(F_{\\max} = 0.4 \\times 78.4 = 31.36\\) N. Since \\(20 < 31.36\\), the particle does not move. Friction force = 20 N (opposing applied force, at equilibrium).' },
      { q: 'A box of mass 10 kg is pushed along a rough floor (\\(\\mu = 0.25\\)) by a horizontal force. Find the force required to maintain constant speed. (\\(g = 9.8\\) m/s²)', marks: 3, modelAnswer: 'Normal reaction: \\(R = 10 \\times 9.8 = 98\\) N. For constant speed, driving force = friction force = \\(\\mu R = 0.25 \\times 98 = 24.5\\) N.' },
    ],
    amber: [
      { q: 'A 10 kg block rests on a plane inclined at 30° to the horizontal. Taking g = 9.8, find the components of its weight parallel and perpendicular to the plane.', marks: 4, marks_scheme: '1 mark: weight = 10 × 9.8 = 98 N. 1 mark: component parallel to the plane = 98 sin 30°. 1 mark: parallel component = 49 N. 1 mark: perpendicular component = 98 cos 30° = 84.9 N (3 s.f.).' },
      { q: 'A particle of mass 5 kg slides down a rough inclined plane (angle \\(30°\\), \\(\\mu = 0.2\\)). Find the acceleration. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Normal reaction: \\(R = mg\\cos 30° = 5 \\times 9.8 \\times \\frac{\\sqrt{3}}{2} = 49 \\times \\frac{\\sqrt{3}}{2} \\approx 42.44\\) N. Friction (opposing motion, so acting up slope): \\(F = \\mu R = 0.2 \\times 42.44 = 8.49\\) N. Driving force down slope: \\(mg\\sin 30° = 49 \\times 0.5 = 24.5\\) N. Net force down slope: \\(24.5 - 8.49 = 16.01\\) N. Acceleration: \\(a = \\dfrac{16.01}{5} \\approx 3.20\\) m/s².', diagram: 'true' },
      { q: 'A block of mass 8 kg is pushed up a rough inclined plane (angle \\(25°\\), \\(\\mu = 0.3\\)) by a force P parallel to the slope. Find P for the block to move at constant speed. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Normal reaction: \\(R = mg\\cos 25° = 8 \\times 9.8 \\times \\cos 25° \\approx 78.4 \\times 0.9063 \\approx 71.05\\) N. Friction (opposing motion up slope, so acting down slope): \\(F = \\mu R = 0.3 \\times 71.05 \\approx 21.32\\) N. For constant speed (no acceleration), \\(P = mg\\sin 25° + F = 78.4 \\times \\sin 25° + 21.32 \\approx 78.4 \\times 0.4226 + 21.32 \\approx 33.13 + 21.32 \\approx 54.45\\) N.', diagram: 'true' },
      { q: 'A particle of mass 6 kg rests on a rough plane inclined at angle \\(\\theta\\). The particle is about to slip. If \\(\\mu = 0.45\\), find \\(\\theta\\).', marks: 4, modelAnswer: 'At limiting equilibrium on an incline: \\(\\tan\\theta = \\mu\\). So \\(\\tan\\theta = 0.45\\), giving \\(\\theta = \\arctan(0.45) \\approx 24.2°\\). (Mass is not needed as it cancels.)' },
    ],
    red: [
      { q: 'A block rests on a rough plane inclined at angle θ with coefficient of friction μ. Show that it remains at rest provided tan θ ≤ μ.', marks: 5, marks_scheme: '1 mark: resolve perpendicular to the plane, R = mg cos θ. 1 mark: resolve parallel to the plane, the component tending to move the block is mg sin θ. 1 mark: for equilibrium this must not exceed limiting friction, so mg sin θ ≤ μR. 1 mark: substitute R to give mg sin θ ≤ μ mg cos θ. 1 mark: divide by mg cos θ (positive for 0 < θ < 90°) to obtain tan θ ≤ μ.' },
      { q: 'A particle of mass 4 kg rests on a rough slope (angle \\(40°\\), \\(\\mu = 0.4\\)) under the action of a force P up the slope. Find the range of values of P for which the particle remains in equilibrium. (\\(g = 9.8\\) m/s²)', marks: 7, modelAnswer: '\\(mg\\sin 40° = 4 \\times 9.8 \\times \\sin 40° \\approx 39.2 \\times 0.6428 \\approx 25.20\\) N. \\(R = mg\\cos 40° \\approx 39.2 \\times 0.7660 \\approx 30.03\\) N. Max friction \\(= 0.4 \\times 30.03 \\approx 12.01\\) N. For particle not to slide DOWN (P + friction up \\(\\geq mg\\sin\\theta\\)): \\(P \\geq mg\\sin\\theta - F_{\\max} = 25.20 - 12.01 = 13.19\\) N. For particle not to slide UP (P \\(\\leq mg\\sin\\theta + F_{\\max}\\)): \\(P \\leq 25.20 + 12.01 = 37.21\\) N. Range: \\(13.19 \\leq P \\leq 37.21\\) N (approximately).', diagram: 'true' },
    ],
  },

  '3.6': {
    green: [
      { q: "State Newton's three laws of motion.", marks: 3, marks_scheme: '1 mark: an object continues at rest or in uniform motion in a straight line unless acted on by a resultant force. 1 mark: a resultant force F on an object of fixed mass m gives acceleration a with F = ma. 1 mark: when one object exerts a force on another, there is a reaction equal in magnitude and opposite in direction.' },
      { q: 'A particle of mass 5 kg is acted on by a resultant force of 20 N. Find the acceleration of the particle.', marks: 2, modelAnswer: 'Apply Newton\'s second law: \\(F = ma\\). \\(20 = 5a\\), so \\(a = 4\\) m/s².' },
      { q: 'Find the weight of a particle of mass 3 kg. Take \\(g = 9.8\\) m/s².', marks: 2, modelAnswer: '\\(W = mg = 3 \\times 9.8 = 29.4\\) N.' },
      { q: 'A particle of mass 4 kg rests on a smooth horizontal surface. Find the normal reaction exerted by the surface on the particle. Take \\(g = 9.8\\) m/s².', marks: 2, modelAnswer: 'Since the surface is horizontal and the particle is in equilibrium vertically: \\(R = mg = 4 \\times 9.8 = 39.2\\) N.' },
    ],
    amber: [
      { q: 'A car of mass 1000 kg has a driving force of 3000 N and experiences a resistance of 1000 N. Find its acceleration.', marks: 3, marks_scheme: '1 mark: resultant force = 3000 − 1000. 1 mark: resultant = 2000 N. 1 mark: apply F = ma to give a = 2000/1000 = 2 m s⁻².' },
      { q: 'A particle of mass 5 kg rests on a smooth horizontal table and is connected by a light inextensible string, passing over a smooth pulley at the edge of the table, to a mass of 3 kg hanging freely. Find the acceleration of the system and the tension in the string. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Let \\(a\\) = acceleration, \\(T\\) = tension. For 3 kg (hanging, moving down): \\(3g - T = 3a\\). For 5 kg (on table, moving horizontally): \\(T = 5a\\). Substitute: \\(3g - 5a = 3a\\), so \\(8a = 3 \\times 9.8 = 29.4\\), giving \\(a = 3.675\\) m/s². Then \\(T = 5 \\times 3.675 = 18.375\\) N.', diagram: 'true' },
      { q: 'A person of mass 70 kg stands on the floor of a lift. The lift accelerates upward at 2 m/s². Find the normal reaction (the reading of the scale) that the floor exerts on the person. (\\(g = 9.8\\) m/s²)', marks: 4, modelAnswer: 'Applying Newton\'s second law upward: \\(R - mg = ma\\). So \\(R = m(g + a) = 70(9.8 + 2) = 70 \\times 11.8 = 826\\) N.', diagram: 'true' },
      { q: 'A person of mass 60 kg stands in a lift that decelerates at 3 m/s² while travelling upward. Find the normal reaction from the floor. (\\(g = 9.8\\) m/s²)', marks: 4, modelAnswer: 'The acceleration is downward at 3 m/s² (decelerating while going up). Taking upward as positive: \\(R - mg = m(-3)\\). So \\(R = m(g - 3) = 60(9.8 - 3) = 60 \\times 6.8 = 408\\) N.', diagram: 'true' },
    ],
    red: [
      { q: 'Masses of 5 kg and 3 kg hang from the ends of a light inextensible string passing over a smooth pulley. Taking g = 9.8, find the acceleration of the system and the tension in the string.', marks: 6, marks_scheme: '1 mark: equation of motion for the 5 kg mass, 5g − T = 5a. 1 mark: equation of motion for the 3 kg mass, T − 3g = 3a. 1 mark: add the equations to eliminate T, giving 2g = 8a. 1 mark: a = 2.45 m s⁻². 1 mark: substitute back into either equation. 1 mark: T = 3(9.8 + 2.45) = 36.75 N.' },
      { q: 'A 4 kg block rests on a rough horizontal surface (\\(\\mu = 0.25\\)) and is connected by a string over a pulley to a 6 kg hanging mass. Find the acceleration of the system and the tension in the string. (\\(g = 9.8\\) m/s²)', marks: 6, modelAnswer: 'Normal reaction on 4 kg block: \\(R = 4g = 39.2\\) N. Friction force: \\(F = \\mu R = 0.25 \\times 39.2 = 9.8\\) N. For 6 kg (down): \\(6g - T = 6a\\). For 4 kg (horizontal): \\(T - F = 4a\\), so \\(T - 9.8 = 4a\\). Adding: \\(6g - 9.8 = 10a\\), \\(58.8 - 9.8 = 10a\\), \\(a = \\dfrac{49}{10} = 4.9\\) m/s². \\(T = 9.8 + 4 \\times 4.9 = 9.8 + 19.6 = 29.4\\) N.', diagram: 'true' },
    ],
  },

  '3.7': {
    green: [
      { q: 'A force of 12 N acts perpendicular to a rod at a point 0.5 m from a pivot. Find the moment of the force about the pivot, stating the units.', marks: 2, marks_scheme: '1 mark: moment = force × perpendicular distance = 12 × 0.5. 1 mark: moment = 6 N m.' },
      { q: 'A force of 12 N acts at a perpendicular distance of 3 m from a pivot. Calculate the moment of the force about the pivot.', marks: 2, modelAnswer: 'Moment \\(= F \\times d = 12 \\times 3 = 36\\) N m.' },
      { q: 'A uniform beam AB of length 4 m and weight 60 N is supported at its midpoint. A load of 40 N is placed at A. Find the additional load \\(F\\) needed at B for equilibrium.', marks: 3, modelAnswer: 'Taking moments about the midpoint (support): Anticlockwise = clockwise. \\(40 \\times 2 = F \\times 2\\). So \\(F = 40\\) N.', diagram: 'true' },
      { q: 'A uniform rod AB of length 6 m and weight 80 N rests on supports at A and B. Find the reaction at each support.', marks: 3, modelAnswer: 'By symmetry (uniform beam, supports at ends), each reaction \\(= \\dfrac{80}{2} = 40\\) N.', diagram: 'true' },
    ],
    amber: [
      { q: 'A uniform plank of weight 200 N and length 4 m rests horizontally on supports at each end, with a load of 100 N at its midpoint. Find the reaction at each support.', marks: 4, marks_scheme: '1 mark: state that by symmetry the two reactions are equal. 1 mark: resolve vertically, R₁ + R₂ = 200 + 100 = 300. 1 mark: so each reaction is 150 N. 1 mark: confirm by taking moments about one support, which gives the same result.' },
      { q: 'A non-uniform rod AB of length 6 m and weight 90 N rests on supports at A and B. The reaction at A is 35 N. Find the position of the centre of mass of the rod.', marks: 4, modelAnswer: 'Resolving vertically: \\(R_A + R_B = 90\\), so \\(R_B = 90 - 35 = 55\\) N. Taking moments about A: \\(55 \\times 6 = 90 \\times \\bar{x}\\), so \\(\\bar{x} = \\dfrac{330}{90} = \\dfrac{11}{3} \\approx 3.67\\) m from A.', diagram: 'true' },
      { q: 'A non-uniform plank AB of length 4 m and mass 20 kg rests on supports at A and B. When a 30 kg mass is placed at the midpoint, the reaction at A is twice the reaction at B. Find the distance of the centre of mass from A. (\\(g = 9.8\\) m/s²)', marks: 5, modelAnswer: 'Total weight = \\((20+30) \\times 9.8 = 490\\) N. Let \\(R_B = x\\); then \\(R_A = 2x\\). Resolving: \\(3x = 490\\), so \\(R_B = \\frac{490}{3}\\) N, \\(R_A = \\frac{980}{3}\\) N. Taking moments about A: \\(\\frac{490}{3} \\times 4 = 20g \\times \\bar{d} + 30g \\times 2\\). \\(\\frac{1960}{3} = 196\\bar{d} + 588\\). \\(196\\bar{d} = \\frac{1960}{3} - 588 = \\frac{1960-1764}{3} = \\frac{196}{3}\\). \\(\\bar{d} = \\frac{1}{3}\\) m from A.', diagram: 'true' },
      { q: 'A uniform beam AB of length 8 m and weight 200 N rests on supports at A and at C (4 m from A). A person of weight 700 N stands a distance \\(x\\) metres from A. Find the reactions at A and C as functions of \\(x\\) (where \\(0 \\leq x \\leq 4\\)).', marks: 5, modelAnswer: 'Taking moments about A: \\(R_C \\times 4 = 200 \\times 4 + 700x\\). So \\(R_C = \\dfrac{800 + 700x}{4} = 200 + 175x\\) N. Resolving: \\(R_A = 200 + 700 - R_C = 900 - (200+175x) = 700 - 175x\\) N.', diagram: 'true' },
    ],
    red: [
      { q: 'A non-uniform rod AB of length 4 m and weight 50 N rests horizontally on supports at A and B. The reaction at A is 20 N. Find the distance of the centre of mass from A.', marks: 5, marks_scheme: '1 mark: resolve vertically, R_A + R_B = 50. 1 mark: R_B = 30 N. 1 mark: take moments about A, letting the centre of mass be x from A. 1 mark: 50x = 30 × 4 = 120. 1 mark: x = 2.4 m from A.' },
      { q: 'A uniform ladder of mass 15 kg and length 6 m leans against a smooth vertical wall, making 70° with the horizontal ground (rough). A person of mass 60 kg stands at the top of the ladder. Find the normal reactions at the wall and floor, and the minimum coefficient of friction needed at the floor. (\\(g = 9.8\\) m/s²)', marks: 8, modelAnswer: 'Resolving vertically: \\(R_G = (15+60) \\times 9.8 = 75 \\times 9.8 = 735\\) N. Taking moments about base: \\(R_W \\times 6\\sin70° = 15g \\times 3\\cos70° + 60g \\times 6\\cos70°\\). \\(R_W \\times 6 \\times 0.9397 = 15(9.8)(3)(0.342) + 60(9.8)(6)(0.342)\\). \\(5.638\\,R_W = 150.6 + 1208.6 = 1359.2\\). \\(R_W = \\dfrac{1359.2}{5.638} \\approx 241.1\\) N. Resolving horizontally: \\(F = R_W \\approx 241.1\\) N. Minimum \\(\\mu = \\dfrac{F}{R_G} = \\dfrac{241.1}{735} \\approx 0.328\\).', diagram: 'true' },
    ],
  },

};

if (typeof module !== 'undefined') { module.exports = MATHS_OCR_B_ALEVEL_WRITTEN; }
