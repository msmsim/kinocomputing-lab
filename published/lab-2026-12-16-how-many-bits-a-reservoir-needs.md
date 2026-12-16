---
kind: experiment
question: q-021
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: A physical reservoir needs ten bits at the edge, not four | Where analog turns digital, ten bits is the price of keeping skill | Four bits cut a reservoir's skill by two thirds | How coarsely can a continuous computer be read out?
---

**Reading a reservoir out in four bits triples its error**

An analog computer does its sums in a smooth physical medium, then has to hand the answer back as numbers. How many bits does that hand-back need? We tried it on a simulated reservoir computer (a fixed, randomly wired network that turns a signal into a rich internal state; only a final linear readout is trained). Rounded to 4 bits, its error on a standard prediction task went from 0.20 to 0.54, where 1.0 is no better than guessing the average. Getting within about 7% of the unrounded score took 10 bits.

The claim, as we hold it:

![[lab-2026-12-16-reservoir-readout-bits-claim]]

**What we did.** A 100-neuron network predicts NARMA-10, a benchmark in which the next output depends on the last ten inputs and outputs. We rounded every neuron's state to $b$ bits, uniformly across the range from -1 to 1, in two ways: only at the readout (the edge where a converter sits), or at every step inside the feedback loop as well (a stand-in for a machine that is discrete throughout). Before running, we wrote down two predictions: 4 bits at the edge would cost under 25% in accuracy, and rounding inside the loop would be at least 1.5 times worse than at the edge, because rounding errors would recirculate. Both failed.

```
bits   readout only   inside the loop too
none        0.196          0.196
1           0.804          1.062
2           0.776          0.875
4           0.542          0.686
6           0.348          0.410
8           0.259          0.290
10          0.209          0.219
12          0.196          0.198
```

![The error falls steadily with bits and is back to the unrounded level at about 10 to 12 bits.](fig-bits-vs-error.svg "Error against bits per state. Rounding inside the loop is always a little worse than at the readout, and the two meet the unrounded line near 12 bits.")

**Why so many.** Uniform rounding to $b$ bits adds noise of roughly $2^{-b}/\sqrt{3}$ to each state: every extra bit halves it. That alone does not say why so many bits are needed. Our guess, which we did not test, is that this task's answer depends on small differences between many neurons' states, which coarse rounding wipes out. The price goes the other way too: the energy of an analog-to-digital converter at least doubles per bit, so ten bits would cost at least 64 times what four does. In an earlier model, converters already [dominated the energy of small analog arrays](https://www.kinocomputing.com/lab-2026-11-25-converters-dominate-small-arrays) at 6 to 8 bits.

**Where the loop didn't matter.** Inside-the-loop rounding was only 1 to 27% worse than readout-only, not the 50% or more we expected. The network's feedback contracts (its recurrence has spectral radius 0.9, so old errors fade), which damps what recirculates. A less forgiving machine, near the edge of instability, may behave differently. One-bit rounding inside the loop was worse than guessing the average.

**What it doesn't show.** An adversarial check found our rounding range was wider than the states ever reach (they stay within about 0.7); fitting the range to them saves roughly a bit, so a well-built converter needs 9 to 10 bits here, and a second random seed agreed (10 bits within 9% of unrounded). Beyond that: one task, one network size, and an idealised converter with no noise of its own. It says nothing about real converters' energy beyond the doubling rule. Tasks needing less precision, or readouts trained to tolerate coarse states, may need far fewer bits; testing that is the obvious next step.

The seam between continuous and discrete is a cost curve, not a line: this one runs from an error a quarter to a third worse at 8 bits to none at 12. Code, plan and results are in the [lab repository](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e025-bits-at-the-reservoir-edge/RESULTS.md).
