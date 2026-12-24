/*
 * Pearson Edexcel International GCSE Mathematics A (4MA1) — Written Question Bank
 * Topics follow the six sections of the specification. higher: true = Higher tier only.
 */

const MATHS_EDEXCEL_IGCSE_WRITTEN = {
  "1.1": {
    "name": "Integers, Fractions & Decimals",
    "green": [
      {
        "q": "Write 168 as a product of its prime factors. Give your answer in index form.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "168 = 2 × 84 = 2 × 2 × 42 = 2 × 2 × 2 × 21 = 2 × 2 × 2 × 3 × 7\n• Correct method, e.g. factor tree or repeated division by primes (1)\n• 2³ × 3 × 7 (1)"
      },
      {
        "q": "Work out 18 − (2 + 4)² ÷ 4 × 3. Show each step.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Brackets: 2 + 4 = 6. Powers: 6² = 36. Divide and multiply left to right: 36 ÷ 4 = 9, 9 × 3 = 27. Then 18 − 27 = −9\n• Correct order: 36 ÷ 4 × 3 = 27 (1)\n• −9 (1)"
      },
      {
        "q": "Write these numbers in order, smallest first. Show your working.\n0.6,  5/8,  −0.65,  −2/3",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "5/8 = 0.625 and −2/3 = −0.666…\nNegatives: −0.666… < −0.65. Positives: 0.6 < 0.625.\nOrder: −2/3, −0.65, 0.6, 5/8\n• Converts 5/8 to 0.625 (1)\n• Converts −2/3 to −0.666… or −0.67 (1)\n• Correct order −2/3, −0.65, 0.6, 5/8 (1)"
      },
      {
        "q": "Work out 5/8 + 2/3. Give your answer as a mixed number.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "LCM of 8 and 3 is 24: 15/24 + 16/24 = 31/24 = 1 7/24\n• Common denominator, e.g. 15/24 + 16/24 (1)\n• 1 7/24 (1)"
      }
    ],
    "amber": [
      {
        "q": "Use prime factorisation to find the highest common factor (HCF) and the lowest common multiple (LCM) of 72 and 120.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "72 = 2³ × 3²\n120 = 2³ × 3 × 5\nHCF = lowest powers of shared primes = 2³ × 3 = 24\nLCM = highest powers of all primes = 2³ × 3² × 5 = 360\n• 72 = 2³ × 3² (1)\n• 120 = 2³ × 3 × 5 (1)\n• HCF = 24 (1)\n• LCM = 360 (1)"
      },
      {
        "q": "A cinema charges £8.75 for an adult ticket and £5.40 for a child ticket. A family buys 2 adult tickets and 3 child tickets. They pay with three £20 notes. Work out how much change they should get.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Adults: 2 × 8.75 = £17.50\nChildren: 3 × 5.40 = £16.20\nTotal: 17.50 + 16.20 = £33.70\nChange: 60 − 33.70 = £26.30\n• 2 × 8.75 = 17.50 (1)\n• 3 × 5.40 = 16.20 (1)\n• 60 − their total (1)\n• £26.30 (1)"
      },
      {
        "q": "Work out 4⅕ ÷ 1¾. Give your answer as a mixed number in its simplest form.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "4⅕ = 21/5 and 1¾ = 7/4\n21/5 ÷ 7/4 = 21/5 × 4/7 = 84/35 = 12/5 = 2⅖\n• Both as improper fractions: 21/5 and 7/4 (1)\n• Multiplies by the reciprocal: 21/5 × 4/7 (1)\n• 2⅖ (1)"
      },
      {
        "q": "A choir has sopranos, altos and tenors in the ratio 5 : 4 : 3.\n(a) What fraction of the choir are altos?\n(b) 3/5 of the sopranos are girls. What fraction of the whole choir are soprano girls?\n(c) The choir has 48 members. How many soprano girls are there?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 4/(5 + 4 + 3) = 4/12 = 1/3\n(b) Sopranos are 5/12 of the choir: 3/5 × 5/12 = 3/12 = 1/4\n(c) 1/4 × 48 = 12\n• 1/3 (1)\n• 3/5 × 5/12 (1)\n• 1/4 (1)\n• 12 (1)"
      }
    ],
    "red": [
      {
        "q": "Three runners go round a circular track. Runner A takes 72 seconds per lap, runner B takes 90 seconds and runner C takes 120 seconds. They start together from the start line at 10:00:00 and run at constant speeds.\n(a) After how many seconds are all three next at the start line together?\n(b) At what time is this?\n(c) How many complete laps has runner A run by then?",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "72 = 2³ × 3², 90 = 2 × 3² × 5, 120 = 2³ × 3 × 5\nLCM = 2³ × 3² × 5 = 360 seconds\n(b) 360 s = 6 minutes, so 10:06:00\n(c) 360 ÷ 72 = 5 laps\n• Prime factorisation of all three or lists of multiples (1)\n• Uses highest powers / common multiple method (1)\n• 360 seconds (1)\n• 10:06:00 (1)\n• 360 ÷ 72 (1)\n• 5 laps (1)"
      },
      {
        "q": "(a) Show that 0.2454545… (45 recurring) = 27/110\n(b) Hence write 2.454545… as a fraction in its simplest form.\n(c) Explain, using the prime factors of 110, why 27/110 is a recurring decimal.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) x = 0.24545…, 1000x = 245.4545…, 10x = 2.4545…\n990x = 243, x = 243/990 = 27/110\n(b) 2.4545… = 10 × 0.24545… = 270/110 = 27/11\n(c) 110 = 2 × 5 × 11. 27/110 is in its simplest form and the denominator has a prime factor (11) other than 2 or 5, so the decimal cannot terminate\n• 1000x and 10x written (1)\n• 990x = 243 (1)\n• 243/990 = 27/110 (1)\n• Multiplies by 10 (1)\n• 27/11 (1)\n• 110 = 2 × 5 × 11 with factor 11 explained (1)"
      }
    ]
  },
  "1.2": {
    "name": "Powers, Roots & Standard Form",
    "green": [
      {
        "q": "Write 0.000047 in standard form, and write 3.9 × 10⁷ as an ordinary number.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Move the decimal point 5 places to the right to get 4.7, so the power is −5.\n3.9 × 10 000 000 = 39 000 000\n• 4.7 × 10⁻⁵ (1)\n• 39 000 000 (1)"
      },
      {
        "q": "Simplify 2⁹ ÷ 2⁴, giving your answer as a power of 2. Then work out its value.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Subtract the indices: 9 − 4 = 5\n2⁵ = 2 × 2 × 2 × 2 × 2 = 32\n• 2⁵ (1)\n• 32 (1)"
      },
      {
        "q": "Work out the value of 3⁻² × 3⁵.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Add the indices: −2 + 5 = 3\n3³ = 27\n• 3³ seen (1)\n• 27 (1)"
      },
      {
        "q": "A semicircle has diameter 14 cm. Work out (a) its area (b) its perimeter. Give both answers in terms of π.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Radius = 14 ÷ 2 = 7 cm\nArea = ½ × π × 7² = 49π/2 = 24.5π cm²\nPerimeter = curved part + diameter = ½ × π × 14 + 14 = 7π + 14 cm\n• Radius 7 used (1)\n• (a) 24.5π cm² (1)\n• (b) 7π + 14 cm (1)"
      }
    ],
    "amber": [
      {
        "q": "(a) Simplify √12 × √15, giving your answer in the form a√b. (b) Rationalise the denominator of 15/√5 and simplify.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) √12 × √15 = √180 = √36 × √5 = 6√5\n(b) 15/√5 × √5/√5 = 15√5/5 = 3√5\n• √180 or 2√3 × √15 seen (1)\n• (a) 6√5 (1)\n• Multiplies by √5/√5 (1)\n• (b) 3√5 (1)"
      },
      {
        "q": "The population of the UK is 6.8 × 10⁷. The population of the world is 8.1 × 10⁹. (a) Work out the UK population as a percentage of the world population. Give your answer to 2 significant figures. (b) Work out the difference between the two populations. Give your answer in standard form.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) (6.8 × 10⁷) ÷ (8.1 × 10⁹) × 100 = 0.8395…%\n(b) 8 100 000 000 − 68 000 000 = 8 032 000 000\n• Divides 6.8 × 10⁷ by 8.1 × 10⁹ (1)\n• × 100 giving 0.839… (1)\n• (a) 0.84% (1)\n• (b) 8.032 × 10⁹ (1)"
      },
      {
        "q": "Use the laws of indices to explain why 2⁻³ = 1/8. Then write down the value of (1/2)⁻³.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "2² ÷ 2⁵ = 2²⁻⁵ = 2⁻³ by the division law.\nBut 2² ÷ 2⁵ = 4 ÷ 32 = 1/8, so 2⁻³ = 1/8.\n(1/2)⁻³ = (2/1)³ = 8\n• Uses the division law, e.g. 2² ÷ 2⁵ = 2⁻³ (1)\n• Shows the same division equals 1/8 (1)\n• (1/2)⁻³ = 8 (1)"
      },
      {
        "q": "(a) Simplify √48 + √27. (b) Rationalise the denominator of 12/√3 and simplify.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) √48 = √16 × √3 = 4√3; √27 = √9 × √3 = 3√3; sum = 7√3\n(b) 12/√3 × √3/√3 = 12√3/3 = 4√3\n• √48 = 4√3 and √27 = 3√3 (1)\n• (a) 7√3 (1)\n• Multiplies by √3/√3 (1)\n• (b) 4√3 (1)"
      }
    ],
    "red": [
      {
        "q": "A rectangle has area 20 cm². Its length is (3 + √5) cm. (a) Show that the width of the rectangle is (15 − 5√5) cm. (b) Work out the perimeter of the rectangle. Give your answer in the form a + b√5 where a and b are integers.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) Width = 20/(3 + √5) = 20(3 − √5)/((3 + √5)(3 − √5)) = 20(3 − √5)/(9 − 5) = 5(3 − √5) = 15 − 5√5\n(b) Length + width = (3 + √5) + (15 − 5√5) = 18 − 4√5\nPerimeter = 2(18 − 4√5) = 36 − 8√5 cm\n• Width = 20 ÷ (3 + √5) (1)\n• Multiplies numerator and denominator by (3 − √5) (1)\n• Denominator 9 − 5 = 4 (1)\n• Width = 15 − 5√5 shown (1)\n• Length + width = 18 − 4√5 (1)\n• Perimeter = 36 − 8√5 cm (1)"
      },
      {
        "q": "At its closest, Mars is about 5.5 × 10⁷ km from the Earth. Radio signals travel at 3 × 10⁵ km per second. (a) How long does a radio signal take to travel from the Earth to Mars? Give your answer in minutes and seconds, to the nearest second. (b) A probe travels the same distance at an average speed of 2.5 × 10⁴ km/h. How many days does the journey take? Give your answer to the nearest day.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) (5.5 × 10⁷) ÷ (3 × 10⁵) = 183.33… seconds = 3 minutes 3 seconds\n(b) (5.5 × 10⁷) ÷ (2.5 × 10⁴) = 2.2 × 10³ = 2200 hours\n2200 ÷ 24 = 91.66… days ≈ 92 days\n• Divides distance by speed (1)\n• 183.3… seconds (1)\n• (a) 3 minutes 3 seconds (1)\n• 2.2 × 10³ hours (1)\n• ÷ 24 (1)\n• (b) 92 days (1)"
      }
    ]
  },
  "1.3": {
    "name": "Set Language & Venn Diagrams",
    "green": [
      {
        "q": "ℰ = {1, 2, 3, …, 10} and A = {multiples of 3}. List the members of (a) A (b) A′.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) A = {3, 6, 9}. (b) A′ is everything in ℰ that is not in A: {1, 2, 4, 5, 7, 8, 10}.\n• {3, 6, 9} (1)\n• {1, 2, 4, 5, 7, 8, 10} (1)"
      },
      {
        "q": "A = {square numbers less than 30} and B = {even numbers}. List the members of A ∩ B.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "The square numbers less than 30 are 1, 4, 9, 16, 25. The even ones are 4 and 16, so A ∩ B = {4, 16}.\n• Lists 1, 4, 9, 16, 25 (1)\n• {4, 16} (1)"
      },
      {
        "q": "C = {months with fewer than 28 days}. Write down what is special about C and the symbol used for it.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Every month has at least 28 days, so C has no members. It is the empty set, written ∅.\n• No members or empty set (1)\n• ∅ (1)"
      },
      {
        "q": "n(A) = 15, n(B) = 11 and n(A ∩ B) = 6. Work out n(A ∪ B).",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Adding 15 and 11 counts the 6 shared members twice, so n(A ∪ B) = 15 + 11 − 6 = 20.\n• 15 + 11 − 6 (1)\n• 20 (1)"
      }
    ],
    "amber": [
      {
        "q": "ℰ = {1, 2, 3, …, 12}, A = {factors of 12} and B = {multiples of 4}.\n(a) List the members of A ∩ B.\n(b) List the members of A ∪ B.\n(c) Is 8 ∈ A′? Give a reason.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "A = {1, 2, 3, 4, 6, 12} and B = {4, 8, 12}. (a) A ∩ B = {4, 12}. (b) A ∪ B = {1, 2, 3, 4, 6, 8, 12}. (c) Yes: 8 is in ℰ but it is not a factor of 12, so it is not in A.\n• Lists A and B correctly (1)\n• {4, 12} (1)\n• {1, 2, 3, 4, 6, 8, 12} (1)\n• Yes, because 8 is not a factor of 12 (1)"
      },
      {
        "q": "80 people were asked which of two apps they use. 47 use app X, 39 use app Y and 11 use neither.\n(a) Work out how many use both.\n(b) One person is picked at random. Work out the probability that they use only app X.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 80 − 11 = 69 people use at least one app. 47 + 39 = 86, so 86 − 69 = 17 use both. (b) Only X = 47 − 17 = 30, so the probability is 30/80 = 3/8.\n• 80 − 11 = 69 (1)\n• 86 − 69 = 17 (1)\n• 47 − 17 = 30 (1)\n• 30/80 or 3/8 (1)"
      },
      {
        "q": "A = {x : x is a prime number less than 20} and B = {x : x is an integer and 10 ≤ x < 18}.\n(a) Find n(A).\n(b) List the members of A ∩ B.",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) A = {2, 3, 5, 7, 11, 13, 17, 19}, so n(A) = 8. (b) The primes from 10 up to 17 are 11, 13 and 17, so A ∩ B = {11, 13, 17}.\n• Lists the primes below 20 (1)\n• n(A) = 8 (1)\n• {11, 13, 17} (1)"
      },
      {
        "q": "In a Venn diagram, x + 6 people are in A only, x are in both A and B, 2x are in B only and 10 are outside. There are 56 people altogether. Work out n(B).",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(x + 6) + x + 2x + 10 = 56, so 4x + 16 = 56 and x = 10. n(B) = x + 2x = 3x = 30.\n• 4x + 16 = 56 (1)\n• x = 10 (1)\n• n(B) = 30 (1)"
      }
    ],
    "red": [
      {
        "q": "120 students were asked which of Art (A), Drama (D) and Music (M) they study. 10 study all three. 25 study Art and Drama. 18 study Art and Music. 22 study Drama and Music. 55 study Art, 60 study Drama and 48 study Music.\n(a) Work out how many study none of the three.\n(b) A student who studies Art is picked at random. Work out the probability that this student studies exactly one other of the subjects.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) Two-subject regions: Art and Drama only 15, Art and Music only 8, Drama and Music only 12. Art only = 55 − 15 − 8 − 10 = 22. Drama only = 60 − 15 − 12 − 10 = 23. Music only = 48 − 8 − 12 − 10 = 18. Total = 22 + 23 + 18 + 15 + 8 + 12 + 10 = 108, so 12 study none. (b) Exactly one other subject with Art = 15 + 8 = 23, so the probability is 23/55.\n• Subtracts 10 from the pairs to get 15, 8 and 12 (1)\n• Art only 22, Drama only 23, Music only 18 (1)\n• Total 108 (1)\n• 12 study none (1)\n• 23/55 (1)"
      },
      {
        "q": "n(ℰ) = 40, n(A) = 3x, n(B) = 2x + 4, n(A ∩ B) = x and n((A ∪ B)′) = 8.\nWork out the value of x and hence n(A ∩ B′).",
        "marks": 4,
        "tier": "red",
        "higher": true,
        "modelAnswer": "n(A ∪ B) = 40 − 8 = 32. n(A ∪ B) = 3x + 2x + 4 − x = 4x + 4. So 4x + 4 = 32 and x = 7. n(A ∩ B′) = n(A) − n(A ∩ B) = 3x − x = 14.\n• n(A ∪ B) = 32 (1)\n• 4x + 4 = 32 (1)\n• x = 7 (1)\n• n(A ∩ B′) = 14 (1)"
      }
    ]
  },
  "1.4": {
    "name": "Percentages, Interest & Depreciation",
    "green": [
      {
        "q": "The number of members of a club falls from 160 to 136. Work out the percentage decrease.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Decrease = 160 − 136 = 24. Percentage decrease = 24 ÷ 160 × 100 = 15%.\n• 24 ÷ 160 (× 100) (1)\n• 15% (1)"
      },
      {
        "q": "£2800 is invested for 4 years at 1.5% per year simple interest. Work out the total value of the investment at the end of the 4 years.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Interest per year = 2800 × 0.015 = £42.\nInterest for 4 years = 42 × 4 = £168.\nTotal value = 2800 + 168 = £2968.\n• 2800 × 0.015 = 42 (1)\n• 42 × 4 = 168 (1)\n• £2968 (1)"
      },
      {
        "q": "A plant's height falls from 250 mm to 195 mm. Work out the percentage decrease.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Decrease = 250 − 195 = 55\n55/250 × 100 = 22%\n• 55/250 × 100 (1)\n• 22% (1)"
      },
      {
        "q": "Which is larger, 3/8 or 0.4? Use percentages to explain your answer.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "3/8 = 37.5% and 0.4 = 40%, so 0.4 is larger.\n• Both converted: 37.5% and 40% (1)\n• 0.4 is larger (1)"
      }
    ],
    "amber": [
      {
        "q": "In a sale, the price of a TV is reduced by 15% to £425.\n(a) Work out the price of the TV before the sale.\n(b) After the sale, the shop increases the sale price by 15%. Show that the TV does not return to its original price.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 85% of the original = 425, so original = 425 ÷ 0.85 = £500.\n(b) 425 × 1.15 = £488.75, which is less than £500, because the 15% increase is of the smaller sale price.\n• (a) 425 ÷ 0.85 (1)\n• (a) £500 (1)\n• (b) 425 × 1.15 (1)\n• (b) £488.75 compared with £500 (1)"
      },
      {
        "q": "Omar has £6000 to invest for 3 years. Bank A pays 3.5% per year compound interest. Bank B pays 3.6% per year simple interest. Which bank gives Omar more money after 3 years? You must show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Bank A: 6000 × 1.035³ = £6652.31 (to the nearest penny).\nBank B: interest = 6000 × 0.036 × 3 = £648, so total = £6648.\nBank A gives more, by about £4.31.\n• 6000 × 1.035³ (1)\n• £6652.31 (1)\n• Bank B total £6648 (1)\n• Bank A gives more, with correct figures (1)"
      },
      {
        "q": "A van costs £20 000. It loses 25% of its value in the first year and 10% of its value in each year after that. Work out the value of the van after 4 years.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "After year 1: 20 000 × 0.75 = £15 000.\nYears 2, 3 and 4: 15 000 × 0.9³ = 15 000 × 0.729 = £10 935.\n• 20 000 × 0.75 = 15 000 (1)\n• × 0.9³ (three further years) (1)\n• £10 935 (1)"
      },
      {
        "q": "£4000 is invested for 4 years. Compare the total value with 3% per year compound interest and with 3% per year simple interest. How much more does compound interest give?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Compound: 4000 × 1.03⁴ = £4502.04 (4502.035…)\nSimple: 4000 + 4 × 120 = £4480\nDifference = 4502.04 − 4480 = £22.04\n• 4000 × 1.03⁴ (1)\n• £4502.04 (1)\n• Simple interest total £4480 (1)\n• £22.04 (1)"
      }
    ],
    "red": [
      {
        "q": "Town X has a population of 60 000 that is increasing by 1.5% each year. Town Y has a population of 72 000 that is decreasing by 2% each year. After how many whole years will the population of Town X first be greater than the population of Town Y? You must show your working.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Town X after n years: 60 000 × 1.015ⁿ. Town Y after n years: 72 000 × 0.98ⁿ.\nn = 5: X = 64 637, Y = 65 082 (Y still larger).\nn = 6: X = 65 607, Y = 63 781 (X now larger).\nSo after 6 years.\n• Multiplier 1.015 for X (1)\n• Multiplier 0.98 for Y (1)\n• Uses 60 000 × 1.015ⁿ and 72 000 × 0.98ⁿ for at least one n (1)\n• Correct values for n = 5: 64 637 and 65 082 (1)\n• Correct values for n = 6: 65 607 and 63 781 (1)\n• 6 years (1)"
      },
      {
        "q": "A loan of £5000 is charged 1% interest per month. At the end of each month £300 is repaid. The balance Bₙ after n months satisfies Bₙ₊₁ = 1.01Bₙ − 300, with B₀ = 5000. (a) Work out the balance after 3 months. (b) Explain why, if only £50 were repaid each month, the loan would never be paid off.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) B₁ = 1.01 × 5000 − 300 = 4750\nB₂ = 1.01 × 4750 − 300 = 4497.50\nB₃ = 1.01 × 4497.50 − 300 = 4242.475 = £4242.48\n(b) With £50 repaid: B₁ = 1.01 × 5000 − 50 = 5000. The interest each month (1% of £5000 = £50) equals the repayment, so the balance stays at £5000 for ever.\n• B₁ = 4750 (1)\n• B₂ = 4497.50 (1)\n• B₃ = £4242.48 (1)\n• Shows 1% of 5000 = 50 (1)\n• B₁ = 5000 again, balance unchanged (1)\n• Concludes the balance never decreases so the loan is never repaid (1)"
      }
    ]
  },
  "1.5": {
    "name": "Ratio & Proportion",
    "green": [
      {
        "q": "Write the ratio 750 g : 2.25 kg in its simplest form.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "2.25 kg = 2250 g, so the ratio is 750 : 2250. Dividing both parts by 750 gives 1 : 3.\n• Converts to the same units, 750 : 2250 (1)\n• 1 : 3 (1)"
      },
      {
        "q": "84 stickers are shared between Ali, Beth and Cara in the ratio 2 : 3 : 7. Work out how many stickers each person gets.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Total parts = 2 + 3 + 7 = 12. One part = 84 ÷ 12 = 7.\nAli 2 × 7 = 14, Beth 3 × 7 = 21, Cara 7 × 7 = 49. Check: 14 + 21 + 49 = 84.\n• 84 ÷ 12 = 7 (1)\n• 14, 21 and 49 (1)"
      },
      {
        "q": "A scale drawing of a sports hall uses a scale of 1 : 200. The hall is 32 m long and 18 m wide. Work out the length and the width of the hall on the drawing in centimetres.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "32 m = 3200 cm and 18 m = 1800 cm.\n3200 ÷ 200 = 16 cm and 1800 ÷ 200 = 9 cm.\n• Converts to centimetres (or divides metres by 200 and converts) (1)\n• Length 16 cm (1)\n• Width 9 cm (1)"
      },
      {
        "q": "72 sweets are shared between Ann, Bea and Cal in the ratio 5 : 3 : 1. How many sweets does each person get?",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Total parts = 5 + 3 + 1 = 9. One part = 72 ÷ 9 = 8.\nAnn 40, Bea 24, Cal 8.\n• 72 ÷ 9 = 8 (1)\n• 40, 24 and 8 (1)"
      }
    ],
    "amber": [
      {
        "q": "Yoghurt is sold in three sizes: 150 g for 65p, 500 g for £1.90 and 1 kg for £3.95. Which size is the best value for money? You must show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Cost per 100 g: 150 g pot 65 ÷ 1.5 = 43.3p; 500 g pot 190 ÷ 5 = 38p; 1 kg pot 395 ÷ 10 = 39.5p.\nThe 500 g pot has the lowest cost per 100 g, so it is the best value.\n• Uses a common unit (e.g. per 100 g or per gram) with consistent units (1)\n• Two correct comparable values, e.g. 43.3p and 38p (1)\n• All three correct: 43.3p, 38p, 39.5p (1)\n• Conclusion: 500 g is best value (1)"
      },
      {
        "q": "12 volunteers can pack all the food hampers for a charity in 5 hours.\n(a) How long would 15 volunteers take, working at the same rate?\n(b) The hampers must be packed in 3 hours. How many more volunteers than 12 are needed?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Total work = 12 × 5 = 60 volunteer-hours.\n(a) 60 ÷ 15 = 4 hours.\n(b) 60 ÷ 3 = 20 volunteers are needed, so 20 − 12 = 8 more.\n• 12 × 5 = 60 volunteer-hours (1)\n• (a) 4 hours (1)\n• (b) 60 ÷ 3 = 20 (1)\n• (b) 8 more volunteers (1)"
      },
      {
        "q": "Orange juice is sold in three sizes: 1 litre for £1.35, 1.5 litres for £1.95 and 2 litres for £2.70. Which size is the best value for money? Show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Cost per litre:\n1 litre: £1.35 per litre\n1.5 litres: 1.95 ÷ 1.5 = £1.30 per litre\n2 litres: 2.70 ÷ 2 = £1.35 per litre\n• Cost per litre of 1.5 litre size = £1.30 (1)\n• Cost per litre of 2 litre size = £1.35 (1)\n• All three values comparable (same unit) (1)\n• 1.5 litres is best value (1)"
      },
      {
        "q": "Show that the ratios 6 : 15 and 10 : 25 are equivalent, and write the first number as a fraction of the second.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "6 : 15 = 2 : 5 (divide by 3) and 10 : 25 = 2 : 5 (divide by 5).\nBoth simplify to 2 : 5, so they are in proportion. The first is 2/5 of the second.\n• 6 : 15 simplified to 2 : 5 (1)\n• 10 : 25 simplified to 2 : 5 with conclusion they are equivalent (1)\n• 2/5 (1)"
      }
    ],
    "red": [
      {
        "q": "Jen and Kai share some money in the ratio 2 : 3. Kai then gives Jen £18. The ratio of Jen's money to Kai's money is now 7 : 8.\n(a) Work out how much money they shared.\n(b) What fraction of the total does Jen have at the end?",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Let Jen have 2x and Kai 3x.\nAfter the gift: (2x + 18) : (3x − 18) = 7 : 8, so 8(2x + 18) = 7(3x − 18).\n16x + 144 = 21x − 126, so 5x = 270 and x = 54.\nTotal = 5x = £270 (Jen £108, Kai £162; after the gift £126 : £144 = 7 : 8).\n(b) Jen has 126 out of 270 = 7/15.\n• Shares written as 2x and 3x (1)\n• (2x + 18) : (3x − 18) = 7 : 8 (1)\n• 8(2x + 18) = 7(3x − 18) (1)\n• x = 54 (1)\n• (a) £270 (1)\n• (b) 7/15 (1)"
      },
      {
        "q": "Amy and Ben share some money in the ratio 3 : 5. Ben then gives Amy £30. They now have equal amounts. How much money did they share?",
        "marks": 5,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Let Amy have 3k and Ben 5k.\nAfter the gift: 3k + 30 = 5k − 30\n60 = 2k, so k = 30\nTotal = 8k = £240 (Amy £90, Ben £150; after the gift both have £120)\n• Uses 3k and 5k (or equivalent) (1)\n• Forms 3k + 30 = 5k − 30 (1)\n• Solves to k = 30 (1)\n• Total = 8 × 30 (1)\n• £240 (1)"
      }
    ]
  },
  "1.6": {
    "name": "Accuracy, Bounds & Units",
    "green": [
      {
        "q": "Round 48.0573 to (a) 2 decimal places (b) 1 significant figure.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) The third decimal digit is 7, so round the 5 up.\n(b) The first significant figure is 4 and the next digit is 8, so round up to 50.\n• (a) 48.06 (1)\n• (b) 50 (1)"
      },
      {
        "q": "(a) Write 2.75 hours in hours and minutes. (b) Write 1 hour 48 minutes in hours, as a decimal.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) 0.75 × 60 = 45 minutes, so 2 hours 45 minutes.\n(b) 48 ÷ 60 = 0.8, so 1.8 hours.\n• (a) 2 hours 45 minutes (1)\n• (b) 1.8 hours (1)"
      },
      {
        "q": "By rounding each number to 1 significant figure, work out an estimate for (61.4 + 18.9) ÷ (0.487 × 4.2)",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "61.4 ≈ 60, 18.9 ≈ 20, 0.487 ≈ 0.5, 4.2 ≈ 4\nNumerator 60 + 20 = 80; denominator 0.5 × 4 = 2\n80 ÷ 2 = 40\n• Each number rounded correctly to 1 s.f. (1)\n• 80 and 2 (1)\n• Estimate = 40 (1)"
      },
      {
        "q": "Round (a) 0.0058362 to 2 significant figures (b) 3.14159 to 3 decimal places.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) First significant figure is 5, second is 8, next digit 3 → round down.\n(b) Third decimal digit is 1, next digit 5 → round up.\n• (a) 0.0058 (1)\n• (b) 3.142 (1)"
      }
    ],
    "amber": [
      {
        "q": "A runner completes a 5 km race in 22 minutes 30 seconds. Work out her average speed (a) in km/h (b) in m/s, giving your answer to 3 significant figures.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "22 min 30 s = 22.5 minutes = 0.375 hours\n(a) 5 ÷ 0.375 = 13.33… km/h\n(b) 22.5 minutes = 1350 seconds; 5000 ÷ 1350 = 3.7037… m/s\n• Time as 0.375 hours (1)\n• (a) 13.3 km/h (13.33…) (1)\n• Uses 5000 m and 1350 s (1)\n• (b) 3.70 m/s (1)"
      },
      {
        "q": "x = 14.2 and y = 0.6, both correct to 1 decimal place. Work out (a) the upper bound of x ÷ y (b) the lower bound of x ÷ y. Give your answers to 3 significant figures.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Bounds: 14.15 ≤ x < 14.25 and 0.55 ≤ y < 0.65\nUpper bound of x ÷ y = UB(x) ÷ LB(y) = 14.25 ÷ 0.55 = 25.909…\nLower bound of x ÷ y = LB(x) ÷ UB(y) = 14.15 ÷ 0.65 = 21.769…\n• Bounds of x and y all correct (1)\n• Uses UB(x) ÷ LB(y) for the upper bound (1)\n• (a) 25.9 (1)\n• (b) 21.8 (1)"
      },
      {
        "q": "A rectangle has area 96 cm², correct to the nearest cm². Its length is 12.0 cm, correct to 1 decimal place. Work out the upper bound of the width of the rectangle. Give your answer to 3 significant figures.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Width = area ÷ length, so use the largest area and the smallest length.\nUB(area) = 96.5, LB(length) = 11.95\n96.5 ÷ 11.95 = 8.0753… cm\n• Upper bound of area 96.5 (1)\n• Lower bound of length 11.95 (1)\n• 96.5 ÷ 11.95 (1)\n• 8.08 cm (1)"
      },
      {
        "q": "A water tank is a cuboid measuring 80 cm by 50 cm by 40 cm. It is full of water. The tank is emptied at a rate of 2.5 litres per minute. How long does it take to empty the tank?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Volume = 80 × 50 × 40 = 160 000 cm³\n1 litre = 1000 cm³, so 160 000 cm³ = 160 litres\nTime = 160 ÷ 2.5 = 64 minutes\n• Volume 160 000 cm³ (1)\n• Converts to 160 litres (1)\n• 160 ÷ 2.5 (1)\n• 64 minutes (1)"
      }
    ],
    "red": [
      {
        "q": "A cuboid tank has a rectangular base 2.4 m by 1.5 m, both correct to the nearest 0.1 m. It contains 4.32 m³ of water, correct to 2 decimal places. Work out the upper and lower bounds of the depth of the water. Use them to give the depth to a suitable degree of accuracy, and explain your answer.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Depth = volume ÷ base area\nBase: 2.35 ≤ length < 2.45, 1.45 ≤ width < 1.55; volume: 4.315 ≤ V < 4.325\nUpper bound of depth = 4.325 ÷ (2.35 × 1.45) = 4.325 ÷ 3.4075 = 1.269… m\nLower bound of depth = 4.315 ÷ (2.45 × 1.55) = 4.315 ÷ 3.7975 = 1.136… m\nTo 2 s.f. these are 1.3 and 1.1 (different); to 1 s.f. both are 1.\n• Bounds of length and width (2.35, 2.45, 1.45, 1.55) (1)\n• Bounds of volume 4.315 and 4.325 (1)\n• Upper bound uses UB(V) ÷ (LB × LB) (1)\n• Upper bound 1.269… and lower bound 1.136… (1)\n• Depth = 1 m (1)\n• Reason: both bounds round to 1 to 1 s.f. but not to the same value to 2 s.f. (1)"
      },
      {
        "q": "A garden pond is a cuboid 3.2 m long, 1.5 m wide and 60 cm deep. It is filled with a hose at 8 litres per minute, starting at 9:15 am. (a) At what time will the pond be full? (b) Water costs £2.15 per m³. Work out the cost of the water needed to fill the pond.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "60 cm = 0.6 m\nVolume = 3.2 × 1.5 × 0.6 = 2.88 m³ = 2880 litres\nTime = 2880 ÷ 8 = 360 minutes = 6 hours, so full at 3:15 pm\nCost = 2.88 × £2.15 = £6.192 ≈ £6.19\n• Converts 60 cm to 0.6 m (1)\n• Volume 2.88 m³ (1)\n• 2880 litres (1)\n• 360 minutes (6 hours) (1)\n• (a) 3:15 pm (1)\n• (b) £6.19 (1)"
      }
    ]
  },
  "2.1": {
    "name": "Algebraic Manipulation",
    "green": [
      {
        "q": "Simplify 9p − 4q + 2p + 7q − q.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "p terms: 9p + 2p = 11p. q terms: −4q + 7q − q = 2q.\n• Collects one type of term correctly, e.g. 11p or 2q (1)\n• 11p + 2q (1)"
      },
      {
        "q": "Expand and simplify 3(2x − 5) − 2(x − 4).",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "3(2x − 5) = 6x − 15 and −2(x − 4) = −2x + 8 (minus × minus gives plus).\n6x − 15 − 2x + 8 = 4x − 7\n• Both brackets expanded correctly: 6x − 15 − 2x + 8 (1)\n• 4x − 7 (1)"
      },
      {
        "q": "Factorise x² − 5x − 24.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Need two numbers with product −24 and sum −5: −8 and +3.\nx² − 5x − 24 = (x − 8)(x + 3). Check: −8x + 3x = −5x.\n• Identifies −8 and 3, or (x ± 8)(x ± 3) (1)\n• (x − 8)(x + 3) (1)"
      },
      {
        "q": "Simplify 7a + 4b − 3a + 2b − b.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "7a − 3a = 4a; 4b + 2b − b = 5b\n• Collects either the a terms or the b terms correctly (1)\n• 4a + 5b (1)"
      }
    ],
    "amber": [
      {
        "q": "Expand and simplify (2x + 3)² − (x − 5)(x + 5).",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(2x + 3)² = (2x + 3)(2x + 3) = 4x² + 6x + 6x + 9 = 4x² + 12x + 9\n(x − 5)(x + 5) = x² − 25 (difference of two squares)\n4x² + 12x + 9 − (x² − 25) = 4x² + 12x + 9 − x² + 25 = 3x² + 12x + 34\n• (2x + 3)² = 4x² + 12x + 9 (1)\n• (x − 5)(x + 5) = x² − 25 (1)\n• Subtracts with correct sign changes: − x² + 25 (1)\n• 3x² + 12x + 34 (1)"
      },
      {
        "q": "Expand and simplify (4 + √3)(2 − √3).\nGive your answer in the form a + b√3, where a and b are integers.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "4 × 2 = 8, 4 × (−√3) = −4√3, √3 × 2 = 2√3, √3 × (−√3) = −3\n8 − 4√3 + 2√3 − 3 = 5 − 2√3\n• Four terms with at least three correct (1)\n• Uses √3 × √3 = 3 correctly (1)\n• 5 − 2√3 (a = 5, b = −2) (1)"
      },
      {
        "q": "Simplify fully (3x²y⁵)³ ÷ 9x⁴y⁷.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(3x²y⁵)³ = 3³ × x⁶ × y¹⁵ = 27x⁶y¹⁵\n27x⁶y¹⁵ ÷ 9x⁴y⁷ = 3x⁶⁻⁴y¹⁵⁻⁷ = 3x²y⁸\n• 27x⁶y¹⁵ (1)\n• Correct division for at least two parts, e.g. 3, x², y⁸ (1)\n• 3x²y⁸ (1)"
      },
      {
        "q": "Simplify fully (2x³y²)⁴ ÷ 4x⁵y³.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(2x³y²)⁴ = 16x¹²y⁸\n16x¹²y⁸ ÷ 4x⁵y³ = 4x⁷y⁵\n• 16x¹²y⁸ (1)\n• Divides coefficients and subtracts indices (1)\n• 4x⁷y⁵ (1)"
      }
    ],
    "red": [
      {
        "q": "Simplify fully (x² − x − 12)/(x² − 16) ÷ (2x + 6)/(x² + 4x).",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Factorise everything:\nx² − x − 12 = (x − 4)(x + 3); x² − 16 = (x + 4)(x − 4); 2x + 6 = 2(x + 3); x² + 4x = x(x + 4)\nTurn the division into multiplication by the reciprocal:\n(x − 4)(x + 3)/((x + 4)(x − 4)) × x(x + 4)/(2(x + 3))\nCancel (x − 4), (x + 3) and (x + 4): answer x/2\n• Factorises x² − x − 12 = (x − 4)(x + 3) (1)\n• Factorises x² − 16 = (x + 4)(x − 4) (1)\n• Factorises 2(x + 3) and x(x + 4) (1)\n• Inverts the second fraction and multiplies (1)\n• x/2 (1)"
      },
      {
        "q": "A rectangular garden measures (3x + 2) m by (x + 4) m.\nA square patio with sides of length (x + 1) m is laid in the garden. The rest of the garden is grass.\n(a) Show that the area of grass, in m², is 2x² + 12x + 7.\n(b) Work out the area of grass when x = 2.5.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) Garden: (3x + 2)(x + 4) = 3x² + 12x + 2x + 8 = 3x² + 14x + 8\nPatio: (x + 1)² = x² + 2x + 1\nGrass: 3x² + 14x + 8 − (x² + 2x + 1) = 2x² + 12x + 7\n(b) 2(2.5)² + 12(2.5) + 7 = 12.5 + 30 + 7 = 49.5 m²\n(Check: 9.5 × 6.5 − 3.5² = 61.75 − 12.25 = 49.5)\n• (a) Garden area expanded: 3x² + 14x + 8 (1)\n• (a) Patio area expanded: x² + 2x + 1 (1)\n• (a) Subtracts, using a bracket for the patio area (1)\n• (a) Reaches 2x² + 12x + 7 with no errors (1)\n• (b) Substitutes x = 2.5 correctly (1)\n• (b) 49.5 m² (1)"
      }
    ]
  },
  "2.2": {
    "name": "Formulae & Proof",
    "green": [
      {
        "q": "Make y the subject of 5x − 2y = 9.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "5x − 2y = 9\n5x − 9 = 2y (add 2y to both sides and subtract 9)\ny = (5x − 9)/2\n• Correct first step, e.g. 5x − 9 = 2y or −2y = 9 − 5x (1)\n• y = (5x − 9)/2 or equivalent (1)"
      },
      {
        "q": "The formula F = 1.8C + 32 converts a temperature in degrees Celsius, C, to degrees Fahrenheit, F.\nConvert −15 °C to degrees Fahrenheit.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "F = 1.8 × (−15) + 32 = −27 + 32 = 5\n• Substitutes correctly: 1.8 × (−15) + 32 (1)\n• 5 °F (1)"
      },
      {
        "q": "Make x the subject of 3x + 2y = 12.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "3x = 12 − 2y\nx = (12 − 2y)/3\n• Subtracts 2y from both sides: 3x = 12 − 2y (1)\n• x = (12 − 2y)/3 (1)"
      },
      {
        "q": "Use the formula C = 5(F − 32)/9 to convert 77 °F to degrees Celsius.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "C = 5(77 − 32)/9 = 5 × 45/9 = 225/9 = 25\n• Correct substitution 5(77 − 32)/9 (1)\n• 25 °C (1)"
      }
    ],
    "amber": [
      {
        "q": "The time period, T seconds, of a pendulum of length l metres is given by T = 2π√(l/g), where g is a constant.\nMake l the subject of the formula.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Divide by 2π: T/(2π) = √(l/g)\nSquare both sides: T²/(4π²) = l/g\nMultiply by g: l = gT²/(4π²)\n• Divides by 2π correctly (1)\n• Squares both sides correctly, including squaring 2π to give 4π² (1)\n• l = gT²/(4π²) (1)"
      },
      {
        "q": "Prove that the product of any two consecutive even numbers is always a multiple of 8.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Let the consecutive even numbers be 2n and 2n + 2, where n is an integer.\n2n(2n + 2) = 4n² + 4n = 4n(n + 1)\nOne of n and n + 1 must be even, so n(n + 1) is even, i.e. n(n + 1) = 2k for some integer k.\nSo the product = 4 × 2k = 8k, which is a multiple of 8.\n• Uses 2n and 2n + 2 (or equivalent) (1)\n• Product = 4n² + 4n or 4n(n + 1) (1)\n• States that n(n + 1) is even because one of two consecutive integers is even (1)\n• Concludes the product is 8 × an integer, so a multiple of 8 (1)"
      },
      {
        "q": "The volume of a sphere is V = (4/3)πr³. Make r the subject of the formula.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "3V = 4πr³\nr³ = 3V/(4π)\nr = ∛(3V/(4π))\n• Multiplies by 3: 3V = 4πr³ (1)\n• r³ = 3V/(4π) (1)\n• r = ∛(3V/(4π)) (1)"
      },
      {
        "q": "Prove that the product of any two odd numbers is always odd.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Let the odd numbers be 2m + 1 and 2n + 1, where m and n are integers.\n(2m + 1)(2n + 1) = 4mn + 2m + 2n + 1 = 2(2mn + m + n) + 1\n2(2mn + m + n) is even, so adding 1 gives an odd number.\n• Uses 2m + 1 and 2n + 1 with different letters (1)\n• Expands correctly to 4mn + 2m + 2n + 1 (1)\n• Writes as 2(2mn + m + n) + 1 (1)\n• Concluding statement: even + 1 is odd, so the product is always odd (1)"
      }
    ],
    "red": [
      {
        "q": "The total surface area, A cm², of a closed cylinder with radius r cm and height h cm is given by\nA = 2πr² + 2πrh\n(a) Work out A when r = 3 and h = 10. Give your answer correct to 3 significant figures.\n(b) Make h the subject of the formula.\n(c) A closed cylinder has radius 5 cm and total surface area 500 cm². Work out its height. Give your answer correct to 3 significant figures.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) A = 2π × 9 + 2π × 3 × 10 = 18π + 60π = 78π = 245.04… ≈ 245 cm²\n(b) A − 2πr² = 2πrh, so h = (A − 2πr²)/(2πr)\n(c) h = (500 − 2π × 25)/(2π × 5) = (500 − 157.08…)/31.415… = 10.915… ≈ 10.9 cm\n• (a) Correct substitution, e.g. 2π × 3² + 2π × 3 × 10 (1)\n• (a) 245 (1)\n• (b) A − 2πr² = 2πrh (1)\n• (b) h = (A − 2πr²)/(2πr) or equivalent (1)\n• (c) Correct substitution into their rearranged formula or into the original formula (1)\n• (c) 10.9 (1)"
      },
      {
        "q": "A taxi company uses the formula C = 2.5 + 1.8m to work out the cost, £C, of a journey of m miles.\n(a) Work out the cost of a 12-mile journey.\n(b) Make m the subject of the formula.\n(c) Sam has £30. What is the greatest whole number of miles he can travel?",
        "marks": 5,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) C = 2.5 + 1.8 × 12 = 2.5 + 21.6 = £24.10\n(b) C − 2.5 = 1.8m → m = (C − 2.5)/1.8\n(c) m = (30 − 2.5)/1.8 = 27.5/1.8 = 15.27…, so 15 miles\n• (a) £24.10 (1)\n• (b) C − 2.5 = 1.8m (1)\n• (b) m = (C − 2.5)/1.8 (1)\n• (c) Substitutes 30 to get 15.27… (1)\n• (c) 15 miles (rounds down, as 16 miles would cost £31.30) (1)"
      }
    ]
  },
  "2.3": {
    "name": "Linear & Simultaneous Equations, Inequalities",
    "green": [
      {
        "q": "Solve 5(x + 3) = 2x + 27.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Expand: 5x + 15 = 2x + 27. Subtract 2x and 15 from both sides: 3x = 12, so x = 4.\n• Expands and collects terms correctly to get 3x = 12 (1)\n• x = 4 (1)"
      },
      {
        "q": "Solve 2x − 9 < 5. Hence write down the largest integer that satisfies the inequality.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Add 9: 2x < 14, so x < 7. The largest integer less than 7 is 6 (7 itself is not included because the inequality is strict).\n• x < 7 (1)\n• 6 (1)"
      },
      {
        "q": "Solve 8x − 5 = 3x + 20.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "8x − 3x = 20 + 5, so 5x = 25 and x = 5.\n• Collects x terms and numbers correctly: 5x = 25 (1)\n• x = 5 (1)"
      },
      {
        "q": "Solve 4 − x ≥ 2x − 11 and describe how you would show the solution on a number line.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "4 + 11 ≥ 2x + x gives 15 ≥ 3x, so x ≤ 5. On a number line: a closed (filled) circle at 5 with an arrow pointing left.\n• 15 ≥ 3x or equivalent (1)\n• x ≤ 5 with closed circle at 5 and arrow to the left (1)"
      }
    ],
    "amber": [
      {
        "q": "Solve the simultaneous equations\n3x + 4y = 5\n2x − 3y = 9",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Multiply the first equation by 3: 9x + 12y = 15. Multiply the second by 4: 8x − 12y = 36. Add: 17x = 51, so x = 3. Substitute into the first: 9 + 4y = 5, 4y = −4, y = −1. Check: 2(3) − 3(−1) = 6 + 3 = 9 ✓\n• Scales equations to make the coefficients of y (or x) equal (1)\n• Adds/subtracts correctly to get 17x = 51 (1)\n• x = 3 (1)\n• y = −1 (1)"
      },
      {
        "q": "The sum of three consecutive odd numbers is 87. Use algebra to find the largest of the three numbers.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Let the smallest number be n. The numbers are n, n + 2 and n + 4. n + (n + 2) + (n + 4) = 87, so 3n + 6 = 87, 3n = 81, n = 27. The numbers are 27, 29 and 31, so the largest is 31.\n• Expressions n, n + 2, n + 4 (1)\n• Equation 3n + 6 = 87 (1)\n• n = 27 (1)\n• Largest number = 31 (1)"
      },
      {
        "q": "Solve (x + 5)/2 − (2x − 1)/3 = 2.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Multiply every term by 6: 3(x + 5) − 2(2x − 1) = 12. Expand: 3x + 15 − 4x + 2 = 12 (note −2 × −1 = +2). Simplify: −x + 17 = 12, so x = 5. Check: 10/2 − 9/3 = 5 − 3 = 2 ✓\n• Multiplies every term by 6 (or a common multiple) (1)\n• Expands correctly, including the sign: 3x + 15 − 4x + 2 (1)\n• −x + 17 = 12 (1)\n• x = 5 (1)"
      },
      {
        "q": "Solve the simultaneous equations 5x + 2y = 20 and 3x − 4y = 25. Show all your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Multiply the first equation by 2: 10x + 4y = 40. Add to 3x − 4y = 25: 13x = 65, so x = 5. Substitute: 25 + 2y = 20, 2y = −5, y = −2.5. Check: 3(5) − 4(−2.5) = 15 + 10 = 25 ✓\n• Correct scaling to match coefficients of y (1)\n• Eliminates to get 13x = 65 (1)\n• x = 5 (1)\n• y = −2.5 (1)"
      }
    ],
    "red": [
      {
        "q": "A shop sells two sizes of candle. 4 small and 3 large candles cost £23.50. 2 small and 5 large candles cost £27.50.\n(a) Work out the cost of each size.\n(b) Lena has £20 and wants 3 small candles and as many large ones as she can buy. Write an inequality and solve it.",
        "marks": 5,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) 4s + 3l = 23.5 and 2s + 5l = 27.5. Doubling the second gives 4s + 10l = 55, so 7l = 31.5 and l = 4.5. Then 4s = 10 and s = 2.5. Small £2.50, large £4.50. (b) 3 × 2.5 + 4.5n ≤ 20, so 4.5n ≤ 12.5 and n ≤ 2.77… She can buy 2 large candles.\n• Two correct equations (1)\n• Eliminates one letter (1)\n• £2.50 and £4.50 (1)\n• 7.5 + 4.5n ≤ 20 (1)\n• n ≤ 2.77…, so 2 large candles (1)"
      },
      {
        "q": "At a cinema, adult tickets cost £x each and child tickets cost £y each.\nThe Jones family buys 2 adult tickets and 3 child tickets for £43.50.\nThe Khan family buys 3 adult tickets and 1 child ticket for £39.\nMr Patel has £50. He wants to buy 2 adult tickets and 4 child tickets.\nDoes he have enough money? You must show your working.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Equations: 2x + 3y = 43.50 and 3x + y = 39. Multiply the second by 3: 9x + 3y = 117. Subtract the first: 7x = 73.50, so x = 10.50. Then y = 39 − 3(10.50) = 39 − 31.50 = 7.50. Cost for Mr Patel: 2(10.50) + 4(7.50) = 21 + 30 = £51. £51 > £50, so he does not have enough money (he is £1 short).\n• Forms both equations 2x + 3y = 43.50 and 3x + y = 39 (1)\n• Correct method to eliminate one variable (1)\n• x = 10.50 (1)\n• y = 7.50 (1)\n• Cost = 2 × 10.50 + 4 × 7.50 = £51 (1)\n• Conclusion: No, £51 is more than £50 (1)"
      }
    ]
  },
  "2.4": {
    "name": "Quadratic Equations & Inequalities",
    "green": [
      {
        "q": "Solve x² + 5x + 2 = 0. Give your answers correct to 3 significant figures.",
        "marks": 3,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Use the quadratic formula with a = 1, b = 5, c = 2: x = (−5 ± √(25 − 8))/2 = (−5 ± √17)/2. So x = −0.438 or x = −4.56.\n• Substitutes into the formula (1)\n• √17 or 4.12… (1)\n• −0.438 and −4.56 (1)"
      },
      {
        "q": "Solve x² − x − 20 = 0.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Two numbers with product −20 and sum −1 are −5 and 4. So (x − 5)(x + 4) = 0, giving x = 5 or x = −4.\n• (x − 5)(x + 4) = 0 (1)\n• x = 5 and x = −4 (1)"
      },
      {
        "q": "Solve x² + 10x + 7 = 0 by completing the square. Give your answers in the form a ± b√2.",
        "marks": 3,
        "tier": "green",
        "higher": true,
        "modelAnswer": "x² + 10x + 7 = (x + 5)² − 25 + 7 = (x + 5)² − 18. So (x + 5)² = 18, x + 5 = ±√18 = ±3√2, giving x = −5 ± 3√2.\n• (x + 5)² − 18 = 0 (1)\n• x + 5 = ±√18 (1)\n• x = −5 ± 3√2 (1)"
      },
      {
        "q": "Solve x² + 7x + 12 = 0.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Find two numbers with product 12 and sum 7: 3 and 4. So (x + 3)(x + 4) = 0, giving x = −3 or x = −4.\n• (x + 3)(x + 4) = 0 (1)\n• x = −3 (1)\n• x = −4 (1)"
      }
    ],
    "amber": [
      {
        "q": "Solve x² − 3x − 10 ≤ 0. Give your answer using set notation.",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Critical values: (x − 5)(x + 2) = 0, so x = 5 or x = −2. The graph y = x² − 3x − 10 is a ∪-shaped curve, below or on the x-axis between the roots, so −2 ≤ x ≤ 5. In set notation: {x : −2 ≤ x ≤ 5}.\n• Critical values −2 and 5 (1)\n• −2 ≤ x ≤ 5 (correct region, inclusive) (1)\n• {x : −2 ≤ x ≤ 5} (1)"
      },
      {
        "q": "Use the quadratic formula to solve 3x² + 2x − 7 = 0. Give your answers correct to 2 decimal places.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "a = 3, b = 2, c = −7. x = (−2 ± √(2² − 4 × 3 × (−7))) / (2 × 3) = (−2 ± √88) / 6. √88 = 9.3808…, so x = 7.3808…/6 = 1.23 or x = −11.3808…/6 = −1.90.\n• Correct substitution into the formula (1)\n• Discriminant = 88 (1)\n• x = 1.23 (1)\n• x = −1.90 (1)"
      },
      {
        "q": "Solve the inequality 2x² − 7x − 15 > 0. Give your answer using set notation.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Factorise: (2x + 3)(x − 5) > 0. Critical values x = −3/2 and x = 5. The graph y = (2x + 3)(x − 5) is a ∪-shaped parabola, which is above the x-axis outside the roots, so x < −3/2 or x > 5. In set notation: {x : x < −3/2} ∪ {x : x > 5}.\n• Factorises to (2x + 3)(x − 5) (1)\n• Critical values −3/2 and 5 (1)\n• x < −3/2 or x > 5 (1)\n• Correct set notation {x : x < −3/2} ∪ {x : x > 5} (1)"
      },
      {
        "q": "Solve x² − 5x + 6 = 0 using two different methods. State both solutions and show all working.",
        "marks": 6,
        "tier": "amber",
        "modelAnswer": "Method 1 — Factorising:\n• (x − 2)(x − 3) = 0 (2)\n• x = 2 or x = 3 (1)\nMethod 2 — Quadratic formula:\n• a=1, b=−5, c=6\n• x = (5 ± √(25−24))/2 = (5 ± 1)/2 (2)\n• x = 3 or x = 2 (1)"
      }
    ],
    "red": [
      {
        "q": "The diagonal of a rectangle is 13 cm. The length is 7 cm more than the width, w cm.\n(a) Show that w² + 7w − 60 = 0.\n(b) Find the area of the rectangle.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) By Pythagoras, w² + (w + 7)² = 169. Expanding, 2w² + 14w + 49 = 169, so 2w² + 14w − 120 = 0 and w² + 7w − 60 = 0. (b) (w + 12)(w − 5) = 0, so w = 5 because a width is positive. The length is 12 cm and the area is 5 × 12 = 60 cm².\n• w² + (w + 7)² = 13² (1)\n• Simplifies to w² + 7w − 60 = 0 (1)\n• (w + 12)(w − 5) = 0 (1)\n• w = 5, rejecting −12 (1)\n• 60 cm² (1)"
      },
      {
        "q": "A stone is thrown upwards. Its height, h metres, after t seconds is h = 2 + 11t − 5t².\n(a) Find the time when it reaches the ground, correct to 2 decimal places.\n(b) Find the set of values of t for which it is more than 4 metres high.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) 5t² − 11t − 2 = 0, so t = (11 ± √(121 + 40))/10 = (11 ± 12.689)/10. The positive answer is 2.37 seconds. (b) 2 + 11t − 5t² > 4 gives 5t² − 11t + 2 < 0, so (5t − 1)(t − 2) < 0 and 0.2 < t < 2.\n• Uses the formula on 5t² − 11t − 2 = 0 (1)\n• 2.37 only (1)\n• 5t² − 11t + 2 < 0 (1)\n• Critical values 0.2 and 2 (1)\n• 0.2 < t < 2 (1)"
      }
    ]
  },
  "2.5": {
    "name": "Direct & Inverse Proportion Equations",
    "green": [
      {
        "q": "y is directly proportional to x³. y = 32 when x = 2. Find a formula for y in terms of x.",
        "marks": 3,
        "tier": "green",
        "higher": true,
        "modelAnswer": "y = kx³, so 32 = 8k and k = 4. The formula is y = 4x³.\n• y = kx³ (1)\n• 32 = k × 8 (1)\n• y = 4x³ (1)"
      },
      {
        "q": "y is directly proportional to the square root of x. Write an equation connecting y and x, and state what happens to y when x is multiplied by 9.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "y = k√x. If x is multiplied by 9, √x is multiplied by √9 = 3, so y is multiplied by 3.\n• y = k√x (1)\n• y is multiplied by 3 (1)"
      },
      {
        "q": "y is inversely proportional to x². Write an equation connecting y and x, and describe what happens to y when x is doubled.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "y = k/x². If x is doubled, y = k/(2x)² = k/(4x²), so y is divided by 4.\n• y = k/x² (1)\n• y is divided by 4 (becomes a quarter of its value) (1)"
      },
      {
        "q": "y is directly proportional to x. When x = 4, y = 20. Find y when x = 7.",
        "marks": 2,
        "tier": "green",
        "modelAnswer": "• k = y/x = 20/4 = 5 (1)\n• y = 5 × 7 = 35 (1)"
      }
    ],
    "amber": [
      {
        "q": "The mass, m grams, of a ball is directly proportional to the cube of its radius, r cm. A ball of radius 2 cm has mass 60 g.\n(a) Find a formula for m in terms of r.\n(b) Find the radius of a ball of mass 1620 g.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) m = kr³, 60 = 8k, k = 7.5, so m = 7.5r³. (b) r³ = 1620 ÷ 7.5 = 216, so r = 6 cm.\n• m = kr³ (1)\n• m = 7.5r³ (1)\n• r³ = 216 (1)\n• 6 cm (1)"
      },
      {
        "q": "y is directly proportional to the square root of x. When x = 16, y = 10. (a) Find y when x = 49. (b) Find x when y = 30.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "y = k√x, so 10 = k × 4 and k = 2.5. Formula: y = 2.5√x.\n(a) y = 2.5 × 7 = 17.5\n(b) 30 = 2.5√x so √x = 12 and x = 144.\n• y = k√x with 10 = 4k (1)\n• k = 2.5 (1)\n• (a) y = 17.5 (1)\n• (b) x = 144 (1)"
      },
      {
        "q": "y is inversely proportional to x². When x = 3, y = 4. Find y when x = 6. Show your working.",
        "marks": 4,
        "tier": "amber",
        "modelAnswer": "• y = k/x² (1)\n• 4 = k/9 → k = 36 (1)\n• y = 36/6² = 36/36 = 1 (1)\n• Answer: y = 1 (1)"
      },
      {
        "q": "Explain the difference between direct and inverse proportion. Give a real-life example of each.",
        "marks": 3,
        "tier": "amber",
        "modelAnswer": "• Direct proportion: as one quantity increases, the other increases proportionally (y = kx) — e.g. cost increases as you buy more items (1)\n• Inverse proportion: as one quantity increases, the other decreases (y = k/x) — e.g. more workers means less time to complete a job (1)\n• Both examples clearly linked to definition (1)"
      }
    ],
    "red": [
      {
        "q": "The time, T seconds, for one swing of a pendulum is directly proportional to the square root of its length, L metres. When L = 1.44, T = 2.4.\n(a) Find a formula for T in terms of L.\n(b) Work out T when L = 2.25.\n(c) Work out L when T = 5.\n(d) Describe what happens to T when L is multiplied by 4.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) T = k√L, so 2.4 = k × 1.2 and k = 2. T = 2√L.\n(b) T = 2 × √2.25 = 2 × 1.5 = 3 seconds.\n(c) 5 = 2√L, so √L = 2.5 and L = 6.25 m.\n(d) √4 = 2, so T is multiplied by 2 (doubled).\n• T = k√L with substitution 2.4 = k × 1.2 (1)\n• T = 2√L (1)\n• (b) T = 3 (1)\n• (c) √L = 2.5 (1)\n• (c) L = 6.25 (1)\n• (d) T is doubled (1)"
      },
      {
        "q": "The cost of a diamond ring is proportional to the square of the mass of the diamond. A ring with a 2-carat diamond costs £3200. A ring with a 3-carat diamond costs £7200. A student claims the cost is directly proportional to the mass. Evaluate this claim fully.",
        "marks": 5,
        "tier": "red",
        "modelAnswer": "Test C ∝ m²:\n• k = C/m² = 3200/4 = 800 (1)\n• Check: 800 × 9 = 7200 ✓ (1)\n• Consistent with C = 800m²\nTest C ∝ m (direct proportion):\n• k = 3200/2 = 1600 (1)\n• Check: 1600 × 3 = 4800 ≠ 7200 ✗ (1)\n• Conclusion: the claim is INCORRECT — cost is proportional to m², not m (1)"
      }
    ]
  },
  "3.1": {
    "name": "Sequences & Arithmetic Series",
    "green": [
      {
        "q": "Find the 15th term of the arithmetic sequence with first term 8 and common difference 3.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "a + (n − 1)d = 8 + 14 × 3 = 50.\n• 8 + 14 × 3 (1)\n• 50 (1)"
      },
      {
        "q": "Find an expression, in terms of n, for the nth term of the sequence 11, 17, 23, 29, …",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "The common difference is 6, so compare with 6n: 6, 12, 18, 24. Each term is 5 more, so the nth term is 6n + 5. Check: n = 1 gives 11 ✓\n• 6n seen (1)\n• 6n + 5 (1)"
      },
      {
        "q": "Is 200 a term of the sequence with nth term 7n − 3? Show how you decide.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Set 7n − 3 = 200, so 7n = 203 and n = 29. Since 29 is a positive whole number, 200 is a term (the 29th term).\n• 7n = 203 (1)\n• n = 29, so yes, it is the 29th term (1)"
      },
      {
        "q": "Find the nth term of the sequence 8, 14, 20, 26, …",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "The common difference is 6, so the nth term starts 6n. 6n gives 6, 12, 18, …; each term is 2 more, so the nth term is 6n + 2.\n• 6n (1)\n• 6n + 2 (1)"
      }
    ],
    "amber": [
      {
        "q": "The first term of an arithmetic series is 6 and the common difference is 5.\n(a) Find the 20th term.\n(b) Find the sum of the first 20 terms.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) 6 + 19 × 5 = 101. (b) S₂₀ = 20/2 × (6 + 101) = 10 × 107 = 1070.\n• 6 + 19 × 5 (1)\n• 101 (1)\n• 20/2 [2 × 6 + 19 × 5] (1)\n• 1070 (1)"
      },
      {
        "q": "Pattern 1 uses 8 matchsticks, pattern 2 uses 14 and pattern 3 uses 20. The patterns continue in the same way.\n(a) Find an expression for the number of matchsticks in pattern n.\n(b) Which pattern uses 152 matchsticks?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) The common difference is 6, so compare with 6n: 6, 12, 18. Each term is 2 more, so the nth term is 6n + 2.\n(b) 6n + 2 = 152, so 6n = 150 and n = 25. Pattern 25.\n• (a) 6n seen (1)\n• (a) 6n + 2 (1)\n• (b) 6n + 2 = 152 (1)\n• (b) Pattern 25 (1)"
      },
      {
        "q": "Sequence A has nth term 5n − 2. Sequence B has nth term 100 − 3n. Find the first position at which the term of sequence A is greater than the term of sequence B, and write down both terms at that position.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Solve 5n − 2 > 100 − 3n: 8n > 102, so n > 12.75. The first whole-number position is n = 13. A: 5(13) − 2 = 63. B: 100 − 3(13) = 61. 63 > 61 ✓ (at n = 12, A = 58 and B = 64).\n• Forms 5n − 2 > 100 − 3n or equates the nth terms (1)\n• n > 12.75 (or 8n = 102) (1)\n• n = 13 (1)\n• A = 63 and B = 61 (1)"
      },
      {
        "q": "Pattern 1 has 5 dots, pattern 2 has 9 dots and pattern 3 has 13 dots. Ella says \"Pattern 30 has 120 dots.\" Is Ella correct? Show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "The number of dots goes up by 4 each time, so the nth term is 4n + 1. Pattern 30 has 4 × 30 + 1 = 121 dots, so Ella is wrong (she has used 4n).\n• 4n seen (1)\n• 4n + 1 (1)\n• 4 × 30 + 1 = 121 (1)\n• Conclusion: Ella is not correct (1)"
      }
    ],
    "red": [
      {
        "q": "The 3rd term of an arithmetic series is 14 and the 8th term is 39.\nFind the sum of the first 30 terms.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "a + 2d = 14 and a + 7d = 39, so 5d = 25 and d = 5. Then a = 4. S₃₀ = 30/2 × (2 × 4 + 29 × 5) = 15 × 153 = 2295.\n• Two equations in a and d (1)\n• d = 5 (1)\n• a = 4 (1)\n• 15 × (8 + 145) (1)\n• 2295 (1)"
      },
      {
        "q": "Sequence A has nth term 5n − 4. Sequence B begins 100, 96, 92, 88, …\n(a) Find the nth term of sequence B.\n(b) Find the position at which A and B have the same value, and state that value.\n(c) Explain why no term of sequence A is a multiple of 5.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) Common difference −4, zeroth term 104, so B has nth term 104 − 4n.\n(b) 5n − 4 = 104 − 4n gives 9n = 108, n = 12. Value = 5 × 12 − 4 = 56 (check: 104 − 48 = 56).\n(c) 5n − 4 = 5(n − 1) + 1, which is always 1 more than a multiple of 5, so it can never be a multiple of 5.\n• (a) −4n seen (1)\n• (a) 104 − 4n (1)\n• (b) Forms 5n − 4 = 104 − 4n (1)\n• (b) n = 12 (1)\n• (b) Value 56 (1)\n• (c) Valid explanation, e.g. every term is 1 more than a multiple of 5 (terms end in 1 or 6) (1)"
      }
    ]
  },
  "3.2": {
    "name": "Function Notation",
    "green": [
      {
        "q": "f(x) = 7 − 3x.\nWork out (a) f(4) (b) f(−2).",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "(a) 7 − 12 = −5. (b) 7 + 6 = 13.\n• −5 (1)\n• 13 (1)"
      },
      {
        "q": "g(x) = 8/(x − 5).\nState which value of x must be excluded from the domain of g and explain why.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "x = 5 must be excluded, because then the denominator is 0 and you cannot divide by 0.\n• x = 5 (1)\n• Division by 0 is not possible (1)"
      },
      {
        "q": "h(x) = 6x + 5.\nFind h⁻¹(x).",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Write y = 6x + 5. Then x = (y − 5)/6, so h⁻¹(x) = (x − 5)/6.\n• Correct first step, such as y − 5 = 6x (1)\n• (x − 5)/6 (1)"
      },
      {
        "q": "f(x) = 2x² + x\nWork out f(−3).",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "f(−3) = 2 × (−3)² + (−3) = 2 × 9 − 3 = 18 − 3 = 15\n• Substitutes x = −3 correctly, with (−3)² = 9 (1)\n• 15 (1)"
      }
    ],
    "amber": [
      {
        "q": "f(x) = 2x − 1 and g(x) = x² + 3.\n(a) Find the range of g when x can be any number.\n(b) Find gf(x), giving your answer in its simplest form.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) x² ≥ 0, so g(x) ≥ 3. (b) gf(x) = (2x − 1)² + 3 = 4x² − 4x + 1 + 3 = 4x² − 4x + 4.\n• g(x) ≥ 3 (1)\n• (2x − 1)² + 3 (1)\n• 4x² − 4x + 1 (1)\n• 4x² − 4x + 4 (1)"
      },
      {
        "q": "f(x) = 10 − 3x for the domain −1 ≤ x ≤ 4.\n(a) Find the range of f.\n(b) Solve f(x) = f⁻¹(1).",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) f(−1) = 13 and f(4) = −2, so −2 ≤ f(x) ≤ 13. (b) f⁻¹(1) is the x for which 10 − 3x = 1, so it is 3. Then 10 − 3x = 3 and x = 7/3.\n• Finds 13 and −2 (1)\n• −2 ≤ f(x) ≤ 13 (1)\n• f⁻¹(1) = 3 (1)\n• 7/3 (1)"
      },
      {
        "q": "f(x) = 3x + 5 and g(x) = x² − 2\n(a) Work out gf(1).\n(b) Find f⁻¹(x).\n(c) Find fg(x). Give your answer in its simplest form.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) f(1) = 8, so gf(1) = g(8) = 64 − 2 = 62\n(b) y = 3x + 5 so x = (y − 5)/3; f⁻¹(x) = (x − 5)/3\n(c) fg(x) = 3(x² − 2) + 5 = 3x² − 6 + 5 = 3x² − 1\n• (a) 62 (1)\n• (b) Correct method, e.g. y − 5 = 3x (1)\n• (b) f⁻¹(x) = (x − 5)/3 (1)\n• (c) 3x² − 1 (1)"
      },
      {
        "q": "f(x) = 4x − 1 and g(x) = (x + 3)/2.\n(a) Work out fg(5).\n(b) Find g⁻¹(x).",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) g(5) = (5 + 3)/2 = 4, then f(4) = 4 × 4 − 1 = 15\n(b) y = (x + 3)/2 → 2y = x + 3 → x = 2y − 3, so g⁻¹(x) = 2x − 3\n• g(5) = 4 (1)\n• fg(5) = 15 (1)\n• Correct first step of rearranging, e.g. 2y = x + 3 (1)\n• g⁻¹(x) = 2x − 3 (1)"
      }
    ],
    "red": [
      {
        "q": "f(x) = (3x + 1)/(x − 2), x ≠ 2\n(a) Find f⁻¹(x).\n(b) Show that f(4) = 6.5 and use your answer to (a) to check that f⁻¹(6.5) = 4.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) y = (3x + 1)/(x − 2)\ny(x − 2) = 3x + 1\nxy − 2y = 3x + 1\nxy − 3x = 2y + 1\nx(y − 3) = 2y + 1\nx = (2y + 1)/(y − 3), so f⁻¹(x) = (2x + 1)/(x − 3)\n(b) f(4) = (12 + 1)/(4 − 2) = 13/2 = 6.5\nf⁻¹(6.5) = (13 + 1)/(6.5 − 3) = 14/3.5 = 4 ✓\n• (a) Multiplies by the denominator: y(x − 2) = 3x + 1 (1)\n• (a) Collects the x terms on one side: xy − 3x = 2y + 1 (1)\n• (a) Factorises: x(y − 3) = 2y + 1 (1)\n• (a) f⁻¹(x) = (2x + 1)/(x − 3) (1)\n• (b) f(4) = 13/2 = 6.5 (1)\n• (b) f⁻¹(6.5) = 14/3.5 = 4 (1)"
      },
      {
        "q": "f(x) = 3x − 2 and g(x) = x + 4.\n(a) Show that fg(x) − gf(x) is a constant and state its value.\n(b) Solve f⁻¹(x) = g(x).",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) fg(x) = 3(x + 4) − 2 = 3x + 10\ngf(x) = (3x − 2) + 4 = 3x + 2\nfg(x) − gf(x) = 8, a constant\n(b) f⁻¹(x) = (x + 2)/3\n(x + 2)/3 = x + 4 → x + 2 = 3x + 12 → −2x = 10 → x = −5\nCheck: f⁻¹(−5) = −1 and g(−5) = −1 ✓\n• fg(x) = 3x + 10 (1)\n• gf(x) = 3x + 2 (1)\n• Difference = 8 (1)\n• f⁻¹(x) = (x + 2)/3 (1)\n• Forms and rearranges (x + 2)/3 = x + 4 (1)\n• x = −5 (1)"
      }
    ]
  },
  "3.3": {
    "name": "Straight-Line Graphs",
    "green": [
      {
        "q": "Find the coordinates of the midpoint of the line segment joining (−7, 2) and (3, 10).",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "x: (−7 + 3) ÷ 2 = −2; y: (2 + 10) ÷ 2 = 6\n• Adds and halves the x- and y-coordinates (1)\n• Midpoint (−2, 6) (1)"
      },
      {
        "q": "A straight line has equation 5y = 15x − 20. Write down its gradient and the coordinates of its y-intercept.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Divide every term by 5: y = 3x − 4\n• Gradient 3 (1)\n• y-intercept (0, −4) (1)"
      },
      {
        "q": "Find an equation of the line with gradient −4 that passes through the point (2, −3).",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "y = −4x + c; substitute (2, −3): −3 = −8 + c, so c = 5.\n• Substitutes the point into y = −4x + c (1)\n• c = 5 (1)\n• y = −4x + 5 (1)"
      },
      {
        "q": "Find the gradient and the y-intercept of the line 3y = 6x − 9.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Divide by 3: y = 2x − 3\n• Gradient 2 (1)\n• y-intercept (0, −3) (1)"
      }
    ],
    "amber": [
      {
        "q": "Find an equation of the line through (−4, 1) and (2, 10). Give your answer in the form ax + by = c, where a, b and c are integers.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Gradient = (10 − 1) ÷ (2 − (−4)) = 9/6 = 3/2.\n1 = 3/2 × (−4) + c = −6 + c, so c = 7: y = 3/2 x + 7.\n× 2: 2y = 3x + 14, so 3x − 2y = −14.\n• Correct method for gradient (1)\n• Gradient 3/2 (1)\n• c = 7 (1)\n• 3x − 2y = −14 (or equivalent integer form) (1)"
      },
      {
        "q": "A(2, 1), B(8, 1) and C(10, 5) are three vertices of a parallelogram ABCD. Find the coordinates of D and work out the area of the parallelogram.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Step from B to A is (−6, 0); apply it to C: D = (10 − 6, 5 + 0) = (4, 5).\nBase AB = 8 − 2 = 6, perpendicular height = 5 − 1 = 4, area = 6 × 4 = 24.\n• Uses equal steps (vectors) along opposite sides (1)\n• D = (4, 5) (1)\n• Base 6 and perpendicular height 4 (1)\n• Area 24 square units (1)"
      },
      {
        "q": "Find an equation of the line that is perpendicular to 2x + 5y = 10 and passes through the point (2, −1).",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "2x + 5y = 10 → y = −(2/5)x + 2, gradient −2/5.\nPerpendicular gradient = 5/2. −1 = 5/2 × 2 + c = 5 + c, so c = −6.\n• Gradient of given line −2/5 (1)\n• Perpendicular gradient 5/2 (1)\n• Substitutes (2, −1) to find c = −6 (1)\n• y = 5/2 x − 6 (or 5x − 2y = 12) (1)"
      },
      {
        "q": "Explain why the lines y = 2x + 3 and 4x − 2y = 1 never meet.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "4x − 2y = 1 → 2y = 4x − 1 → y = 2x − 0.5\n• Rearranges the second line to y = 2x − 0.5 (1)\n• Both lines have gradient 2, so they are parallel (1)\n• Different y-intercepts (3 and −0.5), so they are not the same line and never meet (1)"
      }
    ],
    "red": [
      {
        "q": "A is (−3, 4), B is (5, 8), C is (7, 4) and D is (−1, 0). Prove that ABCD is a rectangle.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Gradient AB = (8 − 4) ÷ (5 − (−3)) = 4/8 = ½. Gradient DC = (4 − 0) ÷ (7 − (−1)) = 4/8 = ½.\nGradient BC = (4 − 8) ÷ (7 − 5) = −2. Gradient AD = (0 − 4) ÷ (−1 − (−3)) = −2.\nAB ∥ DC and BC ∥ AD, so ABCD is a parallelogram. ½ × (−2) = −1, so AB ⊥ BC.\nA parallelogram with a right angle is a rectangle.\n• Gradient AB = ½ (1)\n• Gradient DC = ½ (1)\n• Gradients BC and AD both −2 (1)\n• States opposite sides are parallel (1)\n• Shows ½ × (−2) = −1 so adjacent sides are perpendicular (1)\n• Complete conclusion: ABCD is a rectangle (1)"
      },
      {
        "q": "Line L passes through (−2, −1) and (4, 11). Line M has equation y = 9 − x.\n(a) Find an equation of L.\n(b) Find the coordinates of the point where L and M intersect.\n(c) Work out the area of the triangle enclosed by L, M and the x-axis.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) Gradient = (11 − (−1)) ÷ (4 − (−2)) = 12/6 = 2; −1 = 2 × (−2) + c gives c = 3, so y = 2x + 3.\n(b) 2x + 3 = 9 − x → 3x = 6 → x = 2, y = 7. Intersection (2, 7).\n(c) L meets the x-axis at x = −1.5; M meets it at x = 9. Base = 10.5, height = 7, area = ½ × 10.5 × 7 = 36.75.\n• Gradient of L = 2 (1)\n• y = 2x + 3 (1)\n• Solves to get x = 2 (1)\n• Intersection (2, 7) (1)\n• x-intercepts −1.5 and 9 (1)\n• Area 36.75 square units (1)"
      }
    ]
  },
  "3.4": {
    "name": "Curves & Transforming Graphs",
    "green": [
      {
        "q": "Find the roots of the graph of y = x² − 7x + 10.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Solve x² − 7x + 10 = 0: (x − 2)(x − 5) = 0.\n• Correct factorisation (x − 2)(x − 5) (1)\n• Roots x = 2 and x = 5 (1)"
      },
      {
        "q": "A car travels 150 km in 2 hours 30 minutes at a constant speed. Work out the gradient of its distance–time graph and state what it represents.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Gradient = 150 ÷ 2.5 = 60.\n• Gradient 60 km/h (1)\n• It represents the speed of the car (1)"
      },
      {
        "q": "For the graph of y = x² − 2x − 15, find the y-intercept, the roots and the turning point.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "x = 0 gives y = −15. (x − 5)(x + 3) = 0 gives roots 5 and −3.\nLine of symmetry x = (5 + (−3)) ÷ 2 = 1; y = 1 − 2 − 15 = −16.\n• y-intercept (0, −15) (1)\n• Roots x = 5 and x = −3 (1)\n• Turning point (1, −16) (1)"
      },
      {
        "q": "Find the roots of y = x² − 7x + 10 and state where the graph crosses the y-axis.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "x² − 7x + 10 = (x − 2)(x − 5) = 0\n• Correct factorisation (1)\n• Roots x = 2 and x = 5 (1)\n• y-intercept (0, 10) (1)"
      }
    ],
    "amber": [
      {
        "q": "Write y = x² + 8x + 11 in the form y = (x + p)² + q. Hence state the turning point of the graph, whether it is a maximum or a minimum, and how many times the graph crosses the x-axis.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "x² + 8x + 11 = (x + 4)² − 16 + 11 = (x + 4)² − 5.\nTurning point (−4, −5). Since (x + 4)² ≥ 0 it is a minimum, and as the minimum is below the x-axis the graph crosses it twice.\n• (x + 4)² (1)\n• − 5 (1)\n• Turning point (−4, −5) (1)\n• Minimum below the x-axis, so two roots (1)"
      },
      {
        "q": "The velocity–time graph of a car is a straight line from (0 s, 4 m/s) to (10 s, 24 m/s).\n(a) Work out the acceleration of the car.\n(b) Work out the velocity of the car after 6 seconds.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) Gradient = (24 − 4) ÷ 10 = 2 m/s².\n(b) v = 4 + 2t, so at t = 6, v = 4 + 12 = 16 m/s.\n• Gradient method (24 − 4) ÷ 10 (1)\n• Acceleration 2 m/s² (1)\n• Uses v = 4 + 2t (or reads from the line) (1)\n• 16 m/s (1)"
      },
      {
        "q": "Use the graph of y = tan x to solve tan x = 1 for −180° ≤ x ≤ 360°.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "tan 45° = 1. The graph of y = tan x repeats every 180°, so the other solutions are 45° + 180° = 225° and 45° − 180° = −135°.\n• x = 45° (1)\n• Uses period 180° (1)\n• x = 225° (1)\n• x = −135° (1)"
      },
      {
        "q": "The time, t hours, that n people take to sort a pile of letters is t = 48/n.\nDescribe the shape of the graph of t against n, work out t when n = 6, and work out n when t = 4.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "t is inversely proportional to n, so the graph is a reciprocal curve: t decreases as n increases and the curve never meets the axes.\nn = 6: t = 48 ÷ 6 = 8. t = 4: n = 48 ÷ 4 = 12.\n• Reciprocal (inverse proportion) curve, decreasing, not meeting the axes (1)\n• t = 8 hours (1)\n• n = 12 people (1)"
      }
    ],
    "red": [
      {
        "q": "A car accelerates uniformly from rest to 20 m/s in 8 seconds. It then travels at 20 m/s for T seconds, and then decelerates uniformly to rest in 5 seconds. The total distance travelled is 690 m.\nUse a velocity–time graph to find T and the deceleration of the car.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Area of first triangle = ½ × 8 × 20 = 80 m. Area of rectangle = 20T. Area of last triangle = ½ × 5 × 20 = 50 m.\n80 + 20T + 50 = 690 → 20T = 560 → T = 28 s.\nDeceleration = 20 ÷ 5 = 4 m/s².\n• First section 80 m (1)\n• Last section 50 m (1)\n• Middle section 20T (1)\n• Equation 130 + 20T = 690 (1)\n• T = 28 seconds (1)\n• Deceleration 4 m/s² (1)"
      },
      {
        "q": "A ball is thrown from a cliff. Its height above the sea after t seconds is h = 30 + 25t − 5t² metres. (a) Write down the height of the cliff. (b) Find when the ball is again at 30 m. (c) Find when it hits the sea. (d) Use symmetry to find the maximum height.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) t = 0: h = 30 m\n(b) 30 + 25t − 5t² = 30 → 5t(5 − t) = 0 → t = 5 s\n(c) 5t² − 25t − 30 = 0 → t² − 5t − 6 = 0 → (t − 6)(t + 1) = 0 → t = 6 s (t = −1 rejected)\n(d) Symmetry: t = (0 + 5) ÷ 2 = 2.5; h = 30 + 62.5 − 31.25 = 61.25 m\n• 30 m (1)\n• 5t(5 − t) = 0 or equivalent (1)\n• t = 5 s (1)\n• (t − 6)(t + 1) = 0 (1)\n• t = 6 s with t = −1 rejected (1)\n• Maximum 61.25 m at t = 2.5 s (1)"
      }
    ]
  },
  "3.5": {
    "name": "Calculus",
    "green": [
      {
        "q": "y = 5x³ − 2x + 7. Find dy/dx.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Multiply by the power and reduce the power by 1: 5x³ gives 15x², −2x gives −2 and the constant 7 gives 0. So dy/dx = 15x² − 2.\n• 15x² (1)\n• −2 with no other terms (1)"
      },
      {
        "q": "Find the gradient of the curve y = x² + 4x − 1 at the point where x = 3.",
        "marks": 3,
        "tier": "green",
        "higher": true,
        "modelAnswer": "dy/dx = 2x + 4. At x = 3 the gradient is 2 × 3 + 4 = 10.\n• dy/dx = 2x + 4 (1)\n• Substitutes x = 3 (1)\n• 10 (1)"
      },
      {
        "q": "y = 6/x.\n(a) Write y as a power of x.\n(b) Find dy/dx.",
        "marks": 3,
        "tier": "green",
        "higher": true,
        "modelAnswer": "(a) y = 6x⁻¹. (b) dy/dx = −6x⁻², which is −6/x².\n• 6x⁻¹ (1)\n• Multiplies by −1 (1)\n• −6x⁻² or −6/x² (1)"
      },
      {
        "q": "Explain why the gradient of a curve is 0 at a maximum point.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "At a maximum the curve stops rising and starts falling. At that instant the tangent is horizontal, and a horizontal line has gradient 0.\n• Tangent is horizontal (1)\n• Gradient of a horizontal line is 0 (1)"
      }
    ],
    "amber": [
      {
        "q": "The curve C has equation y = x² − 10x + 18.\n(a) Find dy/dx.\n(b) Find the coordinates of the turning point of C.\n(c) State, with a reason, whether it is a maximum or a minimum.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) dy/dx = 2x − 10. (b) 2x − 10 = 0 gives x = 5, and y = 25 − 50 + 18 = −7, so the turning point is (5, −7). (c) A minimum, because the coefficient of x² is positive so the graph is U-shaped.\n• 2x − 10 (1)\n• x = 5 (1)\n• (5, −7) (1)\n• Minimum, because the x² coefficient is positive (1)"
      },
      {
        "q": "A particle moves in a straight line. Its displacement, s metres, from a point O after t seconds is s = t³ − 4t² + 5t.\n(a) Find an expression for the velocity, v m/s.\n(b) Find the acceleration when t = 3.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) v = ds/dt = 3t² − 8t + 5. (b) a = dv/dt = 6t − 8. When t = 3, a = 18 − 8 = 10 m/s².\n• 3t² − 8t + 5 (1)\n• Differentiates v (1)\n• 6t − 8 (1)\n• 10 m/s² (1)"
      },
      {
        "q": "Find the equation of the tangent to the curve y = x³ − 5x at the point where x = 2.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "When x = 2, y = 8 − 10 = −2. dy/dx = 3x² − 5, which is 7 at x = 2. The tangent is y + 2 = 7(x − 2), so y = 7x − 16.\n• y = −2 (1)\n• dy/dx = 3x² − 5 (1)\n• Gradient 7 (1)\n• y = 7x − 16 (1)"
      },
      {
        "q": "The curve y = x² + 16/x has one turning point, for x > 0. Find its x-coordinate.",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Write y = x² + 16x⁻¹. dy/dx = 2x − 16x⁻² = 2x − 16/x². Set this to 0: 2x = 16/x², so x³ = 8 and x = 2.\n• 2x − 16/x² (1)\n• 2x³ = 16 (1)\n• x = 2 (1)"
      }
    ],
    "red": [
      {
        "q": "A sheep pen is a rectangle. One side is a stone wall. The other three sides are made from 60 m of fencing. The two sides at right angles to the wall are each x m long.\n(a) Show that the area, A m², is A = 60x − 2x².\n(b) Find dA/dx and hence the greatest possible area.\n(c) Explain how you know this is a maximum.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) The side parallel to the wall is 60 − 2x, so A = x(60 − 2x) = 60x − 2x². (b) dA/dx = 60 − 4x = 0 gives x = 15. A = 60 × 15 − 2 × 225 = 450 m². (c) The coefficient of x² is negative, so the graph of A is ∩-shaped and its turning point is a maximum.\n• Side parallel to wall is 60 − 2x (1)\n• A = x(60 − 2x) = 60x − 2x² (1)\n• dA/dx = 60 − 4x (1)\n• x = 15 (1)\n• 450 m² (1)\n• Negative x² coefficient, so maximum (1)"
      },
      {
        "q": "The curve C has equation y = 2x³ − 9x² + 12x − 1.\n(a) Find the coordinates of the two turning points of C.\n(b) By sketching or by thinking about the shape of C, say which one is the maximum.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "dy/dx = 6x² − 18x + 12 = 6(x − 1)(x − 2), so x = 1 or x = 2. When x = 1, y = 2 − 9 + 12 − 1 = 4. When x = 2, y = 16 − 36 + 24 − 1 = 3. The turning points are (1, 4) and (2, 3). (b) The x³ coefficient is positive, so the curve comes up from the bottom left, reaches a maximum first and then a minimum. (1, 4) is the maximum.\n• 6x² − 18x + 12 (1)\n• Factorises or solves = 0 (1)\n• x = 1 and x = 2 (1)\n• (1, 4) (1)\n• (2, 3) (1)\n• (1, 4) is the maximum with a reason (1)"
      }
    ]
  },
  "4.1": {
    "name": "Angles, Polygons & Constructions",
    "green": [
      {
        "q": "Work out the size of each interior angle of a regular nonagon (9 sides).",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Exterior angle = 360 ÷ 9 = 40°, so interior angle = 180 − 40 = 140°.\n• 360 ÷ 9 = 40 or (9 − 2) × 180 = 1260 (1)\n• 140° (1)"
      },
      {
        "q": "The bearing of Q from P is 312°. Work out the bearing of P from Q.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "The bearing is more than 180°, so subtract 180: 312 − 180 = 132°.\n• 312 − 180 (1)\n• 132° (1)"
      },
      {
        "q": "Two angles on a straight line are (4x + 10)° and (2x + 50)°. Work out the value of x.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Angles on a straight line add up to 180°: 4x + 10 + 2x + 50 = 180, so 6x = 120 and x = 20.\n• 4x + 10 + 2x + 50 = 180 (1)\n• x = 20 (1)"
      },
      {
        "q": "In quadrilateral ABCD, angle A = 90°, angle B = 2x, angle C = 3x and angle D = x + 30. Work out the size of the largest angle.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Angles in a quadrilateral add up to 360°: 90 + 2x + 3x + x + 30 = 360, so 6x = 240 and x = 40.\nAngles are 90°, 80°, 120° and 70°.\n• Equation equal to 360 (1)\n• x = 40 (1)\n• Largest angle 120° (1)"
      }
    ],
    "amber": [
      {
        "q": "PQ and RS are parallel lines, with Q and S on the right. A straight line crosses PQ at T and RS at U. Angle QTU = (3x + 12)° and angle TUS = (5x − 28)°. Work out the sizes of angle QTU and angle TUS. Give a reason for your method.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "QTU and TUS are on the same side of the transversal between the parallel lines, so they are co-interior and add up to 180°.\n3x + 12 + 5x − 28 = 180, so 8x = 196 and x = 24.5.\nAngle QTU = 85.5° and angle TUS = 94.5°.\n• Equation = 180 with reason co-interior angles add up to 180° (1)\n• x = 24.5 (1)\n• Angle QTU = 85.5° (1)\n• Angle TUS = 94.5° (1)"
      },
      {
        "q": "Each interior angle of a regular polygon is 4 times the size of each exterior angle. Work out the number of sides and the sum of the interior angles of the polygon.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Interior + exterior = 180, so 5e = 180 and e = 36°.\nn = 360 ÷ 36 = 10. Sum = (10 − 2) × 180 = 1440°.\n• 5e = 180 or e + 4e = 180 (1)\n• Exterior angle 36° (1)\n• 10 sides (1)\n• 1440° (1)"
      },
      {
        "q": "On a map with scale 1 : 25 000, a lighthouse L is 8.4 cm from a harbour H. The bearing of L from H is 072°. (a) Work out the real distance from H to L in kilometres. (b) Work out the bearing of H from L.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 8.4 × 25 000 = 210 000 cm = 2100 m = 2.1 km.\n(b) 072 + 180 = 252°.\n• 8.4 × 25 000 (1)\n• 2.1 km (1)\n• 072 + 180 (1)\n• 252° (1)"
      },
      {
        "q": "A rectangular garden ABCD has AB = 12 m and AD = 8 m. A tree must be planted within 5 m of corner A and nearer to side AB than to side AD. Describe the region where the tree can be planted, and explain how you would draw it accurately on a plan with scale 1 cm to 2 m.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Within 5 m of A: inside a circle (arc) centre A, radius 5 m = 2.5 cm on the plan.\nNearer to AB than AD: the side of the bisector of angle DAB that contains AB.\nThe region is the sector between AB and the angle bisector, inside the arc.\n• Arc centre A, radius 5 m (1)\n• 2.5 cm on the plan (1)\n• Bisector of angle DAB, constructed with compasses (1)\n• Region identified: inside the arc, on the AB side of the bisector (1)"
      }
    ],
    "red": [
      {
        "q": "Triangle ABC has AB = AC and angle BAC = 44°. A straight line DAE is drawn through A parallel to BC, with D on the same side as B. The side BC is extended beyond C to a point F. Work out angle DAB and angle ACF. Give reasons for your working.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Base angles of an isosceles triangle are equal: angle ABC = angle ACB = (180 − 44) ÷ 2 = 68°.\nAngle DAB = angle ABC = 68° (alternate angles are equal).\nAngle ACF = 180 − 68 = 112° (angles on a straight line add up to 180°).\n• (180 − 44) ÷ 2 (1)\n• Angle ABC = 68° (1)\n• Reason: base angles of an isosceles triangle are equal (1)\n• Angle DAB = 68° (1)\n• Reason: alternate angles are equal (1)\n• Angle ACF = 112° with reason angles on a straight line (1)"
      },
      {
        "q": "Show that regular octagons and squares can fit together around a point with no gaps, but that regular pentagons alone cannot. Show all your working.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Regular octagon: exterior angle 360 ÷ 8 = 45°, interior angle 135°.\nTwo octagons and one square: 135 + 135 + 90 = 360°, so they fit around a point.\nRegular pentagon: exterior angle 360 ÷ 5 = 72°, interior angle 108°.\n360 ÷ 108 = 3.33…, not a whole number, so pentagons leave a gap (3 × 108 = 324°) or overlap (4 × 108 = 432°).\n• Octagon interior angle method (1)\n• 135° (1)\n• 135 + 135 + 90 = 360 (1)\n• Pentagon interior angle 108° (1)\n• 360 ÷ 108 not a whole number, or 324 and 432 (1)\n• Conclusion for both cases (1)"
      }
    ]
  },
  "4.2": {
    "name": "Circle Theorems & Intersecting Chords",
    "green": [
      {
        "q": "Explain the difference between a chord and a tangent of a circle.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "A chord is a straight line segment joining two points on the circumference. A tangent is a straight line that touches the circle at exactly one point and does not cross into it.\n• Chord: joins two points on the circle (1)\n• Tangent: touches the circle at exactly one point (1)"
      },
      {
        "q": "ABCD is a cyclic quadrilateral with angle ABC = 97°. Work out angle ADC and state the circle theorem you used.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Angle ADC = 180 − 97 = 83°\n• 83° (1)\n• Opposite angles of a cyclic quadrilateral add up to 180° (1)"
      },
      {
        "q": "State the circle theorem relating a tangent to a circle and the radius at the point of tangency.",
        "marks": 1,
        "tier": "green",
        "modelAnswer": "• The tangent to a circle is perpendicular to the radius at the point of contact (1)"
      },
      {
        "q": "An angle in a semicircle is subtended at the circumference. State the size of this angle and name the theorem used.",
        "marks": 2,
        "tier": "green",
        "modelAnswer": "• The angle = 90° (1)\n• Theorem: The angle in a semicircle is a right angle (Thales' theorem) (1)"
      }
    ],
    "amber": [
      {
        "q": "Chords PQ and RS of a circle cross at X. PX = 8 cm, XQ = 3 cm and RS = 11 cm. RX is longer than XS. Work out the length of RX.",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Let XS = y, so RX = 11 − y. Then y(11 − y) = 8 × 3 = 24, so y² − 11y + 24 = 0 and (y − 3)(y − 8) = 0. RX is the longer part, so RX = 8 cm.\n• PX × XQ = RX × XS (1)\n• y² − 11y + 24 = 0 or equivalent (1)\n• RX = 8 cm (1)"
      },
      {
        "q": "A, B and C are points on a circle centre O. C lies on the major arc AB and angle OAB = 22°. Work out the size of angle ACB, giving reasons for each step.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "OA = OB (radii), so triangle OAB is isosceles and angle OBA = 22°. Angle AOB = 180 − 22 − 22 = 136° (angles in a triangle). Angle ACB = 136 ÷ 2 = 68° (angle at the centre is twice the angle at the circumference).\n• Angle OBA = 22° because triangle OAB is isosceles (radii) (1)\n• Angle AOB = 136° (1)\n• Reason: angle at centre is twice angle at circumference (1)\n• Angle ACB = 68° (1)"
      },
      {
        "q": "Prove that the opposite angles of a cyclic quadrilateral add up to 180°. You may use the theorem that the angle at the centre is twice the angle at the circumference.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Let ABCD be cyclic with centre O. Let angle BAD = x and angle BCD = y. Join OB and OD.\nThe angle at O subtended by arc BCD is 2x; the reflex angle at O subtended by arc BAD is 2y.\nThese two angles make a full turn, so 2x + 2y = 360, giving x + y = 180.\n• Draws radii OB and OD and labels angle BAD = x, BCD = y (1)\n• Angle at centre = 2x (angle at centre twice angle at circumference) (1)\n• Reflex angle at centre = 2y (1)\n• 2x + 2y = 360 (angles at a point) so x + y = 180° (1)"
      },
      {
        "q": "Points A, B, C, D lie on a circle. Angle ABC = 115°. Find angle ADC. State the circle theorem used and show your working.",
        "marks": 3,
        "tier": "amber",
        "modelAnswer": "• ABCD is a cyclic quadrilateral (1)\n• Opposite angles in a cyclic quadrilateral sum to 180° (1)\n• Angle ADC = 180° − 115° = 65° (1)"
      }
    ],
    "red": [
      {
        "q": "A, B and C lie on a circle centre O. TA is the tangent at A, and the angle between TA and chord AB is 64°. C lies in the alternate segment. D lies on the minor arc AB. Work out angles ACB, AOB, OAB and ADB, giving reasons.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Angle ACB = 64° (alternate segment theorem).\nAngle AOB = 2 × 64 = 128° (angle at centre is twice angle at circumference).\nTriangle OAB is isosceles (OA = OB), so angle OAB = (180 − 128) ÷ 2 = 26°. (Check: 90 − 64 = 26, as the tangent is perpendicular to OA.)\nACBD is a cyclic quadrilateral, so angle ADB = 180 − 64 = 116°.\n• Angle ACB = 64° (1)\n• Reason: alternate segment theorem (1)\n• Angle AOB = 128° (1)\n• Reason: angle at centre is twice angle at circumference (1)\n• Angle OAB = 26° (1)\n• Angle ADB = 116° with cyclic quadrilateral reason (1)"
      },
      {
        "q": "Prove the alternate segment theorem: the angle between a tangent to a circle and a chord drawn from the point of tangency equals the inscribed angle on the opposite side of the chord. Use a clearly described diagram.",
        "marks": 6,
        "tier": "red",
        "modelAnswer": "Diagram: Circle, tangent TPT', chord PB, point A on major arc. Angles: angle between tangent TP and chord PB = α; angle PAB = β. (1)\nProof:\n• Draw radius OP; tangent ⊥ radius so angle OPT = 90° (1)\n• Angle OPB = 90° − α (since angle TPB = α) (1)\n• OP = OB (radii) → triangle OPB isosceles → angle OBP = angle OPB = 90° − α (1)\n• Angle POB = 180° − 2(90° − α) = 2α (angle sum) (1)\n• Angle PAB = ½ angle POB = α = angle TPB ✓ (alternate segment theorem proved) (1)"
      }
    ]
  },
  "4.3": {
    "name": "Pythagoras' Theorem & Trigonometry",
    "green": [
      {
        "q": "A right-angled triangle has shorter sides of 5.6 cm and 4.2 cm. Work out the length of the hypotenuse.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "c² = 5.6² + 4.2² = 31.36 + 17.64 = 49\nc = √49 = 7 cm\n• 5.6² + 4.2² (1)\n• 7 cm (1)"
      },
      {
        "q": "In a right-angled triangle, the side adjacent to angle θ is 8 cm and the hypotenuse is 13 cm. Work out θ. Give your answer correct to 1 decimal place.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Adjacent and hypotenuse, so use cos: cos θ = 8/13\nθ = cos⁻¹(8/13) = 52.02… = 52.0°\n• cos θ = 8/13 (1)\n• 52.0° (1)"
      },
      {
        "q": "In a right-angled triangle, the side opposite a 52° angle is 14 cm. Work out the length of the side adjacent to the 52° angle. Give your answer correct to 3 significant figures.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "tan 52° = 14/x\nx = 14 ÷ tan 52° = 10.937… = 10.9 cm\n• tan 52° = 14/x (1)\n• x = 14 ÷ tan 52° (1)\n• 10.9 cm (1)"
      },
      {
        "q": "In a right-angled triangle, the side opposite angle θ is 7 cm and the side adjacent to θ is 4 cm. Work out θ to 1 decimal place.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "tan θ = opposite/adjacent = 7/4 = 1.75\nθ = tan⁻¹(1.75) = 60.255…°\n• tan θ = 7/4 (1)\n• 60.3° (1)"
      }
    ],
    "amber": [
      {
        "q": "The diagonals of a rhombus are 16 cm and 12 cm long. (a) Work out the perimeter of the rhombus. (b) Work out the size of the obtuse angle of the rhombus, correct to 1 decimal place.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "The diagonals bisect each other at right angles, so each quarter is a right-angled triangle with legs 8 cm and 6 cm.\n(a) side = √(8² + 6²) = 10 cm, perimeter = 4 × 10 = 40 cm\n(b) The obtuse angle is split into two equal angles, each opposite the 8 cm leg: tan⁻¹(8/6) = 53.13…°\nObtuse angle = 2 × 53.13… = 106.3°\n• half diagonals 8 and 6 used in Pythagoras (1)\n• perimeter 40 cm (1)\n• tan⁻¹(8/6) = 53.1° (1)\n• 106.3° (1)"
      },
      {
        "q": "Two coastguard stations, A and B, are 5 km apart on a straight coast. A boat is at C. Angle CAB = 48° and angle CBA = 67°. Work out the distance AC. Give your answer correct to 3 significant figures.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Angle ACB = 180° − 48° − 67° = 65°\nAC/sin 67° = 5/sin 65°\nAC = 5 × sin 67° ÷ sin 65° = 5.078… = 5.08 km\n• angle ACB = 65° (1)\n• AC/sin 67° = 5/sin 65° (1)\n• AC = 5 sin 67° ÷ sin 65° (1)\n• 5.08 km (1)"
      },
      {
        "q": "A rectangular field is 120 m long and 50 m wide. Ali walks from one corner to the opposite corner along two edges. Bea walks straight across the diagonal. How much shorter is Bea’s route?",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Ali: 120 + 50 = 170 m\nBea: √(120² + 50²) = √(14 400 + 2500) = √16 900 = 130 m\nDifference = 170 − 130 = 40 m\n• Ali’s route 170 m (1)\n• Diagonal √16 900 = 130 m (1)\n• 40 m shorter (1)"
      },
      {
        "q": "In triangle ABC, BC = a = 10 cm, AC = b = 13 cm and angle B = 70°. Work out angle A and angle C, each to 1 decimal place.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Sine rule: sin A / 10 = sin 70° / 13\nsin A = 10 × sin 70° ÷ 13 = 0.7228…\nA = 46.3° (the obtuse option 133.7° is impossible since 133.7° + 70° > 180°)\nC = 180° − 70° − 46.3° = 63.7°\n• sin A/10 = sin 70°/13 (1)\n• sin A = 0.7228… (1)\n• A = 46.3° (1)\n• C = 63.7° (1)"
      }
    ],
    "red": [
      {
        "q": "A ship sails from port P for 15 km on a bearing of 000° to a point Q. It then sails 8 km on a bearing of 090° to a point R. (a) Work out the distance PR. (b) Work out the bearing of R from P. (c) Work out the bearing of P from R. Give bearings to the nearest degree.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Angle PQR = 90°, so triangle PQR is right-angled at Q.\n(a) PR = √(15² + 8²) = √289 = 17 km\n(b) tan θ = 8/15, θ = 28.07…°, so the bearing of R from P is 028°\n(c) Back bearing = 028° + 180° = 208°\n• 15² + 8² (1)\n• 17 km (1)\n• tan θ = 8/15 (1)\n• 028° (1)\n• adding 180° (1)\n• 208° (1)"
      },
      {
        "q": "A triangular field has sides of length 40 m, 55 m and 70 m. (a) Work out the size of the largest angle of the field. (b) Work out the area of the field. Give your answers correct to 3 significant figures.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) The largest angle C is opposite the 70 m side.\ncos C = (40² + 55² − 70²) ÷ (2 × 40 × 55) = (1600 + 3025 − 4900) ÷ 4400 = −275/4400 = −0.0625\nC = 93.58… = 93.6°\n(b) Area = ½ × 40 × 55 × sin 93.58…° = 1100 × 0.998… = 1097.8… = 1100 m²\n• choosing the angle opposite 70 m (1)\n• cos C = (40² + 55² − 70²)/(2 × 40 × 55) (1)\n• −0.0625 (1)\n• 93.6° (1)\n• ½ × 40 × 55 × sin 93.6° (1)\n• 1100 m² (1098) (1)"
      }
    ]
  },
  "4.4": {
    "name": "Area, Volume & Surface Area",
    "green": [
      {
        "q": "A cylinder has radius 3 cm and height 8 cm. Work out the volume of the cylinder. Give your answer in terms of π.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "V = πr²h = π × 3² × 8 = 72π cm³\n• π × 3² × 8 (1)\n• 72π cm³ (1)"
      },
      {
        "q": "Change 0.85 m² into cm².",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "1 m = 100 cm, so 1 m² = 100 × 100 = 10 000 cm²\n0.85 × 10 000 = 8500 cm²\n• Multiplying by 10 000 (100²) (1)\n• 8500 cm² (1)"
      },
      {
        "q": "A trapezium has parallel sides of length 9 cm and 15 cm. Its area is 84 cm². Work out the perpendicular distance between the parallel sides.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Area = ½(a + b)h, so 84 = ½ × (9 + 15) × h = 12h\nh = 84 ÷ 12 = 7 cm\n• ½ × (9 + 15) = 12 (1)\n• 84 ÷ 12 (1)\n• 7 cm (1)"
      },
      {
        "q": "A prism has a cross-section that is a pentagon. Work out (a) the number of faces and (b) the number of edges of the prism.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) 2 pentagon ends + 5 rectangular faces = 7 faces\n(b) 5 edges on each end + 5 edges joining the ends = 15 edges\n• 7 faces (1)\n• 15 edges (1)"
      }
    ],
    "amber": [
      {
        "q": "A rectangular metal plate is 20 cm by 12 cm. A quarter circle of radius 6 cm is cut from each of two corners of the plate. Work out the area of the plate that is left. Give your answer correct to 1 decimal place.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Rectangle = 20 × 12 = 240 cm²\nEach quarter circle = ¼ × π × 6² = 9π cm², so two = 18π = 56.54… cm²\nArea left = 240 − 18π = 183.45… = 183.5 cm²\n• Rectangle 240 (1)\n• ¼ × π × 6² for one quarter circle (1)\n• 240 − 2 × 9π (1)\n• 183.5 cm² (1)"
      },
      {
        "q": "The radius of a sphere is 4.0 cm, correct to 1 decimal place. Work out the upper bound for the volume of the sphere. Give your answer correct to 1 decimal place. [Volume of a sphere = 4/3 πr³]",
        "marks": 3,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Upper bound of radius = 4.05 cm\nV = 4/3 × π × 4.05³ = 278.26… = 278.3 cm³\n• 4.05 (1)\n• 4/3 × π × 4.05³ (1)\n• 278.3 cm³ (1)"
      },
      {
        "q": "A swimming pool is a prism 10 m wide. Its cross-section is a trapezium: the pool is 25 m long, 1 m deep at the shallow end and 3 m deep at the deep end. Water is pumped in at 2000 litres per minute. Work out how long it takes to fill the empty pool. Give your answer in hours and minutes. [1 m³ = 1000 litres]",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Cross-section = ½ × (1 + 3) × 25 = 50 m²\nVolume = 50 × 10 = 500 m³ = 500 000 litres\nTime = 500 000 ÷ 2000 = 250 minutes = 4 hours 10 minutes\n• ½ × (1 + 3) × 25 = 50 (1)\n• 50 × 10 = 500 m³ (1)\n• 500 000 ÷ 2000 (1)\n• 4 hours 10 minutes (1)"
      },
      {
        "q": "A logo is a major sector of a circle with radius 5 cm and angle 216°. Work out the perimeter and the area of the logo, giving each answer correct to 1 decimal place.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Arc = 216/360 × 2π × 5 = 0.6 × 10π = 6π = 18.85… cm. Perimeter = 6π + 5 + 5 = 28.849… ≈ 28.8 cm.\nArea = 216/360 × π × 5² = 0.6 × 25π = 15π = 47.12… ≈ 47.1 cm².\n• Arc length 6π or 18.8… (1)\n• Adds two radii: perimeter 28.8 cm (1)\n• Method for sector area 216/360 × π × 25 (1)\n• Area 47.1 cm² (1)"
      }
    ],
    "red": [
      {
        "q": "A container is a cylinder with radius 10 cm and height 30 cm. It is full of water. The water is poured into cone-shaped cups, each with radius 4 cm and perpendicular height 9 cm. (a) Work out how many cups can be filled completely. (b) Work out the volume of water left over. Give your answer correct to 3 significant figures. [Volume of a cone = ⅓πr²h]",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Cylinder = π × 10² × 30 = 3000π cm³\nCup = ⅓ × π × 4² × 9 = 48π cm³\n3000π ÷ 48π = 62.5, so 62 cups can be filled\nLeft over = 3000π − 62 × 48π = 24π = 75.4 cm³\n• 3000π (1)\n• 48π (1)\n• 3000π ÷ 48π = 62.5 (1)\n• 62 cups (rounding down) (1)\n• 3000π − 62 × 48π or 0.5 × 48π (1)\n• 75.4 cm³ (1)"
      },
      {
        "q": "A square is drawn with all four vertices on a circle of radius 8 cm, so the diagonals of the square are diameters of the circle. (a) Work out the area of the circle that lies outside the square, correct to 3 significant figures. (b) The region outside the square is made of four equal pieces. Work out the perimeter of one of these pieces, correct to 3 significant figures.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) Circle area = π × 8² = 64π = 201.06… cm². Diagonal of square = 16 cm, so side² + side² = 16², side² = 128 and square area = 128 cm². Outside = 201.06… − 128 = 73.06… ≈ 73.1 cm².\n(b) Each piece is bounded by one side of the square and a quarter of the circumference. Side = √128 = 11.31… cm. Arc = ¼ × 2π × 8 = 4π = 12.56… cm. Perimeter = 11.31… + 12.56… = 23.88… ≈ 23.9 cm.\n• Circle area 64π or 201.1 (1)\n• Diagonal 16 cm used with Pythagoras or ½d² (1)\n• Square area 128 cm² (1)\n• Area outside 73.1 cm² (1)\n• Arc length 4π or 12.57 (1)\n• Perimeter 23.9 cm (1)"
      }
    ]
  },
  "4.5": {
    "name": "Similar Shapes",
    "green": [
      {
        "q": "Triangles P and Q are similar. The sides of P are 3 cm, 4 cm and 6 cm. The shortest side of Q is 7.5 cm. Work out the longest side of Q.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "The scale factor is 7.5 ÷ 3 = 2.5, so the longest side is 6 × 2.5 = 15 cm.\n• 7.5 ÷ 3 or 2.5 (1)\n• 15 cm (1)"
      },
      {
        "q": "Explain why any two circles are similar.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Every circle has the same shape. One can be enlarged to fit exactly on the other, with scale factor equal to the ratio of their radii.\n• Same shape or no angles to differ (1)\n• One is an enlargement of the other (1)"
      },
      {
        "q": "A map has a scale of 1 : 20 000. A lake has an area of 3 cm² on the map. Work out its real area in km².",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "1 cm stands for 20 000 cm = 0.2 km, so 1 cm² stands for 0.2² = 0.04 km². The area is 3 × 0.04 = 0.12 km².\n• 0.2² or 0.04 (1)\n• 0.12 km² (1)"
      },
      {
        "q": "Two mathematically similar boxes have a length scale factor of 3. The smaller box has volume 40 cm³. Work out the volume of the larger box.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Volume scale factor = 3³ = 27. Volume = 40 × 27 = 1080 cm³.\n• Cubes the length scale factor: 27 (1)\n• 1080 cm³ (1)"
      }
    ],
    "amber": [
      {
        "q": "Two mathematically similar vases have volumes 320 cm³ and 1080 cm³. The larger vase is 24 cm tall and has a surface area of 540 cm². Work out (a) the height and (b) the surface area of the smaller vase.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "The volume scale factor from large to small is 320/1080 = 8/27, so the length scale factor is 2/3. (a) 24 × 2/3 = 16 cm. (b) 540 × (2/3)² = 540 × 4/9 = 240 cm².\n• 320/1080 = 8/27 (1)\n• Length scale factor 2/3 (1)\n• 16 cm (1)\n• 240 cm² (1)"
      },
      {
        "q": "Triangles ABC and PQR are mathematically similar, with A corresponding to P, B to Q and C to R. AB = 6 cm, BC = 9 cm, AC = 7.5 cm and PQ = 10 cm. Work out the lengths of QR and PR, and the perimeter of triangle PQR.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Scale factor = 10 ÷ 6 = 5/3. QR = 9 × 5/3 = 15 cm. PR = 7.5 × 5/3 = 12.5 cm. Perimeter = 10 + 15 + 12.5 = 37.5 cm.\n• Scale factor 5/3 (1)\n• QR = 15 cm (1)\n• PR = 12.5 cm (1)\n• Perimeter 37.5 cm (1)"
      },
      {
        "q": "In triangle PQR, S lies on PQ and T lies on PR so that ST is parallel to QR. PS = 5 cm, SQ = 3 cm, ST = 6 cm and PT = 4 cm. Work out the length of QR and the length of TR.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Triangles PST and PQR are similar (corresponding angles). PQ = 8 cm, so scale factor = 8 ÷ 5 = 1.6.\nQR = 6 × 1.6 = 9.6 cm. PR = 4 × 1.6 = 6.4 cm, so TR = 6.4 − 4 = 2.4 cm.\n• Scale factor 1.6 (1)\n• QR = 9.6 cm (1)\n• PR = 6.4 cm (1)\n• TR = 2.4 cm (1)"
      },
      {
        "q": "Two jugs are mathematically similar. Their heights are 12 cm and 18 cm. The smaller jug holds 0.8 litres. The larger jug has a surface area of 540 cm². Work out the capacity of the larger jug and the surface area of the smaller jug.",
        "marks": 5,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Length scale factor = 18 ÷ 12 = 1.5. Volume scale factor = 1.5³ = 3.375, capacity = 0.8 × 3.375 = 2.7 litres.\nArea scale factor = 1.5² = 2.25, smaller surface area = 540 ÷ 2.25 = 240 cm².\n• Length scale factor 1.5 (1)\n• Volume scale factor 3.375 (1)\n• 2.7 litres (1)\n• Area scale factor 2.25 (1)\n• 240 cm² (1)"
      }
    ],
    "red": [
      {
        "q": "In triangle ABC, D lies on AB and E lies on AC, with DE parallel to BC. AD = 6 cm, DB = x cm, DE = 8 cm and BC = 20 cm.\n(a) Show that triangles ADE and ABC are similar.\n(b) Work out x.\n(c) The area of triangle ADE is 18 cm². Work out the area of the trapezium DBCE.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) Angle A is in both triangles. Angle ADE = angle ABC and angle AED = angle ACB, because corresponding angles on parallel lines are equal. All three angles match, so the triangles are similar. (b) The scale factor is 20 ÷ 8 = 2.5, so AB = 15 and x = 9. (c) Area ABC = 18 × 2.5² = 112.5, so the trapezium is 112.5 − 18 = 94.5 cm².\n• Common angle A (1)\n• Corresponding angles equal, so similar (1)\n• x = 9 (1)\n• 18 × 2.5² = 112.5 (1)\n• 94.5 cm² (1)"
      },
      {
        "q": "ABCD is a trapezium with AB parallel to DC. The diagonals AC and BD meet at X. AB = 12 cm, DC = 8 cm, AX = 9 cm and BD = 20 cm. Show that triangles ABX and CDX are similar, and work out the lengths of CX and DX.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Angle XAB = angle XCD (alternate angles, AB ∥ DC). Angle XBA = angle XDC (alternate angles). Angle AXB = angle CXD (vertically opposite). So triangles ABX and CDX are similar.\nScale factor from ABX to CDX = 8 ÷ 12 = ⅔. CX = 9 × ⅔ = 6 cm.\nDX = ⅔ × BX and BX + DX = 20, so (5/3) × BX = 20, BX = 12 cm and DX = 8 cm.\n• Pair of equal angles with reason (1)\n• Second pair with reason and conclusion similar (1)\n• Scale factor ⅔ (or 1.5) (1)\n• CX = 6 cm (1)\n• Forms BX + ⅔BX = 20 or equivalent (1)\n• DX = 8 cm (1)"
      }
    ]
  },
  "4.6": {
    "name": "Speed, Density & Pressure",
    "green": [
      {
        "q": "Change 1.8 m³ into litres.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "1 m³ = 1000 litres, so 1.8 × 1000 = 1800 litres.\n• Uses 1 m³ = 1000 litres (1)\n• 1800 litres (1)"
      },
      {
        "q": "A bus travels 42 miles in 1 hour 10 minutes. Work out its average speed in miles per hour.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "1 hour 10 minutes = 7/6 hours. Speed = 42 ÷ 7/6 = 36 mph.\n• 42 ÷ 1⅙ or 42 ÷ 70 × 60 (1)\n• 36 mph (1)"
      },
      {
        "q": "A block exerts a pressure of 250 N/m² on an area of 0.6 m². Work out the force exerted by the block.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Force = pressure × area = 250 × 0.6 = 150 N.\n• 250 × 0.6 (1)\n• 150 N (1)"
      },
      {
        "q": "Convert 90 km/h into metres per second. Show your working.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "90 km/h = 90 000 m in 3600 s\n• 90 × 1000 ÷ 3600 (1)\n• 25 m/s (1)"
      }
    ],
    "amber": [
      {
        "q": "Sofia drives 156 km at an average speed of 78 km/h. She stops for 20 minutes. She then drives 64 km in 50 minutes. Work out her average speed for the whole journey, including the stop. Give your answer to 3 significant figures.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Time for first part = 156 ÷ 78 = 2 hours.\nTotal time = 2 h + 20 min + 50 min = 3 h 10 min = 3.1666… hours.\nTotal distance = 156 + 64 = 220 km.\nAverage speed = 220 ÷ 3.1666… = 69.47… = 69.5 km/h.\n• 156 ÷ 78 = 2 hours (1)\n• Total time 3 h 10 min or 19/6 hours (1)\n• 220 ÷ 3.1666… (1)\n• 69.5 km/h (1)"
      },
      {
        "q": "Pack A contains 12 cans of lemonade, each 330 ml. It normally costs £5.40 but has 20% off. Pack B is a single 2 litre bottle costing £2.30. Which pack is better value? You must show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Pack A: price = 0.8 × 5.40 = £4.32 for 12 × 330 = 3960 ml = 3.96 litres, so £4.32 ÷ 3.96 = £1.09 per litre.\nPack B: £2.30 ÷ 2 = £1.15 per litre.\nPack A is better value.\n• Sale price £4.32 (1)\n• Total volume 3960 ml or 3.96 litres (1)\n• Both unit prices, e.g. £1.09 and £1.15 per litre (1)\n• Pack A with correct comparison (1)"
      },
      {
        "q": "Orange juice is sold in three sizes: 250 ml for £1.20, 400 ml for £1.80 and 1 litre for £4.70. Which size is the best value? Show your working.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Cost per 100 ml: 250 ml → 120 ÷ 2.5 = 48p; 400 ml → 180 ÷ 4 = 45p; 1 litre → 470 ÷ 10 = 47p\n• Converts to a common unit (e.g. per 100 ml or per ml) (1)\n• Two correct unit costs (1)\n• All three correct unit costs (1)\n• 400 ml is the best value (1)"
      },
      {
        "q": "A straight-line graph shows a plumber’s charge, C pounds, for a job lasting h hours. It passes through (0, 45) and (3, 141). (a) Work out the gradient and explain what it represents. (b) Explain what the 45 represents. (c) Work out the charge for a 5-hour job.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Gradient = (141 − 45) ÷ 3 = 96 ÷ 3 = 32. C = 32h + 45, so a 5-hour job costs 32 × 5 + 45 = £205.\n• Gradient 32 (1)\n• £32 charged per hour (1)\n• £45 is a fixed call-out charge (1)\n• £205 (1)"
      }
    ],
    "red": [
      {
        "q": "A concrete block is a cuboid measuring 50 cm by 40 cm by 20 cm. Concrete has a density of 2400 kg/m³. The weight of the block in newtons is 10 × its mass in kg. Work out the greatest pressure, in N/m², that the block can exert on the ground.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Volume = 0.5 × 0.4 × 0.2 = 0.04 m³.\nMass = 2400 × 0.04 = 96 kg, so weight = 960 N.\nGreatest pressure uses the smallest face: 0.4 × 0.2 = 0.08 m².\nPressure = 960 ÷ 0.08 = 12 000 N/m².\n• Converts to metres or uses 1 m³ = 1 000 000 cm³ (1)\n• Volume 0.04 m³ (1)\n• Mass 96 kg (1)\n• Weight 960 N (1)\n• Smallest face area 0.08 m² (1)\n• 12 000 N/m² (1)"
      },
      {
        "q": "Ali drives 150 km from A to B. He drives the first 90 km at an average speed of 60 km/h and the rest at an average speed of 80 km/h. He also stops for 20 minutes. He leaves A at 09:40. (a) At what time does he arrive at B? (b) Work out his average speed for the whole journey, including the stop, to 1 decimal place.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "First part: 90 ÷ 60 = 1.5 h. Second part: 60 ÷ 80 = 0.75 h. Total = 2.25 h + 20 min = 2 h 35 min. 09:40 + 2 h 35 min = 12:15. Average speed = 150 ÷ (155/60) = 58.1 km/h.\n• 1.5 h for first part (1)\n• 0.75 h (45 min) for second part (1)\n• Total time 2 h 35 min (1)\n• Arrives 12:15 (1)\n• 150 ÷ 2.583… (1)\n• 58.1 km/h (1)"
      }
    ]
  },
  "5.1": {
    "name": "Vectors",
    "green": [
      {
        "q": "a = (−3, 4) and b = (5, −1). Work out a − 2b as a column vector.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "2b = (10, −2), so a − 2b = (−3 − 10, 4 − (−2)) = (−13, 6).\n• 2b = (10, −2) (1)\n• a − 2b = (−13, 6) (1)"
      },
      {
        "q": "Shape P has vertices (2, 3), (5, 3), (5, 5) and (2, 5). Shape Q has vertices (−1, −1), (2, −1), (2, 1) and (−1, 1). Describe fully the single transformation that maps shape P onto shape Q.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Every vertex moves 3 left and 4 down, e.g. (2, 3) → (−1, −1), and the shape keeps its size and orientation.\n• Translation (1)\n• by the vector (−3, −4) (1)"
      },
      {
        "q": "R is the point (−2, −3) and S is the point (4, 1). (a) Write down the column vector RS. (b) T is the point such that ST = RS. Work out the coordinates of T.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "(a) RS = (4 − (−2), 1 − (−3)) = (6, 4).\n(b) T = S + (6, 4) = (4 + 6, 1 + 4) = (10, 5).\n• Subtracts the coordinates of R from those of S (1)\n• RS = (6, 4) (1)\n• T = (10, 5) (1)"
      },
      {
        "q": "Is the vector 15a − 10b parallel to the vector 3a − 2b? Give a reason for your answer.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "15a − 10b = 5(3a − 2b), so it is 5 times the vector 3a − 2b.\n• Shows 15a − 10b = 5(3a − 2b) (1)\n• Yes: it is a scalar multiple, so the vectors are parallel (1)"
      }
    ],
    "amber": [
      {
        "q": "p = (k, 3) and q = (−2, m). Given that 2p + q = (8, 1), work out the values of k and m.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "2p = (2k, 6), so 2p + q = (2k − 2, 6 + m).\nTop: 2k − 2 = 8, so k = 5. Bottom: 6 + m = 1, so m = −5.\n• 2p + q = (2k − 2, 6 + m) (1)\n• k = 5 (1)\n• m = −5 (1)"
      },
      {
        "q": "OABC is a trapezium with O the origin. OA = a, OC = c and CB = 3a. M is the midpoint of CB. Find, in terms of a and c, (i) OB (ii) AB (iii) OM (iv) AM. Give each answer in its simplest form.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "OB = OC + CB = c + 3a. AB = AO + OB = −a + c + 3a = 2a + c.\nCM = ½ × 3a = 1.5a, so OM = c + 1.5a. AM = AO + OM = −a + c + 1.5a = 0.5a + c.\n• OB = 3a + c (1)\n• AB = 2a + c (1)\n• OM = 1.5a + c (1)\n• AM = 0.5a + c (1)"
      },
      {
        "q": "O is the origin, OA = a and OB = b. P is the point on AB such that AP : PB = 3 : 5. Find vector OP in terms of a and b, giving your answer in its simplest form.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "AB = b − a. AP : PB = 3 : 5 gives 8 parts, so AP = ⅜(b − a).\nOP = OA + AP = a + ⅜b − ⅜a = ⅝a + ⅜b.\n• AB = b − a (1)\n• AP = ⅜(b − a) (1)\n• OP = a + ⅜(b − a) (1)\n• OP = ⅝a + ⅜b (1)"
      },
      {
        "q": "a = (4, −2) and b = (1, 3). (a) Work out 2a − b as a column vector. (b) Find the vector d such that a + 2d = b.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 2a = (8, −4), so 2a − b = (8 − 1, −4 − 3) = (7, −7).\n(b) 2d = b − a = (1 − 4, 3 − (−2)) = (−3, 5), so d = (−1.5, 2.5).\n• 2a = (8, −4) (1)\n• 2a − b = (7, −7) (1)\n• 2d = b − a = (−3, 5) (1)\n• d = (−1.5, 2.5) (1)"
      }
    ],
    "red": [
      {
        "q": "OAB is a triangle. OA = 6a and OB = 6b. P is the point on AB such that AP : PB = 1 : 2. The point C is such that OC = 10a + 5b. Prove that O, P and C lie on a straight line, and find the ratio OP : PC.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "AB = 6b − 6a. AP = ⅓(6b − 6a) = 2b − 2a.\nOP = OA + AP = 6a + 2b − 2a = 4a + 2b = 2(2a + b).\nOC = 10a + 5b = 5(2a + b), so OC = 2.5 × OP. OP and OC are parallel and both pass through O, so O, P and C are collinear.\nOP : OC = 2 : 5, so OP : PC = 2 : 3.\n• AB = 6b − 6a (1)\n• AP = 2b − 2a (1)\n• OP = 4a + 2b (1)\n• OC = 5(2a + b), a multiple of OP (1)\n• Parallel with common point O, so collinear (1)\n• OP : PC = 2 : 3 (1)"
      },
      {
        "q": "A robot moves on a grid using two moves: move a = (5, −2) and move b = (−3, 4). It makes m moves of type a and n moves of type b, and its overall translation is (−1, 6). Work out the values of m and n.",
        "marks": 5,
        "tier": "red",
        "higher": false,
        "modelAnswer": "ma + nb = (5m − 3n, −2m + 4n) = (−1, 6).\nFrom the bottom: −2m + 4n = 6, so m = 2n − 3.\nSubstitute in the top: 5(2n − 3) − 3n = −1, so 7n − 15 = −1, 7n = 14, n = 2, then m = 1.\nCheck: (5, −2) + 2(−3, 4) = (−1, 6).\n• 5m − 3n = −1 (1)\n• −2m + 4n = 6 (1)\n• Correct method to eliminate or substitute (1)\n• n = 2 (1)\n• m = 1 (1)"
      }
    ]
  },
  "5.2": {
    "name": "Transformations",
    "green": [
      {
        "q": "The point (5, −3) is rotated 90° anticlockwise about the origin. Work out the coordinates of its image.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "A 90° anticlockwise rotation about O maps (x, y) to (−y, x). So (5, −3) maps to (3, 5).\n• Correct rule or method, e.g. a sketch or (x, y) → (−y, x) (1)\n• (3, 5) (1)"
      },
      {
        "q": "Triangle A has vertices (1, 1), (3, 1) and (1, 4). Triangle B has vertices (3, 3), (7, 3) and (3, 9). Describe fully the single transformation that maps triangle A onto triangle B.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Side (1, 1)–(3, 1) has length 2; the matching side of B, (3, 3)–(7, 3), has length 4, so the scale factor is 2. Lines joining (1, 1) to (3, 3), (3, 1) to (7, 3) and (1, 4) to (3, 9) all pass through (−1, −1), e.g. (−1, −1) + 2 × (2, 2) = (3, 3).\n• Enlargement (1)\n• Scale factor 2 (1)\n• Centre (−1, −1) (1)"
      },
      {
        "q": "The point (−1, 4) is translated by the column vector (3, −5). Work out the coordinates of its image.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "x: −1 + 3 = 2, y: 4 + (−5) = −1\n• Adds the vector components to the coordinates (1)\n• Image (2, −1) (1)"
      },
      {
        "q": "Describe fully the single transformation that maps a shape to its image when reflected in the line y = −x.",
        "marks": 2,
        "tier": "green",
        "modelAnswer": "• Reflection (1)\n• In the line y = −x (1)"
      }
    ],
    "amber": [
      {
        "q": "Triangle T has vertices (1, 1), (3, 1) and (1, 2). T is enlarged by scale factor 3 with centre (0, 0) to give triangle U.\n(a) Write down the vertices of U.\n(b) Describe fully the single transformation that maps U back onto T.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) Multiply each coordinate by 3: (3, 3), (9, 3) and (3, 6). (b) An enlargement with scale factor 1/3 and centre (0, 0).\n• One vertex correct (1)\n• (3, 3), (9, 3) and (3, 6) (1)\n• Enlargement, centre (0, 0) (1)\n• Scale factor 1/3 (1)"
      },
      {
        "q": "Triangle A has vertices (2, 3), (3, 3) and (2, 5). Triangle B has vertices (−1, 0), (−3, 0) and (−1, −4). Describe fully the single transformation that maps triangle A onto triangle B.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Side (2, 3)–(3, 3) has length 1 and the matching side (−1, 0)–(−3, 0) has length 2, pointing the opposite way, so the scale factor is −2. Centre: C = (P′ − kP) ÷ (1 − k) = ((−1, 0) − (−2)(2, 3)) ÷ 3 = (3, 6) ÷ 3 = (1, 2). Check: (1, 2) + (−2)(1, 3) = (−1, −4) for the vertex (2, 5).\n• Enlargement (1)\n• Size of scale factor 2 (1)\n• Scale factor negative, i.e. −2 (1)\n• Centre (1, 2) (1)"
      },
      {
        "q": "Triangle T has vertices (1, 2), (3, 2) and (3, 5). T is reflected in the x-axis to give T′. T′ is then rotated 90° anticlockwise about the origin to give T″. Describe fully the single transformation that maps T onto T″.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Reflect in x-axis: (1, −2), (3, −2), (3, −5). Rotate 90° anticlockwise, (x, y) → (−y, x): (2, 1), (2, 3), (5, 3). Overall (x, y) → (y, x), which is a reflection in the line y = x.\n• Correct vertices of T′ (1)\n• Correct vertices of T″ (1)\n• Reflection (1)\n• in the line y = x (1)"
      },
      {
        "q": "Describe fully the single transformation that maps triangle A with vertices (1,1), (3,1), (3,4) to triangle B with vertices (−1,1), (−3,1), (−3,4). (Show your working clearly)",
        "marks": 3,
        "tier": "amber",
        "modelAnswer": "• Reflection (1)\n• In the y-axis (x = 0) — each x-coordinate has been negated (1)\n• y-coordinates unchanged, confirming this is a reflection in the y-axis (1)"
      }
    ],
    "red": [
      {
        "q": "Shape A has vertices at (1,0), (3,0), (3,2), (1,2). It is first reflected in the line y = x, then rotated 90° clockwise about the origin. Find the final coordinates. Show all steps, and describe the single equivalent transformation.",
        "marks": 7,
        "tier": "red",
        "modelAnswer": "Reflection in y = x: (x, y) → (y, x):\n• (1,0)→(0,1), (3,0)→(0,3), (3,2)→(2,3), (1,2)→(2,1) (1)\nRotation 90° clockwise: (x, y) → (y, −x):\n• (0,1)→(1,0), (0,3)→(3,0), (2,3)→(3,−2), (2,1)→(1,−2) (2)\nFinal vertices: (1,0), (3,0), (3,−2), (1,−2) (1)\nSingle equivalent transformation:\n• Compare original to final: (x,y) → (x, −y) (1)\n• This is a reflection in the x-axis (1)\n• Confirmed by checking each point (1)"
      },
      {
        "q": "A student performs a rotation 180° about the origin on the point (a, b) and claims the result is the same as reflecting in both axes. Evaluate this claim. Show algebraically that both give the same image, and state whether the two transformations are always equivalent.",
        "marks": 5,
        "tier": "red",
        "modelAnswer": "Rotation 180°: (a, b) → (−a, −b) (1)\nReflect in x-axis: (a, b) → (a, −b) (1)\nReflect in y-axis: (a, −b) → (−a, −b) (1)\nSame result: (−a, −b) — claim is correct (1)\n• Yes, the two transformations are always equivalent for any point (a, b) (1)"
      }
    ]
  },
  "6.1": {
    "name": "Statistical Diagrams",
    "green": [
      {
        "q": "The class 20 < t ≤ 35 on a histogram has frequency 48. Work out the frequency density of this class.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "The class width is 35 − 20 = 15, so the frequency density is 48 ÷ 15 = 3.2.\n• 48 ÷ 15 (1)\n• 3.2 (1)"
      },
      {
        "q": "A pie chart represents 120 people. Work out the angle of the sector that represents 45 people.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "360 ÷ 120 = 3° per person, so 45 × 3 = 135°.\n• 360 ÷ 120 = 3 (1)\n• 135° (1)"
      },
      {
        "q": "In a pictogram, one ticket symbol represents 6 tickets sold. Friday shows 2½ symbols, Saturday shows 4 symbols and Sunday shows 3⅓ symbols. Work out the total number of tickets sold over the three days.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Friday 2.5 × 6 = 15; Saturday 4 × 6 = 24; Sunday 3 × 6 + 6 ÷ 3 = 18 + 2 = 20. Total = 15 + 24 + 20 = 59 tickets.\n• Friday 15 (1)\n• Saturday 24 and Sunday 20 (1)\n• Total 59 (1)"
      },
      {
        "q": "A histogram has a bar of width 4 cm and height (frequency density) 2.5. State the frequency represented by this bar.",
        "marks": 1,
        "tier": "green",
        "modelAnswer": "• Frequency = frequency density × class width = 2.5 × 4 = 10 (1)"
      }
    ],
    "amber": [
      {
        "q": "45 people were asked which streaming service they use most: 18 chose Service A, 12 chose Service B, 9 chose Service C and 6 chose other. Work out the angles needed to draw a pie chart.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "360 ÷ 45 = 8° per person.\nA: 18 × 8 = 144°; B: 12 × 8 = 96°; C: 9 × 8 = 72°; other: 6 × 8 = 48°. Check: 144 + 96 + 72 + 48 = 360°.\n• 360 ÷ 45 = 8 (1)\n• A 144° (1)\n• B 96° and C 72° (1)\n• Other 48° (1)"
      },
      {
        "q": "In a survey, 25 people chose apple, 40 banana, 15 orange and 10 grapes as their favourite fruit. Work out the angles needed to draw a pie chart.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Total = 25 + 40 + 15 + 10 = 90. 360 ÷ 90 = 4° per person.\nApple 25 × 4 = 100°, banana 40 × 4 = 160°, orange 15 × 4 = 60°, grapes 10 × 4 = 40°. Check: 100 + 160 + 60 + 40 = 360°.\n• 360 ÷ 90 = 4 (1)\n• Apple 100° (1)\n• Banana 160° (1)\n• Orange 60° and grapes 40° (1)"
      },
      {
        "q": "A pie chart shows that 30% of 240 students prefer football. Show that this represents 72 students and calculate the angle of the football sector.",
        "marks": 3,
        "tier": "amber",
        "modelAnswer": "• 30% of 240 = 0.3 × 240 = 72 ✓ (1)\n• Angle = (72/240) × 360° (1)\n• = 0.3 × 360° = 108° (1)"
      },
      {
        "q": "The times taken by 66 people to complete a survey are grouped: 0 < t ≤ 10: 8, 10 < t ≤ 15: 15, 15 < t ≤ 20: 17, 20 < t ≤ 30: 16, 30 < t ≤ 50: 10 (minutes).\n(a) Work out the frequency density for each class.\n(b) Estimate the number of people who took between 12 and 25 minutes.",
        "marks": 5,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "(a) 8 ÷ 10 = 0.8; 15 ÷ 5 = 3; 17 ÷ 5 = 3.4; 16 ÷ 10 = 1.6; 10 ÷ 20 = 0.5.\n(b) 12 to 15: 3 × 3 = 9; 15 to 20: 17; 20 to 25: 5 × 1.6 = 8. Estimate = 9 + 17 + 8 = 34 people.\n• At least three frequency densities correct (1)\n• All five correct (1)\n• 9 from 12 to 15 (1)\n• 8 from 20 to 25 (1)\n• 34 (1)"
      }
    ],
    "red": [
      {
        "q": "The times, t minutes, that 100 people waited are: 0 < t ≤ 5, 12 people; 5 < t ≤ 10, 23; 10 < t ≤ 15, 35; 15 < t ≤ 20, 20; 20 < t ≤ 30, 10.\n(a) Write down the cumulative frequencies.\n(b) Say where you would plot the point for the third class.\n(c) A cumulative frequency graph is drawn. Explain how to use it to estimate the number who waited more than 18 minutes.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) 12, 35, 70, 90, 100. (b) At (15, 70), the top end of the class. (c) Go up from 18 on the time axis to the curve, read across to the cumulative frequency (about 82), and subtract it from 100 to get about 18 people.\n• 12, 35, 70, 90, 100 (1)\n• (15, 70) (1)\n• Reads up from 18 to the curve (1)\n• Reads the cumulative frequency (1)\n• Subtracts it from 100 (1)"
      },
      {
        "q": "A histogram shows the masses of 80 parcels. The bar for 0 < m ≤ 2 has frequency density 5. The bar for 2 < m ≤ 5 has frequency density 14. The bar for 5 < m ≤ 10 has frequency density x.\n(a) Work out x.\n(b) Estimate the number of parcels heavier than 4 kg.",
        "marks": 5,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) Frequency = density × width: 5 × 2 = 10 and 14 × 3 = 42. That leaves 80 − 52 = 28, so x = 28 ÷ 5 = 5.6. (b) From 4 to 5 kg there are about 14 × 1 = 14 parcels, and there are 28 above 5 kg. The estimate is 42.\n• 10 and 42 (1)\n• 28 (1)\n• x = 5.6 (1)\n• 14 × 1 (1)\n• 42 (1)"
      }
    ]
  },
  "6.2": {
    "name": "Averages & Spread",
    "green": [
      {
        "q": "Work out the mean and the range of 14, 9, 21, 6, 15.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Mean = (14 + 9 + 21 + 6 + 15) ÷ 5 = 65 ÷ 5 = 13. Range = 21 − 6 = 15.\n• Mean 13 (1)\n• Range 15 (1)"
      },
      {
        "q": "The mean of four numbers is 9. Three of the numbers are 7, 12 and 5. Work out the fourth number.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Total = 4 × 9 = 36. 7 + 12 + 5 = 24, so the fourth number is 36 − 24 = 12.\n• Total 36 (1)\n• 12 (1)"
      },
      {
        "q": "Work out the interquartile range of 11, 13, 16, 18, 20, 23, 27.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "n = 7, so LQ is the 2nd value = 13 and UQ is the 6th value = 23. IQR = 23 − 13 = 10.\n• LQ 13 and UQ 23 (1)\n• IQR 10 (1)"
      },
      {
        "q": "The number of books read last month by 20 pupils is: 1 book – 6 pupils, 2 books – 9 pupils, 3 books – 3 pupils, 4 books – 2 pupils. Work out the mean number of books read.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "f × x: 6, 18, 9, 8. Σfx = 41. Mean = 41 ÷ 20 = 2.05 books.\n• Products 6, 18, 9, 8 (1)\n• Σfx = 41 (1)\n• Mean 2.05 (1)"
      }
    ],
    "amber": [
      {
        "q": "The masses of 50 apples are grouped: 80 < m ≤ 100: 7, 100 < m ≤ 120: 18, 120 < m ≤ 140: 16, 140 < m ≤ 160: 9 (grams).\n(a) Write down the modal class.\n(b) Work out an estimate for the mean mass.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) 100 < m ≤ 120.\n(b) Midpoints 90, 110, 130, 150. Σfx = 630 + 1980 + 2080 + 1350 = 6040. Mean ≈ 6040 ÷ 50 = 120.8 g.\n• Modal class 100 < m ≤ 120 (1)\n• Midpoints used (1)\n• Σfx = 6040 (1)\n• 120.8 g (1)"
      },
      {
        "q": "Class P's scores in a quiz were 12, 15, 9, 18, 14, 16, 14. Class Q's scores had a median of 11 and a range of 15. Compare the scores of the two classes.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Class P in order: 9, 12, 14, 14, 15, 16, 18. Median = 14, range = 18 − 9 = 9.\nClass P had the higher median (14 > 11), so P scored better on average. Class P had the smaller range (9 < 15), so P's scores were more consistent.\n• Median 14 (1)\n• Range 9 (1)\n• Compares averages in context (1)\n• Compares spread in context (1)"
      },
      {
        "q": "The mean of 8 numbers is 14. Two more numbers are added and the mean of all 10 numbers is 15. Work out the mean of the two numbers that were added.",
        "marks": 3,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Original total = 8 × 14 = 112. New total = 10 × 15 = 150. The two numbers add to 150 − 112 = 38, so their mean is 38 ÷ 2 = 19.\n• 112 (1)\n• 150 (1)\n• 19 (1)"
      },
      {
        "q": "The lengths of 40 worms (cm) are grouped: 0 < l ≤ 5: 4, 5 < l ≤ 10: 11, 10 < l ≤ 15: 15, 15 < l ≤ 20: 10. (a) Work out an estimate for the mean length. (b) Write down the modal class. (c) Which class contains the median?",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "(a) Midpoints 2.5, 7.5, 12.5, 17.5. Σfx = 10 + 82.5 + 187.5 + 175 = 455. Mean ≈ 455 ÷ 40 = 11.375 ≈ 11.4 cm.\n(b) 10 < l ≤ 15.\n(c) Median is the 20.5th value; cumulative frequencies 4, 15, 30 so it is in 10 < l ≤ 15.\n• Midpoints × frequencies (1)\n• 11.4 cm (accept 11.375) (1)\n• Modal class 10 < l ≤ 15 (1)\n• Median class 10 < l ≤ 15 (1)"
      }
    ],
    "red": [
      {
        "q": "The revision times of 80 Year 11 students last week are: 0 < t ≤ 2: 6, 2 < t ≤ 4: 16, 4 < t ≤ 6: 25, 6 < t ≤ 8: 21, 8 < t ≤ 10: 12 (hours).\n(a) Draw a cumulative frequency graph and use it to estimate the median and the interquartile range.\n(b) For Year 10 students, the median was 4.2 hours and the interquartile range was 4.5 hours. Compare the revision times of the two year groups.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "(a) Cumulative frequencies 6, 22, 47, 68, 80, plotted at (2, 6), (4, 22), (6, 47), (8, 68), (10, 80), starting at (0, 0).\nMedian: read at 40 → about 5.4 hours. LQ: read at 20 → about 3.75 hours. UQ: read at 60 → about 7.2 hours. IQR ≈ 7.2 − 3.75 ≈ 3.5 hours.\n(b) Year 11 have a higher median (5.4 > 4.2), so they revised more on average. Year 11 have a smaller IQR (3.5 < 4.5), so their revision times were more consistent.\n• Cumulative frequencies plotted at upper class boundaries (1)\n• Median in range 5.2 to 5.6 (1)\n• LQ 3.6 to 3.9 and UQ 7.1 to 7.4 (1)\n• IQR in range 3.2 to 3.8 (1)\n• Compares medians in context (1)\n• Compares IQRs in context (1)"
      },
      {
        "q": "The journey times of 25 trips along Route X and 25 trips along Route Y are grouped (minutes):\nRoute X: 0 < t ≤ 20: 3, 20 < t ≤ 40: 6, 40 < t ≤ 60: 9, 60 < t ≤ 80: 5, 80 < t ≤ 100: 2.\nRoute Y: 0 < t ≤ 20: 1, 20 < t ≤ 40: 4, 40 < t ≤ 60: 8, 60 < t ≤ 80: 9, 80 < t ≤ 100: 3.\nWork out an estimate for the mean of each route, write down each modal class, and decide which route is quicker.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "Midpoints 10, 30, 50, 70, 90.\nRoute X: Σfx = 30 + 180 + 450 + 350 + 180 = 1190, mean ≈ 1190 ÷ 25 = 47.6 minutes. Modal class 40 < t ≤ 60.\nRoute Y: Σfx = 10 + 120 + 400 + 630 + 270 = 1430, mean ≈ 1430 ÷ 25 = 57.2 minutes. Modal class 60 < t ≤ 80.\nRoute X is quicker on average: its estimated mean (47.6) and modal class are both lower.\n• Midpoints used (1)\n• Route X Σfx = 1190 (1)\n• Route X mean 47.6 (1)\n• Route Y mean 57.2 (1)\n• Both modal classes correct (1)\n• Route X quicker, with reason (1)"
      }
    ]
  },
  "6.3": {
    "name": "Probability",
    "green": [
      {
        "q": "A bag contains 3 red, 5 blue and 12 green counters. One counter is taken at random. Work out the probability that it is not green.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Not green = 3 + 5 = 8 counters out of 20. P = 8/20 = 2/5.\n• 8 counters are not green, out of 20 (1)\n• 2/5 (1)"
      },
      {
        "q": "A spinner is spun 250 times and lands on 5 on 45 occasions. Estimate the probability that it lands on 5, and the number of times it would land on 5 in 1000 spins.",
        "marks": 2,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Relative frequency = 45/250 = 0.18. Expected in 1000 spins = 0.18 × 1000 = 180.\n• 0.18 (1)\n• 180 (1)"
      },
      {
        "q": "Two fair four-sided spinners are each numbered 1, 2, 3 and 4. Both are spun and the scores are added. Work out the probability that the total is a prime number.",
        "marks": 3,
        "tier": "green",
        "higher": false,
        "modelAnswer": "Sample space: 16 equally likely outcomes. Prime totals: 2 from (1, 1); 3 from (1, 2), (2, 1); 5 from (1, 4), (4, 1), (2, 3), (3, 2); 7 from (3, 4), (4, 3) — 9 outcomes. P = 9/16.\n• Uses a 4 × 4 sample space of 16 outcomes (1)\n• Identifies the 9 outcomes with a prime total (1)\n• 9/16 (1)"
      },
      {
        "q": "In a group of 30 people, 14 drink tea, 18 drink coffee and 5 drink both. A person who drinks coffee is chosen at random. Work out the probability that this person also drinks tea.",
        "marks": 2,
        "tier": "green",
        "higher": true,
        "modelAnswer": "Restrict to the 18 coffee drinkers; 5 of them also drink tea. P(tea | coffee) = 5/18.\n• Uses 18 coffee drinkers as the denominator (1)\n• 5/18 (1)"
      }
    ],
    "amber": [
      {
        "q": "The probability that a hockey team wins any match is 0.7. The team plays two matches and the results are independent. Use a tree diagram to work out the probability that the team wins at least one of the two matches.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "Tree: first match W 0.7 / not W 0.3; second match W 0.7 / not W 0.3 on each branch.\nP(no wins) = 0.3 × 0.3 = 0.09, so P(at least one win) = 1 − 0.09 = 0.91.\n(Or 0.49 + 0.21 + 0.21 = 0.91.)\n• Correct branch probabilities 0.7 and 0.3 on both sets of branches (1)\n• Multiplies along branches, e.g. 0.3 × 0.3 (1)\n• Uses 1 − P(no wins) or adds the three winning outcomes (1)\n• 0.91 (1)"
      },
      {
        "q": "A drawer contains 4 white and 6 black socks. Leo takes two socks at random without replacement. Work out the probability that the two socks are the same colour.",
        "marks": 4,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "P(white, white) = 4/10 × 3/9 = 12/90. P(black, black) = 6/10 × 5/9 = 30/90.\nP(same colour) = 42/90 = 7/15.\n• Second-pick probabilities out of 9 (1)\n• 4/10 × 3/9 or 6/10 × 5/9 (1)\n• Adds both outcomes (1)\n• 42/90 = 7/15 (1)"
      },
      {
        "q": "150 members of a gym were surveyed. 90 are under 30 years old. 54 of the under-30s use the pool. 36 of the members aged 30 or over use the pool. (a) A member who uses the pool is chosen at random. Find the probability that they are under 30. (b) A member aged 30 or over is chosen at random. Find the probability that they do not use the pool.",
        "marks": 4,
        "tier": "amber",
        "higher": true,
        "modelAnswer": "Two-way table: pool users 54 under 30 + 36 aged 30+ = 90. Members aged 30+ = 150 − 90 = 60, so 60 − 36 = 24 of them do not use the pool.\n(a) 54/90 = 3/5. (b) 24/60 = 2/5.\n• Pool users total 90 (1)\n• (a) 54/90 = 3/5 (1)\n• 60 members aged 30+, of whom 24 do not use the pool (1)\n• (b) 24/60 = 2/5 (1)"
      },
      {
        "q": "There are 60 students in a year group. 30 study history, 25 study geography and 12 study neither. One student is chosen at random. Work out the probability that the student studies exactly one of the two subjects.",
        "marks": 5,
        "tier": "amber",
        "higher": false,
        "modelAnswer": "History or geography = 60 − 12 = 48. Both = 30 + 25 − 48 = 7. History only = 23, geography only = 18.\nExactly one = 23 + 18 = 41. P = 41/60.\n• 48 study at least one subject (1)\n• 7 study both (1)\n• History only 23 and geography only 18 (1)\n• 41 study exactly one (1)\n• 41/60 (1)"
      }
    ],
    "red": [
      {
        "q": "4% of the items made by a machine are faulty. A test correctly flags 95% of faulty items as faulty, but it also wrongly flags 10% of items that are not faulty. An item is chosen at random and the test flags it as faulty. Work out the probability that the item really is faulty. Give your answer to 3 significant figures.",
        "marks": 6,
        "tier": "red",
        "higher": true,
        "modelAnswer": "Use expected frequencies out of 10 000 items: 400 faulty, 9600 not faulty.\nFaulty and flagged = 95% of 400 = 380. Not faulty but flagged = 10% of 9600 = 960.\nTotal flagged = 380 + 960 = 1340. P(faulty | flagged) = 380/1340 = 19/67 = 0.284 (3 s.f.).\n• 400 faulty and 9600 not faulty (or 0.04 and 0.96 on a tree) (1)\n• 380 faulty items flagged (or 0.04 × 0.95 = 0.038) (1)\n• 960 good items flagged (or 0.96 × 0.1 = 0.096) (1)\n• 1340 flagged in total (or 0.134) (1)\n• Divides: 380 ÷ 1340 (1)\n• 0.284 (1)"
      },
      {
        "q": "A biased four-sided spinner is numbered 1, 2, 3 and 4. P(1) = 0.2, P(2) = 0.35, P(3) = x and P(4) = 2x. (a) Work out the value of x. (b) The spinner is spun twice. Work out the probability that it lands on 4 both times. (c) The spinner is spun 200 times. Work out an estimate for the number of times it lands on 3.",
        "marks": 6,
        "tier": "red",
        "higher": false,
        "modelAnswer": "(a) 0.2 + 0.35 + x + 2x = 1, so 3x = 0.45 and x = 0.15.\n(b) P(4) = 2 × 0.15 = 0.3, so P(4 then 4) = 0.3 × 0.3 = 0.09.\n(c) 0.15 × 200 = 30.\n• Forms 0.55 + 3x = 1 (1)\n• x = 0.15 (1)\n• P(4) = 0.3 (1)\n• 0.3 × 0.3 (1)\n• 0.09 (1)\n• 30 (1)"
      }
    ]
  }
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = { MATHS_EDEXCEL_IGCSE_WRITTEN };
}
