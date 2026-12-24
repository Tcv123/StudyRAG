## What this topic covers

"Choose a random sample" is easy to say. But how do you really **do** it? And how many people do you take from each group in a **stratified** sample? This topic shows you the method and the calculations.

## How to choose at random

First, give every member of the population a **number**. Then use one of these methods:

| Method | How? | Good for |
| **Names in a hat** | Equal pieces of paper, mix, draw without looking | **Small** groups |
| **Dice**, cards, coins | Each result stands for one person | Very **small** groups |
| **Random number table** | Read off digits in groups | Any size |
| **Calculator** or computer | **RanInt(1, 60)** or Ran# | Any size |

### Using a random number table

*Choose four different people from a list numbered 01 to 45. The random digits are 63 08 41 77 19 41 30 05.*

| Number | What do you do? |
| **63** | Too large: **ignore** it |
| **08** | ✓ |
| **41** | ✓ |
| **77** | Too large: **ignore** it |
| **19** | ✓ |
| **41** | **Repeat**: ignore it |
| **30** | ✓ Now you have four |

= The sample is **08, 41, 19 and 30**.

If the list has 480 names, use **three** digits: 001 to 480. All numbers must have the same number of digits, or some people would have no chance.

### Using Ran#

Ran# gives a decimal between 0 and 1. To get a whole number from 1 to 50, **multiply by 50** and **round up**.

= Ran# = 0.614: 0.614 × 50 = 30.7, so person **31** is chosen.

! Pointing at a list with your eyes closed isn't random. You're more likely to hit the **middle** of the page. People also can't make up random numbers in their heads, because they avoid repeats.

## Stratified samples

> A population is divided into groups called **strata** (one group is a **stratum**). A **stratified sample** contains the same **proportion** of each group as the population.

{{strata}}

The strata mustn't **overlap**, and everyone must belong to one of them. Typical strata are age groups, year groups, gender or regions.

**Number from a stratum = stratum size ÷ population × sample size**

*A village has 126 children, 414 adults under 65 and 180 older people. Take a stratified sample of 40.*

= Total: 126 + 414 + 180 = **720**.

| Group | Calculation | Number |
| Children | 126 ÷ 720 × 40 | **7** |
| Adults | 414 ÷ 720 × 40 | **23** |
| Older people | 180 ÷ 720 × 40 | **10** |

= Check: 7 + 23 + 10 = **40** ✓

Then choose the people **within** each group at **random**. Many students forget this step.

### Rounding

You can't ask 21.7 people, so **round** to the nearest whole number. Then check the **total**.

*133, 217 and 150 people, sample of 50.*

= 13.3, 21.7 and 15 → 13, 22 and 15. Total: **50** ✓

If the total is one too small or too large, change the group whose value was **closest** to being rounded the other way.

If a group is so small that it'd get 0 people, you can include **one** person, so that the group is represented.

### Working backwards

*In a stratified sample of 75 from 3,000 people, 18 are from the north. How many people in the population are from the north?*

= 18 ÷ 75 = 0.24. 0.24 × 3,000 = **720**.

### Stratifying by two categories (Higher)

Some questions use strata by **two** things, such as year **and** gender.

| | Boys | Girls |
| **Year 9** | 88 | 92 |
| **Year 10** | 76 | 84 |
| **Year 11** | 81 | 79 |

*There are 500 students. How many Year 9 boys are in a sample of 50?*

= 88 ÷ 500 × 50 = 8.8, so **9**.

Use the size of the **small** group (Year 9 boys) and the **whole** population.

## Why stratify?

| Advantages | Disadvantages |
| Every group is **represented** in the right proportion | You must know the **size** of each group |
| Results are usually more **accurate** if the groups differ | It takes more **time** |
| You can **compare** the groups | You need a **list** of each group |

If there are no groups that would give different answers, for example bottles from one machine, a **simple** random sample is enough.

**Equal** numbers from each group aren't fair if the groups have different sizes. If 95% of the customers are women, a sample of 40 women and 40 men gives the men far too much weight.

## How to use this in an answer

**Question type:** <<P>>.

*A hospital has 1,200 staff: 700 nurses, 200 doctors and 300 others. Describe how to take a stratified sample of 60. (4 marks)*

= 60 ÷ 1,200 = 5%, so I need 5% of each group: 35 nurses, 10 doctors and 15 others. I number the people in each group, for example the nurses from 1 to 700. Then I use a random number generator to choose 35 different numbers for the nurses. I ignore repeats. I do the same for the other two groups.

## Common mistakes

- Dividing by the **sample size** instead of the population.
- Forgetting to say that people within each group are chosen at **random**.
- Not checking that the numbers **add up** to the sample size.
- Counting the same random number **twice**.

## Check yourself

- Can you use a random number table correctly?
- Can you change Ran# into a whole number from 1 to n?
- Can you work out the number for each stratum?
- Can you work backwards from the sample to the population?
- Can you explain when a stratified sample is worth the effort?
