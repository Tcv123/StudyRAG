/*
 * Pearson Edexcel International GCSE Mathematics A (4MA1) — Exam Practice Question Bank
 * Topics follow the six sections of the specification. higher: true = Higher tier only.
 */

const MATHS_EDEXCEL_IGCSE_PRACTICE = {
  "1.1": {
    "name": "Integers, Fractions & Decimals",
    "questions": [
      {
        "q": "Write these numbers in order of size.\nStart with the smallest number.\n\n0.407    0.47    0.074    0.4    0.704",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 0.074, 0.4, 0.407, 0.47, 0.704 cao"
      },
      {
        "q": "Write down the value of the 6 in the number 23 682",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 600 oe (accept six hundred or 6 hundreds)"
      },
      {
        "q": "Here is a list of numbers.\n\n12    15    21    24    29    35\n\nFrom the list, write down a multiple of 7",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 21 or 35"
      },
      {
        "q": "Write 0.36 as a fraction in its simplest form.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1: 9/25 cao"
      },
      {
        "q": "Work out 24.15 ÷ 0.7",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 241.5 ÷ 7 oe (a correct method with the divisor made an integer), or a complete short-division method with at most one error\nA1 34.5 cao"
      },
      {
        "q": "Express 252 as a product of its prime factors.",
        "marks": 2,
        "command": "Express",
        "markScheme": "M1 a complete method, e.g. a factor tree or repeated division with no more than one arithmetic error, or at least two correct prime factors found\nA1 2 × 2 × 3 × 3 × 7 oe (accept 2² × 3² × 7)"
      },
      {
        "q": "Work out an estimate for the value of\n\n\\(\\dfrac{6.12 \\times 49.6}{0.198}\\)",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for rounding at least two of the numbers to 1 significant figure, e.g. 6, 50, 0.2\nA1 1500 (allow 1470 to 1500 from 6 × 49 ÷ 0.2 etc. if correct roundings are seen)\nNB a final answer of 1533.09... with no rounding seen scores M0 A0"
      },
      {
        "q": "(a) Use your calculator to work out\n\n\\(\\dfrac{\\sqrt{19.6 + 4.2^2}}{2.7 - 0.85}\\)\n\nWrite down all the figures on your calculator display. [1]\n\n(b) Write your answer to (a) correct to 3 significant figures. [1]",
        "marks": 2,
        "command": "Work out",
        "markScheme": "(a) B1 3.298626... (accept 3.2986 or better)\n(b) B1 3.30 ft from (a) provided the answer to (a) has more than 3 significant figures"
      },
      {
        "q": "A restaurant has a set menu.\nThere are 4 starters, 7 main courses and 3 desserts on the menu.\n\nKareem is going to choose one starter, one main course and one dessert.\n\nWork out the number of different ways Kareem can choose his meal.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 4 × 7 × 3\nA1 84 cao"
      },
      {
        "q": "Find the lowest common multiple (LCM) of 18 and 30",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 at least three multiples of each of 18 and 30 listed (with at most one error), or 18 = 2 × 3² and 30 = 2 × 3 × 5\nA1 90 cao"
      },
      {
        "q": "The table shows the temperature in five cities at midnight on one day.\n\nCity      Temperature (°C)\nMoscow    −8\nLondon    4\nOslo      −3\nCairo     19\nToronto   −11\n\n(a) Which city had the lowest temperature? [1]\n\n(b) Work out the difference between the highest temperature and the lowest temperature. [1]",
        "marks": 2,
        "command": "Work out",
        "markScheme": "(a) B1 Toronto\n(b) B1 30 (°C) cao"
      },
      {
        "q": "(a) Work out 18 − 3 × 4 + 2 [1]\n\n(b) Write brackets in the calculation below to make it correct. [1]\n\n3 + 5 × 6 − 2 = 32",
        "marks": 2,
        "command": "Work out",
        "markScheme": "(a) B1 8 cao\n(b) B1 (3 + 5) × (6 − 2) = 32"
      },
      {
        "q": "Sam buys 24 tickets for a concert.\nEach ticket costs £13.75\n\nSam pays with £350\n\nHow much change should Sam get?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for a complete method to find 24 × 13.75, e.g. 24 × 13 + 24 × 0.75 or 1375 × 24 ÷ 100\nM1 (dep) for 350 − \"330\"\nA1 £20 cao"
      },
      {
        "q": "Ella has 84 red beads and 126 blue beads.\nShe wants to make some bracelets.\n\nEach bracelet must have the same number of red beads and the same number of blue beads.\nElla wants to use all the beads.\n\nWork out the greatest number of bracelets she can make.\nYou must show your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for starting to find common factors, e.g. 84 = 2² × 3 × 7 and 126 = 2 × 3² × 7, or lists of factors of both numbers\nP1 for identifying the HCF, e.g. 2 × 3 × 7\nA1 42 cao"
      },
      {
        "q": "A bus to Leeds leaves the bus station every 12 minutes.\nA bus to York leaves the bus station every 20 minutes.\n\nA bus to Leeds and a bus to York both leave the bus station at 8 50 am.\n\nWhen will a bus to Leeds and a bus to York next leave the bus station at the same time?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for listing multiples of 12 and 20 (at least 3 of each), or lists of departure times from 8 50 am, or 12 = 2² × 3 and 20 = 2² × 5\nP1 for identifying 60 (minutes) as the LCM, or 9 50 seen in both lists\nA1 9 50 am oe (accept 09 50)"
      },
      {
        "q": "Max is going to drive 387 miles.\nHis car travels 41.8 miles for every gallon of petrol.\n1 gallon = 4.55 litres\nPetrol costs 148.9p per litre.\n\nWork out an estimate for the cost, in pounds, of the petrol Max will use.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for rounding and a process to find the number of gallons, e.g. 400 ÷ 40 (= 10)\nP1 for a process to find the cost, e.g. \"10\" × 5 × 150 (= 7500p) or \"10\" × 5 × 1.5\nA1 for an answer in the range £60 to £80 from correct working (£75 from the expected roundings)"
      },
      {
        "q": "Three lights flash at a festival.\nLight A flashes every 6 seconds.\nLight B flashes every 8 seconds.\nLight C flashes every 15 seconds.\n\nAll three lights flash together at exactly 7 pm.\n\nHow many more times will all three lights flash together between 7 pm and 8 pm, up to and including 8 pm?\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for a start to the process, e.g. multiples of at least two of 6, 8 and 15 listed, or 6 = 2 × 3, 8 = 2³, 15 = 3 × 5\nP1 for finding the LCM, 120 (seconds) oe (2 minutes)\nP1 for 3600 ÷ \"120\" or 60 ÷ \"2\"\nA1 30 cao"
      },
      {
        "q": "(a) Write 1176 as a product of its prime factors.\nGive your answer in index form. [2]\n\n(b) Find the smallest positive integer n such that 1176n is a square number. [2]",
        "marks": 4,
        "command": "Write",
        "markScheme": "(a) M1 a complete method, e.g. factor tree or repeated division, with at least two correct prime factors\nA1 2³ × 3 × 7² (factors in any order)\n(b) M1 for identifying that the powers of 2 and 3 must be made even, e.g. 2⁴ × 3² × 7² or 2 × 3 ft from (a)\nA1 6 cao"
      },
      {
        "q": "180 students and 16 teachers from a school are going on a trip.\nThey will travel by coach.\nEach coach can carry 52 people.\nEach coach costs £405 to hire.\n\nThe teachers do not pay.\nThe total cost of hiring the coaches is shared equally between the students.\n\nHow much does each student pay?",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for 180 + 16 (= 196) and a process to find the number of coaches, e.g. 196 ÷ 52 or 52 × 3 = 156 and 52 × 4 = 208\nP1 for 4 coaches × 405 (= 1620)\nP1 for \"1620\" ÷ 180\nA1 £9 cao"
      },
      {
        "q": "Hassan is buying food for a barbecue.\n\nBread rolls are sold in packs of 8. A pack of bread rolls costs £1.35\nBurgers are sold in packs of 12. A pack of burgers costs £3.20\nCheese slices are sold in packs of 20. A pack of cheese slices costs £1.80\n\nHassan wants to buy exactly the same number of bread rolls, burgers and cheese slices.\nHe buys the least possible number of packs.\n\nWork out the total cost of the packs Hassan buys.\nYou must show all your working.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1 for a start to the process, e.g. lists of multiples of 8, 12 and 20, or 8 = 2³, 12 = 2² × 3, 20 = 2² × 5\nP1 for finding the LCM, 120\nP1 for finding the number of packs of at least one item: 120 ÷ 8 = 15 or 120 ÷ 12 = 10 or 120 ÷ 20 = 6\nP1 for a complete process to find the total cost, e.g. 15 × 1.35 + 10 × 3.20 + 6 × 1.80\nA1 £63.05 cao"
      }
    ]
  },
  "1.2": {
    "name": "Powers, Roots & Standard Form",
    "questions": [
      {
        "q": "The thickness of one sheet of paper is 1.02 × 10⁻⁴ metres.\n\nWrite 1.02 × 10⁻⁴ as an ordinary number.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 0.000102 cao"
      },
      {
        "q": "Simplify (y⁴)³",
        "marks": 1,
        "command": "Simplify",
        "markScheme": "B1 y¹² cao"
      },
      {
        "q": "Write down the value of \\(64^{\\frac{1}{3}}\\)",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 4 cao"
      },
      {
        "q": "Work out 5³ − 2⁴",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 109"
      },
      {
        "q": "(a) Use your calculator to work out\n\\(\\dfrac{\\sqrt{28.6} + 3.7^2}{1.9 \\times 0.45}\\)\nWrite down all the figures on your calculator display. [1]\n(b) Write your answer to (a) correct to 3 significant figures. [1]",
        "marks": 2,
        "command": "Work out",
        "markScheme": "(a) B1 for 22.26654594… (accept 22.266545… or better)\n(b) B1 ft for 22.3 (ft their answer to (a) provided it has more than 3 significant figures)"
      },
      {
        "q": "A computer can carry out 4.5 × 10⁷ calculations every second.\n\nWork out how many calculations the computer can carry out in 6 × 10⁻³ seconds.\nGive your answer in standard form.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 4.5 × 6 (= 27) and 10⁷ × 10⁻³ (= 10⁴), or 27 × 10⁴ or 270 000\nA1 2.7 × 10⁵ cao"
      },
      {
        "q": "Write √72 + √50 in the form a√2, where a is an integer.",
        "marks": 2,
        "command": "Write",
        "markScheme": "M1 for √72 = 6√2 or √50 = 5√2\nA1 11√2 (a = 11) cao"
      },
      {
        "q": "Find the value of \\(\\left(\\dfrac{8}{27}\\right)^{-\\frac{2}{3}}\\)\nGive your answer as a fraction.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for a correct first step, e.g. \\(\\left(\\frac{27}{8}\\right)^{\\frac{2}{3}}\\) or \\(\\left(\\frac{2}{3}\\right)^{-2}\\) or \\(\\left(\\frac{3}{2}\\right)^{2}\\) or \\(\\frac{4}{9}\\) seen as the value of \\(\\left(\\frac{8}{27}\\right)^{\\frac{2}{3}}\\)\nA1 \\(\\frac{9}{4}\\) oe (accept \\(2\\frac{1}{4}\\) or 2.25)"
      },
      {
        "q": "The mass of a proton is 1.673 × 10⁻²⁷ kg.\nThe mass of an electron is 9.109 × 10⁻³¹ kg.\n\nHow many times heavier is a proton than an electron?\nGive your answer correct to the nearest whole number.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for (1.673 × 10⁻²⁷) ÷ (9.109 × 10⁻³¹) or 1836.6…\nA1 1837 cao"
      },
      {
        "q": "A city has 6.2 × 10⁵ adults and 3.8 × 10⁴ children.\n\nWork out the total number of adults and children in the city.\nGive your answer in standard form.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 620 000 + 38 000 or 6.2 × 10⁵ + 0.38 × 10⁵ or 62 × 10⁴ + 3.8 × 10⁴ or 658 000\nA1 6.58 × 10⁵ cao"
      },
      {
        "q": "Work out 5² − ∛64 + √1.44",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for at least two of 25, 4, 1.2\nA1 22.2 cao"
      },
      {
        "q": "A square has sides of length (2 + √3) cm.\n\nShow that the area of the square is (7 + 4√3) cm².",
        "marks": 2,
        "command": "Show that",
        "markScheme": "M1 for (2 + √3)(2 + √3) expanded with at least 3 of the 4 terms correct, e.g. 4 + 2√3 + 2√3 + 3\nA1 for 4 + 4√3 + 3 = 7 + 4√3 with all working shown"
      },
      {
        "q": "Show that \\(\\dfrac{18}{\\sqrt{3}} - \\sqrt{12}\\) can be written in the form k√3, where k is an integer.\nYou must show your working.",
        "marks": 3,
        "command": "Show that",
        "markScheme": "M1 for \\(\\frac{18}{\\sqrt{3}} \\times \\frac{\\sqrt{3}}{\\sqrt{3}}\\) or \\(\\frac{18\\sqrt{3}}{3}\\) or 6√3\nM1 for √12 = 2√3 (or √4 × √3)\nA1 for 6√3 − 2√3 = 4√3 shown (k = 4)"
      },
      {
        "q": "The distance from the Earth to the Sun is 1.496 × 10⁸ km.\nLight travels at a speed of 3.0 × 10⁵ km per second.\n\nWork out the time it takes light to travel from the Sun to the Earth.\nGive your answer in minutes, correct to 1 decimal place.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for (1.496 × 10⁸) ÷ (3.0 × 10⁵) (= 498.66…)\nM1 for their 498.66… ÷ 60\nA1 8.3 cao (from 8.311…)"
      },
      {
        "q": "Write these numbers in order of size. Start with the smallest number.\n\\(9^{\\frac{1}{2}}\\)    \\(2^{-3}\\)    0.2    \\(32^{\\frac{2}{5}}\\)    \\(5^0\\)",
        "marks": 3,
        "command": "Write",
        "markScheme": "M1 for at least 3 of 3, 0.125 (or 1/8), 4, 1 correctly evaluated\nM1 for all four of 3, 0.125, 4, 1 correctly evaluated\nA1 for \\(2^{-3}\\), 0.2, \\(5^0\\), \\(9^{\\frac{1}{2}}\\), \\(32^{\\frac{2}{5}}\\) (accept values in place of the original numbers)"
      },
      {
        "q": "Tom has a hard drive with a capacity of 2 × 10¹² bytes.\nHe stores 240 000 photos on the hard drive.\nEach photo uses 3.5 × 10⁶ bytes.\n\nWhat percentage of the capacity of the hard drive do the photos use?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for 240 000 × 3.5 × 10⁶ (= 8.4 × 10¹¹)\nP1 for (their 8.4 × 10¹¹) ÷ (2 × 10¹²) × 100\nA1 42 cao"
      },
      {
        "q": "Write \\(\\dfrac{4 + \\sqrt{2}}{3 - \\sqrt{2}} + \\sqrt{18}\\) in the form a + b√2, where a and b are integers.\nYou must show all your working.",
        "marks": 4,
        "command": "Write",
        "markScheme": "M1 for multiplying numerator and denominator by (3 + √2)\nM1 for (4 + √2)(3 + √2) = 12 + 4√2 + 3√2 + 2 (= 14 + 7√2) and denominator 9 − 2 (= 7), or 2 + √2\nM1 for √18 = 3√2\nA1 2 + 4√2 cao"
      },
      {
        "q": "A rectangle has length (5 + √3) cm and width (5 − √3) cm.\n\n(a) Work out the area of the rectangle. [1]\n(b) Show that the length of a diagonal of the rectangle is 2√14 cm. [3]",
        "marks": 4,
        "command": "Show that",
        "markScheme": "(a) B1 22 (cm²) cao\n(b) M1 for (5 + √3)² + (5 − √3)² oe\nM1 for (5 + √3)² = 28 + 10√3 or (5 − √3)² = 28 − 10√3\nA1 for sum = 56 and √56 = √4 × √14 = 2√14 shown"
      },
      {
        "q": "A shipment contains 1.5 × 10⁵ identical boxes.\nThe total mass of the shipment is 4.8 × 10⁶ kg.\nEach box contains 40 identical tins.\nEach empty box has a mass of 1.2 kg.\n\nWork out the mass of one tin.\nGive your answer in grams, in standard form.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for (4.8 × 10⁶) ÷ (1.5 × 10⁵) (= 32)\nP1 for their 32 − 1.2 (= 30.8)\nP1 for their 30.8 ÷ 40 (= 0.77 kg) or their 30.8 × 1000 ÷ 40\nA1 7.7 × 10² (grams) cao"
      },
      {
        "q": "(a) Find the value of \\(\\left(2\\frac{1}{4}\\right)^{-\\frac{1}{2}}\\) [2]\n(b) \\(\\dfrac{(\\sqrt{3})^5 \\times 9}{27^{\\frac{1}{3}}} = 3^k\\)\nFind the value of k. [3]",
        "marks": 5,
        "command": "Find",
        "markScheme": "(a) M1 for \\(\\left(\\frac{9}{4}\\right)^{-\\frac{1}{2}}\\) or \\(\\left(\\frac{4}{9}\\right)^{\\frac{1}{2}}\\) or \\(\\frac{1}{\\frac{3}{2}}\\)\nA1 \\(\\frac{2}{3}\\) oe\n(b) M1 for at least two of \\((\\sqrt{3})^5 = 3^{\\frac{5}{2}}\\), 9 = 3², \\(27^{\\frac{1}{3}} = 3\\)\nM1 for \\(\\frac{5}{2} + 2 - 1\\) oe\nA1 \\(\\frac{7}{2}\\) oe (accept 3.5)"
      }
    ]
  },
  "1.3": {
    "name": "Set Language & Venn Diagrams",
    "questions": [
      {
        "q": "ℰ = {whole numbers from 10 to 20 inclusive}\nP = {multiples of 5}\n\nList the members of P.",
        "marks": 1,
        "command": "List",
        "markScheme": "B1 10, 15, 20",
        "higher": false
      },
      {
        "q": "X = {multiples of 6}\nY = {odd numbers}\n\nExplain why X ∩ Y = ∅",
        "marks": 1,
        "command": "Explain",
        "markScheme": "B1 every multiple of 6 is even, so no number is in both sets",
        "higher": false
      },
      {
        "q": "down A = {vowels in the word EDUCATION}\n\nWrite down n(A).",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 5",
        "higher": true
      },
      {
        "q": "M and N are two sets that overlap in a Venn diagram. The region inside M but outside N is shaded.\n\nUse set notation to describe the shaded region.",
        "marks": 1,
        "command": "Use",
        "markScheme": "B1 M ∩ N′",
        "higher": true
      },
      {
        "q": "down A and B are sets with B ⊂ A.\n\nWrite down a simpler way to write A ∪ B.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 A",
        "higher": true
      },
      {
        "q": "ℰ = {1, 2, 3, 4, 5, 6, 7, 8, 9}\nA = {2, 4, 6, 8}\nB = {1, 2, 4, 8}\n\nList the members of the set\n(a) A ∩ B [1]\n(b) A ∪ B [1]",
        "marks": 2,
        "command": "List",
        "markScheme": "(a) B1 2, 4, 8\n(b) B1 1, 2, 4, 6, 8",
        "higher": false
      },
      {
        "q": "ℰ = {odd numbers less than 20}\nA = {3, 9, 15}\nB = {5, 9, 13, 17}\n\nList the members of the set A′ ∩ B.",
        "marks": 2,
        "command": "List",
        "markScheme": "B2 5, 13, 17\n(B1 for two correct and no more than one extra)",
        "higher": false
      },
      {
        "q": "down ℰ = {letters of the alphabet}\nC = {letters in the word CANADA}\nP = {letters in the word PANAMA}\n\nWrite down the members of C ∪ P.",
        "marks": 2,
        "command": "Write",
        "markScheme": "B2 A, C, D, M, N, P\n(B1 for five correct, or all six with one extra or repeats)",
        "higher": false
      },
      {
        "q": "down ℰ = {integers}\nA = {x : −2 ≤ x < 3}\n\nWrite down all the members of A.",
        "marks": 2,
        "command": "Write",
        "markScheme": "B2 −2, −1, 0, 1, 2\n(B1 for one error or omission)",
        "higher": true
      },
      {
        "q": "n(P) = 24, n(Q) = 17 and n(P ∪ Q) = 33\n\nFind n(P ∩ Q).",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 24 + 17 − 33\nA1 8",
        "higher": true
      },
      {
        "q": "A Venn diagram shows two overlapping sets, G and H, inside a rectangle. Everything except the overlap is shaded.\n\nUse set notation to describe the shaded region.",
        "marks": 2,
        "command": "Use",
        "markScheme": "B2 (G ∩ H)′ or G′ ∪ H′\n(B1 for G ∩ H seen)",
        "higher": true
      },
      {
        "q": "ℰ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10}\nA = {even numbers}\nB = {factors of 10}\n\nList the members in each region of a Venn diagram for ℰ, A and B: A only, both, B only and outside.",
        "marks": 3,
        "command": "Complete",
        "markScheme": "B3 A only 4, 6, 8; both 2, 10; B only 1, 5; outside 3, 7, 9\n(B2 for three regions correct, B1 for one or two regions correct)",
        "higher": false
      },
      {
        "q": "out There are 45 people on a coach.\n28 of them have a hat.\n19 of them have sunglasses.\n7 of them have neither.\n\nWork out how many people have both a hat and sunglasses.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 45 − 7 (= 38)\nM1 28 + 19 − \"38\"\nA1 9",
        "higher": false
      },
      {
        "q": "ℰ = {1, 2, 3, …, 15}\nA = {prime numbers}\nB = {x : x > 8}\n\nOne of the numbers in ℰ is picked at random.\nFind the probability that the number is in A ∩ B.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 lists A as 2, 3, 5, 7, 11, 13\nM1 A ∩ B = {11, 13}\nA1 2/15",
        "higher": false
      },
      {
        "q": "A = {x : x is a multiple of 3 and x < 25}\nB = {x : x is a multiple of 4 and x < 25}\n\nFind n(A ∪ B).",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 n(A) = 8 and n(B) = 6 (positive multiples)\nM1 A ∩ B = {12, 24}\nA1 12",
        "higher": true
      },
      {
        "q": "In a group of 50 students, 31 study physics (P) and 26 study chemistry (C). 8 study neither.\nA student who studies physics is picked at random.\n\nFind the probability that this student also studies chemistry.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 50 − 8 = 42\nM1 31 + 26 − 42 = 15\nA1 15/31",
        "higher": true
      },
      {
        "q": "ℰ = {1, 2, 3, …, 20}\nT = {1, 3, 6, 10, 15}\nE = {even numbers}\nF = {factors of 30}\n\nFind the members of T ∩ E′ ∩ F.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 F = {1, 2, 3, 5, 6, 10, 15}\nM1 T ∩ F = {1, 3, 6, 10, 15}\nA1 1, 3, 15",
        "higher": true
      },
      {
        "q": "out There are 70 members of a club.\nThe number who play only chess is 2x.\nThe number who play both chess and bridge is x.\nThe number who play only bridge is x + 9.\n13 members play neither.\n\nWork out how many members play bridge.",
        "marks": 4,
        "command": "Work",
        "markScheme": "M1 2x + x + x + 9 + 13 = 70\nA1 x = 12\nM1 \"12\" + \"12\" + 9\nA1 33",
        "higher": true
      },
      {
        "q": "out 90 people went to a food fair.\n40 tried the curry, 38 tried the noodles and 35 tried the pizza.\n14 tried curry and noodles, 12 tried noodles and pizza, 11 tried curry and pizza.\n5 tried all three.\n\nWork out how many people tried none of these foods.",
        "marks": 4,
        "command": "Work",
        "markScheme": "M1 9, 7 and 6 for the regions with exactly two foods\nM1 curry only 20, noodles only 17, pizza only 17\nM1 90 − (20 + 17 + 17 + 9 + 7 + 6 + 5)\nA1 9",
        "higher": true
      },
      {
        "q": "A survey asked 100 people which of three newspapers, A, B and C, they read.\nEvery person reads at least one.\nn(A) = 52, n(B) = 47, n(C) = 39\nn(A ∩ B) = 17, n(B ∩ C) = 15, n(A ∩ C) = 13\n\nShow that 7 people read all three newspapers.",
        "marks": 4,
        "command": "Show",
        "markScheme": "M1 lets n(A ∩ B ∩ C) = x\nM1 52 + 47 + 39 − 17 − 15 − 13 + x = 100\nM1 93 + x = 100\nA1 x = 7 from correct working",
        "higher": true
      }
    ]
  },
  "1.4": {
    "name": "Percentages, Interest & Depreciation",
    "questions": [
      {
        "q": "The price of a coat is reduced by 15%.\n\nWrite down the single number that the original price can be multiplied by to find the reduced price.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 0.85 oe, e.g. 85/100"
      },
      {
        "q": "Lena invests £P in a savings account.\nThe account pays 3% compound interest per annum.\n\nWrite down an expression, in terms of P and n, for the value, in pounds, of her investment at the end of n years.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 P × 1.03ⁿ oe, e.g. P(1 + 3/100)ⁿ"
      },
      {
        "q": "The price of a bike is increased by 10%.\nThe new price is then decreased by 10%.\n\nTom says, \"The bike is now back to its original price.\"\n\nIs Tom correct?\nYou must give a reason for your answer.",
        "marks": 1,
        "command": "Give a reason",
        "markScheme": "C1 No, with a correct reason, e.g. 1.1 × 0.9 = 0.99 so the price is 99% of the original, or the 10% decrease is of a larger amount, or a correct numerical example such as £100 → £110 → £99"
      },
      {
        "q": "A price is decreased by 15%\n\nWrite down the number you multiply the original price by to find the new price.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 0.85 oe (accept 85/100 or 17/20)"
      },
      {
        "q": "Work out 35% of £240",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for a complete method, e.g. 0.35 × 240 or 10% = 24 and 5% = 12 with 3 × 24 + 12\nA1 84 cao"
      },
      {
        "q": "A gym membership costs £68 per month.\nThe cost is increased by 15%.\n\nWork out the new cost per month.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 68 × 1.15 oe, or 68 × 0.15 (= 10.2) and adds to 68\nA1 78.20 (accept 78.2)"
      },
      {
        "q": "In a sale, the price of a shirt is reduced from £45 to £36\n\nWork out the percentage decrease in the price of the shirt.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for (45 − 36) ÷ 45 (× 100) oe, or 36 ÷ 45 (× 100) = 80\nA1 20 (%)"
      },
      {
        "q": "In a sale, all normal prices are reduced by 20%.\nThe sale price of a jacket is £56\n\nWork out the normal price of the jacket.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 56 ÷ 0.8 oe, e.g. 56 ÷ 80 × 100\nA1 70 cao"
      },
      {
        "q": "Amina invests £2500 for 4 years.\nThe investment pays simple interest of 3.2% per year.\n\nWork out the total amount of interest Amina gets.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 2500 × 0.032 (= 80) or 2500 × 0.032 × 4 oe\nA1 320 cao (do not accept 2820)"
      },
      {
        "q": "Harry invests £4000 in a savings account for 3 years.\nThe account pays compound interest at a rate of 2.5% per annum.\n\nWork out the value of Harry's investment at the end of 3 years.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 4000 × 1.025³ oe, or a complete year-by-year method (4100, 4202.50, …)\nA1 4307.56 (accept 4307.5625 or 4307.6)"
      },
      {
        "q": "There are 75 students in Year 11.\n18 of these students walk to school.\n\nWhat percentage of the students walk to school?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 18/75 (× 100) oe, e.g. 6/25 or 72/300\nA1 24 (%)"
      },
      {
        "q": "A meal costs £80\nA service charge of 15% is added to the cost.\n\nWork out the total cost of the meal.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 80 ÷ 10 (= 8) and 8 ÷ 2 (= 4), or 80 × 0.15 (= 12), or 80 × 1.15 oe\nA1 (£)92 cao"
      },
      {
        "q": "Kim buys 40 boxes of chocolates for £3.50 each.\nShe sells 32 of the boxes for £6 each.\nShe sells the rest of the boxes for £2.50 each.\n\nWork out Kim's percentage profit.\nGive your answer correct to 1 decimal place.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for a process to find the total cost or total income, e.g. 40 × 3.50 (= 140) or 32 × 6 + 8 × 2.50 (= 212)\nP1 for a process to find the percentage profit, e.g. (212 − 140) ÷ 140 × 100 oe\nA1 51.4 (%) (accept 51.42...)"
      },
      {
        "q": "Ruby buys a new car for £18 500\nIn the first year, the value of the car depreciates by 15%.\nIn each of the next two years, the value of the car depreciates by 9%.\n\nWork out the value of the car at the end of 3 years.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 18 500 × 0.85 (= 15 725)\nM1 for their 15 725 × 0.91² oe, or two further correct year-by-year decreases (14 309.75, …)\nA1 13 021.87 (accept 13 021.8725 or 13 022)"
      },
      {
        "q": "The population of a town increased by 6% in 2024\nThe population then increased by 6% in 2025\nAt the end of 2025 the population of the town was 33 708\n\nWork out the population of the town at the start of 2024",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 1.06² (= 1.1236) or 1.06 × 1.06 seen, or 33 708 ÷ 1.06 (= 31 800)\nM1 for 33 708 ÷ 1.06² oe, or their 31 800 ÷ 1.06\nA1 30 000 cao"
      },
      {
        "q": "The price of a games console is increased by 30%.\nThe new price is then decreased by 30%.\n\nWork out the overall percentage change in the price of the games console.\nState whether it is an increase or a decrease.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 1.3 × 0.7 oe, or a correct method using an assumed price, e.g. 100 → 130 → 130 − 39\nM1 for 0.91 or 91 (% of original) seen\nA1 9% decrease (must state decrease)"
      },
      {
        "q": "Megan has £6000 to invest for 3 years.\n\nBank A pays 3.5% per year simple interest.\nBank B pays 3.4% per annum compound interest.\n\nMegan wants to get as much interest as possible.\n\nWhich bank should Megan choose?\nYou must show how you get your answer.",
        "marks": 4,
        "command": "Show",
        "markScheme": "P1 for 6000 × 0.035 × 3 (= 630) or 6630 seen\nP1 for 6000 × 1.034³ oe\nA1 for 6633.04 (accept 6633.0 or 633.04 interest)\nC1 Bank B, with correct figures for both banks, e.g. 630 and 633.04, or 6630 and 6633.04"
      },
      {
        "q": "The number of bacteria in a dish increases by x% each hour.\nAt 10 am there are 4000 bacteria in the dish.\nAt 1 pm there are 5324 bacteria in the dish.\n\n(a) Work out the value of x. [2]\n\n(b) The number of bacteria continues to increase at the same rate.\nWork out the number of bacteria in the dish at 3 pm. [2]",
        "marks": 4,
        "command": "Work out",
        "markScheme": "(a)\nM1 for 5324 ÷ 4000 (= 1.331) and an attempt at the cube root, or 1.1³ = 1.331 seen\nA1 10 cao\n(b)\nM1 for 5324 × 1.1² oe, e.g. 5324 × 1.21 or 5856.4 × 1.1 (ft their x from (a))\nA1 6442 (accept 6442.04)"
      },
      {
        "q": "Car A has a value of £24 000\nThe value of car A depreciates by 18% each year.\n\nCar B has a value of £18 000\nThe value of car B depreciates by 10% each year.\n\nAfter how many whole years will the value of car A first be less than the value of car B?\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for 24 000 × 0.82ⁿ or 18 000 × 0.9ⁿ for any integer n ≥ 2, or a correct year-by-year method for either car\nP1 for values of both cars after the same number of years n ≥ 2, e.g. 16 137.60 and 14 580 (n = 2)\nP1 for values after 3 and 4 years: 13 232.83 and 13 122 (n = 3), 10 850.92 and 11 809.80 (n = 4)\nA1 4 (years) supported by correct values for n = 3 and n = 4"
      },
      {
        "q": "A shop sells televisions.\nThe normal price of a television includes VAT at 20%.\n\nIn a sale, the normal price of each television is reduced by 10%.\nAli buys a television in the sale for £540\n\nThe shop paid £300 for the television.\nThe shop works out its profit using the normal price without VAT.\n\nWork out the shop's percentage profit on this television.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1 for 540 ÷ 0.9 (= 600) oe\nP1 for their 600 ÷ 1.2 (= 500) oe\nP1 for their 500 − 300 (= 200)\nP1 for their 200 ÷ 300 × 100 oe\nA1 66.7 (%) (accept 66.6 to 66.7)"
      }
    ]
  },
  "1.5": {
    "name": "Ratio & Proportion",
    "questions": [
      {
        "q": "Write the ratio 24 : 36 in its simplest form.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 2 : 3 cao"
      },
      {
        "q": "A map has a scale of 1 : 50 000\nThe distance between two villages on the map is 6 cm.\n\nWork out the real distance between the two villages.\nGive your answer in kilometres.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 3 (km) cao"
      },
      {
        "q": "In a box there are only red pens and blue pens.\nThe ratio of the number of red pens to the number of blue pens is 2 : 3\n\nWhat fraction of the pens are red?",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 2/5 oe"
      },
      {
        "q": "In a youth club, the ratio of boys to girls is 3 : 5\n\nWhat fraction of the people in the youth club are girls?",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 5/8 oe"
      },
      {
        "q": "Amir and Bella share £150 in the ratio 2 : 3\n\nWork out how much money Bella gets.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 150 ÷ (2 + 3) or 30 seen, or 3/5 × 150\nA1 (£)90 cao"
      },
      {
        "q": "There are 96 members in a running club.\nThe ratio of the number of men to the number of women is 3 : 5\n\nHow many more women than men are there in the club?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 96 ÷ 8 (= 12) or for 36 or 60 seen\nA1 24 cao"
      },
      {
        "q": "The exchange rate is £1 = €1.16\n\nKaren changes €290 into pounds.\nHow many pounds does she get?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 290 ÷ 1.16\nA1 (£)250 cao"
      },
      {
        "q": "Here are the ingredients needed to make 8 biscuits.\n\n120 g flour\n60 g butter\n40 g sugar\n\nLiam wants to make 20 biscuits.\n\nWork out how much flour he needs.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 120 ÷ 8 (= 15) or 120 × 2.5 or 120 + 120 + 60 oe\nA1 300 (g) cao"
      },
      {
        "q": "Write the ratio 40 cm : 2 m in the form 1 : n",
        "marks": 2,
        "command": "Write",
        "markScheme": "M1 for 40 : 200 or 0.4 : 2 oe (both in the same units)\nA1 1 : 5 cao"
      },
      {
        "q": "It takes 6 builders 10 days to build a wall.\nEach builder works at the same rate.\n\nHow many days would it take 4 builders to build the same wall?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 6 × 10 (= 60 builder-days) or 10 × 6/4 oe\nA1 15 (days) cao"
      },
      {
        "q": "a : b = 3 : 4\nb : c = 6 : 5\n\nFind a : b : c\nGive your answer in its simplest form.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for writing both ratios with a common value for b, e.g. 9 : 12 and 12 : 10, or 18 : 24 : 20\nA1 9 : 12 : 10 cao"
      },
      {
        "q": "Meera and Tom share £72 in the ratio 5 : 3\n\nHow much does each person get?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 72 ÷ (5 + 3) or 72 ÷ 8 or 9 seen\nA1 Meera £45 and Tom £27"
      },
      {
        "q": "Here is a recipe for pancakes.\nIt makes 8 pancakes.\n\n300 g flour\n2 eggs\n500 ml milk\n\nSam wants to make 12 pancakes.\nHow much flour does he need?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 300 ÷ 8 × 12 or 300 ÷ 2 × 3 or 300 + 150 oe\nA1 450 (g)"
      },
      {
        "q": "Write 1.2 m : 45 cm in its simplest form.",
        "marks": 2,
        "command": "Write",
        "markScheme": "M1 120 : 45 or 1.2 : 0.45 or 12 : 4.5 (correct units)\nA1 8 : 3 cao"
      },
      {
        "q": "Orange juice is sold in 500 ml cartons and in 750 ml cartons.\n\nA 500 ml carton costs £1.35\nA 750 ml carton costs £1.95\n\nWhich size of carton is the better value for money?\nYou must show how you get your answer.",
        "marks": 3,
        "command": "Show",
        "markScheme": "M1 for a correct method to compare for one size, e.g. 3 × 1.35 (= 4.05) for 1500 ml, or 1.35 ÷ 5 (= 0.27) per 100 ml\nM1 for a correct method to compare for the other size, e.g. 2 × 1.95 (= 3.90) for 1500 ml, or 1.95 ÷ 7.5 (= 0.26) per 100 ml\nC1 for 750 ml carton with correct comparable values, e.g. £4.05 and £3.90 for 1500 ml, or 0.27p and 0.26p per ml"
      },
      {
        "q": "There are some sweets in a bag.\n2/5 of the sweets are lemon sweets.\nThe rest of the sweets are orange sweets and lime sweets in the ratio 1 : 2\n\nThere are 14 lime sweets in the bag.\n\nWork out the total number of sweets in the bag.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for 1 − 2/5 = 3/5 and lime = 2/3 of 3/5 (= 2/5 of the total) oe\nP1 for 14 ÷ 2/5 oe, or 14 ÷ 2 = 7 orange then (14 + 7) ÷ 3/5\nA1 35 cao"
      },
      {
        "q": "In a bag there are only red counters and blue counters.\nThe ratio of red counters to blue counters is 4 : 5\n\nSam puts 6 more red counters into the bag.\nThe ratio of red counters to blue counters is now 6 : 5\n\nHow many blue counters are in the bag?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 for a correct start, e.g. red = 4x and blue = 5x, so (4x + 6) : 5x = 6 : 5\nP1 for a correct equation, e.g. 5(4x + 6) = 30x, or 2 parts = 6 counters oe\nA1 15 cao"
      },
      {
        "q": "Sophie wants to buy a bottle of perfume.\nIn New York the perfume costs $85\nIn London the same perfume costs £64\n\nThe exchange rate is £1 = $1.27\n\nIn which city is the perfume cheaper, and by how much?\nGive your answer in pounds.\nYou must show your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 for 85 ÷ 1.27 (or 64 × 1.27 = 81.28 for comparison in dollars)\nA1 for 66.92 to 66.93 (or 81.28)\nM1 for a correct method to find the difference in pounds, e.g. 66.93 − 64, or (85 − 81.28) ÷ 1.27\nA1 for London cheaper by (£)2.92 to (£)2.93"
      },
      {
        "q": "Here are the ingredients needed to make 12 cupcakes.\n\n180 g butter\n150 g sugar\n3 eggs\n240 g flour\n\nJo has\n500 g butter\n400 g sugar\n8 eggs\n600 g flour\n\nWork out the greatest number of cupcakes Jo can make.\nYou must show your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for a correct process to scale one ingredient, e.g. 180 ÷ 12 = 15 g butter per cupcake, or 600 ÷ 240 × 12 = 30\nP1 for a correct process for all four ingredients, e.g. 33(.3), 32, 32 and 30 cupcakes\nP1 for identifying flour as the limiting ingredient\nA1 30 cao"
      },
      {
        "q": "Amy, Ben and Cal share some money.\nThe ratio of Amy's share to Ben's share is 2 : 3\nThe ratio of Ben's share to Cal's share is 4 : 5\n\nCal gets £56 more than Amy.\n\nWork out the total amount of money they share.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for a common value for Ben's share, e.g. 8 : 12 and 12 : 15\nP1 for A : B : C = 8 : 12 : 15 oe\nP1 for 56 ÷ (15 − 8) (= 8 per part)\nA1 (£)280 cao"
      }
    ]
  },
  "1.6": {
    "name": "Accuracy, Bounds & Units",
    "questions": [
      {
        "q": "Write 7.3846 correct to 2 decimal places.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 7.38 cao"
      },
      {
        "q": "Write 0.0060729 correct to 3 significant figures.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1 0.00607 cao"
      },
      {
        "q": "Change 0.75 m³ into cm³.",
        "marks": 1,
        "command": "Change",
        "markScheme": "B1 750 000 cao"
      },
      {
        "q": "Round 0.040 762 to 2 significant figures.",
        "marks": 1,
        "command": "Round",
        "markScheme": "B1 0.041\ncao"
      },
      {
        "q": "Work out an estimate for the value of\n\\(\\dfrac{61.2 \\times 3.87}{0.48}\\)",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for rounding all three numbers to 1 significant figure, e.g. \\(\\dfrac{60 \\times 4}{0.5}\\) (at least two correct)\nA1 for 480 (accept 400 to 500 only if from correct 1 s.f. rounding with clear working)"
      },
      {
        "q": "A train leaves Leeds at 09 47\nIt arrives in London at 13 12\n\nHow long does the journey take?\nGive your answer in hours and minutes.",
        "marks": 2,
        "command": "How long",
        "markScheme": "M1 for a complete method, e.g. 09 47 to 10 00 = 13 min, 10 00 to 13 00 = 3 h, 13 00 to 13 12 = 12 min, or 205 minutes\nA1 for 3 hours 25 minutes cao"
      },
      {
        "q": "A car travels at an average speed of 72 km/h.\n\nChange 72 km/h into metres per second.",
        "marks": 2,
        "command": "Change",
        "markScheme": "M1 for 72 × 1000 (= 72 000) or ÷ 3600 or ÷ 60 ÷ 60 seen\nA1 for 20 (m/s) cao"
      },
      {
        "q": "The density of a type of glass is 2.4 g/cm³.\n\nChange 2.4 g/cm³ into kg/m³.",
        "marks": 2,
        "command": "Change",
        "markScheme": "M1 for 2.4 ÷ 1000 (kg per cm³) or 2.4 × 1 000 000 (g per m³) oe\nA1 for 2400 (kg/m³) cao"
      },
      {
        "q": "a = 8.6 correct to 1 decimal place.\nb = 3.2 correct to 1 decimal place.\n\nWork out the upper bound for the value of a − b.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 8.65 or 3.15 seen, or for UB(a) − LB(b) with at least one bound correct\nA1 for 5.5 cao"
      },
      {
        "q": "A theatre sells 397 tickets for a show.\nEach ticket costs £4.85\n\nWork out an estimate for the total amount of money the theatre gets from selling the tickets.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 400 × 5 or 400 × 4.9 or 397 rounded to 400 and 4.85 rounded to 5\nA1 for 2000 (accept 1960 from 400 × 4.9)"
      },
      {
        "q": "out Marta changes 600 Swiss francs into pounds.\nThe exchange rate is £1 = 1.12 Swiss francs.\nThe bank then charges a fee of 2% of the amount in pounds.\n\nWork out how much Marta gets, to the nearest penny.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 600 ÷ 1.12 (= 535.71…)\nM1 \"535.71…\" × 0.98\nA1 (£)525.00",
        "higher": false
      },
      {
        "q": "out A plane leaves Dubai at 14 20 local time and lands in London at 18 50 local time.\nThe time in Dubai is 4 hours ahead of the time in London.\n\nWork out how long the flight takes.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 14 20 in Dubai is 10 20 in London\nM1 18 50 − 10 20\nA1 8 hours 30 minutes",
        "higher": false
      },
      {
        "q": "A rectangle has an area of 0.36 m².\nThe width of the rectangle is 45 cm.\n\nWork out the length of the rectangle.\nGive your answer in centimetres.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for converting the area to cm², e.g. 0.36 × 10 000 (= 3600)\nM1 (dep) for 3600 ÷ 45\nA1 for 80 (cm) cao\n(Alternative: M1 45 cm = 0.45 m; M1 0.36 ÷ 0.45 (= 0.8 m); A1 80 cm)"
      },
      {
        "q": "Keira wants to buy a pair of trainers.\nThe trainers cost €87 in Spain.\nThe same trainers cost £76 in the UK.\nThe exchange rate is £1 = €1.16\n\nIn which country are the trainers cheaper, and by how much?\nGive your answer in pounds.\nYou must show your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 87 ÷ 1.16 or 76 × 1.16 (= 88.16)\nA1 for 75 or 88.16\nC1 for Spain is cheaper by £1 (supported by correct working)"
      },
      {
        "q": "A car travels a distance of 250 km, correct to the nearest 5 km.\nThe journey takes 3.2 hours, correct to 1 decimal place.\n\nWork out the lower bound for the average speed of the car.\nGive your answer correct to 3 significant figures.\nYou must show your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "B1 for 247.5 or 252.5 or 3.15 or 3.25 seen\nM1 for 247.5 ÷ 3.25\nA1 for 76.2 (km/h) (from 76.153…)"
      },
      {
        "q": "Mia has 2.4 kg of flour.\nShe uses 350 g of flour to make one cake.\nShe makes as many cakes as she can.\n\nHow many cakes does she make, and how much flour, in grams, does she have left?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 2.4 kg = 2400 g\nM1 for 2400 ÷ 350 or repeated subtraction/addition of 350, e.g. 6 × 350 = 2100\nA1 for 6 cakes and 300 g left"
      },
      {
        "q": "A rectangular field has a length of 120 m, correct to the nearest 10 m.\nThe width of the field is 45 m, correct to the nearest 5 m.\n\nArjun wants to cover the whole field with grass seed.\nOne box of grass seed covers 50 m².\n\nWork out the greatest number of boxes of grass seed Arjun could need.\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for 125 or 47.5 seen (upper bound of length or width)\nP1 for 125 × 47.5 (= 5937.5)\nP1 for 5937.5 ÷ 50 (= 118.75)\nA1 for 119 cao"
      },
      {
        "q": "A lift can carry a maximum load of 750 kg, correct to the nearest 10 kg.\nThe mass of each man in a group of men is 80 kg, correct to the nearest 5 kg.\n\nWork out the greatest number of these men that the lift can always safely carry.\nYou must show your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for 745 (lower bound of the load) seen\nP1 for 82.5 (upper bound of each mass) seen\nP1 for 745 ÷ 82.5 (= 9.03…)\nA1 for 9 cao"
      },
      {
        "q": "Sam works from 08 45 to 16 15 each day, Monday to Friday.\nEach day he has a 45-minute lunch break, for which he is not paid.\nSam is paid £11.80 for each hour he works.\n\nWork out how much Sam is paid for one week.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for the length of the working day, 7 hours 30 minutes oe (7.5 hours or 450 minutes)\nP1 for subtracting the lunch break, 6 hours 45 minutes oe (6.75 hours or 405 minutes)\nP1 for 6.75 × 5 × 11.80 oe, e.g. 33.75 × 11.80, or 6.75 × 11.80 (= 79.65) × 5\nA1 for £398.25 cao"
      },
      {
        "q": "\\(a = \\dfrac{v - u}{t}\\)\n\nv = 25.7 correct to 1 decimal place.\nu = 7.7 correct to 1 decimal place.\nt = 5.8 correct to 1 decimal place.\n\nBy considering bounds, work out the value of a to a suitable degree of accuracy.\nYou must show all your working and give a reason for your final answer.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1 for one correct bound for v, u or t: 25.65, 25.75, 7.65, 7.75, 5.75 or 5.85\nP1 for a correct method for the upper bound of a, \\(\\dfrac{25.75 - 7.65}{5.75}\\), or the lower bound of a, \\(\\dfrac{25.65 - 7.75}{5.85}\\)\nA1 for UB = 3.147… and LB = 3.059…\nC1 for a = 3.1 from correct bounds\nC1 for a reason, e.g. both the upper bound and the lower bound round to 3.1 correct to 2 significant figures"
      }
    ]
  },
  "2.1": {
    "name": "Algebraic Manipulation",
    "questions": [
      {
        "q": "Simplify (y⁴)³",
        "marks": 1,
        "command": "Simplify",
        "markScheme": "B1 y¹² cao"
      },
      {
        "q": "Factorise 8w − 20",
        "marks": 1,
        "command": "Factorise",
        "markScheme": "B1 4(2w − 5) cao"
      },
      {
        "q": "Pens cost x pence each.\nRulers cost y pence each.\n\nWrite down an expression, in terms of x and y, for the total cost, in pence, of 4 pens and 3 rulers.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 4x + 3y oe"
      },
      {
        "q": "Simplify 7p − 3q − 2p + q",
        "marks": 1,
        "command": "Simplify",
        "markScheme": "B1: 5p − 2q cao"
      },
      {
        "q": "Simplify w⁵ × w⁴",
        "marks": 1,
        "command": "Simplify",
        "markScheme": "B1: w⁹"
      },
      {
        "q": "Simplify 7m + 3n − 2m − 5n",
        "marks": 2,
        "command": "Simplify",
        "markScheme": "B2 5m − 2n cao\n(B1 for 5m or −2n seen as part of a two-term expression)"
      },
      {
        "q": "Expand and simplify 3(2x + 5) − 4(x − 2)",
        "marks": 2,
        "command": "Expand and simplify",
        "markScheme": "M1 for 6x + 15 or −4x + 8 (at least three of the four terms correct)\nA1 2x + 23 cao"
      },
      {
        "q": "Factorise fully 12a²b + 18ab³",
        "marks": 2,
        "command": "Factorise fully",
        "markScheme": "B2 6ab(2a + 3b²) cao\n(B1 for a correct partial factorisation with at least two factors outside the bracket, e.g. 6a(2ab + 3b³) or 3ab(4a + 6b²), or for 6ab(…) with at most one error inside the bracket)"
      },
      {
        "q": "P = 3a² − 5b\n\nWork out the value of P when a = −4 and b = 3",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for correct substitution, e.g. 3 × (−4)² − 5 × 3 or 3 × 16 − 15\nA1 33 cao"
      },
      {
        "q": "Factorise x² − 3x − 28",
        "marks": 2,
        "command": "Factorise",
        "markScheme": "M1 for (x ± 7)(x ± 4)\nA1 (x − 7)(x + 4) cao (factors in either order)"
      },
      {
        "q": "Simplify fully (16x⁸y⁴)³/4)",
        "marks": 2,
        "command": "Simplify fully",
        "markScheme": "B2 8x⁶y³ cao\n(B1 for two of 8, x⁶, y³ correct in a product, or for 2x²y seen)"
      },
      {
        "q": "Show that (x + 3)(2x − 1)(x − 4) can be written in the form ax³ + bx² + cx + d where a, b, c and d are integers.",
        "marks": 3,
        "command": "Show that",
        "markScheme": "M1 for expanding any two brackets with at least three of the four terms correct, e.g. (x + 3)(2x − 1) = 2x² + 5x − 3, or (x + 3)(x − 4) = x² − x − 12\nM1 (dep) for multiplying their quadratic by the third bracket, with at least half of the resulting terms correct ft\nA1 2x³ − 3x² − 23x + 12 cao"
      },
      {
        "q": "Simplify fully\n\\((x² − 16) / (2x² + 5x − 12)\\)",
        "marks": 3,
        "command": "Simplify fully",
        "markScheme": "B1 for (x − 4)(x + 4)\nM1 for (2x ± 3)(x ± 4)\nA1 (x − 4)/(2x − 3) cao"
      },
      {
        "q": "A square has sides of length (x + 4) cm.\nA rectangle has length (x + 7) cm and width (x + 1) cm.\n\nShow that, for all positive values of x, the area of the square is 9 cm² more than the area of the rectangle.",
        "marks": 3,
        "command": "Show that",
        "markScheme": "M1 for (x + 4)² = x² + 8x + 16 or (x + 7)(x + 1) = x² + 8x + 7 (at least three of the four terms correct before simplifying)\nM1 for both expansions correct and the difference attempted, e.g. x² + 8x + 16 − (x² + 8x + 7)\nC1 for = 9 from fully correct working, with a conclusion (the difference does not depend on x)"
      },
      {
        "q": "A triangle has sides of length (2x + 3) cm, (3x − 1) cm and (x + 5) cm.\nA square has the same perimeter as the triangle.\n\nFind an expression, in terms of x, for the length of one side of the square.\nGive your answer in its simplest form.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 for adding the three sides, e.g. 2x + 3 + 3x − 1 + x + 5\nA1 for 6x + 7 (perimeter)\nB1ft for (6x + 7)/4 oe, e.g. 1.5x + 1.75 (ft their perimeter ÷ 4)"
      },
      {
        "q": "Write\n\\(3/(x + 2) + 2/(x − 1)\\)\nas a single fraction in its simplest form.",
        "marks": 3,
        "command": "Write",
        "markScheme": "M1 for a correct common denominator, e.g. (x + 2)(x − 1), with at least one numerator correct, e.g. 3(x − 1)/((x + 2)(x − 1))\nM1 for (3(x − 1) + 2(x + 2))/((x + 2)(x − 1)) oe\nA1 (5x + 1)/((x + 2)(x − 1)) oe (accept denominator x² + x − 2)"
      },
      {
        "q": "Show that\n\\((x² − 9)/(2x² + 7x + 3) ÷ (x − 3)/(4x + 2)\\)\nis equal to 2 for all values of x for which it is defined.",
        "marks": 4,
        "command": "Show that",
        "markScheme": "M1 for (x − 3)(x + 3)\nM1 for (2x + 1)(x + 3)\nM1 for inverting and multiplying, e.g. (x − 3)(x + 3)/((2x + 1)(x + 3)) × (4x + 2)/(x − 3), or 4x + 2 = 2(2x + 1) seen\nC1 for complete correct working, cancelling to 2"
      },
      {
        "q": "A rectangular lawn has length (3x − 2) metres and width (2x + 5) metres.\nA path 1 metre wide goes all the way around the outside of the lawn.\nThe lawn and path together form a larger rectangle.\n\nShow that the area of the path is (10x + 10) m².",
        "marks": 4,
        "command": "Show that",
        "markScheme": "P1 for the dimensions of the larger rectangle, 3x and 2x + 7\nM1 for 3x(2x + 7) = 6x² + 21x\nM1 for (3x − 2)(2x + 5) = 6x² + 11x − 10 (at least three of the four terms correct before simplifying)\nC1 for 6x² + 21x − (6x² + 11x − 10) = 10x + 10 with all working correct"
      },
      {
        "q": "(x + a)(2x − 3)(x + 4) = 2x³ + bx² + cx − 24\nwhere a, b and c are integers.\n\nFind the values of a, b and c.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 for −12a = −24 oe, or a = 2 from comparing constant terms\nA1 a = 2\nM1 for expanding (x + 2)(2x − 3)(x + 4) (ft their a) with at least two brackets correctly expanded, e.g. (x + 2)(x + 4) = x² + 6x + 8\nA1 b = 9 and c = −2"
      },
      {
        "q": "(a) Factorise x² − 9 [1]\n\n(b) Using your answer to (a), write\n\\(2/(x + 3) + (x + 15)/(x² − 9) − 1/(x − 3)\\)\nas a single fraction in its simplest form.\nYou must show your working. [4]",
        "marks": 5,
        "command": "Write",
        "markScheme": "(a)\nB1 (x − 3)(x + 3) cao\n\n(b)\nM1 for a common denominator of (x + 3)(x − 3) used for at least two of the fractions, e.g. 2(x − 3)/((x + 3)(x − 3))\nM1 for a single fraction with a correct numerator, e.g. (2(x − 3) + x + 15 − (x + 3))/((x + 3)(x − 3))\nM1 for the numerator simplified to 2x + 6 or 2(x + 3)\nA1 2/(x − 3) cao"
      }
    ]
  },
  "2.2": {
    "name": "Formulae & Proof",
    "questions": [
      {
        "q": "The circumference, c, of a circle with diameter d is given by the formula c = πd\n\nMake d the subject of the formula.",
        "marks": 1,
        "command": "Make",
        "markScheme": "B1 d = c/π oe"
      },
      {
        "q": "n is an integer.\n\nWrite down an expression, in terms of n, for an odd number.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: 2n + 1 oe, e.g. 2n − 1, 2n + 3\nDo not accept n + 1 or 3n"
      },
      {
        "q": "Sam says,\n\"If you square any whole number and add 1, the answer is always odd.\"\n\nGive an example to show that Sam is wrong.",
        "marks": 1,
        "command": "Give",
        "markScheme": "B1: Any odd whole number with the correct even result shown, e.g. 1² + 1 = 2 or 3² + 1 = 10"
      },
      {
        "q": "A plumber uses this formula to work out the cost, £C, of a job.\n\nC = 35 + 12h\n\nwhere h is the number of hours the job takes.\n\nWork out the cost of a job that takes 3.5 hours.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 35 + 12 × 3.5 oe (12 × 3.5 = 42 seen)\nA1 (£)77 cao"
      },
      {
        "q": "It costs £8 to hire a bike plus £3 for each hour the bike is hired.\nThe total cost of hiring a bike for h hours is £C.\n\nWrite down a formula for C in terms of h.",
        "marks": 2,
        "command": "Write down",
        "markScheme": "B2 C = 8 + 3h oe\n(B1 8 + 3h oe without C = , or C = 8 + h3, or C = 8h + 3, or C = k + 3h where k ≠ 8)"
      },
      {
        "q": "The formula F = 1.8C + 32 converts a temperature in degrees Celsius, C, to a temperature in degrees Fahrenheit, F.\n\nMake C the subject of the formula.",
        "marks": 2,
        "command": "Make",
        "markScheme": "M1 F − 32 = 1.8C or a correct first step, e.g. F/1.8 = C + 32/1.8\nA1 C = (F − 32)/1.8 oe, e.g. C = 5(F − 32)/9"
      },
      {
        "q": "v² = u² + 2as\n\nu = 3.2    a = 9.8    s = 5.5\n\nWork out the value of v, where v > 0\nGive your answer correct to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 3.2² + 2 × 9.8 × 5.5 oe (= 118.04) or √(3.2² + 2 × 9.8 × 5.5)\nA1 10.9 (accept 10.86 to 10.87 if not rounded)"
      },
      {
        "q": "Show that (n + 3)² − (n − 3)² ≡ 12n",
        "marks": 2,
        "command": "Show that",
        "markScheme": "M1 for expanding both brackets with at least one fully correct, e.g. n² + 6n + 9 and n² − 6n + 9 (or use of difference of two squares: (n + 3 + n − 3)(n + 3 − (n − 3)))\nA1 for n² + 6n + 9 − (n² − 6n + 9) = 12n, or 2n × 6 = 12n, with full working shown"
      },
      {
        "q": "Here is a number machine.\n\nInput → [ × 4 ] → [ − 7 ] → Output\n\nThe output is 25\n\nWork out the input.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 (25 + 7) ÷ 4 oe, or 4x − 7 = 25, or 32 seen\nA1 8 cao"
      },
      {
        "q": "Work out the value of \\(3a^2 - 2b\\) when \\(a = -4\\) and \\(b = 5\\)",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: 3 × 16 or 48 seen, or 3 × (−4)² − 2 × 5\nA1: 38 cao"
      },
      {
        "q": "The kinetic energy, E joules, of a moving object is given by the formula\n\n\\(E = \\dfrac{1}{2}mv^2\\)\n\nwhere m is the mass in kilograms and v is the speed in metres per second.\n\nA ball of mass 1.6 kg moves at 12.5 m/s.\n\nWork out the kinetic energy of the ball.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: 0.5 × 1.6 × 12.5² oe, or 0.8 × 156.25\nA1: 125 (joules)"
      },
      {
        "q": "A taxi company charges a fixed fee of £3 plus £1.80 for each mile travelled.\n\nWrite a formula for the total cost, £C, of a journey of m miles.",
        "marks": 2,
        "command": "Write",
        "markScheme": "B2: \\(C = 3 + 1.8m\\) oe, e.g. \\(C = 1.80m + 3\\)\nB1: \\(3 + 1.8m\\) oe without \"C =\", or C = 1.8m + k (k ≠ 3), or C = km + 3 (k ≠ 1.8)\nAccept a formula in pence: C = 300 + 180m only if units are made clear"
      },
      {
        "q": "\\(P = \\sqrt{\\dfrac{a + 4}{b}}\\)\n\nMake a the subject of the formula.",
        "marks": 3,
        "command": "Make",
        "markScheme": "M1 squaring both sides: P² = (a + 4)/b\nM1 multiplying both sides by b: bP² = a + 4\nA1 a = bP² − 4 oe"
      },
      {
        "q": "Sam says,\n\"The difference between the squares of two consecutive even numbers is always a multiple of 4\"\n\nProve that Sam is correct.",
        "marks": 3,
        "command": "Prove",
        "markScheme": "P1 for algebraic expressions for two consecutive even numbers, e.g. 2n and 2n + 2\nP1 for (2n + 2)² − (2n)² expanded to 4n² + 8n + 4 − 4n² oe\nA1 for 8n + 4 = 4(2n + 1) with conclusion, e.g. \"4(2n + 1) is a multiple of 4\""
      },
      {
        "q": "(3x − 2)(x + a) ≡ 3x² + bx − 8\n\nwhere a and b are integers.\n\nFind the value of a and the value of b.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 expanding (3x − 2)(x + a) to 3x² + 3ax − 2x − 2a (at least 3 terms correct)\nA1 a = 4 (from −2a = −8)\nA1 b = 10 (from 3a − 2 = b) ft their a"
      },
      {
        "q": "The time, T seconds, for one complete swing of a pendulum of length L metres is given by the formula\n\n\\(T = 2\\pi\\sqrt{\\dfrac{L}{g}}\\)\n\nwhere g = 9.8\n\nOne complete swing of a pendulum takes 2.5 seconds.\n\nWork out the length of the pendulum.\nGive your answer correct to 3 significant figures.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 2.5 ÷ 2π (= 0.3978...) oe, or √(L/9.8) = 2.5/(2π)\nM1 L = 9.8 × (2.5/(2π))² oe, or L = gT²/(4π²) with values substituted\nA1 1.55 (m) (accept 1.55 to 1.552)"
      },
      {
        "q": "\\(h(x) = \\dfrac{2x + 3}{x - 1}\\)\n\nFind \\(h^{-1}(x)\\)",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 y(x − 1) = 2x + 3 (or x(y − 1) = 2y + 3 after swapping x and y)\nM1 xy − 2x = y + 3 and x(y − 2) = y + 3, i.e. all x terms collected on one side and factorised\nA1 h⁻¹(x) = (x + 3)/(x − 2) oe"
      },
      {
        "q": "Prove that the square of any odd number is always 1 more than a multiple of 8",
        "marks": 4,
        "command": "Prove",
        "markScheme": "P1 for a general odd number, e.g. 2n + 1, and (2n + 1)²\nP1 for 4n² + 4n + 1\nP1 for 4n(n + 1) + 1 and a statement that n(n + 1) is even since it is the product of two consecutive integers (so 4n(n + 1) is a multiple of 8)\nC1 for a complete proof with conclusion, e.g. \"4n(n + 1) = 8k so (2n + 1)² = 8k + 1, which is 1 more than a multiple of 8\"\n(Testing particular numbers only scores 0)"
      },
      {
        "q": "Ella sells cakes at a market.\n•  It costs her £15 to hire a stall.\n•  It costs her £1.20 to make each cake.\n•  She sells each cake for £2.50\n\nElla makes and sells n cakes.\nHer profit is £P.\n\n(a) Write a formula for P in terms of n. [2]\n\n(b) Ella wants to make a profit of £50\nWork out the number of cakes she needs to sell. [2]",
        "marks": 4,
        "command": "Work out",
        "markScheme": "(a)\nM1 2.5n − 1.2n − 15 oe, or 1.3n seen\nA1 P = 1.3n − 15 oe (e.g. P = 2.5n − (15 + 1.2n))\n(b)\nM1 1.3n − 15 = 50 oe, or (50 + 15) ÷ 1.3 ft their formula from (a)\nA1 50 cao"
      },
      {
        "q": "\\(\\sqrt{\\dfrac{x + 2}{x - 3}} = y\\)\n\nMake x the subject of the formula.",
        "marks": 4,
        "command": "Make",
        "markScheme": "M1 squaring both sides: (x + 2)/(x − 3) = y²\nM1 multiplying by (x − 3) and expanding: x + 2 = xy² − 3y²\nM1 collecting x terms on one side and factorising, e.g. x(y² − 1) = 3y² + 2 or x(1 − y²) = −3y² − 2\nA1 x = (3y² + 2)/(y² − 1) oe"
      }
    ]
  },
  "2.3": {
    "name": "Linear & Simultaneous Equations, Inequalities",
    "questions": [
      {
        "q": "Solve \\(\\frac{y}{4} = 9\\)",
        "marks": 1,
        "command": "Solve",
        "markScheme": "B1: y = 36 cao"
      },
      {
        "q": "A number line shows an open (empty) circle at −1 and a filled (solid) circle at 4, joined by a straight line.\n\nWrite down the inequality shown, using x as the variable.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: −1 < x ≤ 4 cao (both inequality signs must be correct)"
      },
      {
        "q": "A number line is marked with the integers from −4 to 5.\n\nOn the number line, show the inequality −1 ≤ x < 4",
        "marks": 1,
        "command": "Show",
        "diagram": true,
        "markScheme": "B1 closed (filled) circle at −1 and open (empty) circle at 4, joined by a line\nAccept a line with correct end symbols drawn above the number line"
      },
      {
        "q": "Write down the two solutions of (x − 4)(x + 9) = 0",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 x = 4 and x = −9 (both required)"
      },
      {
        "q": "A taxi company charges a fixed fee of £3.50 plus £1.80 for each mile travelled.\nAyo has £25 to spend on a taxi journey.\n\nWork out the greatest whole number of miles Ayo can travel. You must show your working.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: forms and starts to solve 3.50 + 1.80m ≤ 25 oe, e.g. (25 − 3.50) ÷ 1.80 (= 11.94…)\nA1: 11 cao"
      },
      {
        "q": "Jo thinks of a number.\nShe multiplies her number by 2 and then adds 3.\nShe then multiplies the result by 5.\nHer answer is the same as 3 times her number subtract 6.\n\nFind the number Jo thought of.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: forms the equation 5(2n + 3) = 3n − 6 oe and expands correctly, e.g. 10n + 15 = 3n − 6, or reaches 7n = −21\nA1: −3 cao"
      },
      {
        "q": "n is an integer.\n\nWrite down all the values of n such that −4 < 2n ≤ 6",
        "marks": 2,
        "command": "Write down",
        "markScheme": "B2: −1, 0, 1, 2, 3 (and no others)\n(B1: four correct values and no incorrect values, or all five correct values and one incorrect value)"
      },
      {
        "q": "Solve \\(\\frac{2x + 5}{3} = x - 1\\)",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1: multiplies both sides by 3 correctly, e.g. 2x + 5 = 3x − 3\nA1: x = 8 cao"
      },
      {
        "q": "A rectangle has length (2x + 3) cm and width x cm.\nThe perimeter of the rectangle is 36 cm.\n\nWork out the value of x.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: forms a correct equation, e.g. 2(2x + 3) + 2x = 36 oe or 6x + 6 = 36\nA1: 5 cao"
      },
      {
        "q": "Solve 3(2x − 5) = 2x + 9",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1 6x − 15 (= 2x + 9) or a correct rearrangement with x terms collected, e.g. 6x − 2x = 9 + 15 oe\nA1 x = 6 cao"
      },
      {
        "q": "Solve 7 − 3x > 19",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1 −3x > 12 or 7 − 19 > 3x or −12 > 3x oe\nA1 x < −4 cao (do not accept x = −4 or x > −4)\nSC1 −4 with an incorrect or no inequality sign"
      },
      {
        "q": "x and y are integers.\nx ≥ 1    y > x    x + y ≤ 6\n\nList all the possible pairs of values (x, y).",
        "marks": 2,
        "command": "List",
        "markScheme": "B2 (1, 2), (1, 3), (1, 4), (1, 5), (2, 3), (2, 4) and no others\nB1 at least four correct pairs and at most one incorrect pair"
      },
      {
        "q": "Solve the simultaneous equations\n\n3x + 2y = 4\n5x − 3y = 13",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1: a correct process to eliminate one variable (condone one arithmetic error), e.g. 9x + 6y = 12 and 10x − 6y = 26, giving 19x = 38\nM1: (dep) substitutes the found value into one of the equations, or a correct process to eliminate the other variable\nA1: x = 2, y = −1 cao"
      },
      {
        "q": "Solve \\( \\frac{x + 3}{2} + \\frac{2x - 1}{5} = 4 \\)\n\nYou must show your working.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1 multiplies through by 10 (or a common multiple), e.g. 5(x + 3) + 2(2x − 1) = 40 oe\nM1 5x + 15 + 4x − 2 = 40 or 9x + 13 = 40 oe (correctly expanded and collected)\nA1 x = 3 cao"
      },
      {
        "q": "The angles of a triangle, in°, are\n2x + 10    3x − 5    x + 25\n\nWork out the size of the largest angle of the triangle.\nYou must show your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 2x + 10 + 3x − 5 + x + 25 = 180 oe\nM1 6x + 30 = 180 or 6x = 150 or x = 25\nA1 70°\n(Angles are 60°, 70° and 50°)"
      },
      {
        "q": "Solve the simultaneous equations\n3x + 2y = 19\n5x − 4y = 17\n\nYou must show your working.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1 a correct method to eliminate one variable, e.g. 6x + 4y = 38 added to 5x − 4y = 17, allowing one arithmetic error, or a correct substitution\nA1 x = 5 or y = 2\nA1 x = 5 and y = 2\n(SC1 for x = 5 and y = 2 with no working, or by trial and improvement)"
      },
      {
        "q": "Sam is x years old.\nAna is 3 times as old as Sam.\nBen is 4 years younger than Ana.\nThe total of their ages is 52 years.\n\nWork out Ben's age.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1: expressions for Ana's and Ben's ages, e.g. 3x and 3x − 4\nP1: forms an equation, e.g. x + 3x + 3x − 4 = 52 oe\nP1: solves to find x = 8, or 7x = 56\nA1: 20 cao"
      },
      {
        "q": "At a cinema, adult tickets cost £a each and child tickets cost £c each.\n2 adult tickets and 3 child tickets cost £37.75\n3 adult tickets and 1 child ticket cost £34.75\n\nWork out the cost of 1 adult ticket and the cost of 1 child ticket.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1: forms both equations, 2a + 3c = 37.75 and 3a + c = 34.75 oe\nP1: a correct process to eliminate one variable, e.g. 9a + 3c = 104.25 subtract 2a + 3c = 37.75 giving 7a = 66.50\nP1: a correct process to find the second variable, e.g. 3 × 9.50 + c = 34.75\nA1: adult £9.50 and child £6.25 cao"
      },
      {
        "q": "A coordinate grid has x-axis and y-axis each from −1 to 7.\n\nOn the grid, show by shading the region that satisfies all three of these inequalities.\nLabel the region R.\n\ny ≥ 1     x + y ≤ 6     y ≤ 2x",
        "marks": 4,
        "command": "Show",
        "diagram": true,
        "markScheme": "B1: line y = 1 drawn correctly\nB1: line x + y = 6 drawn correctly\nB1: line y = 2x drawn correctly\nB1: correct region identified and labelled R (the triangle with vertices (0.5, 1), (5, 1) and (2, 4))"
      },
      {
        "q": "At a cinema\n•  3 adult tickets and 2 child tickets cost £52.50\n•  2 adult tickets and 5 child tickets cost £62.50\n\nWork out the cost of 4 adult tickets and 3 child tickets.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 forms two equations, e.g. 3a + 2c = 52.5 and 2a + 5c = 62.5 oe\nP1 a correct method to eliminate one variable, e.g. 6a + 4c = 105 and 6a + 15c = 187.5\nA1 adult £12.50 and child £7.50\nA1 £72.50 (ft their prices if P2 awarded)"
      }
    ]
  },
  "2.4": {
    "name": "Quadratic Equations & Inequalities",
    "questions": [
      {
        "q": "Solve \\(x^2 - 3x - 28 = 0\\)",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1: (x − 7)(x + 4) oe, or correct substitution into the quadratic formula\nA1: x = 7, x = −4 cao"
      },
      {
        "q": "Solve 2x² − 7x + 2 = 0\nGive your answers to 2 decimal places.",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1 \\( \\frac{7 \\pm \\sqrt{(-7)^2 - 4 \\times 2 \\times 2}}{2 \\times 2} \\) oe, or \\( \\frac{7 \\pm \\sqrt{33}}{4} \\)\nAllow one sign error in the substitution for M1\nA1 3.19 and 0.31 (both required)"
      },
      {
        "q": "Write x² + 8x + 5 in the form (x + a)² + b, where a and b are integers.",
        "marks": 2,
        "command": "Write",
        "markScheme": "M1 (x + 4)² seen, or (x + 4)² − 16 + 5 oe, or a = 4\nA1 (x + 4)² − 11 cao"
      },
      {
        "q": "Solve.\nx² > 16",
        "marks": 2,
        "command": "Solve",
        "markScheme": "B2 x < −4 or x > 4\nB1 for one correct inequality, or for −4 and 4 identified as critical values, or for −4 > x > 4"
      },
      {
        "q": "Solve x² + 3x − 40 = 0\nShow clear algebraic working.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M2 (x + 8)(x − 5)\n(M1 for (x + a)(x + b) with ab = −40 or a + b = 3)\nA1 5 and −8",
        "higher": false
      },
      {
        "q": "Solve x² − 13x + 36 = 0\nShow clear algebraic working.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M2 (x − 4)(x − 9)\n(M1 for (x + a)(x + b) with ab = 36 or a + b = −13)\nA1 4 and 9",
        "higher": false
      },
      {
        "q": "Solve 5x² + 6x − 4 = 0\nShow your working clearly.\nGive your solutions correct to 3 significant figures.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1 (−6 ± √(6² − 4 × 5 × (−4)))/(2 × 5)\nM1 (−6 ± √116)/10\nA1 0.477 and −1.68",
        "higher": true
      },
      {
        "q": "A rectangle has length (x + 6) cm and width x cm.\nThe area of the rectangle is 4 cm².\n\nWork out the width of the rectangle.\nGive your answer correct to 2 decimal places.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: forms the equation x(x + 6) = 4 and rearranges to x² + 6x − 4 = 0\nM1: correct substitution into the quadratic formula, e.g. (−6 ± √(6² − 4 × 1 × −4)) / (2 × 1), or completes the square to (x + 3)² = 13\nA1: 0.61 cao (must reject the negative solution −6.61)"
      },
      {
        "q": "(a) Write \\(x^2 - 8x + 3\\) in the form \\((x - p)^2 - q\\), where p and q are integers. [2]\n(b) Hence solve \\(x^2 - 8x + 3 = 0\\)\nGive your answers in the form \\(a \\pm \\sqrt{b}\\), where a and b are integers. [1]",
        "marks": 3,
        "command": "Write",
        "markScheme": "(a)\nM1: (x − 4)² seen, or p = 4\nA1: (x − 4)² − 13 cao\n(b)\nB1: x = 4 ± √13 ft their p and q from (a)"
      },
      {
        "q": "Solve x² − x − 12 ≤ 0",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1 (x − 4)(x + 3) (= 0) or correct use of the formula\nA1 critical values 4 and −3\nA1 −3 ≤ x ≤ 4 oe (e.g. x ≥ −3 and x ≤ 4)\n(A0 for the final mark for x ≤ −3, x ≥ 4 or for strict inequalities)"
      },
      {
        "q": "By completing the square, solve x² + 6x − 3 = 0\nGive your answers in the form a ± b√3, where a and b are integers.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M1 (x + 3)² − 9 − 3 (= 0) or (x + 3)² − 12 (= 0)\nM1 x + 3 = ±√12 oe\nA1 x = −3 ± 2√3 (accept −3 + 2√3 and −3 − 2√3)"
      },
      {
        "q": "Solve 2x² − 5x − 12 = 0 by factorising.",
        "marks": 3,
        "command": "Solve",
        "markScheme": "M2 (2x + 3)(x − 4) (= 0)\nor M1 for (2x + a)(x + b) where ab = −12 or a + 2b = −5\nA1 x = 4 and x = −1.5 oe\nAnswers with no factorising seen score 0"
      },
      {
        "q": "Find the set of values of x for which 2x² − 5x − 12 < 0",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 (2x + 3)(x − 4)\nA1 critical values −1.5 and 4\nM1 chooses the region between the critical values\nA1 −1.5 < x < 4",
        "higher": true
      },
      {
        "q": "(a) Express 2x² − 12x + 25 in the form a(x + b)² + c. [3]\n(b) Hence write down the coordinates of the turning point of y = 2x² − 12x + 25 [1]",
        "marks": 4,
        "command": "Express",
        "markScheme": "(a) M1 2(x² − 6x …)\nM1 2(x − 3)² …\nA1 2(x − 3)² + 7\n(b) B1 (3, 7)",
        "higher": true
      },
      {
        "q": "A rectangle has length (x + 5) cm and width (x − 2) cm.\nThe area of the rectangle is 60 cm².\n\nWork out the perimeter of the rectangle.\nYou must show your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 (x + 5)(x − 2) = 60 oe\nM1 x² + 3x − 70 = 0\nM1 (x + 10)(x − 7) (= 0) or x = 7 (rejecting x = −10)\nA1 34 (cm)"
      },
      {
        "q": "(a) Write x² − 8x + 3 in the form (x − a)² − b. [2]\n(b) Using your answer to (a), solve x² − 8x + 3 = 0.\nGive your answers in surd form. [2]",
        "marks": 4,
        "command": "Solve",
        "markScheme": "(a)\nB2 (x − 4)² − 13\nB1 for (x − 4)² seen, or for a = 4 or b = 13\n(b)\nM1 (x − 4)² = 13 ft, or x − 4 = ±√13 ft\nA1 x = 4 + √13 and x = 4 − √13 oe\nft their a and b from (a) for M1 only"
      },
      {
        "q": "Solve the simultaneous equations\nx² + y² = 25\ny = x + 1\nShow clear algebraic working.",
        "marks": 5,
        "command": "Solve",
        "markScheme": "M1 x² + (x + 1)² = 25\nM1 2x² + 2x − 24 = 0\nM1 (x + 4)(x − 3) = 0\nA1 x = 3 and x = −4\nA1 x = 3, y = 4 and x = −4, y = −3",
        "higher": true
      },
      {
        "q": "Solve the simultaneous equations\ny = 2x² − 5\ny = 3x\nShow clear algebraic working.",
        "marks": 5,
        "command": "Solve",
        "markScheme": "M1 2x² − 5 = 3x\nM1 2x² − 3x − 5 = 0\nM1 (2x − 5)(x + 1) = 0\nA1 x = 2.5 and x = −1\nA1 x = 2.5, y = 7.5 and x = −1, y = −3",
        "higher": true
      },
      {
        "q": "out The lengths of the sides of a right-angled triangle are x cm, (x + 2) cm and (x + 4) cm.\n\nWork out the perimeter of the triangle. Show clear algebraic working.",
        "marks": 5,
        "command": "Work",
        "markScheme": "M1 x² + (x + 2)² = (x + 4)²\nM1 x² − 4x − 12 = 0\nM1 (x − 6)(x + 2) = 0\nA1 x = 6\nA1 24 (cm)",
        "higher": true
      },
      {
        "q": "Solve 6/x + 6/(x + 1) = 5\nShow clear algebraic working.",
        "marks": 5,
        "command": "Solve",
        "markScheme": "M1 6(x + 1) + 6x = 5x(x + 1)\nM1 5x² − 7x − 6 = 0\nM1 (5x + 3)(x − 2) = 0\nA1 2\nA1 −0.6",
        "higher": true
      }
    ]
  },
  "2.5": {
    "name": "Direct & Inverse Proportion Equations",
    "questions": [
      {
        "q": "y is inversely proportional to x².\n\nWrite down what happens to the value of y when the value of x is multiplied by 3",
        "marks": 2,
        "command": "Write",
        "markScheme": "B2 y is divided by 9\n(B1 for 9 seen)",
        "higher": true
      },
      {
        "q": "Sam says, \"When x goes up, y goes down, so y must be inversely proportional to x.\"\n\nExplain why Sam may be wrong.",
        "marks": 2,
        "command": "Explain",
        "markScheme": "B1 for inverse proportion xy must be constant\nB1 gives an example such as y = 10 − x",
        "higher": true
      },
      {
        "q": "y is directly proportional to x.\nWhen x = 8, y = 20\n\nFind the value of y when x = 14",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for 20 ÷ 8 (= 2.5) or y = 2.5x or 20 × 14/8 oe\nA1 35 cao"
      },
      {
        "q": "y is inversely proportional to x².\nWhen x = 2, y = 9.\n\nFind y when x = 6.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for y = k/x² and k = 36 soi\nA1 1 cao"
      },
      {
        "q": "T is directly proportional to x³\nT = 250 when x = 5\n\nFind a formula for T in terms of x.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 T = kx³\nM1 250 = k × 125\nA1 T = 2x³",
        "higher": true
      },
      {
        "q": "out The number of days, D, needed to paint a ship is inversely proportional to the number of painters, n.\n12 painters need 35 days.\n\nWork out how many painters are needed to paint the ship in 14 days.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 D = k/n\nM1 k = 420\nA1 30",
        "higher": true
      },
      {
        "q": "out The intensity, I, of light from a lamp is inversely proportional to the square of the distance, d metres, from the lamp.\nI = 90 when d = 2\n\nWork out the value of I when d = 6",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 I = k/d²\nM1 k = 360\nA1 10",
        "higher": true
      },
      {
        "q": "The table shows some values of x and y, where y is directly proportional to x³\nx:  1    2    4\ny:  …    24    …\n\nFind the two missing values of y.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 24 = k × 8\nA1 3\nA1 192",
        "higher": true
      },
      {
        "q": "The energy, E joules, stored in a spring is directly proportional to the square of its extension, x cm.\n\nShow that when the extension increases by 20%, the energy increases by 44%.",
        "marks": 3,
        "command": "Show",
        "markScheme": "M1 E = kx²\nM1 k(1.2x)²\nA1 1.44kx², which is a 44% increase",
        "higher": true
      },
      {
        "q": "y ∝ 1/√x\ny = 10 when x = 4\n\nFind y when x = 25",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 y = k/√x\nM1 k = 20\nA1 4",
        "higher": true
      },
      {
        "q": "y is directly proportional to x²\nWhen x = 2, y = 12\n\nFind the positive value of x when y = 108",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 for y = kx² and 12 = k × 2²\nM1 for k = 3 used, e.g. 108 = 3x² or x² = 36\nA1 6 cao"
      },
      {
        "q": "F is inversely proportional to d²\nWhen d = 3, F = 20\n\nFind the value of F when d = 6",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 for F = k/d² and 20 = k/3²\nM1 for k = 180 or F = 180/d²\nA1 5 cao"
      },
      {
        "q": "y is inversely proportional to x\nWhen x = 10, y = 6\n\nWork out the value of x when y = 1.5",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 y = k/x or 6 = k/10 oe\nM1 k = 60 or y = 60/x\nA1 40 cao"
      },
      {
        "q": "d is directly proportional to the square of t.\nWhen t = 2, d = 20.\n\nFind d when t = 5.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 for d = kt² oe\nM1 for 20 = k × 2², so k = 5, or d = 5t²\nA1 125 cao\nAlternative: M2 for 20 × (5/2)² oe"
      },
      {
        "q": "y is inversely proportional to x³\ny = 16 when x = 0.5\n\n(a) Find a formula for y in terms of x. [3]\n(b) Find the value of y when x = 2 [1]",
        "marks": 4,
        "command": "Find",
        "markScheme": "(a) M1 y = k/x³\nM1 16 = k/0.125\nA1 y = 2/x³\n(b) B1 0.25",
        "higher": true
      },
      {
        "q": "W is directly proportional to the square root of h\nW = 21 when h = 9\n\n(a) Find a formula for W in terms of h. [2]\n(b) Find the value of h when W = 56 [2]",
        "marks": 4,
        "command": "Find",
        "markScheme": "(a) M1 21 = k√9\nA1 W = 7√h\n(b) M1 √h = 8\nA1 64",
        "higher": true
      },
      {
        "q": "a is directly proportional to b²\nb is inversely proportional to c\nWhen c = 2, b = 6 and a = 72\n\nFind a formula for a in terms of c.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 a = 2b²\nM1 b = 12/c\nM1 a = 2 × (12/c)²\nA1 a = 288/c²",
        "higher": true
      },
      {
        "q": "P is directly proportional to the square of Q\nP = 45 when Q = 3\n\n(a) Find a formula for P in terms of Q. [3]\n(b) Find the positive value of Q when P = 320 [2]",
        "marks": 5,
        "command": "Find",
        "markScheme": "(a) M1 P = kQ²\nM1 45 = 9k\nA1 P = 5Q²\n(b) M1 320 = 5Q²\nA1 8",
        "higher": true
      },
      {
        "q": "The time, T seconds, for a pendulum to swing is directly proportional to the square root of its length, L metres.\nWhen L = 0.81, T = 1.8\n\n(a) Find a formula for T in terms of L. [3]\n(b) Work out the length of a pendulum for which T = 2.4 [2]",
        "marks": 5,
        "command": "Find",
        "markScheme": "(a)\nM1 for T = k√L\nM1 for 1.8 = k√0.81 or k = 1.8 ÷ 0.9\nA1 T = 2√L oe\n(b)\nM1 ft for 2.4 = 2√L or √L = 1.2\nA1 1.44 (m) cao"
      },
      {
        "q": "The pressure, P, of a gas in a container is inversely proportional to its volume, V.\nWhen V = 2.5, P = 120.\n\n(a) Find a formula for P in terms of V. [3]\n\n(b) The volume of the gas is increased by 25%.\nWork out the percentage change in the pressure. State whether it is an increase or a decrease. [3]",
        "marks": 6,
        "command": "Find",
        "markScheme": "(a)\nM1 for P = k/V oe\nM1 for 120 = k ÷ 2.5 or k = 300\nA1 P = 300/V oe\n\n(b)\nM1 for new volume 1.25V, or a numerical example such as V = 2.5 → 3.125\nM1 for P multiplied by 1 ÷ 1.25 [= 0.8], or 300 ÷ 3.125 [= 96]\nA1 20% decrease cao"
      }
    ]
  },
  "3.1": {
    "name": "Sequences & Arithmetic Series",
    "questions": [
      {
        "q": "In a sequence, each term after the second is the sum of the two previous terms.\nThe sequence starts\n2    5    7    12\n\nWrite down the next term.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 19 cao"
      },
      {
        "q": "Here are the first four terms of an arithmetic series.\n7 + 10 + 13 + 16\n\nFind the sum of the first 40 terms.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 40/2 [2 × 7 + 39 × 3]\nA1 2620",
        "higher": true
      },
      {
        "q": "Here are the first four terms of an arithmetic sequence.\n5    11    17    23\n\nFind an expression, in terms of n, for the nth term of this sequence.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 6n + k where k ≠ −1, or 6n seen, or common difference 6 identified\nA1 6n − 1 oe"
      },
      {
        "q": "Here are the first five terms of an arithmetic sequence.\n7    11    15    19    23\n\nIs 85 a term of this sequence?\nYou must give a reason for your answer.",
        "marks": 2,
        "command": "Give a reason",
        "markScheme": "M1 nth term 4n + 3 found and 4n + 3 = 85 set up, or terms continued to show 83 and 87, or (85 − 7) ÷ 4 oe\nA1 No, with correct reason, e.g. n = 20.5 is not a whole number, or 83 and 87 are consecutive terms, or all terms are odd numbers 3 more than a multiple of 4 and 85 is not"
      },
      {
        "q": "Hannah makes a sequence of patterns using sticks.\nPattern number 1 uses 5 sticks, pattern number 2 uses 9 sticks and pattern number 3 uses 13 sticks.\nPattern number n uses 4n + 1 sticks.\n\nHannah has 50 sticks.\nWhat is the largest pattern number she can make?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 4n + 1 = 50 or 4n + 1 ≤ 50 oe, or (50 − 1) ÷ 4 (= 12.25), or listing terms to 49 and 53\nA1 12 cao"
      },
      {
        "q": "The term-to-term rule of a sequence is\nMultiply by 2 then subtract 3\n\nThe 3rd term of the sequence is 41\nWork out the 1st term of the sequence.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 a correct inverse step, e.g. (41 + 3) ÷ 2 (= 22), or 2(2a − 3) − 3 = 41 oe\nA1 12.5 oe"
      },
      {
        "q": "Here are the first four terms of a linear sequence.\n5    9    13    17\n\nWork out an expression for the nth term.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 4n + k where k ≠ 1, or 4n seen\nA1 4n + 1 oe"
      },
      {
        "q": "The nth term of a sequence is 7n − 4\n\nIs 200 a term in the sequence?\nYou must show your working.",
        "marks": 2,
        "command": "Is",
        "markScheme": "M1 7n − 4 = 200 or 7n = 204 or n = 29.1(…), or the 29th and 30th terms 199 and 206 worked out\nA1 No with correct reason, e.g. n is not a whole number, or 200 lies between 199 and 206"
      },
      {
        "q": "Here is a sequence of patterns made from tiles.\nPattern 1 uses 6 tiles.\nPattern 2 uses 10 tiles.\nPattern 3 uses 14 tiles.\nThe number of tiles goes up by the same amount each time.\n\nHow many tiles are needed for Pattern 20?",
        "marks": 2,
        "command": "How many",
        "markScheme": "M1 4n + 2 oe, or 6 + 19 × 4, or a correct continuation of the sequence to at least Pattern 6 (26)\nA1 82 cao"
      },
      {
        "q": "The first term of an arithmetic series is −4\nThe common difference is 6\n\nFind the sum of the terms from the 11th to the 20th inclusive.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 S₂₀ = 1060\nM1 S₁₀ = 230\nA1 830",
        "higher": true
      },
      {
        "q": "out Aisha saves money for 24 months.\nShe saves £10 in the first month, £12 in the second month, £14 in the third month, and so on.\n\nWork out the total amount she saves.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 a = 10, d = 2\nM1 24/2 [2 × 10 + 23 × 2]\nA1 (£)792",
        "higher": true
      },
      {
        "q": "Here are the first four terms of sequence A.\n5    9    13    17\nHere are the first four terms of sequence B.\n47    44    41    38\n\nThere is one term number for which the term of sequence A and the term of sequence B are equal.\nFind this term number and the value of the term.\nYou must show your working.",
        "marks": 3,
        "command": "Find",
        "markScheme": "P1 nth term of one sequence found: 4n + 1 or 50 − 3n oe\nP1 4n + 1 = 50 − 3n oe set up, or both sequences continued correctly to the 7th term\nA1 term number 7, value 29"
      },
      {
        "q": "In a café, tables are put together in a row.\nOne table seats 6 people, 2 tables seat 10 people and 3 tables seat 14 people.\nThe pattern continues in the same way.\n\nThe café needs to seat 75 people at one row of tables.\nWork out the least number of tables needed.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 a correct start, e.g. nth term 4n + 2 found, or the sequence continued with at least 3 correct further terms (18, 22, 26)\nP1 4n + 2 ≥ 75 oe or (75 − 2) ÷ 4 (= 18.25), or a list reaching 74 and 78\nA1 19 cao"
      },
      {
        "q": "Kim opens a savings account.\nIn week 1 she pays in £40\nAt the end of every week after that she pays in £6\nShe does not take any money out.\n\nIn which week does the total amount she has paid in first go over £300?",
        "marks": 3,
        "command": "In which",
        "markScheme": "M1 6n + 34 oe, or 40 + 6(n − 1) oe, or (300 − 40) ÷ 6 = 43.3(…)\nM1 6n + 34 > 300 oe, or n = 44.3(…), or totals £298 (week 44) and £304 (week 45) seen\nA1 week 45 cao"
      },
      {
        "q": "Sequence A has nth term 5n + 3\nSequence B has nth term 59 − 2n\n\nThere is a value of n for which the nth term of sequence A is equal to the nth term of sequence B.\nWork out the value of this term.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 5n + 3 = 59 − 2n\nA1 n = 8\nA1 43 cao"
      },
      {
        "q": "Here are the first five terms of a linear sequence.\n3    11    19    27    35\n\nHow many terms of the sequence are less than 500?",
        "marks": 3,
        "command": "How many",
        "markScheme": "M1 8n − 5 oe\nM1 8n − 5 < 500 oe, or n = 63.1(…), or 499 and 507 identified as the 63rd and 64th terms\nA1 63 cao"
      },
      {
        "q": "The 5th term of an arithmetic series is 22\nThe sum of the first 5 terms is 70\n\nFind the first term and the common difference.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 a + 4d = 22\nM1 5/2 [2a + 4d] = 70\nA1 a = 6\nA1 d = 4",
        "higher": true
      },
      {
        "q": "The sum of the first 10 terms of an arithmetic series is 4 times the sum of the first 5 terms.\nThe first term is 3\n\nFind the common difference.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 5(6 + 9d)\nM1 5/2 (6 + 4d)\nM1 30 + 45d = 60 + 40d\nA1 6",
        "higher": true
      },
      {
        "q": "Sam makes patterns using grey tiles and white tiles.\nPattern n has a row of n grey tiles with a border of white tiles all the way round.\nPattern 1 uses 1 grey tile and 8 white tiles.\nPattern 2 uses 2 grey tiles and 10 white tiles.\nPattern 3 uses 3 grey tiles and 12 white tiles.\n\nSam has 30 grey tiles and 75 white tiles.\nWhat is the largest pattern number he can make?\nYou must show your working.",
        "marks": 4,
        "command": "What is",
        "markScheme": "P1 number of white tiles is 2n + 6 oe\nP1 2n + 6 ≤ 75 oe, or n = 34.5, or Pattern 34 needs 74 white tiles and Pattern 35 needs 76\nP1 identifies that grey tiles limit him to Pattern 30 (Pattern 30 needs 30 grey and 66 white tiles)\nA1 Pattern 30 cao"
      },
      {
        "q": "The sum of the first n terms of the arithmetic series 5 + 9 + 13 + … is 324\n\nFind the value of n. Show clear algebraic working.",
        "marks": 5,
        "command": "Find",
        "markScheme": "M1 n/2 [10 + 4(n − 1)] = 324\nM1 2n² + 3n − 324 = 0\nM1 (2n + 27)(n − 12) = 0\nA1 12\nA1 rejects −13.5",
        "higher": true
      }
    ]
  },
  "3.2": {
    "name": "Function Notation",
    "questions": [
      {
        "q": "f(x) = x³ − 5\n\nFind f(4)",
        "marks": 1,
        "command": "Find",
        "markScheme": "B1 59 cao"
      },
      {
        "q": "\\(f(x) = 3x - 7\\)\n\nWork out \\(f(5)\\)",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1: 8 cao"
      },
      {
        "q": "The function f is such that f(x) = 6/(x + 3)\n\n(a) State the value of x that must be excluded from any domain of f. [1]\n(b) Find f(9) [1]",
        "marks": 2,
        "command": "State",
        "markScheme": "(a) B1 −3\n(b) B1 0.5",
        "higher": true
      },
      {
        "q": "g : x → √(2x − 10)\n\nState the values of x that must be excluded from any domain of g.",
        "marks": 2,
        "command": "State",
        "markScheme": "M1 2x − 10 < 0\nA1 x < 5",
        "higher": true
      },
      {
        "q": "The function f has domain {−2, 0, 2, 4}\nf(x) = x² − 1\n\nWrite down the range of f.",
        "marks": 2,
        "command": "Write",
        "markScheme": "B2 {−1, 3, 15}\n(B1 for two correct values, or for 3 written twice)",
        "higher": true
      },
      {
        "q": "f(x) = 2x + 5\ng(x) = x²\n\nFind fg(−3)",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 g(−3) = 9 or fg(x) = 2x² + 5\nA1 23 cao"
      },
      {
        "q": "f(x) = (x − 4)/3\n\nFind f⁻¹(x)",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 y = (x − 4)/3 rearranged to x = 3y + 4, or a correct first step such as 3y = x − 4 (or reversing the flow diagram: × 3 then + 4)\nA1 f⁻¹(x) = 3x + 4 oe"
      },
      {
        "q": "\\(f(x) = x^2 - 5\\)\n\nSolve \\(f(x) = 31\\)",
        "marks": 2,
        "command": "Solve",
        "markScheme": "M1: \\(x^2 - 5 = 31\\) or \\(x^2 = 36\\)\nA1: \\(x = 6\\) and \\(x = -6\\) (accept ±6)\nSC1: x = 6 only"
      },
      {
        "q": "\\(g(x) = \\dfrac{x + 4}{3}\\)\n\nFind \\(g^{-1}(x)\\)",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: \\(x = \\dfrac{y + 4}{3}\\) and \\(3x = y + 4\\), or flow diagram reversed: × 3 then − 4\nA1: \\(g^{-1}(x) = 3x - 4\\) oe"
      },
      {
        "q": "f(x) = x² − 10x + 28 for all values of x.\n\nFind the range of f.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 (x − 5)² …\nA1 (x − 5)² + 3\nA1 f(x) ≥ 3",
        "higher": true
      },
      {
        "q": "f(x) = x² + 6x for x ≥ −3\n\nFind f⁻¹(x)",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 (x + 3)² − 9\nM1 y + 9 = (x + 3)²\nA1 −3 + √(x + 9)",
        "higher": true
      },
      {
        "q": "out f(x) = 4 − x\ng(x) = 3x\n\n(a) Work out f(−6) [1]\n(b) Work out gf(1) [2]",
        "marks": 3,
        "command": "Work",
        "markScheme": "(a) B1 10\n(b) M1 f(1) = 3\nA1 9",
        "higher": true
      },
      {
        "q": "\\(f(x) = 2x + 1\\)\n\\(g(x) = x^2 - 3\\)\n\n(a) Work out \\(fg(2)\\) [1]\n\n(b) Find \\(gf(x)\\)\nGive your answer in the form \\(ax^2 + bx + c\\) [2]",
        "marks": 3,
        "command": "Work out",
        "markScheme": "(a)\nB1: 3\n\n(b)\nM1: \\((2x + 1)^2 - 3\\)\nA1: \\(4x^2 + 4x - 2\\) cao"
      },
      {
        "q": "g(x) = (2x + 1)/(x − 3)\n\nFind g⁻¹(x)",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 y(x − 3) = 2x + 1\nM1 xy − 2x = 3y + 1\nM1 x(y − 2) = 3y + 1\nA1 (3x + 1)/(x − 2)",
        "higher": true
      },
      {
        "q": "f(x) = ax + b\nf(2) = 1 and f⁻¹(13) = 5\n\nFind the value of a and the value of b.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 2a + b = 1\nM1 5a + b = 13\nA1 a = 4\nA1 b = −7",
        "higher": true
      },
      {
        "q": "\\(f(x) = 4x + 1\\)\n\\(g(x) = x^2 - 2\\)\n\nSolve \\(gf(x) = 7\\)\n\nYou must show your working.",
        "marks": 4,
        "command": "Solve",
        "markScheme": "M1: \\(gf(x) = (4x + 1)^2 - 2\\)\nM1: \\((4x + 1)^2 = 9\\), or \\(16x^2 + 8x - 8 = 0\\) oe, e.g. \\(2x^2 + x - 1 = 0\\)\nA1: One correct solution, \\(x = \\dfrac{1}{2}\\) or \\(x = -1\\)\nA1: Both \\(x = \\dfrac{1}{2}\\) and \\(x = -1\\)\nUsing fg(x) = 4(x² − 2) + 1 scores M0 M0 A0 A0"
      },
      {
        "q": "f(x) = 3x + 2\ng(x) = x/(x − 4)\n\n(a) Find fg(5) [2]\n(b) Find f⁻¹(x) [2]\n(c) State the value of x that must be excluded from any domain of g. [1]",
        "marks": 5,
        "command": "Find",
        "markScheme": "(a) M1 g(5) = 5\nA1 17\n(b) M1 y = 3x + 2 with a correct first step\nA1 (x − 2)/3\n(c) B1 4",
        "higher": true
      },
      {
        "q": "f(x) = 2x + 3\ng(x) = x²\n\nSolve gf(x) = fg(x) + 30",
        "marks": 5,
        "command": "Solve",
        "markScheme": "M1 (2x + 3)²\nM1 2x² + 3 + 30\nM1 2x² + 12x − 24 = 0\nM1 x² + 6x − 12 = 0 and uses the formula\nA1 −3 ± √21 (1.58 and −7.58)",
        "higher": true
      },
      {
        "q": "f(x) = 3x − 1\ng(x) = x² + 2\n\nSolve fg(x) = gf(x)\nGive your solutions in the form \\(\\dfrac{a \\pm \\sqrt{b}}{c}\\) where a, b and c are integers.\nYou must show all your working.",
        "marks": 5,
        "command": "Solve",
        "markScheme": "M1 fg(x) = 3(x² + 2) − 1 (= 3x² + 5)\nM1 gf(x) = (3x − 1)² + 2 (= 9x² − 6x + 3)\nM1 equating and rearranging to a 3-term quadratic = 0, e.g. 6x² − 6x − 2 = 0 or 3x² − 3x − 1 = 0\nM1 correct substitution into the quadratic formula, e.g. (3 ± √((−3)² − 4 × 3 × (−1)))/(2 × 3), or completing the square ft their quadratic\nA1 x = (3 ± √21)/6 oe"
      },
      {
        "q": "f(x) = 2x − 5\ng(x) = x² + 3\n\n(a) Find fg(x).\nGive your answer in its simplest form.   [2]\n(b) Solve fg(x) = 19.   [2]\n(c) Find f⁻¹(x).   [2]",
        "marks": 6,
        "command": "Find",
        "markScheme": "(a) M1 2(x² + 3) − 5 oe\nA1 2x² + 1 cao\n(b) M1 2x² + 1 = 19 leading to x² = 9 ft their (a) if quadratic\nA1 x = 3 and x = −3 (both required; accept ±3)\n(c) M1 y = 2x − 5 rearranged to x = (y + 5)/2, or x = 2y − 5 rearranged, or flow diagram reversed: + 5 then ÷ 2\nA1 f⁻¹(x) = (x + 5)/2 oe, e.g. ½x + 2.5"
      }
    ]
  },
  "3.3": {
    "name": "Straight-Line Graphs",
    "questions": [
      {
        "q": "Write down the gradient of the straight line with equation y = 7 − 4x",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: −4 cao"
      },
      {
        "q": "Line L is parallel to the line with equation y = 5x − 2\nL passes through the point (0, −3).\n\nWrite down an equation of L.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: y = 5x − 3 oe"
      },
      {
        "q": "A coordinate grid has x and y axes each from −5 to 5\n\nOn the grid, mark the point (−4, 2) with a cross and label it P.",
        "marks": 1,
        "command": "Mark",
        "diagram": true,
        "markScheme": "B1: cross at (−4, 2) labelled P"
      },
      {
        "q": "The line with equation 2y = 6x − 8 intersects the y-axis at P.\n\nWrite down the coordinates of P.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 (0, −4) cao"
      },
      {
        "q": "Point A has coordinates (2, −1).\nPoint B has coordinates (2, 6).\n\nWrite down the equation of the straight line that passes through A and B.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 x = 2 cao"
      },
      {
        "q": "On a map drawn on a coordinate grid, the village of Ashby is at the point (−3, 8) and the village of Brockton is at the point (7, −2).\nA phone mast is to be built exactly halfway between the two villages.\n\nWork out the coordinates of the point where the mast is to be built.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for (−3 + 7) ÷ 2 or (8 + (−2)) ÷ 2, or one correct coordinate\nA1: (2, 3) cao"
      },
      {
        "q": "Work out the gradient of the straight line that passes through the points (−2, 9) and (4, −3).",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for (−3 − 9) ÷ (4 − (−2)) oe, e.g. −12/6\nA1: −2 cao"
      },
      {
        "q": "Line L has equation 3x + 4y = 12\n\nFind the gradient of a line that is perpendicular to L.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: for rearranging to y = −¾x + 3, or for gradient of L = −¾ seen\nA1: 4/3 oe"
      },
      {
        "q": "A straight line has gradient −3 and passes through the point (2, 5).\n\nFind an equation of the line.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: for 5 = −3 × 2 + c oe, or y − 5 = −3(x − 2)\nA1: y = −3x + 11 oe"
      },
      {
        "q": "Kai says,\n\"The point (−3, −8) lies on the line with equation y = 4x + 3\"\n\nIs Kai correct?\nYou must show how you get your answer.",
        "marks": 2,
        "command": "Show",
        "markScheme": "M1: for substituting x = −3 into y = 4x + 3, e.g. 4 × (−3) + 3, or substituting y = −8 to get x = −11/4\nC1: No, with correct supporting working, e.g. when x = −3, y = −9 (not −8)"
      },
      {
        "q": "A is the point with coordinates (−5, 2).\nThe midpoint of the line segment AB is the point (1, −1).\n\nFind the coordinates of B.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: for a correct method for one coordinate, e.g. 1 + (1 − (−5)) or 2 × 1 − (−5), or one correct coordinate\nA1: (7, −4) cao"
      },
      {
        "q": "The line with equation 3x + 2y = 12 crosses the x-axis at the point P and the y-axis at the point Q.\n\nFind the coordinates of P and the coordinates of Q.",
        "marks": 2,
        "command": "Find",
        "markScheme": "B1: P = (4, 0)\nB1: Q = (0, 6)"
      },
      {
        "q": "M is the midpoint of the line segment PQ.\nP is the point (1, −2).\nM is the point (4, 3).\n\nWork out the coordinates of Q.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 4 + (4 − 1) or 3 + (3 − (−2)) oe, or one coordinate correct\nA1 (7, 8) cao"
      },
      {
        "q": "Here are four points.\n(3, 10)    (−1, −6)    (2, 7)    (0.5, 0)\n\nWhich of these points lie on the line y = 4x − 2?\nYou must show your working.",
        "marks": 2,
        "command": "Which",
        "markScheme": "B2 (3, 10), (−1, −6) and (0.5, 0) only, with working shown (e.g. 4 × 2 − 2 = 6 ≠ 7)\nB1 two correct points and no incorrect point, or all three correct and (2, 7) also chosen"
      },
      {
        "q": "A coordinate grid has x from −2 to 3 and y from −4 to 8\n\nOn the grid, draw the graph of y = 3 − 2x for values of x from −2 to 3",
        "marks": 3,
        "command": "Draw",
        "diagram": true,
        "markScheme": "B3: for a fully correct straight line from (−2, 7) to (3, −3)\n(B2: for a correct straight line through at least 3 of (−2, 7), (−1, 5), (0, 3), (1, 1), (2, −1), (3, −3), or all points correctly plotted but not joined\nB1: for at least 2 correct points stated or plotted, or a line with gradient −2, or a line through (0, 3) with negative gradient)"
      },
      {
        "q": "Find an equation of the straight line that passes through the points (−1, 7) and (3, −1).\nGive your answer in the form y = mx + c",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1: for finding the gradient, e.g. (−1 − 7) ÷ (3 − (−1)) = −2\nM1: for substituting a point into y = −2x + c, e.g. 7 = −2 × (−1) + c\nA1: y = −2x + 5 cao"
      },
      {
        "q": "A coordinate grid has x and y axes each from −2 to 6\n\nBy drawing the graphs of y = 2x − 1 and x + y = 5 on the grid, solve the simultaneous equations\ny = 2x − 1\nx + y = 5",
        "marks": 3,
        "command": "Solve",
        "diagram": true,
        "markScheme": "B1: for a correct line y = 2x − 1 drawn\nB1: for a correct line x + y = 5 drawn\nB1ft: x = 2, y = 3 (ft from the point of intersection of their two straight lines)"
      },
      {
        "q": "Line L₁ has equation 2y = 6x − 5\nLine L₂ is parallel to L₁ and passes through the point (2, −1).\n\nFind an equation of L₂.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1: for rearranging L₁ to y = 3x − 5/2 oe, or gradient 3 identified\nM1: for substituting (2, −1) into y = 3x + c, e.g. −1 = 3 × 2 + c\nA1: y = 3x − 7 oe"
      },
      {
        "q": "A is the point (−4, 1) and B is the point (8, 10).\nC is the point on the line segment AB such that AC : CB = 2 : 1\n\nShow that C lies on the line with equation y = 2x − 1",
        "marks": 4,
        "command": "Show",
        "markScheme": "M1: for finding the change in x or y from A to B, e.g. 12 and 9\nM1: for finding ⅔ of a change, e.g. 8 or 6, or 1 + ⅔ × 9\nA1: C = (4, 7)\nC1: for a complete conclusion with supporting working, e.g. 2 × 4 − 1 = 7 so C lies on y = 2x − 1"
      },
      {
        "q": "The straight line L passes through the points (−2, 4) and (6, 8).\nThe point (k, 11) also lies on L.\n\nFind the value of k.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1: for gradient of L, e.g. (8 − 4) ÷ (6 − (−2)) = ½\nM1: for substituting a point to find c, e.g. 4 = ½ × (−2) + c, giving c = 5, or y = ½x + 5\nM1: for substituting y = 11 into their equation, e.g. 11 = ½k + 5\nA1: k = 12 cao"
      }
    ]
  },
  "3.4": {
    "name": "Curves & Transforming Graphs",
    "questions": [
      {
        "q": "Four graphs are described below.\nGraph A: a straight line through the origin with a positive gradient.\nGraph B: a U-shaped curve with its minimum point at (0, 0).\nGraph C: a curve in two separate parts, one in the first quadrant and one in the third quadrant, getting closer to both axes but never meeting them.\nGraph D: a curve that passes through (0, 1), rises more and more steeply as x increases and gets closer to the negative x-axis as x decreases.\n\nWrite down the letter of the graph that could have the equation y = 1/x",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 C cao"
      },
      {
        "q": "The graph of y = cos x is drawn for 0° ≤ x ≤ 360°.\n\nWrite down the coordinates of the minimum point of the graph.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 (180, −1)"
      },
      {
        "q": "Water flows at a constant rate into an empty tank.\nThe tank is a cylinder standing on its circular base.\n\nOn a pair of axes with time on the horizontal axis and depth of water on the vertical axis, sketch a graph to show how the depth of water changes as the tank fills.",
        "marks": 1,
        "command": "Sketch",
        "diagram": true,
        "markScheme": "B1 straight line starting at the origin with positive gradient (stopping when the tank is full)"
      },
      {
        "q": "Here is a table of values for y = x³ − 4x\n\nx: −3, −2, −1, 0, 1, 2, 3\ny: ……, 0, ……, 0, −3, ……, 15\n\nComplete the table of values.",
        "marks": 2,
        "command": "Complete",
        "markScheme": "B2 for all three correct: −15 (at x = −3), 3 (at x = −1), 0 (at x = 2)\n(B1 for 1 or 2 correct)"
      },
      {
        "q": "Here is a completed table of values for y = x² − 2x − 3\n\nx: −2, −1, 0, 1, 2, 3, 4\ny: 5, 0, −3, −4, −3, 0, 5\n\nOn a grid with x from −2 to 4 and y from −5 to 6, draw the graph of y = x² − 2x − 3 for values of x from −2 to 4",
        "marks": 2,
        "command": "Draw",
        "diagram": true,
        "markScheme": "B2 for a fully correct smooth curve through all 7 points, with minimum at (1, −4)\n(B1 for at least 5 points plotted correctly, or all 7 points plotted but joined with straight line segments)"
      },
      {
        "q": "The graph of y = x² − 6x + 5 crosses the x-axis at the points (1, 0) and (5, 0).\n\n(a) Write down the coordinates of the point where the graph crosses the y-axis. [1]\n(b) Write down the equation of the line of symmetry of the graph. [1]",
        "marks": 2,
        "command": "Write down",
        "markScheme": "(a) B1 (0, 5) cao\n(b) B1 x = 3 cao"
      },
      {
        "q": "A ball is thrown vertically upwards from ground level.\nThe height, h metres, of the ball t seconds after it is thrown is given by h = 20t − 5t²\n\nWork out the value of t when the ball hits the ground again.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 20t − 5t² = 0 or 5t(4 − t) = 0 oe, or a correct trial in h = 20t − 5t²\nA1 4 cao (ignore t = 0)"
      },
      {
        "q": "The graph of y = sin x° is drawn for 0 ≤ x ≤ 360\nOne solution of sin x° = 0.4 is x = 23.6 correct to 1 decimal place.\n\nFind all the solutions of sin x° = −0.4 for 0 ≤ x ≤ 360\nGive your answers correct to 1 decimal place.",
        "marks": 2,
        "command": "Find",
        "markScheme": "B1 203.6 (accept 203.5 to 203.6)\nB1 336.4 (accept 336.4 to 336.5)\n(−1 for each extra answer in the range)"
      },
      {
        "q": "A ball is thrown upwards.\nIts height, h metres, above the ground t seconds after it is thrown is given by\n\nh = 20t − 5t²\n\nThe graph of h against t is symmetrical and the ball hits the ground at t = 4\n\nWork out the maximum height of the ball.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 t = 2 identified (half of 4) or substitution of t = 2, e.g. 20 × 2 − 5 × 2²\nA1 20 (m)"
      },
      {
        "q": "The graph of y = f(x) has a maximum point at (2, 5).\n\n(a) Write down the coordinates of the maximum point of y = f(x) + 3 [1]\n(b) Write down the coordinates of the maximum point of y = f(x − 4) [1]",
        "marks": 2,
        "command": "Write down",
        "markScheme": "(a) B1 (2, 8)\n(b) B1 (6, 5)"
      },
      {
        "q": "The graph of y = sin x is drawn for 0° ≤ x ≤ 360°.\n\nSolve sin x = −0.5 for 0° ≤ x ≤ 360°",
        "marks": 2,
        "command": "Solve",
        "markScheme": "B1 210(°)\nB1 330(°)\nSC1 −30 and one correct value, or 30 and 150"
      },
      {
        "q": "The curve with equation y = f(x) has a maximum point at (8, 5).\n\nWrite down the coordinates of the maximum point of the curve with equation\n(a) y = f(x + 3) [1]\n(b) y = f(4x) [1]\n(c) y = 2f(x) [1]",
        "marks": 3,
        "command": "Write",
        "markScheme": "(a) B1 (5, 5)\n(b) B1 (2, 5)\n(c) B1 (8, 10)",
        "higher": true
      },
      {
        "q": "Sketch the graph of y = (x + 2)(x − 1)(x − 3)\nShow clearly the coordinates of any points where the graph crosses the axes.",
        "marks": 3,
        "command": "Sketch",
        "diagram": true,
        "markScheme": "B1 for a cubic curve of the correct shape (positive x³ coefficient: rising from bottom left to top right, with one maximum and one minimum)\nB1 for the curve crossing the x-axis at (−2, 0), (1, 0) and (3, 0)\nB1 for the curve crossing the y-axis at (0, 6)"
      },
      {
        "q": "(a) Write x² + 6x + 14 in the form (x + a)² + b where a and b are integers. [2]\n(b) Hence write down the coordinates of the turning point of the graph of y = x² + 6x + 14 [1]",
        "marks": 3,
        "command": "Write",
        "markScheme": "(a) M1 for (x + 3)² seen, or (x + 3)² − 9 + 14 oe\nA1 (x + 3)² + 5 cao\n(b) B1ft (−3, 5) (ft their (x + a)² + b as (−a, b))"
      },
      {
        "q": "The curve C has equation y = x² − 4x + 3\nC is translated by the vector (−2, 5) (that is, 2 units left and 5 units up) to give the curve D.\n\nFind the equation of D.\nGive your answer in the form y = x² + bx + c",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 for replacing x with (x + 2): (x + 2)² − 4(x + 2) + 3, or for using the turning point of C, (2, −1), to find the turning point of D, (0, 4)\nM1 for adding 5: y = (x + 2)² − 4(x + 2) + 3 + 5 oe, or y = (x − 0)² + 4\nA1 y = x² + 4 cao"
      },
      {
        "q": "A car starts from rest. Its distance, d metres, from its starting point after t seconds is given by d = 0.5t²\nThe distance–time graph is drawn.\nA tangent to the curve is drawn at the point where t = 4. The tangent passes through the points (2, 0) and (6, 16).\n\n(a) Work out an estimate of the speed of the car at t = 4 seconds. [2]\n(b) Work out the average speed of the car over the first 4 seconds. [1]",
        "marks": 3,
        "command": "Work out",
        "markScheme": "(a) M1 (16 − 0) ÷ (6 − 2) oe\nA1 4 (m/s)\n(b) B1 2 (m/s) [8 ÷ 4]"
      },
      {
        "q": "The graph of y = x² − 3x is drawn on a grid for values of x from −1 to 5.\n\nBy drawing a suitable straight line on the graph, solve x² − 4x + 1 = 0\nGive your answers to 1 decimal place.",
        "marks": 3,
        "command": "Solve",
        "diagram": true,
        "markScheme": "M1 y = x − 1 identified (x² − 3x = x − 1)\nM1 y = x − 1 drawn correctly for at least −1 ≤ x ≤ 4\nA1 x = 0.2 to 0.3 and x = 3.7 to 3.8"
      },
      {
        "q": "A car starts from rest. The distance, d metres, it travels in the first t seconds is given by d = 0.5t² for 0 ≤ t ≤ 8\n\n(a) Draw the graph of d = 0.5t² for 0 ≤ t ≤ 8 and use it to find an estimate of the gradient of the graph when t = 4 [3]\n(b) Describe what your answer represents. [1]",
        "marks": 4,
        "command": "Find",
        "diagram": true,
        "markScheme": "(a) M1 for a tangent drawn to the curve at t = 4\nM1 for a method to find the gradient of their tangent, e.g. difference in d ÷ difference in t\nA1 for an answer in the range 3.5 to 4.5\n(b) C1 the speed of the car (in m/s) at 4 seconds oe"
      },
      {
        "q": "The graph of y = x² + bx + c has a turning point at (4, −9).\nThe graph crosses the x-axis at the points A and B, and crosses the y-axis at the point C.\n\nWork out the area of triangle ABC.\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 for y = (x − 4)² − 9 or y = x² − 8x + 7 oe\nM1 for C = (0, 7) or c = 7\nM1 for solving (x − 4)² − 9 = 0 or (x − 1)(x − 7) = 0 to find x = 1 and x = 7\nA1 21 cao"
      },
      {
        "q": "The graph of y = f(x) is a curve with a maximum point at (1, 4).\nIt crosses the x-axis at (−1, 0) and (3, 0).\n\n(a) Write down the coordinates of the turning point of y = f(x) − 4 [1]\n(b) Write down the coordinates of the turning point of y = f(−x) [1]\n(c) The graph of y = f(x + a), where a is a positive constant, passes through the origin.\nWork out the value of a. [2]",
        "marks": 4,
        "command": "Write down",
        "markScheme": "(a) B1 (1, 0)\n(b) B1 (−1, 4)\n(c) M1 graph translated a units left, so x-intercepts at −1 − a and 3 − a, or 3 − a = 0\nA1 a = 3"
      }
    ]
  },
  "3.5": {
    "name": "Calculus",
    "questions": [
      {
        "q": "y = 4x³ + x² − 9\n\nFind dy/dx.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for 12x² or 2x\nA1 12x² + 2x",
        "higher": true
      },
      {
        "q": "y = x⁵ − 3x\n\nFind dy/dx.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 for one term correct\nA1 5x⁴ − 3",
        "higher": true
      },
      {
        "q": "y = 2x² + 5/x\n\nFind dy/dx.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 5x⁻¹\nM1 4x or −5x⁻²\nA1 4x − 5/x² oe",
        "higher": true
      },
      {
        "q": "The curve C has equation y = x² − 7x + 2\n\nFind the gradient of C at the point with x-coordinate 6.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 2x − 7\nM1 2 × 6 − 7\nA1 5",
        "higher": true
      },
      {
        "q": "y = (2x − 1)(x + 4)\n\nFind dy/dx.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 2x² + 7x − 4 (two terms correct)\nM1 differentiates at least one term correctly\nA1 4x + 7",
        "higher": true
      },
      {
        "q": "out The temperature, T °C, of a liquid m minutes after it is heated is\nT = 20 + 9m − 0.5m² for 0 ≤ m ≤ 8\n\nWork out the rate at which the temperature is rising when m = 5",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 9 − m\nM1 9 − 5\nA1 4 (°C per minute)",
        "higher": true
      },
      {
        "q": "y = (x⁴ − 6x²)/(2x²), x ≠ 0\n\nFind dy/dx.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 divides to get x²/2 − 3\nM1 differentiates \"x²/2 − 3\"\nA1 x",
        "higher": true
      },
      {
        "q": "The curve C has equation y = x² + 12x + 5\n\n(a) Find dy/dx. [2]\n(b) Find the coordinates of the turning point of C. [2]",
        "marks": 4,
        "command": "Find",
        "markScheme": "(a) M1 2x or 12\nA1 2x + 12\n(b) M1 \"2x + 12\" = 0\nA1 (−6, −31)",
        "higher": true
      },
      {
        "q": "A particle P moves along a straight line.\nThe displacement, s metres, of P from a fixed point O at time t seconds is\ns = 2t³ − 5t² + 6\n\nFind the speed of P when t = 3",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 6t² or −10t\nA1 6t² − 10t\nM1 6 × 9 − 10 × 3\nA1 24 (m/s)",
        "higher": true
      },
      {
        "q": "A particle moves along a straight line so that its velocity, v m/s, at time t seconds is\nv = t³ − 6t² + 10t\n\nFind the acceleration of the particle when t = 4",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 one term of 3t² − 12t + 10 correct\nA1 3t² − 12t + 10\nM1 48 − 48 + 10\nA1 10 (m/s²)",
        "higher": true
      },
      {
        "q": "The curve with equation y = x³ + 3x² − 9x + 4 has two turning points.\n\nFind the x-coordinates of these turning points. You must show your working.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 3x² + 6x − 9\nM1 \"3x² + 6x − 9\" = 0\nM1 (x + 3)(x − 1)\nA1 −3 and 1",
        "higher": true
      },
      {
        "q": "The point P lies on the curve y = 3x² − 4x + 2\nThe gradient of the curve at P is 14\n\nFind the coordinates of P.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 6x − 4\nM1 6x − 4 = 14\nA1 x = 3\nA1 (3, 17)",
        "higher": true
      },
      {
        "q": "Find an equation of the tangent to the curve y = x² − 5x + 9 at the point (4, 5).",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 2x − 5\nA1 gradient 3\nM1 5 = 3 × 4 + c\nA1 y = 3x − 7",
        "higher": true
      },
      {
        "q": "The curve y = x² + ax + b has a turning point at (−2, 7).\n\nFind the value of a and the value of b.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 2x + a = 0 when x = −2\nA1 a = 4\nM1 7 = 4 − 8 + b\nA1 b = 11",
        "higher": true
      },
      {
        "q": "The profit, £P, a shop makes when it sells a mug for £x is\nP = −15x² + 240x − 500\n\nFind the price that gives the greatest profit, and the greatest profit.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 −30x + 240\nM1 \"−30x + 240\" = 0\nA1 £8\nA1 £460",
        "higher": true
      },
      {
        "q": "The curve C has equation y = x³ + 2x − 5\n\nShow that C has no turning points.",
        "marks": 4,
        "command": "Show",
        "markScheme": "M1 3x² + 2\nM1 3x² + 2 = 0 gives x² = −2/3\nA1 no real solutions, because x² cannot be negative\nA1 concludes the gradient is never 0, so no turning points",
        "higher": true
      },
      {
        "q": "The curve C has equation y = x³ − 27x + 10\n\nFind the coordinates of the two turning points of C.",
        "marks": 5,
        "command": "Find",
        "markScheme": "M1 3x² − 27\nM1 3x² − 27 = 0\nA1 x = 3 and x = −3\nM1 substitutes one value into y\nA1 (3, −44) and (−3, 64)",
        "higher": true
      },
      {
        "q": "A closed box is a cuboid with a square base of side x cm. The volume of the box is 1000 cm³.\n\nShow that the total surface area, A cm², is\nA = 2x² + 4000/x\nand find the value of x for which A is least.",
        "marks": 5,
        "command": "Show",
        "markScheme": "M1 height = 1000/x²\nA1 2x² + 4x × 1000/x² = 2x² + 4000/x shown\nM1 4x − 4000/x²\nM1 4x³ = 4000\nA1 x = 10",
        "higher": true
      },
      {
        "q": "A particle moves in a straight line. Its displacement, s metres, from O at time t seconds is\ns = t³ − 9t² + 24t, for t ≥ 0\n\nFind the two times when the particle is instantaneously at rest and its acceleration at the first of these times.",
        "marks": 5,
        "command": "Find",
        "markScheme": "M1 3t² − 18t + 24\nM1 3(t − 2)(t − 4) = 0\nA1 t = 2 and t = 4\nM1 6t − 18\nA1 −6 (m/s²)",
        "higher": true
      },
      {
        "q": "A piece of card is a square of side 12 cm. A square of side x cm is cut from each corner and the sides are folded up to make an open box.\n\n(a) Show that the volume, V cm³, is V = 4x³ − 48x² + 144x [2]\n(b) Find the greatest possible volume of the box. [4]",
        "marks": 6,
        "command": "Find",
        "markScheme": "(a) M1 x(12 − 2x)²\nA1 expands to 4x³ − 48x² + 144x\n(b) M1 12x² − 96x + 144\nM1 12(x − 2)(x − 6) = 0\nA1 x = 2\nA1 128 (cm³)",
        "higher": true
      }
    ]
  },
  "4.1": {
    "name": "Angles, Polygons & Constructions",
    "questions": [
      {
        "q": "ABC is a straight line.\nD is a point above the line so that angle ABD = 47°.\n\nWork out the size of angle DBC.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 133° cao"
      },
      {
        "q": "Write down the mathematical name of a quadrilateral that has exactly one pair of parallel sides.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 trapezium (accept trapezoid)"
      },
      {
        "q": "The bearing of P from Q is 290°.\n\nWork out the bearing of Q from P.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 110° cao (accept 110)"
      },
      {
        "q": "down Here are some capital letters: A, H, N, S, T\n\nWrite down the letters that have\n(a) exactly one line of symmetry [1]\n(b) rotational symmetry of order 2 but no lines of symmetry. [1]",
        "marks": 2,
        "command": "Write",
        "markScheme": "(a) B1 A and T\n(b) B1 N and S",
        "higher": false
      },
      {
        "q": "Each exterior angle of a regular polygon is 24°.\n\nWork out the number of sides of the polygon.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 360 ÷ 24\nA1 15 cao"
      },
      {
        "q": "Work out the size of each interior angle of a regular octagon.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for (8 − 2) × 180 ÷ 8 oe or 180 − 360 ÷ 8 oe\nA1 135° cao"
      },
      {
        "q": "AB and CD are parallel straight lines, with AB above CD. A and C are on the left, B and D are on the right.\nA straight line crosses AB at the point E and crosses CD at the point F, with F to the left of E.\nAngle AEF = 58°.\n\n(a) Work out the size of angle EFD. [1]\n(b) Give a reason for your answer. [1]",
        "marks": 2,
        "command": "Work out",
        "markScheme": "(a) B1 58° cao\n(b) C1 alternate angles are equal\n(Do not accept \"Z angles\". Reason must use the word alternate.)"
      },
      {
        "q": "Triangle ABC is isosceles with AB = AC.\nAngle BAC = 38°.\n\nWork out the size of angle ABC.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for (180 − 38) ÷ 2 oe\nA1 71° cao"
      },
      {
        "q": "The scale of a map is 1 : 50 000\nOn the map, the distance between two villages is 7.4 cm.\n\nWork out the real distance between the two villages.\nGive your answer in kilometres.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 7.4 × 50 000 (= 370 000 cm) or 0.5 km per cm used, e.g. 7.4 × 0.5\nA1 3.7 km cao"
      },
      {
        "q": "A straight line AB of length 8 cm is drawn on the page.\n\nUse ruler and compasses only to construct the perpendicular bisector of AB.\nYou must show all your construction lines.",
        "marks": 2,
        "command": "Construct",
        "diagram": true,
        "markScheme": "M1 for a pair of intersecting arcs of equal radius (radius more than 4 cm) drawn from centres A and B, above and below AB\nA1 for a correct perpendicular bisector drawn through both points of intersection, within guidelines (passes within 2 mm of the midpoint of AB), with all arcs shown"
      },
      {
        "q": "Use ruler and compasses to construct triangle PQR with\nPQ = 7 cm, QR = 5 cm and PR = 6 cm.\nThe side PQ has already been drawn.\n\nYou must show all your construction lines.",
        "marks": 2,
        "command": "Construct",
        "diagram": true,
        "markScheme": "M1 for an arc of radius 6 cm (±2 mm) centre P and an arc of radius 5 cm (±2 mm) centre Q that intersect\nA1 for a fully correct triangle PQR, all sides within ±2 mm, with construction arcs shown"
      },
      {
        "q": "A pentagon has four angles of size 100°, 120°, 95° and 110°.\nThe fifth angle is x°.\n\nWork out the value of x.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for (5 − 2) × 180 (= 540) and an intention to subtract the sum of the four given angles, e.g. 540 − 425\nA1 115 cao"
      },
      {
        "q": "ABCD is a rectangular garden with AB = 10 m and AD = 6 m. AB is the bottom edge and AD is the left-hand edge.\nThe garden is drawn accurately using a scale of 1 cm represents 2 m, so AB is drawn 5 cm long and AD is drawn 3 cm long.\nThere is a tree at the corner C.\n\nA pond is to be dug in the garden.\nThe pond must be\nless than 4 m from the tree at C\nand nearer to AB than to AD.\n\nOn the diagram, shade the region where the pond can be dug.\nUse ruler and compasses only and show all your construction lines.",
        "marks": 3,
        "command": "Shade",
        "diagram": true,
        "markScheme": "M1 for an arc of a circle, centre C, radius 2 cm (±2 mm) drawn inside the rectangle\nM1 for the bisector of angle DAB constructed with relevant arcs (line within guidelines)\nA1 for the correct region shaded: inside ABCD, inside the arc centre C and below the angle bisector (on the same side as AB)"
      },
      {
        "q": "AB and CD are parallel straight lines, with AB above CD. A and C are on the left, B and D are on the right.\nE is a point on AB. F and G are points on CD, with F to the left of G, so that EFG is a triangle.\nAngle AEF = 65°.\nAngle BEG = 50°.\n\nShow that triangle EFG is an isosceles triangle.\nGive reasons for your answer.",
        "marks": 3,
        "command": "Show that",
        "markScheme": "M1 for angle EFG = 65° or angle FEG = 180 − 65 − 50 (= 65°)\nA1 for both angle EFG = 65° and angle FEG = 65° with a conclusion that the triangle has two equal angles so is isosceles\nC1 for appropriate reasons for their method linked to their working, e.g. alternate angles are equal; angles on a straight line add up to 180°; (angles in a triangle add up to 180°)"
      },
      {
        "q": "In the quadrilateral ABCD,\nangle A = (2x + 10)°\nangle B = (3x − 20)°\nangle C = (x + 40)°\nangle D = 90°\n\nWork out the size of the largest angle in the quadrilateral.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 2x + 10 + 3x − 20 + x + 40 + 90 = 360 oe\nM1 for x = 40 (correct method to isolate x, e.g. 6x = 240)\nA1 100° cao"
      },
      {
        "q": "B is due east of A.\nC is on a bearing of 040° from A.\nC is on a bearing of 310° from B.\n\nWork out the size of angle ACB.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for angle CAB = 50° or angle ABC = 40° (may be seen as 310 − 270)\nM1 for both 50° and 40°, and 180 − 50 − 40\nA1 90° cao"
      },
      {
        "q": "A ship sails from port P on a bearing of 070° for 30 km to a point Q.\nThe ship then sails on a bearing of 160° for 40 km to a point R.\n\nWork out the bearing of R from P.\nGive your answer correct to the nearest degree.\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for showing that angle PQR = 90°, e.g. bearing of P from Q is 250° and 250 − 160 = 90, or 70 + (180 − 160) = 90 oe\nP1 for a correct trigonometric method for angle QPR, e.g. tan⁻¹(40 ÷ 30), or PR = 50 km found by Pythagoras and used, e.g. sin⁻¹(40 ÷ 50)\nA1 for angle QPR = 53.1° (53.13…)\nA1 for 123° (accept 123.1°)"
      },
      {
        "q": "P is a regular polygon with n sides.\nQ is a regular polygon with 2n sides.\nEach exterior angle of P is 18° larger than each exterior angle of Q.\n\nWork out the size of each interior angle of Q.\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for an expression for each exterior angle, e.g. 360/n and 360/(2n)\nP1 for a correct equation, e.g. 360/n − 360/(2n) = 18 oe or 180/n = 18\nA1 for n = 10 (so Q has 20 sides)\nA1 162° cao"
      },
      {
        "q": "ABCD is a parallelogram. A is at the bottom left, B at the bottom right, C at the top right and D at the top left. AB is longer than AD.\nE is the point on DC such that DE = DA.\nAngle DAB = 64°.\n\nWork out the size of angle AEC.\nGive reasons for each stage of your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for angle ADC = 180 − 64 = 116°\nP1 for (180 − 116) ÷ 2 (= 32°) for angle DEA or angle DAE\nA1 148° cao\nC1 for all reasons given and linked to working, e.g. co-interior angles add up to 180° (or allied angles; or adjacent angles of a parallelogram add up to 180°); base angles of an isosceles triangle are equal; angles in a triangle add up to 180°; angles on a straight line add up to 180°"
      },
      {
        "q": "ABCDEF is a regular hexagon.\nABGHI is a regular pentagon.\nThe hexagon and the pentagon share the side AB and lie on opposite sides of AB, with G and C both joined to B.\nThe points B, C and G are joined to form triangle BCG.\n\nWork out the size of angle BCG.\nGive reasons for each stage of your working.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1 for interior angle of hexagon = 120°, e.g. (6 − 2) × 180 ÷ 6\nP1 for interior angle of pentagon = 108°, e.g. (5 − 2) × 180 ÷ 5\nP1 for angle CBG = 360 − 120 − 108 (= 132°) and a recognition that BC = BG, e.g. (180 − 132) ÷ 2\nA1 24° cao\nC1 for all reasons given, e.g. interior angles of a polygon add up to (n − 2) × 180°; angles around a point add up to 360°; the polygons are regular so BC = AB = BG and triangle BCG is isosceles; base angles of an isosceles triangle are equal; angles in a triangle add up to 180°"
      }
    ]
  },
  "4.2": {
    "name": "Circle Theorems & Intersecting Chords",
    "questions": [
      {
        "q": "A circle has centre O.\nA and B are two points on the circle. The straight line AB joins A to B and does not pass through O.\n\nWrite down the mathematical name of the line AB.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: chord cao"
      },
      {
        "q": "A, B and C are points on a circle.\nAB is a diameter of the circle.\n\nWrite down the size of angle ACB.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: 90(°) cao"
      },
      {
        "q": "A, B, C and D are points on a circle, in that order.\nThe chords AC and BD cross inside the circle.\nAngle ABD = 38°\n\nWrite down the size of angle ACD.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: 38(°) cao\n(angles in the same segment are equal)"
      },
      {
        "q": "A circle has centre O. A straight line is drawn outside the circle so that it touches the circle at exactly one point, P. The line does not cross the circle.\n\nWrite down the mathematical name for this straight line.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 tangent"
      },
      {
        "q": "out A, B, C and D are points on a circle.\nThe chords AC and BD cross at the point X inside the circle.\nAX = 9 cm, XC = 4 cm and BX = 6 cm\n\nWork out the length of XD.",
        "marks": 2,
        "command": "Work",
        "markScheme": "M1 9 × 4 = 6 × XD\nA1 6 (cm)",
        "higher": true
      },
      {
        "q": "A circle has centre O and radius 10 cm.\nAB is a chord of the circle of length 16 cm.\nM is the point on AB such that OM is perpendicular to AB.\n\nWork out the length of OM.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for AM = 8 (the perpendicular from the centre bisects the chord) and 10² − 8² oe\nA1: 6 (cm) cao"
      },
      {
        "q": "ABCD is a cyclic quadrilateral.\nAngle ABC = 104°\n\nWork out the size of angle ADC.\nGive a reason for your answer.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "B1: 76(°) cao\nC1: opposite angles in a cyclic quadrilateral add up to 180° oe\n(The reason must be given in full; \"cyclic quadrilateral\" alone is not enough.)"
      },
      {
        "q": "A, B and C are points on a circle, centre O.\nC lies on the major arc AB.\nAngle AOB = 130°\n\nWork out the size of angle ACB.\nGive a reason for your answer.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "B1: 65(°) cao\nC1: the angle at the centre is twice the angle at the circumference oe (angle subtended by an arc at the centre is twice the angle subtended at the circumference)"
      },
      {
        "q": "ABCD is a cyclic quadrilateral.\nAngle ABC = 3x°\nAngle ADC = (x + 40)°\n\nWork out the value of x.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 3x + x + 40 = 180 oe (opposite angles of a cyclic quadrilateral add up to 180°)\nA1 35"
      },
      {
        "q": "A and B are points on a circle.\nTA and TB are tangents to the circle from the point T outside the circle.\nAngle ATB = 46°\n\nWork out the size of angle TAB.\nGive reasons for your answer.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "B1 67(°)\nB1 tangents from an external point are equal (so triangle TAB is isosceles) and angles in a triangle add up to 180° oe"
      },
      {
        "q": "A, B, C and D are points on a circle, in that order, forming the quadrilateral ABCD. Angle ABC = 73°.\n\nFind angle ADC.\nGive a reason for your answer.",
        "marks": 2,
        "command": "Find",
        "markScheme": "B1 107 cao\nB1 opposite angles of a cyclic quadrilateral add up to 180° oe"
      },
      {
        "q": "out A, B, C and D are points on a circle.\nABP and DCP are straight lines that meet at the point P outside the circle.\nPB = 5 cm, BA = 11 cm and PC = 4 cm\n\nWork out the length of CD.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 5 × 16 = 4 × PD\nA1 PD = 20\nA1 16 (cm)",
        "higher": true
      },
      {
        "q": "out PT is a tangent to a circle at T.\nPAB is a straight line that meets the circle at A and B.\nPT = 12 cm and PA = 8 cm\n\nWork out the length of AB.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 PT² = PA × PB\nM1 144 = 8 × PB, so PB = 18\nA1 10 (cm)",
        "higher": true
      },
      {
        "q": "out A, B and C are points on a circle with centre O.\nAB is a diameter of the circle. AC = 10 cm and BC = 24 cm\n\nWork out the radius of the circle.",
        "marks": 3,
        "command": "Work",
        "markScheme": "B1 angle ACB = 90°\nM1 √(10² + 24²)\nA1 13 (cm)",
        "higher": false
      },
      {
        "q": "A, B, C and D are points on a circle, in that order.\nThe chords AC and BD intersect at X.\nAngle BAC = 38°\nAngle AXB = 100°\n\nWork out the size of angle ACD.\nGive reasons for each stage of your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "B1 angle BDC = 38° with reason: angles in the same segment are equal\nB1 angle DXC = 100° with reason: vertically opposite angles are equal\nB1 angle ACD = 42° with reason: angles in a triangle add up to 180°\n(Allow any other correct route with all reasons given; 42 with no reasons scores B1 only)"
      },
      {
        "q": "out Two chords, AB and CD, cross at X inside a circle.\nAX = x cm, XB = (x + 5) cm, CX = 3 cm and XD = 8 cm\n\nWork out the value of x. Show clear algebraic working.",
        "marks": 4,
        "command": "Work",
        "markScheme": "M1 x(x + 5) = 24\nM1 x² + 5x − 24 = 0\nM1 (x + 8)(x − 3) = 0\nA1 3",
        "higher": true
      },
      {
        "q": "A and B are points on a circle, centre O.\nPA and PB are tangents to the circle from the point P outside the circle.\nAngle APB = 48°\n\nWork out the size of angle OAB.\nGive reasons for each stage of your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "B1: angle OAP = 90° or angle OBP = 90°\nM1: for angle AOB = 360 − 90 − 90 − 48 (= 132) or angle PAB = (180 − 48) ÷ 2 (= 66)\nA1: 24(°) cao\nC1: for appropriate reasons for their method, e.g. the angle between a tangent and a radius is 90°; angles in a quadrilateral add up to 360°; triangle OAB is isosceles as OA = OB (radii) oe, or tangents from an external point are equal in length and base angles of an isosceles triangle are equal"
      },
      {
        "q": "A, B, C and D are points on a circle, centre O.\nO lies inside the quadrilateral ABCD.\nAngle BOD = 6x°, where this is the angle at O subtended by the arc BCD.\nAngle BCD = (2x + 40)°\n\nWork out the value of x.\nGive reasons for each stage of your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1: for angle BAD = 3x (half of angle BOD)\nM1: for 3x + 2x + 40 = 180 oe\nA1: x = 28 cao\nC1: for both reasons: the angle at the centre is twice the angle at the circumference AND opposite angles in a cyclic quadrilateral add up to 180°\n(Check: angle BOD = 168°, angle BAD = 84°, angle BCD = 96°)"
      },
      {
        "q": "A, B and C are points on a circle, centre O.\nThe centre O lies inside triangle ABC.\nAngle ACB = y\n\nProve that angle AOB = 2y\nYou may draw the line from C through O to meet the circle again at D.",
        "marks": 4,
        "command": "Prove",
        "markScheme": "B1 OA = OC = OB (radii), so triangles OAC and OBC are isosceles\nM1 angle OCA = angle OAC = a and angle OCB = angle OBC = b, with a + b = y\nM1 angle AOD = 2a and angle BOD = 2b (exterior angle of a triangle equals the sum of the interior opposite angles), or angle AOC = 180 − 2a and angle AOD = 180 − (180 − 2a) (angles on a straight line)\nA1 angle AOB = 2a + 2b = 2(a + b) = 2y, fully correct proof with reasons"
      },
      {
        "q": "A, B, C and D are points on a circle, centre O, so that ABCD is a cyclic quadrilateral.\nO lies inside ABCD.\nAngle ABC = x°\n\nProve that angle ABC + angle ADC = 180°\nYou must not use the result that opposite angles in a cyclic quadrilateral add up to 180°",
        "marks": 5,
        "command": "Prove",
        "markScheme": "M1: for joining OA and OC, and the angle AOC subtended by the arc ADC = 2x\nM1: for the other angle AOC (subtended by the arc ABC) = 360 − 2x\nM1: for angle ADC = ½(360 − 2x) = 180 − x\nC1: for reasons: the angle at the centre is twice the angle at the circumference AND angles around a point add up to 360°\nC1: for a complete and correct proof, e.g. x + (180 − x) = 180 so angle ABC + angle ADC = 180°"
      }
    ]
  },
  "4.3": {
    "name": "Pythagoras' Theorem & Trigonometry",
    "questions": [
      {
        "q": "The bearing of B from A is 070°\n\nWork out the bearing of A from B.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 250° cao"
      },
      {
        "q": "Write down the value of sin 30°",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 1/2 or 0.5"
      },
      {
        "q": "A ship sails from a port P on a bearing of 070°\n\nWrite down the bearing of P from the ship.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 250(°)"
      },
      {
        "q": "A is the point with coordinates (−2, 5)\nB is the point with coordinates (4, −3)\n\nWork out the length of AB.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 6² + 8² oe, e.g. (4 − −2)² + (−3 − 5)², or 36 + 64\nA1 10 cao"
      },
      {
        "q": "A ladder is 6.5 m long.\nThe ladder leans against a vertical wall.\nThe foot of the ladder is on horizontal ground, 1.8 m from the bottom of the wall.\n\nHow far up the wall does the ladder reach?\nGive your answer correct to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 6.5² − 1.8² oe, e.g. 42.25 − 3.24 or √39.01\nA1 6.25 (accept 6.24 to 6.25) m"
      },
      {
        "q": "PQR is a right-angled triangle.\nAngle PQR = 90°\nPQ = 8.4 cm\nAngle QPR = 38°\n\nWork out the length of QR.\nGive your answer correct to 1 decimal place.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for tan 38 = QR/8.4 oe, or QR = 8.4 × tan 38\nA1 6.6 (accept 6.56 to 6.6) cm"
      },
      {
        "q": "In a right-angled triangle, the hypotenuse is 15 cm long.\nThe side opposite the angle x is 11 cm long.\n\nWork out the size of angle x.\nGive your answer correct to 1 decimal place.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for sin x = 11/15 oe, or sin⁻¹(11/15)\nA1 47.2 (accept 47.1 to 47.2)°"
      },
      {
        "q": "ABC is a right-angled triangle.\nAngle ABC = 90°\nAngle BAC = 60°\nAC = 14 cm\n\nWork out the length of AB.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for 14 × cos 60 oe, e.g. AB/14 = 1/2\nA1 7 cao (cm)"
      },
      {
        "q": "In triangle ABC\nAB = 8 cm\nAC = 11 cm\nAngle BAC = 52°\n\nWork out the area of triangle ABC.\nGive your answer correct to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 for ½ × 8 × 11 × sin 52 oe\nA1 34.7 (accept 34.6 to 34.7) cm²"
      },
      {
        "q": "A triangle has sides of length 9 cm, 12 cm and 16 cm.\n\nDan says,\n\"This triangle is a right-angled triangle.\"\n\nIs Dan correct?\nYou must show how you get your answer.",
        "marks": 2,
        "command": "Is ... correct?",
        "markScheme": "M1 for 9² + 12² (= 225) and 16² (= 256) oe, or for √(9² + 12²) = 15\nC1 for No, with correct supporting values, e.g. 225 ≠ 256 or 15 ≠ 16"
      },
      {
        "q": "ABC is a right-angled triangle with the right angle at B.\nAB = 7.2 cm and BC = 9.6 cm.\n\nWork out the length of AC.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 7.2² + 9.6² or 51.84 + 92.16 or 144\nA1 12 (cm)"
      },
      {
        "q": "ABC is a right-angled triangle with the right angle at B.\nAC = 14 cm and angle BAC = 38°\n\nWork out the length of BC.\nGive your answer to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 sin 38 = BC/14 or 14 × sin 38\nA1 8.62 (cm) (accept 8.619 to 8.62)"
      },
      {
        "q": "A triangle has sides of length 9 cm, 12 cm and 16 cm.\n\nIs the triangle right-angled?\nYou must show your working.",
        "marks": 2,
        "command": "Show",
        "markScheme": "M1 9² + 12² = 81 + 144 = 225 and 16² = 256\nA1 No, with 225 ≠ 256 (oe)"
      },
      {
        "q": "In triangle PQR\nPQ = 7.3 cm\nPR = 9.1 cm\nAngle QPR = 112°\n\nWork out the length of QR.\nGive your answer correct to 3 significant figures.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 7.3² + 9.1² − 2 × 7.3 × 9.1 × cos 112 oe\nM1 for √185.87… (accept √185.8 to √185.9)\nA1 13.6 (accept 13.6 to 13.64) cm"
      },
      {
        "q": "A triangle has sides of length 6 cm, 8 cm and 11 cm.\n\nWork out the size of the largest angle in the triangle.\nGive your answer correct to 1 decimal place.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 11² = 6² + 8² − 2 × 6 × 8 × cos x oe, or cos x = (6² + 8² − 11²)/(2 × 6 × 8)\nM1 for cos x = −21/96 oe (−0.21875)\nA1 102.6 (accept 102.6 to 102.7)°"
      },
      {
        "q": "A vertical cliff is 48 m high.\nFrom the top of the cliff, the angle of depression of a boat at sea is 17°\nThe boat sails directly towards the foot of the cliff.\nThe angle of depression of the boat from the top of the cliff is now 29°\n\nWork out the distance the boat has sailed.\nGive your answer correct to the nearest metre.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 for 48 ÷ tan 17 (= 157.0…) oe\nM1 for 48 ÷ tan 29 (= 86.59…) oe\nA1 70 (accept 70 to 70.5) m"
      },
      {
        "q": "A builder is making a straight wheelchair ramp up to a door.\nThe ramp rises 0.4 m over a horizontal distance of 4.2 m.\nThe guidance says the ramp must make an angle of no more than 5° with the horizontal.\n(guidance figure written for this practice question)\n\nDoes the ramp meet the guidance?\nYou must show your working.",
        "marks": 3,
        "command": "Show",
        "markScheme": "M1 tan x = 0.4/4.2 oe\nA1 5.44(°) (accept 5.4 to 5.44)\nC1 No, with 5.44° > 5° ft their angle"
      },
      {
        "q": "ABCDEFGH is a cuboid.\nThe base ABCD is a horizontal rectangle with AB = 8 cm and BC = 5 cm.\nThe vertical edges AE, BF, CG and DH are each 3 cm long, so G is directly above C.\n\n(a) Work out the length of AG.\nGive your answer correct to 3 significant figures. [2]\n(b) Work out the size of the angle between AG and the plane ABCD.\nGive your answer correct to 1 decimal place. [2]",
        "marks": 4,
        "command": "Work out",
        "markScheme": "(a)\nM1 for 8² + 5² + 3² oe, or √(AC² + 3²) where AC² = 8² + 5² = 89\nA1 9.90 (accept 9.89 to 9.9) cm\n(b)\nM1 for tan x = 3/√89 oe, or sin x = 3/9.899… ft from (a)\nA1 17.6 (accept 17.6 to 17.7)°"
      },
      {
        "q": "The diagram is made from two right-angled triangles, ABC and ACD, which share the side AC.\nIn triangle ABC, angle ABC = 90°, AB = 7.5 cm and BC = 4.2 cm.\nIn triangle ACD, angle ACD = 90° and angle CAD = 40°\n\nWork out the length of AD.\nGive your answer correct to 3 significant figures.\nYou must show all your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 for 7.5² + 4.2² (= 73.89) oe\nA1 for AC = 8.59… (accept 8.6)\nP1 for cos 40 = AC/AD, or AD = AC ÷ cos 40\nA1 11.2 (accept 11.2 to 11.23) cm"
      },
      {
        "q": "A ship sails from a harbour H on a bearing of 060° for 12 km to a point A.\nThe ship then sails on a bearing of 160° for 9 km to a point B.\n\nWork out the bearing of H from B.\nGive your answer correct to the nearest degree.\nYou must show all your working.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1 for angle HAB = 80° (e.g. 240 − 160, or 180 − 60 − (180 − 160))\nP1 for HB² = 12² + 9² − 2 × 12 × 9 × cos 80 oe\nA1 for HB = 13.69… (accept 13.7)\nP1 for sin ABH = 12 × sin 80 ÷ 13.69… oe (angle ABH = 59.66…), and the bearing of A from B = 340°\nA1 280 cao (accept 280.3)\n(Alternative: angle AHB = 40.3…° by sine rule, then bearing 060 + 40.3 + 180 = 280.3…)"
      }
    ]
  },
  "4.4": {
    "name": "Area, Volume & Surface Area",
    "questions": [
      {
        "q": "Change 3.5 m² into cm²",
        "marks": 1,
        "command": "Change",
        "markScheme": "B1: 35 000 cao"
      },
      {
        "q": "The net of a 3D shape is made from two equilateral triangles and three congruent rectangles.\nEach rectangle has one side equal in length to a side of the triangles.\n\nWrite down the name of the 3D shape.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 (triangular) prism"
      },
      {
        "q": "A parallelogram has base 9 cm and perpendicular height 5 cm.\nThe sloping sides of the parallelogram are each 6 cm long.\n\nWork out the area of the parallelogram.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 45 (cm²)"
      },
      {
        "q": "A trapezium has parallel sides of length 7 cm and 13 cm.\nThe perpendicular distance between the parallel sides is 6 cm.\n\nWork out the area of the trapezium.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for ½ × (7 + 13) × 6 oe\nA1: 60 (cm²) cao"
      },
      {
        "q": "A circular table top has a diameter of 15 cm.\n\nWork out the circumference of the table top.\nGive your answer correct to 1 decimal place.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for π × 15 oe\nA1: 47.1 (cm) (accept 47.1 to 47.13 if more figures seen, but final answer must be 47.1)"
      },
      {
        "q": "A cylinder has radius 4 cm and height 9 cm.\n\nWork out the volume of the cylinder.\nGive your answer correct to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for π × 4² × 9 oe (e.g. 144π)\nA1: 452 (cm³) (accept answers in the range 452 to 452.4 seen before rounding)"
      },
      {
        "q": "A semicircle has diameter 10 cm.\n\nWork out the area of the semicircle.\nGive your answer in terms of π.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for π × 5² ÷ 2 oe\nA1: 12.5π (cm²) oe, e.g. 25π/2"
      },
      {
        "q": "A sector of a circle has radius 9 cm and angle at the centre 80°\n\nWork out the length of the arc of the sector.\nGive your answer correct to 3 significant figures.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for (80/360) × 2 × π × 9 oe (e.g. 4π)\nA1: 12.6 (cm) (accept 12.56 to 12.57 seen before rounding)"
      },
      {
        "q": "A garden lawn is in the shape of a sector of a circle.\nThe radius of the sector is 8 m and the angle at the centre is 135°\n\nWork out the area of the lawn.\nGive your answer correct to 1 decimal place.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for (135/360) × π × 8² oe (e.g. 24π)\nA1: 75.4 (m²) (accept 75.39 to 75.4)"
      },
      {
        "q": "A fish tank is in the shape of a cuboid.\nThe tank is 60 cm long, 30 cm wide and 40 cm high.\nThe tank is filled with water to a level 5 cm below the top of the tank.\n\n1 litre = 1000 cm³\n\nWork out the number of litres of water in the tank.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1: for depth of water 40 − 5 = 35 (cm)\nP1: for 60 × 30 × 35 (= 63 000) oe\nA1: 63 (litres) cao\n(Award P0P1A0 for 60 × 30 × 40 = 72 000 or 72 litres)"
      },
      {
        "q": "A shape is made from a rectangle and a semicircle.\nThe rectangle is 12 cm long and 8 cm wide.\nThe diameter of the semicircle is one of the 8 cm sides of the rectangle, and the semicircle lies outside the rectangle.\n\nWork out the area of the shape.\nGive your answer correct to 1 decimal place.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for 12 × 8 (= 96) or π × 4² ÷ 2 (= 8π or 25.1...)\nM1: for 12 × 8 + π × 4² ÷ 2 oe\nA1: 121.1 (cm²) (accept 121.1 to 121.2)\n(Using radius 8 gives 96 + 100.5... and scores M1M0A0)"
      },
      {
        "q": "A solid cone has base radius 5 cm and slant height 13 cm.\n\nVolume of cone = ⅓πr²h\nCurved surface area of cone = πrl\n\nWork out the volume of the cone.\nGive your answer correct to 3 significant figures.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for h = √(13² − 5²) (= 12)\nM1: for ⅓ × π × 5² × 12 oe (e.g. 100π)\nA1: 314 (cm³) (accept 314 to 314.2)"
      },
      {
        "q": "A solid hemisphere has radius 6 cm.\n\nSurface area of a sphere = 4πr²\n\nWork out the total surface area of the hemisphere.\nGive your answer in terms of π.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for curved surface ½ × 4 × π × 6² (= 72π)\nM1: for base π × 6² (= 36π) added to curved surface area\nA1: 108π (cm²) cao"
      },
      {
        "q": "OAB is a sector of a circle, centre O.\nThe radius of the circle is 12 cm.\nAngle AOB = 75°\n\nWork out the perimeter of the sector.\nGive your answer correct to 1 decimal place.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for (75 ÷ 360) × 2 × π × 12 oe (= 15.70...)\nM1: for \"15.70...\" + 12 + 12\nA1: 39.7 (cm)\n(Accept answers in the range 39.7 to 39.71)"
      },
      {
        "q": "A shape is made from a rectangle and a semicircle.\nThe rectangle measures 10 cm by 6 cm.\nThe diameter of the semicircle is one of the 6 cm sides of the rectangle, and the semicircle lies outside the rectangle.\n\nWork out the area of the shape.\nGive your answer in terms of π.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for 10 × 6 (= 60)\nM1: for ½ × π × 3² (= 4.5π)\nA1: 60 + 4.5π (cm²) oe, e.g. 60 + 9π/2"
      },
      {
        "q": "The area of a circle is 200 cm².\n\nWork out the circumference of the circle.\nGive your answer correct to 3 significant figures.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for πr² = 200 and r² = 200 ÷ π oe (r = 7.97...)\nM1: for 2 × π × \"7.97...\" oe\nA1: 50.1 (cm)\n(Accept answers in the range 50.1 to 50.2)"
      },
      {
        "q": "A triangular prism has length 15 cm.\nThe cross-section of the prism is a right-angled triangle.\nThe two shorter sides of the triangle are 6 cm and 8 cm.\n\nWork out the total surface area of the prism.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1: for hypotenuse √(6² + 8²) = 10 (cm)\nP1: for area of one triangle ½ × 6 × 8 (= 24) or both triangles (= 48)\nP1: for area of rectangular faces 6 × 15 + 8 × 15 + 10 × 15 (= 360) oe\nA1: 408 (cm²) cao"
      },
      {
        "q": "Jake is going to fill a sandpit with sand.\nThe sandpit is in the shape of a cuboid 2.4 m long and 1.5 m wide.\nHe wants the sand to be 30 cm deep.\n\nSand is sold in bags.\nEach bag contains 0.15 m³ of sand and costs £4.85\n\nJake has £40\n\nDoes Jake have enough money to buy all the sand he needs?\nYou must show all your working.",
        "marks": 4,
        "command": "Does",
        "markScheme": "P1: for volume 2.4 × 1.5 × 0.3 (= 1.08 m³) oe (or 240 × 150 × 30 = 1 080 000 cm³)\nP1: for 1.08 ÷ 0.15 (= 7.2) oe\nP1: for rounding up to 8 bags and 8 × 4.85 (= 38.80)\nC1: Yes, with £38.80 (less than £40) oe\n(Using 7 bags gives £33.95 and scores P1P1P0C0)"
      },
      {
        "q": "A solid metal sphere has radius 6 cm.\nThe sphere is melted down and all the metal is made into a solid cone.\nThe cone has base radius 8 cm.\n\nVolume of sphere = ⁴⁄₃πr³\nVolume of cone = ⅓πr²h\n\nWork out the height of the cone.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1: for ⁴⁄₃ × π × 6³ (= 288π)\nM1: for ⅓ × π × 8² × h (= 64πh/3) oe\nM1: for 288π = 64πh/3 oe, or h = 288 × 3 ÷ 64\nA1: 13.5 (cm) oe"
      },
      {
        "q": "A and B are points on a circle, centre O.\nThe radius of the circle is 8 cm.\nAngle AOB = 70°\nThe region between the chord AB and the minor arc AB is shaded.\n\nWork out the area of the shaded region.\nGive your answer correct to 3 significant figures.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1: for (70 ÷ 360) × π × 8² oe (= 39.09...)\nM1: for ½ × 8 × 8 × sin 70° oe (= 30.07...)\nM1: for \"39.09...\" − \"30.07...\"\nA1: 9.03 (cm²)\n(Accept answers in the range 9.02 to 9.03)"
      }
    ]
  },
  "4.5": {
    "name": "Similar Shapes",
    "questions": [
      {
        "q": "out Pentagon P and pentagon Q are mathematically similar.\nTwo matching sides are 5 cm on P and 8 cm on Q.\nAnother side of P is 7 cm.\n\nWork out the length of the matching side of Q.",
        "marks": 2,
        "command": "Work",
        "markScheme": "M1 8/5 × 7\nA1 11.2 (cm)",
        "higher": false
      },
      {
        "q": "Triangle ABC is mathematically similar to triangle PQR.\nAngle A = angle P and angle B = angle Q.\nAB = 8 cm, BC = 10 cm and PQ = 12 cm.\n\nWork out the length of QR.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for a correct scale factor, e.g. 12 ÷ 8 (= 1.5), or 10 ÷ 8 (= 1.25)\nA1: 15 cao"
      },
      {
        "q": "Two rugs are mathematically similar.\nThe ratio of the length of the small rug to the length of the large rug is 2 : 5\nThe area of the small rug is 12 m².\n\nWork out the area of the large rug.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 12 × (5/2)² oe, e.g. 12 × 6.25 or (5 : 2)² = 25 : 4 used\nA1: 75 cao"
      },
      {
        "q": "Triangles ABC and DEF are mathematically similar.\nAB corresponds to DE and BC corresponds to EF.\nAB = 6 cm, BC = 9 cm and DE = 10 cm.\n\nWork out the length of EF.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 10 ÷ 6 (= 5/3 or 1.66…) or 9 ÷ 6 (= 1.5) oe\nA1 15 (cm)"
      },
      {
        "q": "Shapes P and Q are mathematically similar.\nA side of length 4 cm on shape P corresponds to a side of length 10 cm on shape Q.\nThe area of shape P is 18 cm².\n\nWork out the area of shape Q.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 (10 ÷ 4)² or 2.5² or 6.25 seen, or 18 × 2.5²\nA1 112.5 (cm²) oe"
      },
      {
        "q": "Two cones are mathematically similar.\nThe height of the smaller cone is 4 cm and the height of the larger cone is 12 cm.\nThe volume of the smaller cone is 15 cm³.\n\nWork out the volume of the larger cone.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 3³ or 27 soi as the volume scale factor\nA1 405 (cm³) cao\nM0 for 15 × 3 or 15 × 9"
      },
      {
        "q": "out Two tins are mathematically similar.\nThe heights of the tins are in the ratio 3 : 4\nThe volume of the larger tin is 960 cm³\n\nWork out the volume of the smaller tin.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 (3/4)³\nM1 960 × 27/64\nA1 405 (cm³)",
        "higher": true
      },
      {
        "q": "out Rectangle R is 4 cm by 10 cm. Rectangle S is 6 cm by 16 cm.\n\nAre the two rectangles mathematically similar? You must show how you decide.",
        "marks": 3,
        "command": "Work",
        "markScheme": "M1 6 ÷ 4 = 1.5\nM1 16 ÷ 10 = 1.6\nA1 No, the scale factors are different",
        "higher": false
      },
      {
        "q": "Two cylinders, A and B, are mathematically similar.\nCylinder A has height 8 cm and volume 160 cm³.\nCylinder B has height 12 cm.\n\nWork out the volume of cylinder B.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for linear scale factor 12 ÷ 8 = 1.5 oe\nM1: for 160 × 1.5³ oe, e.g. 160 × 3.375\nA1: 540 cao"
      },
      {
        "q": "Poster A is a rectangle 30 cm wide and 42 cm high.\nPoster B is mathematically similar to poster A.\nPoster B is 45 cm wide.\n\nWork out the area of poster B.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for scale factor 45 ÷ 30 (= 1.5) oe\nM1: for height of B = 42 × 1.5 (= 63), or area of A × 1.5², e.g. 1260 × 2.25\nA1: 2835 cao"
      },
      {
        "q": "Two solid shapes, X and Y, are mathematically similar.\nThe surface area of X is 50 cm² and the surface area of Y is 72 cm².\nThe volume of X is 250 cm³.\n\nWork out the volume of Y.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 √(72 ÷ 50) or √1.44 or 1.2 (length scale factor)\nM1 250 × 1.2³ or 250 × 1.728 oe\nA1 432 (cm³)"
      },
      {
        "q": "Two bottles are mathematically similar.\nThe surface area of the smaller bottle is 80 cm².\nThe surface area of the larger bottle is 180 cm².\nThe volume of the smaller bottle is 400 cm³.\n\nWork out the volume of the larger bottle.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 √(180/80) or 1.5 or 3/2 soi as the length scale factor\nM1 400 × (their 1.5)³ oe\nA1 1350 (cm³) cao\nM0 for 400 × 180/80"
      },
      {
        "q": "out ABC and AED are straight lines. BE is parallel to CD.\nAB = 6 cm, BC = 3 cm, BE = 8 cm and AD = 13.5 cm\n\n(a) Work out the length of CD. [2]\n(b) Work out the length of AE. [2]",
        "marks": 4,
        "command": "Work",
        "markScheme": "(a) M1 9/6 or 1.5\nA1 12 (cm)\n(b) M1 13.5 ÷ 1.5\nA1 9 (cm)",
        "higher": false
      },
      {
        "q": "out Solid A and solid B are mathematically similar.\nThe surface area of A is 45 cm² and the surface area of B is 80 cm².\nThe volume of A is 81 cm³.\n\nWork out the volume of B.",
        "marks": 4,
        "command": "Work",
        "markScheme": "M1 √(80/45)\nA1 4/3\nM1 81 × (4/3)³\nA1 192 (cm³)",
        "higher": true
      },
      {
        "q": "out A solid cone has height 15 cm and volume 500 cm³.\nThe top part of the cone is removed by a cut parallel to the base, 6 cm below the top.\n\nWork out the volume of the solid that is left.",
        "marks": 4,
        "command": "Work",
        "markScheme": "M1 6/15 or 0.4\nM1 0.4³ × 500\nA1 32\nA1 468 (cm³)",
        "higher": true
      },
      {
        "q": "Two solid ornaments, P and Q, are mathematically similar and are made from the same material.\nThe surface area of ornament P is 50 cm².\nThe surface area of ornament Q is 450 cm².\nThe mass of ornament P is 120 g.\n\nWork out the mass of ornament Q.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1: for area scale factor 450 ÷ 50 (= 9)\nM1: for linear scale factor √9 (= 3)\nM1: for volume scale factor 3³ (= 27), or 120 × 27\nA1: 3240 cao"
      },
      {
        "q": "A shop sells shampoo in two bottles that are mathematically similar.\nThe small bottle is 12 cm tall, holds 400 ml and costs £1.60\nThe large bottle is 18 cm tall and costs £4.95\n\nWhich bottle is better value for money?\nYou must show your working.",
        "marks": 4,
        "command": "Which",
        "markScheme": "M1 18 ÷ 12 (= 1.5) oe\nM1 1.5³ (= 3.375) or (18 ÷ 12)³ seen\nM1 400 × 3.375 (= 1350 ml) and a correct comparable value for each bottle, e.g. 0.4p per ml and 0.366…p per ml, or 250 ml per £1 and 272.7… ml per £1\nA1 large bottle, with correct values"
      },
      {
        "q": "A frustum is made by removing a small cone from the top of a large solid cone, along a cut parallel to the base.\nThe base of the frustum has radius 6 cm.\nThe top of the frustum has radius 3 cm.\nThe perpendicular height of the frustum is 6 cm.\nVolume of a cone = \\(\\frac{1}{3}\\pi r^2 h\\)\n\nWork out the volume of the frustum.\nGive your answer to 3 significant figures.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 height of large cone = 12 (cm) or height of small cone = 6 (cm) (by similarity, scale factor 2)\nP1 \\(\\frac{1}{3}\\) × π × 6² × 12 or 144π or 452.(…)\nP1 \\(\\frac{1}{3}\\) × π × 3² × 6 or 18π or 56.5(…)\nA1 396 (cm³) (accept 395.8 to 396; 126π seen implies the first three marks)"
      },
      {
        "q": "Bottle A and bottle B are mathematically similar and are both full of juice.\nThe surface area of bottle A is 600 cm².\nThe surface area of bottle B is 1350 cm².\nBottle B holds 2700 cm³ of juice.\nBottle A costs £1.20 and bottle B costs £2.70\n\nWhich bottle gives the better value for money?\nYou must show your working.",
        "marks": 5,
        "command": "Show",
        "markScheme": "P1: for area scale factor 1350 ÷ 600 (= 2.25) oe, or 600 ÷ 1350 (= 4/9)\nP1: for linear scale factor √2.25 (= 1.5) oe\nP1: for volume of A = 2700 ÷ 1.5³ (= 800)\nP1: for a correct comparison, e.g. 800 ÷ 1.20 (= 666.6...) and 2700 ÷ 2.70 (= 1000) cm³ per £, or 0.15p and 0.1p per cm³\nC1: Bottle B, with correct supporting figures"
      },
      {
        "q": "A plant pot is in the shape of a frustum.\nThe frustum is made by removing a small cone from the top of a large cone.\nThe radius of the base of the frustum is 3 cm, the radius of the top of the frustum is 9 cm and the height of the frustum is 12 cm.\n(The large cone is upside down, so its vertex is below the base of the pot.)\n\nVolume of cone = ⅓πr²h\n\nCompost is sold in bags. Each bag contains 10 litres of compost.\n1 litre = 1000 cm³\n\nAmina wants to fill 12 of these plant pots with compost.\n\nWork out the least number of bags of compost Amina needs to buy.\nYou must show all your working.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1: for using similar triangles to find the height of the small cone, e.g. 3/9 = h/(h + 12), giving h = 6 (or large cone height 18)\nP1: for volume of large cone ⅓ × π × 9² × 18 (= 486π) or small cone ⅓ × π × 3² × 6 (= 18π)\nP1: for volume of frustum 486π − 18π (= 468π = 1470.2...)\nP1: for 12 × 1470.2... (= 17 643...) and conversion to litres (= 17.6...) or 2 × 10 000 = 20 000 cm³ for comparison\nA1: 2 (bags) with correct supporting working"
      }
    ]
  },
  "4.6": {
    "name": "Speed, Density & Pressure",
    "questions": [
      {
        "q": "A distance–time graph shows Erin's walk from her home to a shop.\nThe graph is made of three straight line segments joining the points (10 00, 0 km), (10 40, 3 km), (11 05, 3 km) and (11 25, 4.5 km).\n\nWrite down the number of minutes Erin was not moving.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: 25 (minutes) cao"
      },
      {
        "q": "Water flows from a tap at a constant rate of 12 litres per minute.\n\nWork out how many litres of water flow from the tap in 15 minutes.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1: 180 (litres) cao"
      },
      {
        "q": "A distance–time graph shows Priya's walk to a shop and back. She leaves home at 9.00 am and reaches the shop, 1.2 km from home, at 9.20 am. The graph is horizontal from 9.20 am to 9.35 am. She then walks home, arriving at 10.05 am. (graph on the question paper)\n\nHow many minutes does Priya spend at the shop?",
        "marks": 1,
        "command": "How many",
        "markScheme": "B1 15 (minutes) cao"
      },
      {
        "q": "Amir drove 63 km from Leeds to York.\nThe journey took 1 hour 45 minutes.\n\nWork out Amir's average speed.\nGive your answer in km/h.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 63 ÷ 1.75 oe, e.g. 63 ÷ 105 × 60\nA1: 36 (km/h) cao\n(63 ÷ 1.45 = 43.4… scores M0 A0)"
      },
      {
        "q": "A metal block has a mass of 540 g.\nThe volume of the block is 200 cm³.\n\nWork out the density of the metal.\nGive your answer in g/cm³.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 540 ÷ 200\nA1: 2.7 (g/cm³) oe"
      },
      {
        "q": "A train is travelling at a speed of 15 metres per second.\n\nChange 15 metres per second into kilometres per hour.",
        "marks": 2,
        "command": "Change",
        "markScheme": "M1: for 15 × 60 × 60 (= 54 000 m per hour) or 15 ÷ 1000 (= 0.015 km per second) or 15 × 3.6\nA1: 54 (km/h) cao"
      },
      {
        "q": "A force of 180 newtons acts on an area of 0.6 m².\n\npressure = force ÷ area\n\nWork out the pressure.\nGive your answer in newtons/m².",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 180 ÷ 0.6\nA1: 300 (N/m²) cao"
      },
      {
        "q": "Lena works in a café.\nLast week she worked for 32.5 hours and was paid £351\n\nLena gets the same amount of money for each hour she works.\n\nWork out how much Lena is paid for each hour she works.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 351 ÷ 32.5\nA1: £10.80 cao (accept £10.8)"
      },
      {
        "q": "A distance–time graph for a coach journey is a straight line from (0 minutes, 0 km) to (40 minutes, 30 km).\n\nWork out the average speed of the coach in kilometres per hour.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for 30 ÷ 40 (= 0.75 km per minute) or 30 ÷ (40/60) or 30 × 1.5\nA1: 45 (km/h) cao"
      },
      {
        "q": "The density of copper is 8.9 g/cm³\n\nChange 8.9 g/cm³ into kg/m³",
        "marks": 2,
        "command": "Change",
        "markScheme": "M1: for × 1 000 000 (cm³ to m³) or ÷ 1000 (g to kg) seen, e.g. 8 900 000 or 0.0089\nA1: 8900 (kg/m³) cao"
      },
      {
        "q": "Part of a velocity–time graph for a car is a straight line from (0 seconds, 4 m/s) to (6 seconds, 22 m/s).\n\nWork out the acceleration of the car during these 6 seconds.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1: for (22 − 4) ÷ 6 oe\nA1: 3 (m/s²) cao"
      },
      {
        "q": "A car is travelling at 72 km/h.\n\nConvert 72 km/h into metres per second.",
        "marks": 2,
        "command": "Convert",
        "markScheme": "M1 72 × 1000 ÷ 3600 oe, e.g. 72 000 ÷ 3600 or 72 ÷ 3.6\nA1 20 (m/s) cao"
      },
      {
        "q": "A train leaves a station at 09 45\nIt travels 210 km to its destination at an average speed of 84 km/h.\n\nAt what time does the train arrive at its destination?",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for 210 ÷ 84\nA1: 2.5 hours or 2 hours 30 minutes or 150 minutes\nA1: 12 15 oe, e.g. 12:15 pm\n(2 h 50 min, leading to 12 35, scores M1 A0 A0)"
      },
      {
        "q": "A fish tank is in the shape of a cuboid.\nThe tank is 80 cm long, 50 cm wide and 60 cm high.\nThe tank is empty.\n\nWater flows into the tank at a constant rate of 4 litres per minute.\n1 litre = 1000 cm³\n\nWork out how many minutes it will take to fill the tank completely.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1: for 80 × 50 × 60 (= 240 000 cm³)\nP1: for 240 000 ÷ 1000 (= 240 litres) or 4 × 1000 (= 4000 cm³ per minute)\nA1: 60 (minutes) cao"
      },
      {
        "q": "A tram starts from rest and accelerates steadily to a speed of 12 m/s in 8 seconds.\nIt then travels at 12 m/s for 20 seconds.\nIt then slows down steadily and stops after a further 6 seconds.\n\nWork out the total distance the tram travels.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1: for one correct area, e.g. ½ × 8 × 12 (= 48) or 20 × 12 (= 240) or ½ × 6 × 12 (= 36)\nM1: for a complete method, e.g. 48 + 240 + 36 or ½ × (34 + 20) × 12\nA1: 324 (m) cao"
      },
      {
        "q": "A solid cuboid measures 2 m by 0.5 m by 0.4 m.\nThe cuboid rests with one of its faces on horizontal ground.\nThe cuboid exerts a force of 120 newtons on the ground.\n\npressure = force ÷ area\n\nWork out the greatest possible pressure the cuboid can exert on the ground.\nGive your answer in newtons/m².",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1: for identifying the smallest face, 0.5 × 0.4 (= 0.2 m²)\nP1: for 120 ÷ 0.2\nA1: 600 (N/m²) cao\n(120 ÷ 1 = 120 or 120 ÷ 0.8 = 150, using a different face, scores P0 P1 A0)"
      },
      {
        "q": "Jodie runs 400 m in 52 seconds.\nKim runs at an average speed of 28 km/h.\n\nWho has the greater average speed, Jodie or Kim?\nYou must show how you get your answer.",
        "marks": 3,
        "command": "Show",
        "markScheme": "M1: for 400 ÷ 52 (= 7.69… m/s) or 28 × 1000 ÷ 3600 (= 7.77… m/s)\nM1: for a complete method to get both speeds in the same units, e.g. 7.69… m/s and 7.77… m/s, or 27.6… km/h and 28 km/h\nC1: Kim, with 27.7 (km/h) and 28 (km/h) or 7.69 (m/s) and 7.78 (m/s) oe"
      },
      {
        "q": "Liquid A has a density of 1.2 g/cm³\nLiquid B has a density of 1.1 g/cm³\n\nSami mixes 40 cm³ of liquid A with 66 g of liquid B to make liquid C.\n\nWork out the density of liquid C.\nGive your answer correct to 2 decimal places.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1: for 40 × 1.2 (= 48 g, mass of A)\nP1: for 66 ÷ 1.1 (= 60 cm³, volume of B)\nP1: for (48 + 66) ÷ (40 + 60)\nA1: 1.14 (g/cm³) cao"
      },
      {
        "q": "Alex drives from his home to a hotel.\nFor the first 45 km of the journey, his average speed is 60 km/h.\nFor the remaining 30 km of the journey, he takes 40 minutes.\n\nWork out Alex's average speed for the whole journey.\nGive your answer correct to 1 decimal place.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1: for 45 ÷ 60 (= 0.75 hours or 45 minutes)\nP1: for total time, e.g. 0.75 + 40/60 (= 1.416… hours) or 45 + 40 (= 85 minutes)\nP1: for (45 + 30) ÷ total time, e.g. 75 ÷ 1.416… or 75 ÷ 85 × 60\nA1: 52.9 (km/h) cao\n(Averaging speeds, e.g. (60 + 45) ÷ 2, scores no marks)"
      },
      {
        "q": "A car starts from rest. It accelerates at a constant rate for 10 seconds until it reaches a speed of V m/s.\nIt then travels at V m/s for 30 seconds.\nIt then decelerates at a constant rate for 15 seconds until it stops.\n\nThe car travels a total distance of 1530 metres.\n\nWork out the acceleration of the car during the first 10 seconds.\nYou must show all your working.",
        "marks": 5,
        "command": "Work out",
        "markScheme": "P1: for a correct expression for one area, e.g. ½ × 10 × V or 30V or ½ × 15 × V\nP1: for a complete expression for the total area, e.g. 5V + 30V + 7.5V or ½(55 + 30)V\nP1: for setting up and starting to solve, e.g. 42.5V = 1530\nA1: V = 36\nA1: 3.6 (m/s²) cao"
      }
    ]
  },
  "5.1": {
    "name": "Vectors",
    "questions": [
      {
        "q": "\\(\\mathbf{b} = \\begin{pmatrix}-3 \\\\ 5\\end{pmatrix}\\)\n\nWrite \\(4\\mathbf{b}\\) as a column vector.",
        "marks": 1,
        "command": "Write",
        "markScheme": "B1: \\(\\begin{pmatrix}-12 \\\\ 20\\end{pmatrix}\\) cao"
      },
      {
        "q": "In a computer game, a counter is at the point P(2, −1).\nThe counter is moved by the translation \\(\\begin{pmatrix}-5 \\\\ 3\\end{pmatrix}\\)\n\nWrite down the coordinates of the new position of the counter.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: (−3, 2) cao"
      },
      {
        "q": "A coordinate grid has x and y axes each from −5 to 5\nThe point P(1, 2) is marked on the grid.\n\nOn the grid, draw the vector \\(\\begin{pmatrix}3 \\\\ -2\\end{pmatrix}\\) starting at the point P.",
        "marks": 1,
        "command": "Draw",
        "diagram": true,
        "markScheme": "B1: line segment from (1, 2) to (4, 0) with an arrow pointing towards (4, 0)"
      },
      {
        "q": "The vector AB is (−8, 6), with −8 on top and 6 below.\n\nFind |AB|.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 √((−8)² + 6²)\nA1 10",
        "higher": true
      },
      {
        "q": "\\(\\begin{pmatrix}x \\\\ 3\\end{pmatrix} + 2\\begin{pmatrix}-1 \\\\ y\\end{pmatrix} = \\begin{pmatrix}5 \\\\ -7\\end{pmatrix}\\)\n\nFind the value of x and the value of y.",
        "marks": 2,
        "command": "Find",
        "markScheme": "B1: x = 7 (from x − 2 = 5)\nB1: y = −5 (from 3 + 2y = −7)"
      },
      {
        "q": "ABCDEF is a regular hexagon with centre O.\nThe vertices are labelled in order anticlockwise.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OB} = \\mathbf{b}\\)\n\n(a) Write down, in terms of a and b, the vector \\(\\overrightarrow{AB}\\) [1]\n(b) Write down, in terms of a, the vector \\(\\overrightarrow{AD}\\) [1]",
        "marks": 2,
        "command": "Write down",
        "markScheme": "(a) B1: \\(\\mathbf{b} - \\mathbf{a}\\) oe\n(b) B1: \\(-2\\mathbf{a}\\) oe"
      },
      {
        "q": "OAB is a triangle.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OB} = \\mathbf{b}\\)\nM is the midpoint of AB.\n\nFind \\(\\overrightarrow{OM}\\) in terms of a and b. Give your answer in its simplest form.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: for \\(\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}\\) or \\(\\overrightarrow{OM} = \\mathbf{a} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a})\\) oe\nA1: \\(\\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\) or \\(\\frac{1}{2}(\\mathbf{a} + \\mathbf{b})\\)"
      },
      {
        "q": "\\(\\mathbf{p} = \\begin{pmatrix}6 \\\\ -9\\end{pmatrix}\\)   \\(\\mathbf{q} = \\begin{pmatrix}-4 \\\\ 6\\end{pmatrix}\\)\n\nShow that p is parallel to q.",
        "marks": 2,
        "command": "Show that",
        "markScheme": "M1: for writing p as a multiple of q, e.g. \\(\\mathbf{p} = -\\frac{3}{2}\\mathbf{q}\\), or both as multiples of \\(\\begin{pmatrix}2 \\\\ -3\\end{pmatrix}\\), e.g. \\(\\mathbf{p} = 3\\begin{pmatrix}2 \\\\ -3\\end{pmatrix}\\) and \\(\\mathbf{q} = -2\\begin{pmatrix}2 \\\\ -3\\end{pmatrix}\\)\nC1: conclusion that p is a multiple of q so they are parallel"
      },
      {
        "q": "A robot starts at the point (0, 0) on a coordinate grid.\nIt makes three moves.\nMove 1 is \\(\\begin{pmatrix}3 \\\\ 4\\end{pmatrix}\\)   Move 2 is \\(\\begin{pmatrix}-5 \\\\ 2\\end{pmatrix}\\)   Move 3 is \\(2\\begin{pmatrix}1 \\\\ -3\\end{pmatrix}\\)\n\nSam says, \"After the three moves the robot is back where it started.\"\nIs Sam correct? You must show your working.",
        "marks": 2,
        "command": "Show",
        "markScheme": "M1: for adding the three vectors with at least two correct, e.g. \\(\\begin{pmatrix}3 - 5 + 2 \\\\ 4 + 2 - 6\\end{pmatrix}\\)\nC1: \\(\\begin{pmatrix}0 \\\\ 0\\end{pmatrix}\\) and Yes, Sam is correct"
      },
      {
        "q": "\\(\\begin{pmatrix}k \\\\ 6\\end{pmatrix}\\) is parallel to \\(\\begin{pmatrix}2 \\\\ -3\\end{pmatrix}\\)\n\nFind the value of k.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1: for \\(\\begin{pmatrix}k \\\\ 6\\end{pmatrix} = -2\\begin{pmatrix}2 \\\\ -3\\end{pmatrix}\\) or \\(\\frac{k}{2} = \\frac{6}{-3}\\) oe\nA1: k = −4 cao"
      },
      {
        "q": "a = (6, −2) and b = (−1, 14), where the first number is the top of each column vector.\n\nFind the magnitude of a + b.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1 (5, 12)\nM1 √(5² + 12²)\nA1 13",
        "higher": true
      },
      {
        "q": "\\(\\mathbf{a} = \\begin{pmatrix}3 \\\\ -2\\end{pmatrix}\\)   \\(\\mathbf{b} = \\begin{pmatrix}-1 \\\\ 4\\end{pmatrix}\\)\n\\(m\\mathbf{a} + n\\mathbf{b} = \\begin{pmatrix}7 \\\\ 2\\end{pmatrix}\\)\n\nFind the value of m and the value of n.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1: for setting up both equations, 3m − n = 7 and −2m + 4n = 2\nM1: for a correct method to eliminate one variable, e.g. n = 3m − 7 substituted to give 10m − 28 = 2\nA1: m = 3 and n = 2"
      },
      {
        "q": "OAB is a triangle.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OB} = \\mathbf{b}\\)\nP is the point on AB such that AP : PB = 1 : 3\n\nFind \\(\\overrightarrow{OP}\\) in terms of a and b. Give your answer in its simplest form.",
        "marks": 3,
        "command": "Find",
        "markScheme": "M1: for \\(\\overrightarrow{AB} = \\mathbf{b} - \\mathbf{a}\\) oe\nM1: for \\(\\overrightarrow{OP} = \\mathbf{a} + \\frac{1}{4}(\\mathbf{b} - \\mathbf{a})\\) or \\(\\mathbf{b} - \\frac{3}{4}(\\mathbf{b} - \\mathbf{a})\\) oe\nA1: \\(\\frac{3}{4}\\mathbf{a} + \\frac{1}{4}\\mathbf{b}\\) oe"
      },
      {
        "q": "A is the point (−2, 1), B is the point (1, 3) and C is the point (7, 7).\n\nUse vectors to show that A, B and C lie on a straight line.",
        "marks": 3,
        "command": "Show",
        "markScheme": "M1: for \\(\\overrightarrow{AB} = \\begin{pmatrix}3 \\\\ 2\\end{pmatrix}\\) or \\(\\overrightarrow{BC} = \\begin{pmatrix}6 \\\\ 4\\end{pmatrix}\\) or \\(\\overrightarrow{AC} = \\begin{pmatrix}9 \\\\ 6\\end{pmatrix}\\)\nM1: for two of these vectors written as a multiple of each other, e.g. \\(\\overrightarrow{BC} = 2\\overrightarrow{AB}\\)\nC1: conclusion that the vectors are parallel and share the common point B, so A, B and C lie on a straight line"
      },
      {
        "q": "ABCD is a parallelogram.\nA is the point (2, 3).\n\\(\\overrightarrow{AB} = \\begin{pmatrix}5 \\\\ -2\\end{pmatrix}\\) and \\(\\overrightarrow{BC} = \\begin{pmatrix}-1 \\\\ 6\\end{pmatrix}\\)\n\nFind the coordinates of C and the coordinates of D.",
        "marks": 3,
        "command": "Find",
        "markScheme": "B1: C = (6, 7)\nM1: for \\(\\overrightarrow{AD} = \\overrightarrow{BC}\\) used, e.g. (2 − 1, 3 + 6), or \\(\\overrightarrow{CD} = -\\overrightarrow{AB}\\) used from their C\nA1: D = (1, 9)"
      },
      {
        "q": "p = (2, 5) and q = (x, −1), where the first number is the top of each column vector.\nThe magnitude of p + q is 5\n\nFind the two possible values of x.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1 (2 + x, 4)\nM1 (2 + x)² + 16 = 25\nM1 2 + x = ±3\nA1 1 and −5",
        "higher": true
      },
      {
        "q": "OABC is a parallelogram.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OC} = \\mathbf{c}\\)\nM is the midpoint of OA.\nP is the point on the diagonal OB such that OP : PB = 1 : 2\n\nProve that C, P and M lie on a straight line.",
        "marks": 4,
        "command": "Prove",
        "markScheme": "M1: for \\(\\overrightarrow{OB} = \\mathbf{a} + \\mathbf{c}\\) or \\(\\overrightarrow{OP} = \\frac{1}{3}(\\mathbf{a} + \\mathbf{c})\\)\nM1: for \\(\\overrightarrow{CP} = \\frac{1}{3}\\mathbf{a} - \\frac{2}{3}\\mathbf{c}\\) oe, e.g. \\(-\\mathbf{c} + \\frac{1}{3}(\\mathbf{a} + \\mathbf{c})\\)\nM1: for \\(\\overrightarrow{CM} = \\frac{1}{2}\\mathbf{a} - \\mathbf{c}\\) oe (or \\(\\overrightarrow{PM} = \\frac{1}{6}\\mathbf{a} - \\frac{1}{3}\\mathbf{c}\\))\nC1: \\(\\overrightarrow{CM} = \\frac{3}{2}\\overrightarrow{CP}\\) oe, with the conclusion that CM and CP are parallel and share the point C, so C, P and M lie on a straight line"
      },
      {
        "q": "OAB is a triangle.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OB} = \\mathbf{b}\\)\nD is the midpoint of AB.\nC is the point such that OBC is a straight line and B is the midpoint of OC.\nE is the point on OA such that \\(\\overrightarrow{OE} = k\\mathbf{a}\\), where k is a number.\nC, D and E lie on a straight line.\n\nFind the value of k.",
        "marks": 4,
        "command": "Find",
        "markScheme": "M1: for \\(\\overrightarrow{OD} = \\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\) oe\nM1: for \\(\\overrightarrow{CD} = \\frac{1}{2}\\mathbf{a} - \\frac{3}{2}\\mathbf{b}\\) oe and \\(\\overrightarrow{CE} = k\\mathbf{a} - 2\\mathbf{b}\\) oe\nM1: for setting \\(\\overrightarrow{CE}\\) as a multiple of \\(\\overrightarrow{CD}\\), e.g. \\(k\\mathbf{a} - 2\\mathbf{b} = \\lambda(\\frac{1}{2}\\mathbf{a} - \\frac{3}{2}\\mathbf{b})\\) giving \\(\\lambda = \\frac{4}{3}\\)\nA1: \\(k = \\frac{2}{3}\\) oe"
      },
      {
        "q": "ABCDEF is a regular hexagon.\nThe vertices are labelled in order.\n\\(\\overrightarrow{AB} = \\mathbf{a}\\) and \\(\\overrightarrow{BC} = \\mathbf{b}\\)\n\n(a) Find \\(\\overrightarrow{CD}\\) in terms of a and b. [1]\n(b) Find \\(\\overrightarrow{AD}\\) in terms of b. [1]\nX is the midpoint of CD.\n(c) Find \\(\\overrightarrow{AX}\\) in terms of a and b. Give your answer in its simplest form. [2]",
        "marks": 4,
        "command": "Find",
        "markScheme": "(a) B1: \\(\\mathbf{b} - \\mathbf{a}\\) oe\n(b) B1: \\(2\\mathbf{b}\\) oe\n(c) M1: for \\(\\mathbf{a} + \\mathbf{b} + \\frac{1}{2}(\\mathbf{b} - \\mathbf{a})\\) or \\(2\\mathbf{b} - \\frac{1}{2}(\\mathbf{b} - \\mathbf{a})\\) oe (ft their answer from (a))\nA1: \\(\\frac{1}{2}\\mathbf{a} + \\frac{3}{2}\\mathbf{b}\\) oe"
      },
      {
        "q": "OAB is a triangle.\n\\(\\overrightarrow{OA} = \\mathbf{a}\\) and \\(\\overrightarrow{OB} = \\mathbf{b}\\)\nP is the point on OA such that OP : PA = 2 : 1\nQ is the midpoint of AB.\nR is the point such that OBR is a straight line and OB : BR = 1 : 1\n\n(a) Prove that P, Q and R lie on a straight line. [4]\n(b) Write down the ratio PQ : QR [1]",
        "marks": 5,
        "command": "Prove",
        "markScheme": "(a) M1: for \\(\\overrightarrow{OP} = \\frac{2}{3}\\mathbf{a}\\) and \\(\\overrightarrow{OQ} = \\frac{1}{2}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\) oe\nM1: for \\(\\overrightarrow{PQ} = -\\frac{1}{6}\\mathbf{a} + \\frac{1}{2}\\mathbf{b}\\) oe\nM1: for \\(\\overrightarrow{PR} = -\\frac{2}{3}\\mathbf{a} + 2\\mathbf{b}\\) oe (or \\(\\overrightarrow{QR} = -\\frac{1}{2}\\mathbf{a} + \\frac{3}{2}\\mathbf{b}\\))\nC1: \\(\\overrightarrow{PR} = 4\\overrightarrow{PQ}\\) oe, with the conclusion that the vectors are parallel and share the point P, so P, Q and R lie on a straight line\n(b) B1: 1 : 3 cao"
      }
    ]
  },
  "5.2": {
    "name": "Transformations",
    "questions": [
      {
        "q": "On a coordinate grid, triangle P has vertices (1, 1), (3, 1) and (1, 4).\nTriangle Q has vertices (2, 2), (6, 2) and (2, 8).\nTriangle Q is an enlargement of triangle P with centre (0, 0).\n\nWrite down the scale factor of the enlargement.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1: 2 cao"
      },
      {
        "q": "A coordinate grid has x and y axes each from −6 to 6\nShape A is a triangle with vertices (−4, 1), (−2, 1) and (−2, 4).\n\nOn the grid, translate shape A by the vector \\(\\begin{pmatrix} 5 \\\\ -3 \\end{pmatrix}\\)",
        "marks": 1,
        "command": "Translate",
        "diagram": true,
        "markScheme": "B1: triangle drawn with vertices (1, −2), (3, −2) and (3, 1)"
      },
      {
        "q": "On a coordinate grid, point A is at (2, 3).\nA translation maps A to the point A′ at (−1, 5).\n\nWrite down the column vector of the translation.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 \\(\\begin{pmatrix} -3 \\\\ 2 \\end{pmatrix}\\) cao (do not accept coordinates (−3, 2))"
      },
      {
        "q": "In a computer game, a robot starts at the point (3, −2) on a coordinate grid.\nThe robot is moved by the translation \\(\\begin{pmatrix} -5 \\\\ 4 \\end{pmatrix}\\).\n\nWrite down the coordinates of the robot's new position.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 (−2, 2) cao"
      },
      {
        "q": "Point A is at (1, 4). A translation maps A onto the point A′ at (6, 1).\n\nWrite down the column vector for this translation.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 \\(\\begin{pmatrix} 5 \\\\ -3 \\end{pmatrix}\\) cao (do not accept coordinates (5, −3))"
      },
      {
        "q": "On a coordinate grid, triangle P has vertices at (2, 3), (4, 3) and (4, 5).\nTriangle P is reflected to give triangle Q, which has vertices at (2, −1), (4, −1) and (4, −3).\n\nWrite down the equation of the mirror line.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 y = 1 cao"
      },
      {
        "q": "A coordinate grid has x and y axes each from −6 to 6\nShape A is a triangle with vertices (1, 2), (4, 2) and (1, 4).\n\nRotate shape A 90° clockwise about the origin.",
        "marks": 2,
        "command": "Rotate",
        "diagram": true,
        "markScheme": "B2: triangle drawn with vertices (2, −1), (2, −4) and (4, −1)\n(B1 for a triangle of the correct size and orientation in the wrong position, or for a rotation of 90° anticlockwise about (0, 0), i.e. (−2, 1), (−2, 4), (−4, 1))"
      },
      {
        "q": "A coordinate grid has x and y axes each from 0 to 12\nShape B is a triangle with vertices (2, 2), (3, 2) and (2, 4).\n\nEnlarge shape B by scale factor 3, centre (1, 1).",
        "marks": 2,
        "command": "Enlarge",
        "diagram": true,
        "markScheme": "B2: triangle drawn with vertices (4, 4), (7, 4) and (4, 10)\n(B1 for a triangle of the correct size and orientation in the wrong position, or for 2 vertices correct)"
      },
      {
        "q": "On a coordinate grid, triangle T has vertices at (1, 1), (3, 1) and (1, 4).\n\nOn the grid, translate triangle T by the vector \\(\\begin{pmatrix} -4 \\\\ 3 \\end{pmatrix}\\)",
        "marks": 2,
        "command": "Translate",
        "diagram": true,
        "markScheme": "B2 correct triangle with vertices (−3, 4), (−1, 4) and (−3, 7)\nB1 correct size and orientation with a translation of \\(\\begin{pmatrix} -4 \\\\ k \\end{pmatrix}\\) or \\(\\begin{pmatrix} k \\\\ 3 \\end{pmatrix}\\)"
      },
      {
        "q": "On a coordinate grid, shape P is a triangle with vertices at (3, 1), (5, 1) and (5, 4).\nThe line x = 2 is drawn on the grid.\n\nReflect shape P in the line x = 2",
        "marks": 2,
        "command": "Reflect",
        "diagram": true,
        "markScheme": "B2 correct triangle with vertices (1, 1), (−1, 1) and (−1, 4)\nB1 reflection in any vertical line, or reflection in y = 2, or two vertices correct"
      },
      {
        "q": "On a coordinate grid, triangle A has vertices at (1, 2), (4, 2) and (4, 3).\n\nRotate triangle A 90° clockwise about the origin.",
        "marks": 2,
        "command": "Rotate",
        "diagram": true,
        "markScheme": "B2 correct triangle with vertices (2, −1), (2, −4) and (3, −4)\nB1 rotation 90° anticlockwise about (0, 0), i.e. (−2, 1), (−2, 4), (−3, 4), or correct orientation 90° clockwise about a different centre"
      },
      {
        "q": "A coordinate grid has x and y axes from −7 to 7.\nTriangle A has vertices at (1, 1), (4, 1) and (4, 3).\n\nReflect triangle A in the line x = −1.",
        "marks": 2,
        "command": "Reflect",
        "diagram": true,
        "markScheme": "B2 triangle with vertices (−3, 1), (−6, 1) and (−6, 3)\nor B1 for a correct reflection in any vertical line, or in the line y = −1, or for two vertices correct"
      },
      {
        "q": "Triangle P has vertices at (1, 2), (3, 2) and (1, 3).\nTriangle Q has vertices at (4, −1), (6, −1) and (4, 0).\n\nDescribe fully the single transformation that maps triangle P onto triangle Q.",
        "marks": 2,
        "command": "Describe",
        "markScheme": "B1 translation\nB1 \\(\\begin{pmatrix} 3 \\\\ -3 \\end{pmatrix}\\)\nAccept \"3 right and 3 down\" for the second B1 only if \"translation\" is also stated; if more than one transformation is given, award 0"
      },
      {
        "q": "The point (3, −1) is rotated 90° anticlockwise about the point (1, 1).\n\nFind the coordinates of the image of the point.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 (3, −1) is 2 right and 2 down from (1, 1) and the image is 2 right and 2 up from (1, 1) soi, or a correct diagram\nA1 (3, 3) cao\nSC1 (−1, −1) [90° clockwise]"
      },
      {
        "q": "On a coordinate grid, shape A is a triangle with vertices (1, 2), (3, 2) and (3, 3).\nShape A is reflected in the x-axis to give shape B.\nShape B is then rotated 90° clockwise about the origin to give shape C.\n\nDescribe fully the single transformation that maps shape A onto shape C.",
        "marks": 3,
        "command": "Describe",
        "markScheme": "M1: for correct B with vertices (1, −2), (3, −2), (3, −3), or correct C with vertices (−2, −1), (−2, −3), (−3, −3)\nB1: reflection\nB1: in the line y = −x"
      },
      {
        "q": "On a coordinate grid, triangle A has vertices at (2, 2), (4, 2) and (2, 3).\n\nEnlarge triangle A by scale factor 2, centre (1, 1).",
        "marks": 3,
        "command": "Enlarge",
        "diagram": true,
        "markScheme": "B3 correct triangle with vertices (3, 3), (7, 3) and (3, 5)\nB2 correct size and orientation in the wrong position, or two vertices correct\nB1 any enlargement scale factor 2 (sides 4 and 2), or at least two correct rays drawn from (1, 1)"
      },
      {
        "q": "On a coordinate grid, shape A is a triangle with vertices at (2, 1), (4, 1) and (2, 3).\nShape B is a triangle with vertices at (0, −1), (−2, −1) and (0, −3).\n\nDescribe fully the single transformation that maps shape A onto shape B.",
        "marks": 3,
        "command": "Describe",
        "markScheme": "B1 rotation\nB1 180° (direction not needed)\nB1 centre (1, 0)\n(Any mention of more than one transformation scores B0 B0 B0)"
      },
      {
        "q": "On a coordinate grid, triangle T has vertices at (1, 2), (3, 2) and (3, 5).\nTriangle T is reflected in the line y = x to give triangle U.\nTriangle U is then rotated 90° anticlockwise about (0, 0) to give triangle V.\n\nDescribe fully the single transformation that maps triangle T onto triangle V.\nYou may use a grid to help you.",
        "marks": 3,
        "command": "Describe",
        "markScheme": "M1 U correct: (2, 1), (2, 3), (5, 3)\nM1 V correct: (−1, 2), (−3, 2), (−3, 5), or ft their U rotated 90° anticlockwise about (0, 0)\nA1 reflection in the y-axis (accept x = 0)"
      },
      {
        "q": "Triangle T has vertices at (1, 1), (3, 1) and (3, 2).\nTriangle T is reflected in the line y = x to give triangle U.\nTriangle U is then reflected in the x-axis to give triangle V.\n\nDescribe fully the single transformation that maps triangle T onto triangle V.",
        "marks": 3,
        "command": "Describe",
        "markScheme": "M1 V with vertices (1, −1), (1, −3) and (2, −3) soi, or U with vertices (1, 1), (1, 3), (2, 3)\nA1 rotation\nA1 90° clockwise about (0, 0) (accept 270° anticlockwise)\nIf more than one transformation is given in the final answer, award M1 max"
      },
      {
        "q": "A tiling pattern is drawn on a coordinate grid with x and y axes from −5 to 5.\nTile A is a triangle with vertices at (1, 2), (4, 2) and (1, 4).\n\n(a) Translate tile A by the vector \\(\\begin{pmatrix} -4 \\\\ -2 \\end{pmatrix}\\). Label the image B. [2]\n(b) Write down the column vector of the translation that maps tile B back onto tile A. [1]",
        "marks": 3,
        "command": "Translate",
        "diagram": true,
        "markScheme": "(a) B2 triangle with vertices (−3, 0), (0, 0) and (−3, 2)\nor B1 for a translation of \\(\\begin{pmatrix} -4 \\\\ k \\end{pmatrix}\\) or \\(\\begin{pmatrix} k \\\\ -2 \\end{pmatrix}\\)\n(b) B1 \\(\\begin{pmatrix} 4 \\\\ 2 \\end{pmatrix}\\) cao"
      }
    ]
  },
  "6.1": {
    "name": "Statistical Diagrams",
    "questions": [
      {
        "q": "120 people were asked to name their favourite type of food.\n35 of the people said Thai food.\n\nJenny is going to draw a pie chart to show this information.\n\nWork out the angle of the sector for Thai food.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 \\(\\frac{35}{120} \\times 360\\) oe, e.g. 360 ÷ 120 (= 3) then × 35\nA1 105(°) cao"
      },
      {
        "q": "Some students chose one language to study.\nThe pie chart shows information about their choices.\nThe sector for Spanish has an angle of 80° and represents 24 students.\nThe sector for French has an angle of 130°.\n\nWork out the number of students who chose French.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 24 ÷ 80 (= 0.3) and × 130, or 130 ÷ 80 × 24 oe\nA1 39 cao"
      },
      {
        "q": "A manager draws a bar chart to show the sales of three shops last year.\nOn the bar chart\n• the vertical axis has no label\n• the numbers on the vertical axis are 200, 210, 230 and 260, equally spaced, starting from 200 at the bottom\n• the bar for Shop A is twice as wide as the bars for Shop B and Shop C\n\nWrite down two things that are wrong with the bar chart.",
        "marks": 2,
        "command": "Write down",
        "markScheme": "C1 for one correct criticism, e.g. no label (or units) on the vertical axis\nC1 for a second different correct criticism, e.g. the scale is not consistent / not equal steps, or the vertical axis does not start at 0, or the bars are not all the same width"
      },
      {
        "q": "The table shows information about the favourite fruit of some students.\n\nFruit:       Apple   Banana   Orange   Grapes   Pear\nFrequency:   7       11       4        9        3\n\nOn a grid, draw a suitable diagram to show this information.",
        "marks": 2,
        "command": "Draw",
        "diagram": true,
        "markScheme": "B2 for a fully correct bar chart (or vertical line graph) with heights 7, 11, 4, 9, 3, bars labelled with the fruit and a linear frequency scale\n(B1 for at least 3 bars of correct height, or all correct heights with no labels or a non-linear scale)"
      },
      {
        "q": "A dual bar chart shows the number of books borrowed from a library by adults and by children on four days.\n\nDay:        Monday   Tuesday   Wednesday   Thursday\nAdults:     18       15        22          10\nChildren:   12       20        14          24\n\n(a) On which day was the difference between the number of books borrowed by children and by adults the greatest? [1]\n(b) What fraction of all the books borrowed on Wednesday were borrowed by children? [1]",
        "marks": 2,
        "command": "Write down",
        "markScheme": "(a) B1 Thursday\n(b) B1 \\(\\frac{14}{36}\\) oe, e.g. \\(\\frac{7}{18}\\)"
      },
      {
        "q": "Some people were asked how they travel to work.\nThe results are shown in a pie chart.\nThe sector for Walk has angle 84°\n21 people said they walk to work.\n\nHow many people were asked altogether?",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 21 ÷ 84 × 360 oe, e.g. 84 ÷ 21 = 4 (degrees per person) and 360 ÷ 4\nA1 90"
      },
      {
        "q": "A company draws a bar chart to show the sales of two brands of cereal last year.\nThe vertical axis has no label and starts at 400, with marks at 400, 450 and 500\nThe bar for Brand A reaches 450 and the bar for Brand B reaches 500, so the bar for Brand B is twice as tall as the bar for Brand A.\n\nGive two reasons why the bar chart is misleading.",
        "marks": 2,
        "command": "Give",
        "markScheme": "B1 the vertical axis does not start at 0, so Brand B looks like it sold twice as much as Brand A (when it only sold 50 more / about 11% more) oe\nB1 the vertical axis has no label (or units), so we do not know what is being measured oe"
      },
      {
        "q": "In a survey, 120 people were asked to name their favourite fruit.\n35 of them chose bananas.\nThe results are to be shown in a pie chart.\n\nWork out the angle of the sector for bananas.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 35/120 × 360 oe, or 360 ÷ 120 = 3 (degrees per person) and 35 × 3\nA1 105"
      },
      {
        "q": "A company shows its profits in a bar chart.\nThe vertical axis starts at £40 000 and is labelled every £5000 up to £60 000.\nThe bar for 2023 reaches £45 000 and the bar for 2024 reaches £55 000.\nThe bar for 2024 is drawn twice as wide as the bar for 2023.\nThe company says the chart shows its profit tripled from 2023 to 2024.\n\nGive two reasons why the bar chart is misleading.",
        "marks": 2,
        "command": "Give",
        "markScheme": "B1 the vertical axis does not start at 0, so the 2024 bar looks three times as tall as the 2023 bar (profit only rose from £45 000 to £55 000) oe\nB1 the bars are not the same width, so the 2024 bar looks even bigger oe\nAccept any two distinct valid reasons"
      },
      {
        "q": "The histogram shows information about the heights, h cm, of some plants.\nThe bar for 10 < h ≤ 25 has a frequency density of 2.4\nThe bar for 25 < h ≤ 30 has a frequency density of 5.2\n\nWork out the number of plants with a height between 10 cm and 30 cm.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 2.4 × 15 (= 36) or 5.2 × 5 (= 26)\nA1 62 cao"
      },
      {
        "q": "The table shows how 60 people travelled to a concert.\n\nMethod:      Car   Bus   Walk   Cycle\nFrequency:   18    25    12     5\n\nDraw an accurate pie chart to show this information.",
        "marks": 3,
        "command": "Draw",
        "diagram": true,
        "markScheme": "M1 for 360 ÷ 60 (= 6) or at least one correct angle\nA1 for all correct angles: Car 108°, Bus 150°, Walk 72°, Cycle 30°\nA1 for a fully correct pie chart, sectors labelled, angles accurate to ±2°"
      },
      {
        "q": "Here are the numbers of goals scored by a football team in each of 25 matches.\n\n2  0  1  3  1  2  0  1  4  2  1  3  1  0  2  3  1  2  1  4  3  0  1  2  3\n\n(a) Complete a frequency table for the numbers of goals 0, 1, 2, 3 and 4 [1]\n(b) Work out the percentage of these matches in which the team scored more than 2 goals. [2]",
        "marks": 3,
        "command": "Work out",
        "markScheme": "(a) B1 frequencies 0: 4, 1: 8, 2: 6, 3: 5, 4: 2\n(b) M1 \\(\\frac{5 + 2}{25} \\times 100\\) oe (ft their frequency table)\nA1 28(%) cao"
      },
      {
        "q": "36 people were asked where they went on holiday last year.\n\nUK: 14\nSpain: 9\nFrance: 5\nUSA: 8\n\nDraw a pie chart to show this information.",
        "marks": 3,
        "command": "Draw",
        "diagram": true,
        "markScheme": "M1 360 ÷ 36 (= 10) or 14 × 10 or any one correct angle\nA1 all angles correct: UK 140°, Spain 90°, France 50°, USA 80°\nB1ft pie chart drawn with sectors accurate to ±2° and labelled (ft their angles if M1 awarded and angles total 360°)"
      },
      {
        "q": "Mo asked some students to name their favourite fruit.\nHere is his tally chart.\n\nApple: |||| ||\nBanana: |||| |||| |\nOrange: ||||\nGrapes: |||| ||||\n\n(In each group of 5, the fifth mark is drawn across the other four.)\n\nDraw a bar chart to show this information.",
        "marks": 3,
        "command": "Draw",
        "diagram": true,
        "markScheme": "B1 vertical axis labelled frequency (or number of students) with a linear scale starting at 0 and bars labelled with the fruits\nB2 all four bars correct heights: Apple 7, Banana 11, Orange 4, Grapes 9, with equal widths\n(B1 two or three bars correct)"
      },
      {
        "q": "80 students each chose one language to study: French, German or Spanish.\n35 of the students are boys.\n30 students chose French and 12 of these are boys.\n8 girls chose German.\n9 boys chose Spanish.\n\nHow many girls chose Spanish?\nYou may use a two-way table to help you.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 80 − 35 (= 45 girls) or 30 − 12 (= 18 girls French) or 35 − 12 − 9 (= 14 boys German)\nM1 45 − 18 − 8 oe, or a complete correct method via totals, e.g. 80 − 30 − (14 + 8) − 9\nA1 19"
      },
      {
        "q": "The pie charts show the favourite type of film of people in two towns.\n\nTown A: 120 people were asked. The sector for Comedy has angle 90°\nTown B: 300 people were asked. The sector for Comedy has angle 48°\n\nJo says, \"More people chose Comedy in Town A than in Town B, because the Comedy sector is bigger.\"\n\nIs Jo correct?\nYou must show your working.",
        "marks": 3,
        "command": "Is",
        "markScheme": "M1 90/360 × 120 oe (= 30)\nM1 48/360 × 300 oe (= 40)\nA1 No, with 30 and 40 (more people in Town B chose Comedy)"
      },
      {
        "q": "The histogram shows information about the weights, w kg, of some parcels.\nThe bars of the histogram are:\n0 < w ≤ 10, frequency density 1.2\n10 < w ≤ 15, frequency density 3.6\n15 < w ≤ 20, frequency density 4.4\n20 < w ≤ 40, frequency density 0.9\n\nWork out an estimate for the number of parcels that weigh more than 17.5 kg.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 4.4 × 2.5 (= 11) or 0.9 × 20 (= 18)\nM1 4.4 × 2.5 + 0.9 × 20 oe\nA1 29 cao"
      },
      {
        "q": "Sanjay asked people at two companies how they travel to work.\nThe pie chart for Company P shows information about 240 people. The angles of the sectors are\nCar 135°   Bus 75°   Train 60°   Walk 90°\n\nThe table shows information about 180 people at Company Q.\n\nMethod:      Car   Bus   Train   Walk\nFrequency:   70    40    35      35\n\nSanjay says, \"More people travel by car at Company P than at Company Q, so the proportion of people who travel by car is greater at Company P.\"\n\nIs Sanjay correct?\nYou must show how you get your answer.",
        "marks": 4,
        "command": "Show",
        "markScheme": "M1 for \\(\\frac{135}{360} \\times 240\\) (= 90) or \\(\\frac{135}{360}\\) (= 0.375 or 37.5%)\nM1 for \\(\\frac{70}{180}\\) (= 0.388… or 38.8…%) or \\(\\frac{70}{180} \\times 360\\) (= 140°)\nA1 for two comparable values, e.g. 0.375 and 0.388…, or 37.5% and 38.9%, or 135° and 140°\nC1 No, with correct comparable values: 90 > 70 but the proportion at Company Q is greater"
      },
      {
        "q": "144 students chose their favourite sport from football, rugby, tennis and hockey.\nThe results are shown in a pie chart.\nThe angle for football is 135°\nThe angle for rugby is 75°\nTwice as many students chose tennis as chose hockey.\n\nHow many more students chose tennis than chose rugby?\nYou must show your working.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 360 ÷ 144 (= 2.5° per student) or 135 ÷ 2.5 (= 54) or 75 ÷ 2.5 (= 30)\nM1 360 − 135 − 75 (= 150°) or 144 − 54 − 30 (= 60 students)\nM1 splits 150° or 60 in the ratio 2 : 1, e.g. 100° or 40 students for tennis\nA1 10"
      },
      {
        "q": "72 people were asked how they travel to work.\n\nCar: 30   Bus: 18   Walk: 16   Cycle: 8\n\nDraw an accurate pie chart to show this information.",
        "marks": 4,
        "command": "Draw",
        "diagram": true,
        "markScheme": "M1 360 ÷ 72 (= 5) soi, or one of 30/72 × 360 etc.\nA1 at least two correct angles from 150°, 90°, 80°, 40°\nA1 all four angles correct\nB1 accurate pie chart drawn with all sectors labelled (angles ±2°), ft their angles if they sum to 360°"
      }
    ]
  },
  "6.2": {
    "name": "Averages & Spread",
    "questions": [
      {
        "q": "Here are eight numbers.\n\n4   7   3   7   5   9   7   2\n\nWrite down the mode.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 7 cao"
      },
      {
        "q": "The table shows the midday temperatures in six cities on one day in January.\nCity:              Oslo   Rome   Berlin   Cairo   Paris   Warsaw\nTemperature (°C):   −4      3      −1       6       2       −2\n\nWork out the range of the temperatures.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 10 (°C) cao"
      },
      {
        "q": "Here are the shoe sizes of 9 people.\n\n5    7    6    8    7    4    7    6    9\n\nWrite down the mode.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 7 cao"
      },
      {
        "q": "Here are the times, in minutes, that 7 runners took to finish a race.\n\n23    18    31    27    18    25    20\n\nWork out the median time.",
        "marks": 1,
        "command": "Work out",
        "markScheme": "B1 23 (minutes) cao"
      },
      {
        "q": "Ella asked 20 people how long they waited at a bus stop.\n\nTime, t (minutes) | Frequency\n0 < t ≤ 10 | 6\n10 < t ≤ 20 | 11\n20 < t ≤ 30 | 3\n\nElla uses the table to work out the mean waiting time.\n\nGive a reason why her answer can only be an estimate.",
        "marks": 1,
        "command": "Give",
        "markScheme": "B1 the exact times are not known oe\neg uses midpoints of the groups / the data is grouped / we don't know the actual values in each class"
      },
      {
        "q": "Here are the numbers of goals scored by a hockey team in eight matches.\n\n13   8   21   15   9   17   11   20\n\nFind the median.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 numbers written in order, 8 9 11 13 15 17 20 21, or a correct method to find the midpoint of 13 and 15\nA1 14 cao"
      },
      {
        "q": "Amir measures the lengths, in cm, of five leaves.\n\n23.4   18.9   21.7   25.2   19.8\n\nWork out the mean length of the leaves.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 (23.4 + 18.9 + 21.7 + 25.2 + 19.8) ÷ 5 (= 109 ÷ 5)\nA1 21.8 (cm) cao"
      },
      {
        "q": "The table shows information about the number of pets owned by each of 25 students.\nNumber of pets:   0   1   2   3   4\nFrequency:        7   9   6   2   1\n\nFind the median number of pets.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 identifies the 13th value, e.g. (25 + 1) ÷ 2, or cumulative totals 7, 16 shown\nA1 1 cao"
      },
      {
        "q": "There are five cards. Each card has a number on it.\nThe mean of the five numbers is 8\nFour of the numbers are 6, 9, 11 and 4\n\nWork out the number on the fifth card.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 5 × 8 (= 40) and 40 − (6 + 9 + 11 + 4) oe\nA1 10 cao"
      },
      {
        "q": "The table shows information about the lengths, L cm, of 40 fish caught in a lake.\nLength (L cm)       Frequency\n10 < L ≤ 20             5\n20 < L ≤ 30            13\n30 < L ≤ 40            11\n40 < L ≤ 50             8\n50 < L ≤ 60             3\n\n(a) Write down the modal class. [1]\n(b) Write down the class interval that contains the median. [1]",
        "marks": 2,
        "command": "Write down",
        "markScheme": "(a) B1 20 < L ≤ 30\n(b) B1 30 < L ≤ 40 (median is the 20th/20.5th value; cumulative frequencies 5, 18, 29)"
      },
      {
        "q": "Here are eleven numbers in order of size.\n\n3   5   6   8   9   11   12   14   15   18   21\n\nWork out the interquartile range.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 lower quartile 6 or upper quartile 15 identified\nA1 9 cao"
      },
      {
        "q": "Sam records the number of text messages he sends each day for 6 days.\n\n6    9    4    11    7    5\n\nWork out the mean number of text messages per day.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 (6 + 9 + 4 + 11 + 7 + 5) ÷ 6 or 42 ÷ 6\nA1 7 cao"
      },
      {
        "q": "Here are the heights, in centimetres, of 6 plants.\n\n12    7    15    9    20    11\n\nWork out the median height.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 values in order 7, 9, 11, 12, 15, 20 or (11 + 12) ÷ 2\nA1 11.5 (cm) oe"
      },
      {
        "q": "The mean of five numbers is 8\nFour of the numbers are 5, 11, 6 and 9\n\nWork out the fifth number.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 5 × 8 or 40 seen, or 40 − (5 + 11 + 6 + 9) oe\nA1 9 cao"
      },
      {
        "q": "The table shows information about the times, t minutes, that 30 people took to complete a puzzle.\nTime (t minutes)    Frequency\n0 < t ≤ 10              4\n10 < t ≤ 20             9\n20 < t ≤ 30            12\n30 < t ≤ 40             5\n\nWork out an estimate for the mean time.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 uses midpoints 5, 15, 25, 35 and finds products f × x for at least 3 classes, e.g. 20, 135, 300, 175\nM1 (dep) sum of products ÷ 30, e.g. 630 ÷ 30\nA1 21 (minutes) cao"
      },
      {
        "q": "The table shows the number of goals scored in each of 20 football matches.\nNumber of goals:   0   1   2   3   4\nFrequency:         5   8   4   2   1\n\nWork out the mean number of goals.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 finds products, e.g. 0 × 5, 1 × 8, 2 × 4, 3 × 2, 4 × 1 (0, 8, 8, 6, 4)\nM1 (dep) sum of products ÷ 20, e.g. 26 ÷ 20\nA1 1.3 oe"
      },
      {
        "q": "There are 30 students in a class: 12 boys and 18 girls.\nThe mean mark of the 12 boys in a test is 64\nThe mean mark of all 30 students in the test is 61\n\nWork out the mean mark of the 18 girls.\nYou must show your working.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 30 × 61 (= 1830) or 12 × 64 (= 768)\nP1 (1830 − 768) ÷ 18 oe, e.g. 1062 ÷ 18\nA1 59 cao"
      },
      {
        "q": "The table shows information about the times, t minutes, taken by 60 people to travel to work.\nTime (t minutes)    Frequency\n0 < t ≤ 20              6\n20 < t ≤ 40            14\n40 < t ≤ 60            22\n60 < t ≤ 80            13\n80 < t ≤ 100            5\n\n(a) Complete the cumulative frequency table for this information. [1]\n(b) On a grid with time from 0 to 100 minutes and cumulative frequency from 0 to 60, draw a cumulative frequency graph for your table. [2]\n(c) Use your graph to find an estimate for the median time. [1]",
        "marks": 4,
        "command": "Draw",
        "diagram": true,
        "markScheme": "(a) B1 6, 20, 42, 55, 60\n(b) M1 (ft) at least 4 points plotted correctly at the ends of the intervals (20, 6), (40, 20), (60, 42), (80, 55), (100, 60)\nA1 fully correct cumulative frequency graph, points joined by a curve or line segments\n(c) B1 answer in the range 47 to 51 (minutes), or ft from their graph at cumulative frequency 30"
      },
      {
        "q": "Two quiz teams, the Owls and the Hawks, each played five rounds.\n\nHere are the scores of the Owls in the five rounds.\n\n12   15   9   18   11\n\nThe Hawks had a mean score of 14.2 and a range of 4\n\nCompare the scores of the Owls with the scores of the Hawks.",
        "marks": 4,
        "command": "Compare",
        "markScheme": "M1 (12 + 15 + 9 + 18 + 11) ÷ 5 (= 65 ÷ 5)\nA1 mean = 13\nB1 range = 9 (18 − 9)\nC1 correct comparison of both mean and range, ft their values, e.g. the Hawks scored higher on average (14.2 > 13) and the Hawks' scores were more consistent (range 4 < 9)"
      },
      {
        "q": "The table shows information about the times, t minutes, that 50 customers waited to be served in a café.\nTime (t minutes)    Frequency\n0 < t ≤ 5               8\n5 < t ≤ 15             22\n15 < t ≤ 30            15\n30 < t ≤ 60             5\n\nThe café manager says,\n\"The mean waiting time is less than 15 minutes.\"\n\nIs the manager correct?\nYou must show how you get your answer.",
        "marks": 4,
        "command": "Show",
        "markScheme": "P1 uses midpoints 2.5, 10, 22.5, 45 to find at least 3 products f × x, e.g. 20, 220, 337.5, 225\nP1 sum of products, 802.5\nP1 802.5 ÷ 50 (= 16.05)\nC1 No, with 16.05 (or 16.1 or 16) shown, since 16.05 > 15"
      }
    ]
  },
  "6.3": {
    "name": "Probability",
    "questions": [
      {
        "q": "Maya has a fair 10-sided dice. The sides of the dice are numbered from 1 to 10\nMaya rolls the dice once.\n\nWrite down the probability that she gets a prime number.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 \\(\\frac{4}{10}\\) oe (e.g. \\(\\frac{2}{5}\\), 0.4)"
      },
      {
        "q": "A coin is biased.\nWhen the coin is thrown once, the probability that it lands on heads is 0.38\n\nWrite down the probability that the coin lands on tails.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 0.62 oe"
      },
      {
        "q": "ξ = {1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12}\nA = {multiples of 3}\nB = {factors of 12}\n\nList the members of the set A ∩ B",
        "marks": 1,
        "command": "List",
        "markScheme": "B1 3, 6, 12 (and no others)"
      },
      {
        "q": "A fair 10-sided spinner is numbered 1 to 10.\nThe spinner is spun once.\n\nWrite down the probability that it lands on a prime number.",
        "marks": 1,
        "command": "Write down",
        "markScheme": "B1 4/10 oe, e.g. 2/5 or 0.4"
      },
      {
        "q": "A spinner can land on red, blue, green or yellow.\nThe table shows the probability that the spinner lands on red and on blue.\n\nColour:        red    blue    green    yellow\nProbability:   0.15   0.4\n\nThe probability that the spinner lands on green is the same as the probability that it lands on yellow.\n\nWork out the probability that the spinner lands on yellow.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 1 − (0.15 + 0.4) (= 0.45) or 1 − 0.15 − 0.4 then ÷ 2 implied\nA1 0.225 oe"
      },
      {
        "q": "The probability that a biased dice lands on 6 is 0.15\nJoel is going to roll the dice 300 times.\n\nWork out an estimate for the number of times the dice will land on 6",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 0.15 × 300\nA1 45 cao"
      },
      {
        "q": "Kim and Ravi each drop a drawing pin a number of times. They record whether it lands point up.\n\nKim drops the pin 80 times and it lands point up 28 times.\nRavi drops the pin 120 times and it lands point up 48 times.\n\nUse all of these results to work out the best estimate for the probability that the pin lands point up.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 (28 + 48) ÷ (80 + 120) oe, e.g. \\(\\frac{76}{200}\\)\nA1 \\(\\frac{19}{50}\\) oe (e.g. 0.38)"
      },
      {
        "q": "Spinner A is a fair 3-sided spinner numbered 1, 2 and 3\nSpinner B is a fair 4-sided spinner numbered 1, 2, 3 and 4\nGrace spins both spinners and adds the two numbers to get her score.\n\nWork out the probability that her score is 5",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 a complete sample space of 12 outcomes, or 3 correct favourable outcomes (1, 4), (2, 3), (3, 2) identified\nA1 \\(\\frac{3}{12}\\) oe (e.g. \\(\\frac{1}{4}\\))"
      },
      {
        "q": "The two-way table shows how 150 students travel to school.\n             Walk   Bus   Car   Total\nYear 10       34     21    15     70\nYear 11       26     30    24     80\nTotal         60     51    39    150\n\nOne of the students who travels by bus is chosen at random.\n\nWork out the probability that this student is in Year 11",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 denominator 51 used, e.g. \\(\\frac{a}{51}\\) where a < 51\nA1 \\(\\frac{30}{51}\\) oe (e.g. \\(\\frac{10}{17}\\))"
      },
      {
        "q": "Leila is going to take a theory test and a practical test.\nThe probability that she passes the theory test is 0.7\nThe probability that she passes the practical test is 0.6\nThe two events are independent.\n\nWork out the probability that Leila passes exactly one of the two tests.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 0.7 × 0.4 (= 0.28) or 0.3 × 0.6 (= 0.18)\nA1 0.46 oe"
      },
      {
        "q": "There are 50 students in a club.\n23 of the students study French.\n18 of the students study Spanish.\n7 of the students study both French and Spanish.\n\nOne of the 50 students is chosen at random.\nWork out the probability that this student studies neither French nor Spanish.",
        "marks": 2,
        "command": "Work out",
        "markScheme": "M1 50 − (23 + 18 − 7) (= 16) or a Venn diagram with 16, 7, 11 in the correct regions\nA1 \\(\\frac{16}{50}\\) oe (e.g. \\(\\frac{8}{25}\\))"
      },
      {
        "q": "A Venn diagram shows two sets, A and B, inside the universal set ξ.\nThe numbers in the Venn diagram show the number of elements in each region:\nin A but not in B: 12\nin A ∩ B: 8\nin B but not in A: 15\nnot in A or B: 5\n\nAn element of ξ is chosen at random.\nGiven that the element is in B, find the probability that it is also in A.",
        "marks": 2,
        "command": "Find",
        "markScheme": "M1 denominator 8 + 15 (= 23) used, e.g. \\(\\frac{a}{23}\\)\nA1 \\(\\frac{8}{23}\\) oe"
      },
      {
        "q": "There are 5 red counters and 3 blue counters in a bag.\nArjun takes at random a counter from the bag. He does not put the counter back in the bag.\nArjun then takes at random a second counter from the bag.\n\nWork out the probability that the two counters are the same colour.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 \\(\\frac{5}{8} \\times \\frac{4}{7}\\) (= \\(\\frac{20}{56}\\)) or \\(\\frac{3}{8} \\times \\frac{2}{7}\\) (= \\(\\frac{6}{56}\\))\nM1 \\(\\frac{5}{8} \\times \\frac{4}{7} + \\frac{3}{8} \\times \\frac{2}{7}\\)\nA1 \\(\\frac{26}{56}\\) oe (e.g. \\(\\frac{13}{28}\\))"
      },
      {
        "q": "At a school fair, it costs 50p to spin a spinner once.\nThe probability that a person wins £2 on one spin is 0.15\nOtherwise the person wins nothing.\n\n200 people each spin the spinner once.\nWork out an estimate for the profit the school makes.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "P1 200 × 0.50 (= £100) income, or 0.15 × 200 (= 30) winners\nP1 their 30 × 2 (= £60) paid out\nA1 £40 cao"
      },
      {
        "q": "A biased spinner can land on red, blue or green.\nThe probability that it lands on red is 2x\nThe probability that it lands on blue is 3x\nThe probability that it lands on green is x + 0.1\n\nWork out the probability that the spinner lands on blue.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 2x + 3x + x + 0.1 = 1 oe\nM1 x = 0.15\nA1 0.45 oe"
      },
      {
        "q": "The probability that a light bulb made in a factory is faulty is 0.04\nTom buys three of these light bulbs. Whether each bulb is faulty is independent of the others.\n\nWork out the probability that at least one of Tom's three bulbs is faulty.",
        "marks": 3,
        "command": "Work out",
        "markScheme": "M1 0.96 used, e.g. 0.96 × 0.96 × 0.96 (= 0.884736)\nM1 1 − 0.96³ oe\nA1 0.115264 (accept 0.115 or 0.12 if working seen)"
      },
      {
        "q": "The probability that it rains on Saturday is 0.3\nIf it rains on Saturday, the probability that it rains on Sunday is 0.6\nIf it does not rain on Saturday, the probability that it rains on Sunday is 0.2\n\nGiven that it rains on Sunday, work out the probability that it rained on Saturday.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 0.3 × 0.6 (= 0.18)\nM1 0.7 × 0.2 (= 0.14)\nM1 their 0.18 ÷ (their 0.18 + their 0.14) (= 0.32)\nA1 \\(\\frac{9}{16}\\) oe (e.g. 0.5625)"
      },
      {
        "q": "100 people were asked if they like coffee and if they like tea.\n70 people like coffee.\n55 people like tea.\nThe number of people who like neither coffee nor tea is half the number of people who like both.\n\nOne of the people who like tea is chosen at random.\nWork out the probability that this person also likes coffee.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "P1 x for both, with (70 − x) + (55 − x) + x + \\(\\frac{x}{2}\\) = 100 oe\nP1 x = 50 (Venn diagram with 20, 50, 5, 25)\nP1 their 50 ÷ 55\nA1 \\(\\frac{50}{55}\\) oe (e.g. \\(\\frac{10}{11}\\))"
      },
      {
        "q": "Sam rolls two fair ordinary dice and adds the two scores together.\nShe wins the game if the total is a prime number.\n\nSam plays the game 360 times.\nWork out an estimate for the number of times she wins.",
        "marks": 4,
        "command": "Work out",
        "markScheme": "M1 a complete sample space of 36 totals, or listing of outcomes\nM1 15 prime totals identified (2: 1, 3: 2, 5: 4, 7: 6, 11: 2)\nM1 \\(\\frac{15}{36}\\) × 360 oe\nA1 150 cao"
      },
      {
        "q": "There are n sweets in a bag.\n6 of the sweets are orange. The rest of the sweets are yellow.\nHannah takes at random a sweet from the bag. She eats the sweet.\nHannah then takes at random another sweet from the bag. She eats the sweet.\nThe probability that Hannah eats two orange sweets is \\(\\frac{1}{3}\\)\n\n(a) Show that n² − n − 90 = 0 [3]\n(b) Solve n² − n − 90 = 0 to find the number of yellow sweets in the bag. [2]",
        "marks": 5,
        "command": "Show that",
        "markScheme": "(a)\nM1 \\(\\frac{6}{n}\\) or \\(\\frac{5}{n-1}\\) seen\nM1 \\(\\frac{6}{n} \\times \\frac{5}{n-1} = \\frac{1}{3}\\) oe\nA1 (from 90 = n(n − 1)) n² − n − 90 = 0 with all steps shown\n(b)\nM1 (n − 10)(n + 9) = 0 or n = 10\nA1 4 yellow sweets cao"
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MATHS_EDEXCEL_IGCSE_PRACTICE };
}
