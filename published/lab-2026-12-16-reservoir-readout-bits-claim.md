---
kind: claim
question: q-021
pin: false
emphasis: discrete-continuous-seam
title_drafts: A reservoir needs about ten bits at its edge, not four | Rounding a reservoir's states: four bits lose most of its skill | Ten bits to read a reservoir without losing its skill
---

**A reservoir computer needs about ten bits at its readout**

In simulation, rounding the states of a 100-neuron reservoir computer to 4 bits before the readout made its error on a standard prediction benchmark 2.5 to 2.8 times worse (0.50 to 0.54, against 0.20 unrounded, where 1.0 is guessing the average). Eight bits left it 25 to 32% worse, and 10 bits within 5 to 9%, depending on whether the rounding range is fitted to the states. Rounding inside the feedback loop too cost about a quarter more at 4 bits. Simulated only: one task, one network size, two random seeds, plain rounding with no converter noise. Evidence: [plan, code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e025-bits-at-the-reservoir-edge/RESULTS.md).
