## What this topic covers

You need to know why businesses innovate, how they encourage and protect new ideas, and how to plan a project with a **network diagram**.

## Innovation

> **Innovation** means turning new ideas into products or processes that are used.

- **Product innovation:** a new or better product, such as a foldable phone.
- **Process innovation:** a new or better way of making or delivering it, such as robot packing.

| Why innovate? | Why is it hard? |
| Stand out and charge more | Costly, with no certain result |
| Cut unit cost | Takes time before any income |
| Keep up with customers and rivals | Rivals may copy it |
| Enter new markets | Staff may resist change |

**Pressure to innovate** is greatest where technology and tastes change fast. A maker of phones must innovate or fall behind. A maker of nails may gain more from cheaper processes.

### First or second?

The **first** firm in a market can charge a high price, build a brand and set the standard. The firm that **follows** can learn from mistakes and spend less on research. Neither is always better.

### Ways to become more innovative

- **Research and development (R&D):** a team that creates and tests ideas. It needs money, skills and patience.
- **Kaizen:** small improvements from all staff, all the time.
- **Intrapreneurship:** staff are given time and freedom to develop ideas inside the firm.
- **Benchmarking:** learn from the best firms, even in other industries.
[n] - **Cross-functional teams:** people from design, production, marketing and finance work together from the start.

Culture matters most. If people are punished when ideas fail, they will stop having them.

### Protecting ideas

| Right | Protects | Example |
| **Patent** | Inventions | A new engine |
| **Copyright** | Creative work | A song, a book, software |
| **Trade mark** | Names and logos | A brand's symbol |

A patent stops others from copying for a set time. This rewards the inventor. But it costs money, makes the details public and must be defended in court.

## Critical path analysis

> **Critical path analysis** plans a project by showing the order of activities, how long each takes and which ones must not be late.

### Reading a network

{{cpa}}

*A project has six activities.*

| Activity | Days | Comes after |
| A | 4 | – |
| B | 6 | A |
| C | 3 | A |
| D | 5 | B |
| E | 4 | C |
| F | 2 | D and E |

There are two paths:

= A–B–D–F = 4 + 6 + 5 + 2 = 17 days
= A–C–E–F = 4 + 3 + 4 + 2 = 13 days

The **critical path** is the **longest**: A–B–D–F. The project takes **17 days**. A delay to A, B, D or F makes it late.

### Earliest start and latest finish

- **Earliest start time (EST):** work from left to right. Where paths meet, use the **higher** number. F can't start until both D and E are done, so its EST is day 15.
- **Latest finish time (LFT):** work from right to left. Where paths meet, use the **lower** number. It is the latest that an activity can end without delaying the project.

### Float

> **Total float** = LFT − duration − EST

= Activity C: LFT 11, duration 3, EST 4
= Total float = 11 − 3 − 4 = 4 days

So C can be up to four days late. Critical activities have **no float**. C and E share these four days: if C uses all of them, E has none left.

[oh] **Free float** = EST of the next activity − duration − EST of this one. It is the time an activity can be delayed without affecting the **next** activity. For C: 7 − 3 − 4 = 0. For E: 15 − 4 − 7 = 4 days.

[oh] A **Gantt chart** shows the same project as bars on a calendar. It is easy to read and shows progress, but does not show so clearly how a delay to one task affects the others.

[o] **PERT** allows for uncertain times. Expected time = (shortest + 4 × most likely + longest) ÷ 6. If the times are 4, 6 and 14 days, the expected time is (4 + 24 + 14) ÷ 6 = 7 days.

### How it helps managers

- **Focus:** they know which tasks to watch.
- **Resources:** staff can be moved from tasks with float to critical ones.
- **Cash flow:** materials can be ordered just before they are needed.
- **Speed:** tasks that can be done at the same time are clear.
- **What if?** Managers can see the effect of a delay.

### Limits

- Times are **estimates**. New kinds of project are hard to judge.
- Large networks are complex and must be updated.
- It does not make sure that work is done well.
- Staff may feel rushed, and quality may fall.

**Worked example.** *Activity E is 6 days late. What is the effect on the project?*

= E has a total float of 4 days. A delay of 6 days uses up all of it and adds 2 more, so the project takes 19 days. If C had also been late, the delay would be greater.

! Always write down **every path** with its total before you name the critical one. This shows your method and avoids mistakes.

## Weighing up a decision

*A company must launch a new phone by 1 November. The critical path has no spare days. A critical test will take five days longer than planned. Should it skip the test?*

**Skip it:** The launch date is kept, and sales before Christmas are vital. Adverts have already been paid for.

**Do the test:** A fault found by customers would lead to a recall, refunds and lasting harm to the brand. The test was planned for a reason.

**Judgement:** It should not skip the test. It should use the network to find time elsewhere: move staff from tasks that have float, pay overtime on other critical tasks, or do two tasks at the same time. If five days still can't be found, a short delay costs less than a recall. The decision depends on what the test checks. A test of battery safety matters far more than one of the colour of the box.

## Common mistakes

- Choosing the shortest path. The critical path is the longest.
- Saying that a task with float is not important. If the float is used up, it becomes critical.
- Mixing up invention (a new idea) and innovation (putting it to use).

## Check yourself

- Can you compare product and process innovation?
- Can you give three ways to encourage innovation?
- Can you find the critical path and the length of a project?
- Can you calculate total float?
- Can you give two benefits and two limits of critical path analysis?
