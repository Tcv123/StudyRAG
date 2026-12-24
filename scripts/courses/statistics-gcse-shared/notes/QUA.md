## What this topic covers

How many fish live in a lake? Is a machine still filling its packets properly? Nobody can count every fish or weigh every packet. But a good **sample** tells you a lot about the whole **population**. This topic shows three ways in which samples are used in real life.

## Estimating from a sample

**Estimate = proportion in the sample × size of the population**

*In a random sample of 80 students, 28 cycle to school. There are 1,400 students.*

= 28/80 × 1,400 = 0.35 × 1,400 = **490** students.

The **mean** of a sample is also the best estimate for the mean of the population.

### How reliable is it?

If you take a second sample, you'll get a slightly **different** result, because it contains different people. That isn't a mistake.

| Better | Worse |
| **Large** sample: results vary less | **Small** sample: results vary a lot |
| **Random** and representative | People from **one** place or group |

*A council asked 25 people about a new park, and 60% were for it.*

= The sample is very small. One person changes the result by 4%. Another sample could give 40% or 75%.

### Means of samples (Higher)

Imagine that you take many samples of the same size and work out the **mean** of each one. These sample means lie **much closer** together than single values, because high and low values balance out. The **larger** the samples, the closer together their means.

## Quality assurance

A factory wants all its products to have the right size or mass. Small differences are normal. But if a machine goes wrong, somebody must notice it **quickly**.

Testing every item takes too long, and some tests **destroy** the item, such as lighting a match. So the factory takes **samples** at regular intervals, for example 10 packets every hour.

### Control charts (Higher)

> A **control chart** shows the means of samples over time, together with the **target** and two pairs of **limits**.

{{control}}

| Line | Where? | If a sample is outside it |
| **Target** | In the middle | |
| **Warning lines** | Target ± **2** SDs | Take **another sample** straight away |
| **Action lines** | Target ± **3** SDs | **Stop** the machine and put it right |

Use the standard deviation of the **sample means**.

*Target 100 g, SD of the sample means 0.4 g*

= Warning lines: 100 ± 0.8, so **99.2 g** and **100.8 g**. Action lines: 100 ± 1.2, so **98.8 g** and **101.2 g**.

### Why 2 and 3 SDs?

The sample means follow a **normal distribution**.

- About **95%** lie within 2 SDs. So **1 in 20** samples is outside the warning lines by pure chance. That's why you only check again.
- **99.7%** lie within 3 SDs. A sample outside the action lines is so rare that something is almost certainly wrong.

In the diagram, sample 8 is between the warning and the action line, so another sample is taken. Sample 10 is above the action line, so the machine is stopped.

! Also look for **patterns**. If eight means in a row are above the target, or if they rise steadily, the machine needs checking, even if no line has been crossed.

### Medians and ranges

You can also plot the **median** or the **range** of each sample. The mean shows whether the products are right **on average**. The range shows whether they're **consistent**. If the mean is exactly on target but the range is too large, some packets are much too light and others too heavy.

## Capture-recapture (Higher)

This method (also called the **Petersen** method) estimates the size of an animal population.

{{recapture}}

**N = M × n ÷ m**

| Letter | Meaning |
| **N** | Size of the population |
| **M** | Number **marked** the first time |
| **n** | Number caught the **second** time |
| **m** | Number of marked ones **in the second catch** |

*45 frogs are marked. Later, 60 are caught, and 9 of them are marked.*

= In the second catch, 9/60 = 15% are marked. So the 45 marked frogs should be 15% of all frogs.

= N = 45 × 60 ÷ 9 = **300** frogs.

### Assumptions

The estimate is good only if:

- the population **doesn't change**: no births, deaths, arrivals or departures
- the **marks** stay on and don't harm the animals
- the marked animals have had time to **mix** with the others
- all animals are **equally likely** to be caught
- both catches are **large** enough

### What if an assumption is wrong?

| Problem | Marked ones in the second catch | Estimate |
| Marks **fall off** | Too few | Too **large** |
| Marked animals **leave** or die | Too few | Too **large** |
| Marked animals like the **bait** | Too many | Too **small** |

*Biologists marked 120 crabs. Later, 24 of 150 crabs had a mark. But 20% of the marks had washed off.*

= First estimate: 120 × 150 ÷ 24 = 750. Only 96 crabs still had a mark, so a better estimate is 96 × 150 ÷ 24 = **600**.

## How to use this in an answer

**Question type:** <<X>>.

*(Higher) Warning lines are at 326 and 334 ml, action lines at 324 and 336 ml. The third sample mean is 335 ml. What should the operator do? (2 marks)*

= 335 ml is between the upper warning line and the action line. The operator should take another sample straight away. If that one is also too high, the machine should be stopped and reset.

## Common mistakes

- Stopping the machine after **one** warning.
- Mixing up n and m in capture-recapture. The answer must be **larger** than both catches.
- Listing assumptions without the **context**: write "fish", not "things".
- Thinking that a different result from a second sample is a **mistake**.

## Check yourself

- Can you estimate a total from a sample and say how reliable it is?
- Can you work out the lines on a control chart?
- Can you say what to do in each zone, and why?
- Can you use capture-recapture and name its assumptions?
