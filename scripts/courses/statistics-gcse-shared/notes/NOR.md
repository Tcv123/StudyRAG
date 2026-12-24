## What this topic covers

Most women in the UK are about 1.62 m tall. A few are much taller, and about as many are much shorter. If you draw a graph of very many heights, you get a **bell curve**: the **normal distribution**. It's one of the most important ideas in statistics. **This topic is only for the Higher tier.**

## What does it look like?

> The **normal distribution** is a model for **continuous** data. Its curve is **bell-shaped** and **symmetrical** about the mean.

{{normal}}

- **Mean = median = mode**, in the middle.
- Half of the values are above the mean and half below it.
- Values far from the mean are **rare**. The curve gets closer and closer to zero.
- The **area** under the curve stands for all the data: 100%.

### The three percentages to learn

| Distance from the mean | Share of the data |
| Within **1** standard deviation | About **68%** |
| Within **2** standard deviations | About **95%** |
| Within **3** standard deviations | Almost all: **99.7%** |

*Bulbs last 1,200 hours on average with an SD of 80 hours. Between which values do about 95% of the lifetimes lie?*

= 1,200 ± 2 × 80, so between **1,040** and **1,360** hours.

### Only one side

Because the curve is symmetrical, you can halve the percentages.

| Part | Working | Share |
| Between the mean and +1 SD | 68 ÷ 2 | **34%** |
| Above +1 SD | (100 − 68) ÷ 2 | **16%** |
| Between the mean and +2 SD | 95 ÷ 2 | **47.5%** |
| Above +2 SD | (100 − 95) ÷ 2 | **2.5%** |

*800 pears have a mean mass of 180 g and an SD of 15 g. How many are lighter than 165 g?*

= 165 g is one SD below the mean. 16% are lighter. 0.16 × 800 = **128** pears.

! Draw a small bell curve, mark the mean and the SDs, and **shade** the part you need. Then you see at once whether your answer makes sense.

## Mean and standard deviation

{{normals}}

- A different **mean moves** the curve to the left or right.
- A larger **standard deviation** makes it **wider and flatter**. A smaller one makes it **narrower and taller**.

You may see the notation **N(40, 6²)**: mean 40, standard deviation 6.

### Working backwards

*95% of the times lie between 21 and 37 minutes. What are the mean and SD?*

= The mean is in the middle: (21 + 37) ÷ 2 = **29**. From 21 to 37 is 4 SDs, so SD = 16 ÷ 4 = **4**.

If "almost all" values are in an interval, it's **6** SDs wide.

## Is the normal distribution suitable?

Check these points:

- Are the data **continuous**, such as heights, masses or times?
- Is the histogram **bell-shaped** with **one** peak?
- Are the **mean** and the **median** about the same?
- Are about 68% within 1 SD and 95% within 2 SDs?

*A puzzle: mean 14 minutes, median 9 minutes, SD 10 minutes. Is it normal?*

= No. The mean is much larger than the median, so there's a **positive skew**. And two SDs below the mean would be −6 minutes, which is impossible.

## Standardised scores

Is 71 in biology better than 78 in history? It depends on how the **others** did.

> **Standardised score z = (value − mean) ÷ standard deviation**. It tells you **how many standard deviations** a value is above or below the mean.

*Biology: 71 (mean 62, SD 6). History: 78 (mean 70, SD 10).*

= Biology: (71 − 62) ÷ 6 = **1.5**. History: (78 − 70) ÷ 10 = **0.8**.

= Compared with the others, the **biology** result was better, although 78 is the higher mark.

| Standardised score | Meaning |
| **Positive** | **Above** the mean |
| **0** | **Equal** to the mean |
| **Negative** | **Below** the mean |
| Above **2** or below **−2** | **Unusual**: only about 5% of normal data |

! A negative score isn't always bad. In a **race**, a time below the mean is good!

You can also go back: **value = mean + z × SD**. With mean 40, SD 5 and z = −1.2, the value is 40 − 6 = **34**.

## A typical application: filling machines

*Packets should hold at least 500 g. The SD of the machine is 4 g. Only 2.5% of packets may be too light. What mean should be set?*

= 2.5% lie more than 2 SDs below the mean. So the mean must be 500 + 2 × 4 = **508 g**.

A more accurate machine with an SD of 2 g would need a mean of only 504 g, and the company would save 4 g of rice in every packet.

## How to use this in an answer

**Question type:** <<X>>.

*Explain why the incomes in a town can't be modelled well with a normal distribution. (2 marks)*

= Most people have a fairly low income, but a few earn very much. So the distribution has a positive skew, but a normal distribution must be symmetrical.

## Common mistakes

- Taking **32%** instead of 16% for "above one SD". You need only one side.
- Subtracting the wrong way round: it's **value − mean**.
- Using the normal distribution for **skewed** data.
- Saying that **nobody** is more than 2 SDs from the mean.

## Check yourself

- Can you give the features of the normal distribution?
- Do you know 68%, 95% and 99.7%?
- Can you work out percentages for one side?
- Can you say if the model is suitable?
- Can you compare results with standardised scores?
