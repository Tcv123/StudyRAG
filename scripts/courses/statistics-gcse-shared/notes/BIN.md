## What this topic covers

You guess all 5 questions in a multiple-choice test. How likely is it that you get at least one right? The **binomial distribution** answers questions like this. It counts how often something happens in a **fixed number** of trials. **This topic is only for the Higher tier.**

## When can you use it?

> **B(n, p)** is a **binomial distribution** with **n** trials and a probability of success **p** in each trial.

Four conditions must be true:

| Condition | Example: 10 throws of a dice, counting sixes |
| A **fixed number** of trials | n = 10 |
| Only **two outcomes** | "Six" or "not six" |
| The trials are **independent** | One throw doesn't affect the next |
| The probability is **constant** | p = 1/6 every time |

"**Success**" is simply the outcome that you're counting. It can be something bad, such as a faulty bulb. The probability of failure is **q = 1 − p**.

### When doesn't it fit?

| Situation | Reason |
| Cards taken **without** putting them back | p **changes**, the draws aren't independent |
| Throwing a dice **until** a six comes | The number of trials **isn't fixed** |
| How many of 10 **friends** catch a cold | They infect each other: **not independent** |
| The total **score** of ten throws | More than two outcomes |

! Always give the reason in **context**: "The friends may infect each other, so the trials aren't independent."

## Working out probabilities

*A coin is thrown four times. What's the probability of exactly three heads?*

Each single result, such as HHHT, has the probability (1/2)⁴ = 1/16. There are **4** such results: HHHT, HHTH, HTHH, THHH.

= P(X = 3) = 4 × 1/16 = **0.25**.

In general:

**P(X = x) = number of ways × pˣ × q⁽ⁿ⁻ˣ⁾**

### The number of ways

You can read it from **Pascal's triangle** or use the **nCr** button of your calculator.

| n | Number of ways for 0, 1, 2, … successes |
| 2 | 1, 2, 1 |
| 3 | 1, 3, 3, 1 |
| 4 | 1, 4, 6, 4, 1 |
| 5 | 1, 5, 10, 10, 5, 1 |
| 6 | 1, 6, 15, 20, 15, 6, 1 |

Each number is the sum of the two above it.

*15% of parcels arrive late. What's the probability that exactly 1 of 5 is late?*

= n = 5, p = 0.15, q = 0.85. There are 5 ways.

= P(X = 1) = 5 × 0.15 × 0.85⁴ = **0.392**.

! The two powers must add up to n. Here: 1 + 4 = 5.

### At least, at most, more than

*A spinner lands on green with probability 0.4. It's spun three times. P(at least two greens)?*

= P(2) + P(3) = 3 × 0.4² × 0.6 + 0.4³ = 0.288 + 0.064 = **0.352**.

"**At least one**" is quickest with the opposite: **1 − P(0) = 1 − qⁿ**.

*5 questions with 4 options each: P(at least one right by guessing)?*

= 1 − 0.75⁵ = 1 − 0.237 = **0.763**.

| Words | Meaning for n = 5 |
| At least 3 | 3, 4, 5 |
| More than 3 | 4, 5 |
| At most 3 | 0, 1, 2, 3 |
| Fewer than 3 | 0, 1, 2 |

## Mean and shape

**Mean = np**

*B(10, 0.4):* 10 × 0.4 = **4**. If you repeated the ten trials many times, you'd have 4 successes on average.

{{binomial}}

| p | Shape |
| **p = 0.5** | **Symmetrical** |
| **p < 0.5** | **Positive** skew: small numbers are more likely |
| **p > 0.5** | **Negative** skew: large numbers are more likely |

The larger n is, the more B(n, 0.5) looks like the bell curve of the **normal distribution**, the next topic.

## Testing a claim

*A company says that 80% of its customers are satisfied. In a random sample of 6 customers, only 2 are. Is the claim believable?*

Work out how likely such a poor result is **if the claim is true**. Use B(6, 0.8).

= P(0) = 0.2⁶ = 0.0001. P(1) = 6 × 0.8 × 0.2⁵ = 0.0015. P(2) = 15 × 0.8² × 0.2⁴ = 0.0154.

= P(2 or fewer) ≈ **0.017**. That's less than 2%, so the claim is **doubtful**. But the sample is small, so the company should ask more people.

A small probability is evidence **against** a claim, but it's not a **proof**. And if the probability isn't small, for example 0.26, the result could easily be chance.

## How to use this in an answer

**Question type:** <<X>>.

*A bag has 5 red and 5 blue balls. Someone takes out 4 without putting any back and counts the red ones. Explain why the binomial distribution doesn't fit. (2 marks)*

= The balls aren't put back, so the probability of red changes after each draw. This means that the trials aren't independent.

## Common mistakes

- Forgetting the **number of ways**.
- Forgetting the **failures**: 0.15 × 5 isn't enough without 0.85⁴.
- Mixing up "**more than** 3" and "**at least** 3".
- Rounding too **early**. Keep all the digits until the end.

## Check yourself

- Can you name the four conditions and test them in context?
- Can you work out P(X = x) with Pascal's triangle?
- Can you find P(at least one)?
- Can you give the mean and describe the shape?
- Can you use a probability to judge a claim?
