---
kind: claim
question: q-021
emphasis: discrete-continuous-seam
pin: false
title_drafts: A noisy double well keeps a bit as long as Kramers says | Kramers' escape rate holds from 2 to 7 noise units | How long a bit lasts follows from barrier over noise
---

**A noisy double well flips as often as the textbook formula says**

In a simulated noisy double-well (a smooth variable with two stable resting places, kicked by random noise), the mean time to hop from one well to the other landed within 11% of Kramers' escape-rate formula (always about 8% longer, an offset that does not come from the time step, and shifts a little with where a hop is counted) for barrier heights of 4 to 7 times the noise strength, and within 13% at 2 times. One random seed, a simulation only; an adversarial check found nothing wrong with the comparison but narrowed the claim to this. Reading the formula further out, holding a bit for ten years at a one-in-a-billion error needs a barrier of about 61 noise units (assuming a one-nanosecond attempt time); that figure is arithmetic on a formula tested only to 7, and counts thermal noise alone. Evidence: [the experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e029-barrier-makes-a-bit/RESULTS.md).
