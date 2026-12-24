## What this topic covers

How many people waited **less than** 20 minutes? Which mark did the best **quarter** of the class get? Cumulative frequency graphs and box plots answer such questions. They're also the best way to **compare** two sets of data.

## Cumulative frequency

> **Cumulative frequency** is a **running total**. It tells you how many values there are **up to** a certain point.

| Time, t minutes | Frequency | Cumulative frequency |
| 0 < t ≤ 10 | 6 | **6** |
| 10 < t ≤ 20 | 16 | 6 + 16 = **22** |
| 20 < t ≤ 30 | 26 | 22 + 26 = **48** |
| 30 < t ≤ 40 | 20 | 48 + 20 = **68** |
| 40 < t ≤ 50 | 8 | 68 + 8 = **76** |
| 50 < t ≤ 60 | 4 | 76 + 4 = **80** |

The last number must be the **total** number of values.

### Drawing the graph

1. Plot each point at the **upper** end of its class: (10, 6), (20, 22), (30, 48) …
2. Start at the **lower** end of the first class with frequency 0: here (0, 0).
3. Join the points with straight lines or a smooth **curve**.

Why the upper end? Only there have **all** values of the class been counted.

{{cumulative}}

### Reading the graph

| | Read across at | Here, with 80 values |
| **LQ** (25th percentile) | ¼ of the total | 20 → about **19 minutes** |
| **Median** (50th percentile) | ½ of the total | 40 → about **27 minutes** |
| **UQ** (75th percentile) | ¾ of the total | 60 → about **36 minutes** |

**IQR = UQ − LQ** = 36 − 19 = **17 minutes**. It's the spread of the **middle half**.

> The **80th percentile** is the value that 80% of the data are **at or below**.

*How many people needed **more than** 40 minutes?*

= 80 − 68 = **12**. The graph shows "up to", so you have to **subtract**.

A **steep** section means that many values lie there. A **flat** section means that there are none.

! These values are **estimates**, because you don't know the exact values within each class.

### Linear interpolation

You can also calculate the estimate. You assume that the values are spread **evenly** within the class.

*The cumulative frequency is 24 at 30 cm and 52 at 40 cm. There are 80 values. Estimate the median.*

= The median is the 40th value. It's in the class from 30 to 40 cm, which has 52 − 24 = 28 values. We need 40 − 24 = 16 of them.

= 30 + 16 ÷ 28 × 10 = **35.7 cm**.

### Interpercentile ranges (Higher)

The **interdecile range** is the 90th percentile − the 10th percentile. It shows the spread of the middle **80%**, so extreme values don't matter, but it uses more data than the IQR.

## Box plots

> A **box plot** shows five values: lowest, **LQ**, **median**, **UQ** and highest.

{{boxes}}

Each of the four sections contains **a quarter** of the data. A long section doesn't mean **more** values. It means that they're more **spread out**.

An **outlier** is marked with a cross (×). The whisker then ends at the lowest or highest value that isn't an outlier.

### Quartiles from a list

*21, 23, 24, 26, 27, 29, 30, 33, 36, 38, 45*

= 11 values. Median: (11 + 1) ÷ 2 = 6th value = **29**.

= LQ: (11 + 1) ÷ 4 = 3rd value = **24**. UQ: 9th value = **36**. IQR = **12**.

### Skew

- Median closer to the **LQ**: **positive** skew.
- Median in the **middle**: symmetrical.
- Median closer to the **UQ**: **negative** skew.

### Finding outliers for a box plot (Higher)

*LQ = 40 and UQ = 52. Which values are outliers?*

= IQR = 12, and 1.5 × 12 = 18. Limits: 40 − 18 = 22 and 52 + 18 = 70. Values below **22** or above **70** are outliers.

## Strengths and weaknesses

| | Cumulative frequency graph | Box plot |
| **Strength** | You can read off any **percentile** | Two groups are easy to **compare** |
| **Weakness** | Only **estimates** | Doesn't show **how many** values there are |

## Comparing distributions

Always compare:

1. an **average**: the median
2. the **spread**: the IQR or the range
3. if asked, the **skew**

Use the **context**: say what the numbers mean for waiting times, prices or marks.

## How to use this in an answer

**Question type:** <<K>>.

*Waiting times in minutes. Dr Shah: median 14, LQ 8, UQ 19. Dr Ross: median 18, LQ 15, UQ 21. Compare the waiting times. (3 marks)*

= On average, Dr Shah's patients wait for a shorter time, because the median is 14 minutes and at Dr Ross it's 18 minutes. The IQR at Dr Shah is 11 minutes and at Dr Ross only 6 minutes. So waiting times at Dr Ross are more consistent, and patients know better how long they'll have to wait.

"The median is lower" alone isn't enough. Say what this **means**.

## Common mistakes

- Plotting points at the **midpoint** of the class. That's for frequency polygons.
- Reading the median at **50** although there are 80 values.
- Forgetting to subtract for "**more than**".
- Saying that a longer box contains more **data**.

## Check yourself

- Can you complete a cumulative frequency table and draw the graph?
- Can you read off the median, quartiles and percentiles?
- Can you use linear interpolation?
- Can you draw a box plot from a list of values?
- Can you compare two box plots in context?
