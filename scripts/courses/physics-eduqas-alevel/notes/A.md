## What this topic covers

This is **Option A** in **Component 3, Section B**. You study only one of the four options. You need the rotating coil, rms values, the oscilloscope, reactance, phasors, and resonance in LCR circuits.

## The rotating coil

A flat coil of N turns and area A rotates at angular velocity ω in a uniform field B.

- Flux linkage: **BAN cos ωt**
- Induced e.m.f.: **V = ωBAN sin ωt**
- Peak e.m.f.: **V₀ = ωBAN**

| Change | Effect on the peak e.m.f. | Effect on the frequency |
| Double B, A or N | Doubles | None |
| Double the speed of rotation | Doubles | Doubles |

**Example.** A coil of 200 turns and area 0.012 m² turns 50 times a second in a field of 0.15 T.

V₀ = 2π × 50 × 0.15 × 0.012 × 200 = **113 V**

## Describing an alternating current

> **Frequency** — The number of complete cycles per second. f = 1/T.

> **Peak value** — The greatest size of the current or p.d. in a cycle.

> **Root mean square (rms) value** — The steady current or p.d. that would give the same mean power in the same resistor.

For a sine wave: **V_rms = V₀/√2** and **I_rms = I₀/√2**.

The mean of an alternating current over a cycle is zero, so the ordinary mean is no use. Squaring makes every value positive. That is why we square, take the mean, and then take the square root.

### Mean power in a resistor

**P = I_rms V_rms = I_rms²R = V_rms²/R**

The mean power is **half** the peak power.

**Example.** UK mains is 230 V rms. The peak is 230 × √2 = **325 V**. A 1.2 kΩ resistor across it takes 230² ÷ 1200 = **44 W**.

! Meters show rms values. Use rms for power, and peak values when you ask if a component will break down.

## Using an oscilloscope

An oscilloscope draws a graph of p.d. (up) against time (across).

| Control | What it sets |
| **Y-gain** | Volts per division |
| **Time base** | Seconds per division |

- **Frequency:** count the divisions for one or more full cycles, multiply by the time base, and use f = 1/T.
- **Peak p.d.:** measure from top to bottom of the trace, halve it, and multiply by the Y-gain.
- **Direct p.d.:** gives a flat line, moved up or down.
- **Current:** put a known resistor in series. Measure the p.d. across it and use I = V/R.
- **Phase difference:** show two traces at once. Phase angle = (time gap ÷ period) × 360°.

**Example.** One cycle covers 5.0 divisions at 2.0 ms per division. T = 10 ms, so f = **100 Hz**. The trace is 6.0 divisions from top to bottom at 5.0 V per division, so V₀ = 15 V and V_rms = **10.6 V**.

@@ a3.7 Oscilloscope Skills -- Safety
## Reactance

> **Reactance** — V_rms ÷ I_rms for a capacitor or an inductor. It is measured in ohms.

| Component | Reactance | As the frequency rises |
| **Inductor** | X_L = ωL | Reactance **rises** |
| **Capacitor** | X_C = 1/(ωC) | Reactance **falls** |
| **Resistor** | R | No change |

L is the **inductance**, in henry (H).

- A changing current in an **inductor** induces an e.m.f. that opposes the change. A higher frequency means a faster change and more opposition.
- A **capacitor** charges and discharges in each cycle. At a high frequency the charge moves more often, so the current is larger.

**Example.** At 50 Hz a 0.20 H inductor has X_L = 2π × 50 × 0.20 = **63 Ω**. A 47 μF capacitor has X_C = 1 ÷ (2π × 50 × 47 × 10⁻⁶) = **68 Ω**.

## Phase

| Component | Phase of the p.d. compared with the current |
| **Resistor** | In phase |
| **Inductor** | p.d. **leads** the current by 90° |
| **Capacitor** | p.d. **lags** the current by 90° |

A way to remember it is **CIVIL**: in a **C**apacitor, **I** comes before **V**; **V** comes before **I** in an inductor (**L**).

### Why no mean power is taken

In a pure capacitor or inductor, the p.d. and current are 90° out of phase. For a quarter of a cycle, energy flows into the component. In the next quarter the same energy flows back. So the **mean power over a cycle is zero**. In an LCR circuit only the **resistor** transfers energy to heat.

## Adding p.d.s with phasors

> **Phasor** — A rotating arrow that stands for an alternating quantity. Its length is the size and its angle is the phase.

In a **series** circuit the current is the same everywhere, so use it as the reference direction.

1. Draw **V_R** along the current direction.
2. Draw **V_L** at 90° ahead, pointing up.
3. Draw **V_C** at 90° behind, pointing down.
4. V_L and V_C are in opposite directions, so subtract them.
5. Add the rest by Pythagoras.

| Circuit | Total p.d. | Impedance |
| **RC** | V² = V_R² + V_C² | Z² = R² + X_C² |
| **RL** | V² = V_R² + V_L² | Z² = R² + X_L² |
| **RCL** | V² = V_R² + (V_L − V_C)² | Z² = R² + (X_L − X_C)² |

> **Impedance** — Z = V_rms ÷ I_rms for a whole circuit, in ohms.

Phase angle between the supply p.d. and the current: **tan φ = (X_L − X_C)/R**.

! Do not add the meter readings as ordinary numbers. The p.d.s across L and C can each be **larger** than the supply p.d.

**Example.** A 40 Ω resistor, X_L = 63 Ω and X_C = 33 Ω are in series with 12 V rms.

1. Z = √(40² + 30²) = **50 Ω**
2. I = 12 ÷ 50 = **0.24 A**
3. V_R = 9.6 V, V_L = 15.1 V and V_C = 7.9 V
4. Check: √(9.6² + 7.2²) = 12 V

## Resonance in a series LCR circuit

At low frequencies X_C is large. At high frequencies X_L is large. In between, there is one frequency where they are **equal**.

1. X_L = X_C, so ωL = 1/(ωC).
2. So ω² = 1/(LC), and the resonance frequency is **f₀ = 1/(2π√(LC))**.

At resonance:

- V_L and V_C are equal and opposite, so they **cancel**
- the impedance is at its **lowest**, Z = R
- the current is at its **greatest**, I = V/R
- the supply p.d. and current are **in phase**.

### The Q factor

> **Q factor** — How many times larger the p.d. across the inductor (or capacitor) is than the p.d. across the resistor, at resonance.

**Q = V_L/V_R = V_C/V_R = ω₀L/R = 1/(ω₀CR)**

- A **low resistance** gives a high Q.
- A **high Q** gives a tall, narrow, sharp resonance curve.
- A **low Q** gives a low, wide curve.

**Example.** L = 2.0 mH, C = 5.0 nF, R = 20 Ω.

1. f₀ = 1 ÷ (2π√(2.0 × 10⁻³ × 5.0 × 10⁻⁹)) = **50 kHz**
2. Q = 2π × 50 300 × 2.0 × 10⁻³ ÷ 20 = **32**

### Where it is used

A radio aerial picks up many stations. A tuning circuit with a **variable capacitor** is set to resonate at one station's frequency. A high Q means a sharp curve, so neighbouring stations are kept out.

## Practical work: resonance curve

1. Connect a signal generator to a resistor, inductor and capacitor in series.
2. Put an oscilloscope across the resistor. The p.d. there is proportional to the current.
3. Keep the supply p.d. constant and change the frequency in steps.
4. Take more readings near the peak.
5. Plot current against frequency. Read off f₀ and compare it with 1/(2π√(LC)).
