## What this topic covers

"There's quite a strong correlation." But how strong is it exactly? A **correlation coefficient** gives the answer in one number. In Foundation papers, you **interpret** Spearman's coefficient. In Higher papers, you also **calculate** it and interpret Pearson's coefficient.

## Reading a correlation coefficient

> A **correlation coefficient** is a number from **−1 to 1**. It shows the **type** and the **strength** of a correlation.

{{coefficient}}

| Value | Meaning |
| **1** | **Perfect positive** correlation |
| About **0.8** | **Strong** positive |
| About **0.5** | **Moderate** positive |
| About **0.2** | **Weak** positive |
| **0** | **No** correlation |
| About **−0.8** | **Strong** negative |
| **−1** | **Perfect negative** correlation |

- The **sign** gives the type: positive or negative.
- The **size** gives the strength. −0.9 is **stronger** than 0.7, because it's further from 0.
- A value such as **1.4** is impossible. You must have made a mistake.

! For full marks, say what the value means in **context**. "Strong positive correlation: the more it rains, the more umbrellas are sold."

And remember: even 0.95 doesn't prove **causation**.

## Spearman's rank correlation coefficient

Spearman's coefficient doesn't use the values themselves but their **ranks**: 1st, 2nd, 3rd and so on. It shows whether two **orders** agree. It's ideal for two judges in a competition.

*Spearman's coefficient for two judges is 0.12. What does this mean?*

= There's almost no correlation, so the judges hardly agree about the order.

### Calculating it (Higher)

**rₛ = 1 − 6Σd² ÷ (n(n² − 1))**

Here **d** is the difference between the two ranks, and **n** is the number of pairs. The formula is on the Higher formula sheet.

1. **Rank** both lists in the **same** direction.
2. Find the **differences** d. Check: Σd = 0.
3. **Square** them and add them up.
4. Use the formula.
5. **Interpret** the result.

*Two judges rank six cakes.*

| Cake | Judge 1 | Judge 2 | d | d² |
| A | 1 | 2 | −1 | 1 |
| B | 2 | 1 | 1 | 1 |
| C | 3 | 3 | 0 | 0 |
| D | 4 | 6 | −2 | 4 |
| E | 5 | 4 | 1 | 1 |
| F | 6 | 5 | 1 | 1 |
| **Σ** | | | **0** | **8** |

= rₛ = 1 − 6 × 8 ÷ (6 × (36 − 1)) = 1 − 48 ÷ 210 = **0.771**.

= Fairly strong positive correlation: the two judges mostly agree.

! Don't forget the "1 −" at the start. If you get 0.229 here, the last step is missing.

### Equal values

If values are equal, each gets the **mean** of the ranks they share.

*40, 31, 31, 23, 18*

= 40 is 1st. The two 31s share the ranks 2 and 3, so both get **2.5**. 23 is 4th, and 18 is 5th.

### An example with real values

*Ages of motorbikes: 1, 2, 3, 4, 6, 8, 10 years. Prices: £6,200, £5,400, £5,900, £4,100, £3,300, £3,500, £1,200.*

= Age ranks: 1, 2, 3, 4, 5, 6, 7. Price ranks (1 = lowest): 7, 5, 6, 4, 2, 3, 1.

= d: −6, −3, −3, 0, 3, 3, 6. Σd² = 36 + 9 + 9 + 0 + 9 + 9 + 36 = 108.

= rₛ = 1 − 648 ÷ 336 = **−0.929**. Strong negative correlation: the older the motorbike, the **lower** its price.

## Pearson's coefficient (Higher)

> **Pearson's product moment correlation coefficient (PMCC)**, called **r**, shows how close the points are to a **straight line**.

You don't have to calculate it by hand. But you must be able to **interpret** it and explain how it **differs** from Spearman's.

| | Spearman's | Pearson's |
| **Uses** | **Ranks** | The actual **values** |
| **Shows** | Whether two **orders** agree | Whether the relationship is **linear** |
| **±1 means** | The points always rise (or always fall) | The points lie exactly on a **straight line** |
| **Outliers** | Hardly affect it | Can change it **a lot** |
| **Good for** | Judges, ratings, curves | Measured values with a straight-line trend |

*Bacteria are counted every week. Spearman's coefficient is 1, and Pearson's is 0.78. Why?*

= The number rises **every** week, so the ranks agree perfectly. But the growth follows a **curve** and not a straight line, so Pearson's is lower.

Neither coefficient depends on the **units**. It makes no difference whether you measure in centimetres or metres.

### Small samples

With only **five** pairs, a coefficient of 0.8 can easily occur by chance. With 600 pairs, even 0.7 is strong evidence. So always look at **n** too.

## Comparing two coefficients

*Spearman's coefficient is 0.87 for maths and physics marks, and 0.21 for maths and art marks.*

= Both are positive. But maths and physics are **strongly** related: good mathematicians are usually good at physics too. Maths and art marks are hardly related.

## How to use this in an answer

**Question type:** <<X>>.

*Spearman's coefficient for the prices and customer ratings of ten kettles is 0.15. Interpret this value. (2 marks)*

= There's a very weak positive correlation. So dearer kettles don't get clearly better ratings than cheap ones.

## Common mistakes

- Thinking that **−0.9** is weaker than 0.2.
- Ranking one list from the **top** and the other from the **bottom**.
- Forgetting to **square** d, or forgetting "1 −".
- Writing "strong correlation" without the **type** and the **context**.

## Check yourself

- Can you interpret any value from −1 to 1?
- Can you rank data with equal values?
- Can you calculate Spearman's coefficient step by step?
- Can you explain two differences between Spearman's and Pearson's?
