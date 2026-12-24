## What this topic covers

Two bus lines are both 5 minutes late **on average**. But one is always 5 minutes late, and the other is sometimes on time and sometimes 30 minutes late. An average alone isn't enough. You also need to know how much the values **vary**.

## Range

> **Range = largest value − smallest value**

*6, 8, 11, 13, 14, 19, 27:* 27 − 6 = **21**.

The range is easy to work out, but it uses only **two** values. In 2, 4, 5, 6, 48, it's 46, although four of the five values are close together.

! The range is **one** number. Don't write "6 to 27".

## Quartiles and the IQR

> The **interquartile range (IQR)** = upper quartile − lower quartile. It shows the spread of the **middle 50%**.

{{spread}}

*6, 8, 11, 13, 14, 19, 27*

= 7 values. LQ: (7 + 1) ÷ 4 = 2nd value = 8. UQ: 6th value = 19. IQR = 19 − 8 = **11**.

If the position isn't a whole number, take the value **between** its two neighbours. For 9 values, the LQ is at position 2.5, halfway between the 2nd and 3rd values.

### Percentiles

**Percentiles** divide ordered data into **100** equal parts. The LQ is the 25th percentile, the median the 50th and the UQ the 75th.

*How many of 200 values lie between the 30th and 80th percentile?*

= 50% of 200 = **100**.

### Interpercentile and interdecile range (Higher)

**Interdecile range = 90th percentile − 10th percentile.** It covers the middle **80%**. So it uses more data than the IQR, but it still ignores extreme values.

*150 values: the 15th is 31, and the 135th is 78.*

= Interdecile range: 78 − 31 = **47**.

## Standard deviation (Higher)

> The **standard deviation** (SD, symbol **σ**) shows how far the values typically are from the **mean**.

A **small** SD means that the values are close to the mean. If all values are the same, it's **0**.

### Method 1: differences

**σ = √( Σ(x − x̄)² ÷ n )**

*4, 6, 8, 10, 12*

| x | x − x̄ | (x − x̄)² |
| 4 | −4 | 16 |
| 6 | −2 | 4 |
| 8 | 0 | 0 |
| 10 | 2 | 4 |
| 12 | 4 | 16 |
| **Σ = 40** | **0** | **40** |

= Mean: 40 ÷ 5 = 8. σ = √(40 ÷ 5) = √8 = **2.83**.

Why are the differences **squared**? Otherwise, the positive and negative ones would cancel out: their sum is always 0.

### Method 2: the quick formula

**σ = √( Σx² ÷ n − x̄² )**

*20 students, Σx = 340, Σx² = 6,080*

= Mean: 340 ÷ 20 = 17. σ = √(6,080 ÷ 20 − 17²) = √(304 − 289) = √15 = **3.87**.

In words: the **mean of the squares minus the square of the mean**.

### From a table

For a frequency table, use **Σfx²** and **Σfx**. For grouped data, use **midpoints**, so the result is an estimate.

*Books read: 0–4 (10), 4–8 (14), 8–12 (12), 12–20 (4)*

= Midpoints: 2, 6, 10, 16. Σfx = 288, so the mean is 288 ÷ 40 = 7.2. Σfx² = 2,768.

= σ = √(2,768 ÷ 40 − 7.2²) = √17.36 = **4.17**.

! Both formulas are on the Higher formula sheet. Your calculator can also work out σ in **statistics mode**. Learn how to use it.

### What the value tells you

*The waiting times in a surgery have a mean of 20 minutes and a standard deviation of 12 minutes.*

= Times typically differ from the mean by about 12 minutes. So waits of 8 or 32 minutes are nothing unusual. The unit of the standard deviation is the **same** as the unit of the data. In another surgery with a standard deviation of 3 minutes, patients would know much better how long they have to wait.

## Changing all the data

| | Averages | Spread |
| **Add** 10 to all values | Go **up** by 10 | **Doesn't** change |
| **Multiply** all values by 3 | × 3 | × 3 |

*Temperatures have a mean of 20 °C and an SD of 5 °C. F = 1.8C + 32.*

= Mean: 1.8 × 20 + 32 = 68 °F. SD: 1.8 × 5 = **9 °F**. The 32 doesn't affect the spread.

## Which measure should you choose?

| Measure | Strength | Weakness | Goes with |
| **Range** | Quick | Affected by one **extreme** value | Any average, small data sets |
| **IQR** | **Not** affected by extreme values | Ignores **half** of the data | **Median** |
| **Standard deviation** | Uses **all** values | Affected by extreme values, takes longer | **Mean** |

Don't mix them: the **mean** and the **IQR** don't belong together.

## How to use this in an answer

**Question type:** <<K>>.

*Batteries. Brand X: mean 24.5 hours, SD 0.8 hours. Brand Y: mean 25.1 hours, SD 4.6 hours. Compare them. Which would you buy for a smoke alarm? (3 marks)*

= Brand Y lasts slightly longer on average. But Brand X is much more consistent, because its standard deviation is smaller: 0.8 against 4.6 hours. For a smoke alarm, I'd buy Brand X, because some batteries of Brand Y may run out very early.

## Common mistakes

- Saying "a larger range is **better**". The range says nothing about the level.
- Forgetting the **square root** at the end.
- Mixing up **Σx²** (square first, then add) and **(Σx)²**.
- Writing "it's smaller" without saying what that **means**: more consistent.

## Check yourself

- Can you find the range and IQR of a list?
- Can you work out the interdecile range?
- Can you calculate the standard deviation in two ways?
- Can you say what happens if all the values change?
- Can you compare two sets of data in context?
