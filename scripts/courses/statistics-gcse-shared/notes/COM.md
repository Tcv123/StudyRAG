## What this topic covers

What's the chance that **both** buses are late? What's the chance that you're ill if a test is positive? Such questions combine **two or more** events. You need two pictures, the **Venn diagram** and the **tree diagram**, and a few rules.

## Venn diagrams

{{venn}}

*50 people were asked whether they drink tea or coffee. 30 drink tea, 27 drink coffee, and 12 drink both.*

Always start with the **overlap**:

1. Both: **12**
2. Only tea: 30 − 12 = **18**
3. Only coffee: 27 − 12 = **15**
4. Neither: 50 − 18 − 12 − 15 = **5**

| Question | Symbol | Answer |
| Tea **and** coffee | P(T ∩ C) | 12/50 |
| Tea **or** coffee (or both) | P(T ∪ C) | 45/50 |
| **Not** tea | P(T′) | 20/50 |

With **three** circles, start in the middle with "all three" and work outwards.

## The "or" rules

If two events are **mutually exclusive** (they can't both happen):

**P(A or B) = P(A) + P(B)**

If they **can** both happen, you would count the overlap twice. So subtract it once:

**P(A or B) = P(A) + P(B) − P(A and B)**

*P(tea or coffee)* = 30/50 + 27/50 − 12/50 = **45/50**, as in the diagram. This is called the **general addition law** (Higher).

## The "and" rule

> Two events are **independent** if one **doesn't affect** the probability of the other.

**P(A and B) = P(A) × P(B)**, but **only** if A and B are independent.

*A coin and a dice: P(heads and a 6)* = 1/2 × 1/6 = **1/12**.

You can also use the rule as a **test**. If P(A) = 0.4, P(B) = 0.5 and P(A and B) = 0.3, then 0.4 × 0.5 = 0.2 isn't 0.3. So A and B **aren't** independent.

! "Independent" and "mutually exclusive" are **not** the same. Two throws of a dice are independent. A 2 and a 5 in **one** throw are mutually exclusive.

## Tree diagrams

*Each of two buses is late with probability 0.2, independently.*

{{tree}}

- The branches from one point add up to **1**.
- **Multiply** along the branches.
- **Add** the results if there's more than one path.

= P(both late) = 0.2 × 0.2 = **0.04**. P(exactly one late) = 0.16 + 0.16 = **0.32**.

### "At least one"

**P(at least one) = 1 − P(none)**

= P(at least one bus late) = 1 − 0.64 = **0.36**.

### Without replacement

*A box has 7 milk chocolates and 5 dark ones. Tom eats two.*

After the first chocolate, there are only **11** left. So the second fractions change.

= P(both milk) = 7/12 × 6/11 = 42/132 = **0.318**.

= P(one of each) = 7/12 × 5/11 + 5/12 × 7/11 = 70/132 = **0.530**.

## Conditional probability

> A **conditional probability** is the probability of one event when you **know** that another has happened. **P(A | B)** means "the probability of A **given** B".

You look only at the cases in which B happened:

**P(A given B) = P(A and B) ÷ P(B)**

*How likely is it that a tea drinker also drinks coffee?*

= 30 people drink tea, and 12 of them drink coffee: 12/30 = **0.4**.

*And that a coffee drinker also drinks tea?*

= 12/27 = **0.44**. A different group, so a different answer!

### From a tree diagram

*Rain falls on 40% of days. Max cycles on 20% of wet days and 90% of dry days. He's cycling today. How likely is it that it's wet?*

= P(wet and cycles) = 0.4 × 0.2 = 0.08. P(cycles) = 0.08 + 0.6 × 0.9 = 0.62.

= P(wet, given cycles) = 0.08 ÷ 0.62 = **0.129**. Without the information, it would be 0.4.

### Are they independent?

If A and B are independent, then P(A given B) is the **same** as P(A).

*Of 90 customers under 30, 63 paid by phone. Of 110 customers aged 30 or over, 33 did.*

= 63/90 = 0.7, but 33/110 = 0.3. The probability depends on age, so the events **aren't** independent.

### A medical test

*2% of 10,000 people are ill. A test is positive for 95% of the ill and 4% of the healthy people.*

| | Ill | Healthy | Total |
| **Positive** | 190 | 392 | **582** |
| **Negative** | 10 | 9,408 | 9,418 |
| **Total** | 200 | 9,800 | 10,000 |

= P(ill, given positive) = 190/582 = **0.33**. Only a third of the people with a positive test are really ill!

The reason: there are so many more healthy people that even 4% of them are more than all the ill ones together. A table with **real numbers** makes such questions much easier.

## How to use this in an answer

**Question type:** <<C>>.

*Rain falls on 40% of days. Max cycles on 20% of wet days and 90% of dry days. Work out the probability that he cycles on a random day. (3 marks)*

= Wet and cycles: 0.4 × 0.2 = 0.08. Dry and cycles: 0.6 × 0.9 = 0.54. Total: 0.08 + 0.54 = **0.62**.

## Common mistakes

- Writing the total for tea (30) into the **"only tea"** region.
- Forgetting that the numbers change **without** replacement.
- Dividing by **everyone** in a "given that" question.
- **Adding** along the branches.

## Check yourself

- Can you fill in a Venn diagram and use ∩, ∪ and ′?
- Can you test whether events are independent?
- Can you use a tree diagram with and without replacement?
- Can you find a conditional probability from a table, a Venn diagram or a tree?
