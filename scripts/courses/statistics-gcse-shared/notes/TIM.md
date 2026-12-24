## What this topic covers

An ice cream shop sells far more in summer than in winter. So is the business growing or not? If you compare July with January, you can't tell. In this topic, you learn how to separate the **long-term trend** from the **seasonal** ups and downs, and how to **predict** future values.

## Time series graphs

> A **time series** is a set of values measured at **regular** intervals over time.

**Time** goes on the x-axis. Join the points with **straight lines**.

{{series}}

A time series can contain four things:

| | Meaning | Example |
| **Trend** | The general **long-term** direction | Sales rise slowly over the years |
| **Seasonal variation** | A pattern that repeats **regularly**, within a year or a week | A peak each summer |
| **Cyclical variation** | Ups and downs over **several** years | Booms and recessions |
| **Random variation** | Something you can't **predict** | A strike, a storm |

! "Describe the trend" needs one of the words **rising**, **falling** or **level**. Then describe the seasonal pattern: "highest in Q3 and lowest in Q1 of each year".

## Moving averages

A **moving average** smooths out the seasonal changes, so that you can see the trend.

*Quarterly sales: 2024: 20, 35, 48, 25. 2025: 24, 39, 52, 29.*

| Values | Working | 4-point moving average |
| Q1–Q4 2024 | (20 + 35 + 48 + 25) ÷ 4 | **32** |
| Q2 2024–Q1 2025 | (35 + 48 + 25 + 24) ÷ 4 | **33** |
| Q3 2024–Q2 2025 | (48 + 25 + 24 + 39) ÷ 4 | **34** |
| Q4 2024–Q3 2025 | (25 + 24 + 39 + 52) ÷ 4 | **35** |
| Q1–Q4 2025 | (24 + 39 + 52 + 29) ÷ 4 | **36** |

= The moving averages go up steadily: a **rising** trend.

Each time, drop the **first** value and add the **next** one. 8 values give 5 moving averages, because n − 3 = 5.

### How many points?

Use as many points as there are in **one full pattern**. Then each average contains every season once.

| Data | Points |
| **Quarterly** | 4 |
| **Monthly** | 12 |
| **Daily**, with a weekly pattern | 7 |
| **Weekdays** only | 5 |
| Morning, afternoon, evening (Higher) | 3 |

### Where do you plot them?

In the **middle** of the period they cover. The first 4-point moving average goes **between** the 2nd and the 3rd quarters. Then draw a **trend line** through the moving averages, like a line of best fit.

## Seasonal variation

> **Seasonal variation = actual value − trend value**

*In Q3 of 2024, the actual sales were 48. The trend line gives 32.5.*

= 48 − 32.5 = **+15.5**. In Q3, sales are above the trend.

*In Q1 of 2025, the actual sales were 24. The trend line gives 34.5.*

= 24 − 34.5 = **−10.5**. In Q1, sales are below the trend.

Take the difference from the **trend line**, not from a moving average and not from the mean of all values.

### Mean seasonal variation (Higher)

The seasonal variation isn't the same every year. So find the **mean** for the same quarter in different years.

*Q3: trend values 52, 58, 64, actual values 70, 79, 82*

= Seasonal variations: +18, +21, +18. Mean: 57 ÷ 3 = **+19**.

## Making predictions

**Prediction = trend value + mean seasonal variation**

1. **Extend** the trend line to the time you need.
2. **Read off** the trend value.
3. **Add** the mean seasonal variation for that season (a negative one makes it smaller).

*The trend line gives 42.5 for Q1 of 2027. The mean seasonal variation for Q1 is −10.5.*

= 42.5 − 10.5 = **32**.

### How reliable is it?

A prediction is always **extrapolation**. One or two quarters ahead is usually fine. But for ten years ahead, you can't rely on it: the **trend** may change, the seasonal **pattern** may change, or a **random** event may happen.

*The trend line rises by 6 each quarter and reaches 150 in Q4 of 2026. The mean seasonal variation for Q3 is +25. Predict Q3 of 2027.*

= Q3 of 2027 is three quarters later, so the trend value is 150 + 3 × 6 = 168. Prediction: 168 + 25 = **193**.

## Reading the news critically

*"Unemployment has gone up by 3% since last month!"*

= The rise may simply be **seasonal**: many Christmas jobs end in January. You should compare with the **same month last year** or use moving averages.

*"Our sales rose by 40% from November to December."*

= That happens in most shops every year. It doesn't show a growing business.

## How to use this in an answer

**Question type:** <<X>>.

*Explain why a 7-point moving average is used for daily sales in a supermarket. (2 marks)*

= The sales follow a pattern that repeats every week. With 7 points, each average contains one value for every day of the week, so the daily differences are smoothed out.

## Common mistakes

- Drawing the trend line through the **original** points.
- Plotting a moving average at the **end** of its period.
- Subtracting the wrong way round: it's **actual − trend**.
- Forgetting the **minus** sign of a seasonal variation in a prediction.

## Check yourself

- Can you describe a trend and a seasonal pattern?
- Can you calculate and plot moving averages?
- Can you choose the right number of points?
- Can you find the mean seasonal variation?
- Can you predict a value and judge how reliable it is?
