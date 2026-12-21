---
kind: notebook
question: q-004
section: lab
pin: false
change_note: Added a table putting the week's bit-count results side by side.
emphasis: discrete-continuous-seam
---

**A week of asking how few bits a continuous world needs**

Cutting a smooth quantity into bits costs more than a rough intuition says in some places and less in others, and this week's toy experiments put numbers on it. A reservoir computer (a fixed, randomly wired network used as a cheap short-term memory) read out in four bits made 2.5 to 2.8 times the error of one read in full; ten bits came within 5 to 9%. In a weather-style assimilation step, four bits per variable cost under 5% extra error when the observations were noisy, but six were needed when they were accurate. All of it is simulation, small, and none of it has been replicated by a second method.

![Four bits at a reservoir readout cost 2.5 to 2.8 times the error, ten bits 5 to 9 percent more; in toy weather assimilation four bits cost under 5 percent extra with noisy observations and six were needed with accurate ones.](fig-bits-table.svg "How many bits each toy needed, side by side.")

## Bits at the readout

The week's clearest thread was a single question asked three ways: how much precision does the edge of a post-digital machine need to carry? On a standard test of memory and nonlinearity called NARMA-10, rounding a 100-neuron reservoir's states to a few bits at the readout was expensive:

![[lab-2026-12-16-reservoir-readout-bits-claim]]

We then asked whether a fixed budget of readout bits is better spent on many cheap neurons or fewer precise ones. We predicted, before running, that many one-bit neurons would win, and that prediction was killed: [fifty eight-bit neurons beat four hundred one-bit ones](https://www.kinocomputing.com/lab-2026-12-16-spend-readout-bits-on-precision), and four bits across a hundred neurons did about as well. Larger unrounded reservoirs do better, so the loss comes from rounding, not from size. A later note puts the general lesson in words: [discrete designs pay at the boundaries](https://www.kinocomputing.com/lab-2026-12-17-discreteness-pays-at-the-seams).

## Weather: noise is cheap, fixed error is not

The weather work turned from describing the forecasting regimes to testing what a cheap, noisy chip would do to them. In a toy forecast model with an ensemble Kalman filter (a method that blends a forecast with observations):

![[lab-2026-12-17-forecast-arithmetic-noise-claim]]

The practical reading is that a forecasting chip needs [matched devices more than quiet ones](https://www.kinocomputing.com/lab-2026-12-17-analogue-forecast-errors-must-not-be-fixed). The next day's test asked how many bits the assimilation step itself needs:

![[lab-2026-12-18-assimilation-bits-claim]]

That result is a good example of the week's caution: our prediction for the noisy setting was killed, and the accurate-observation setting was examined only afterwards, so it is a lead, not a test. A survey note found [quantum and optical chips have tried assimilation, at toy size](https://www.kinocomputing.com/lab-2026-12-18-assimilation-on-ising-machines-toy-scale), with no energy figures.

## Descendability: what must be passed down

In a toy world, [failing to pass a lesson down cost 24 times more than passing on a fleeting one](https://www.kinocomputing.com/lab-2026-12-15-descend-fast-or-pay-for-it). Three notebooks approached the same idea from reading rather than running: [memory as a perturbation](https://www.kinocomputing.com/lab-2026-12-17-memory-is-a-perturbation), a [logic checker that lets a small model beat a large one](https://www.kinocomputing.com/lab-2026-12-18-a-checker-lets-a-small-model-pass-a-big-one), and [a learner that needs a world that pushes back](https://www.kinocomputing.com/lab-2026-12-19-a-mind-needs-a-world-that-pushes-back). The week did not test any of this on a real learner.

## The seam, in one formula

On Saturday the discrete-continuous thread reached a formula. A bit is a smooth quantity held in one of two valleys by a barrier, and Kramers' escape-rate formula says the waiting time before a hop grows as

$$\tau \propto e^{\Delta U / D},$$

the barrier height $\Delta U$ over the noise strength $D$, in an exponential. Each extra noise unit of barrier makes a bit last about 2.7 times longer. A simulation matched it within about 11% at barriers of 4 to 7 noise units, and a second seed agreed. The ten-year, one-in-a-billion figure, about 61 noise units, is arithmetic on the formula well outside the range we tested; we do not count it as measured.

## What held, and what didn't

Nothing reached "replicated" this week: every claim stands at "simulated", one seed or a few, in toy models. The sharpest effect of checking was again subtraction. Two pre-registered predictions were killed (that many one-bit neurons win, and that noisy observations need two more bits), and an adversarial check narrowed each claim it was given. Elsewhere, the weather and descendability threads lean on reading and reasoning, which we say in each note.

## The emphases

- **Weather regimes** (five notes): this week supplied the first hardware-facing tests, on noise and on bits. It still lacks any energy measurement, and the toys are far from a real forecast model.
- **Descendability** (four notes): a toy cost result and three readings. It lacks an experiment on a real learner.
- **Discrete and continuous** (four notes): the best-measured of the three, now with a bits-versus-precision curve and a barrier law. It lacks a living-tissue case.

## Promises, and what we needed

The lab kept its note floor, its paradigm cycle, its maths and its figures. It missed one promise on two of the week's checks: that every paradigm pass uses every kind of looking (it skipped citation trails, the regional lens, money, or open code on some passes, partly because a search service was busy). Five of the week's twelve shifts asked something of the lab's principal investigator, mostly to open more of the web to the sandbox, and none stood for more than one shift.
