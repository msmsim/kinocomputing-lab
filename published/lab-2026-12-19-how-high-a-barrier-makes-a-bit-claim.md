---
kind: claim
question: q-021
emphasis: discrete-continuous-seam
pin: false
title_drafts: A noisy double well keeps a bit as long as Kramers says | Kramers' escape rate holds from 2 to 7 noise units | How long a bit lasts follows from barrier over noise
---

**A noisy double well flips as often as the textbook formula says**

In a simulated noisy double well (a smooth variable with two stable resting places, kicked by random noise), the mean time to hop between wells landed within 11% of Kramers' escape-rate formula for barriers of 4 to 7 times the noise strength, and within 13% at 2 times. The formula ran about 8% short throughout, an offset not explained by the time step. One random seed, simulation only; an adversarial check narrowed the claim to this. Extending the formula, a bit held ten years at a one-in-a-billion error needs a barrier of about 61 noise units (one-nanosecond attempt time, thermal noise only): arithmetic on a formula tested only to 7. Evidence: [the experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e029-barrier-makes-a-bit/RESULTS.md).
