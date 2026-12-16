---
kind: experiment
question: q-021
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: Many one-bit neurons lose to a few precise ones | Spend readout bits on precision, not on neurons | A hundred four-bit neurons beat four hundred one-bit ones | Cheap comparators do not buy back lost precision
---

**Four hundred one-bit neurons lose to fifty eight-bit ones**

If a converter costs more with every bit, why not read a reservoir computer out with hundreds of cheap one-bit comparators instead of a few precise converters? In a simulated test with the total number of bits fixed, the cheap route lost. Four hundred neurons read at one bit made an error of 0.53 to 0.63 on a standard prediction task, where 1.0 is guessing the average; fifty neurons read at eight bits made 0.28 to 0.36, depending on the random seed.

A reservoir computer is a fixed, randomly wired network whose rich internal state is read by a trained linear readout. We gave the readout a budget of 400 bits per time step and split it five ways, always on the same task (NARMA-10, where the next value depends on the last ten inputs and outputs). We expected the many-coarse-neurons end to win, since extra neurons add information and a comparator is the cheapest converter there is. We wrote that prediction down first and it failed: on the first seed 400 one-bit neurons were 1.5 times worse than fifty eight-bit ones, and on a second 1.9 times. A third seed, run by the adversarial check, agreed on the direction.

![Error for each split of 400 bits: 400 neurons at 1 bit 0.63, dithered 0.53, 200 at 2 bits 0.52, 100 at 4 bits 0.37, 50 at 8 bits 0.36.](fig-bit-splits.svg "Error against how 400 bits are split, first seed. Precision wins down to about four bits per neuron.")

The curve flattens between four and eight bits a neuron: 100 neurons at 4 bits and 50 at 8 bits are indistinguishable across seeds (each came out ahead on one of three). The loss is about rounding, not network size: unrounded, the 400-neuron network scores 0.09, far better than the 50-neuron one at 0.35. Rounding to one bit threw most of that away. Giving each one-bit neuron its own random threshold ("dither") recovered about 0.1 of error, the only trick we tried. Two further confounds we did not remove: each size is a different random network, and we used one fixed regularisation setting for all sizes.

This is a companion to an earlier finding, quoted here:

![[lab-2026-12-16-reservoir-readout-bits-claim]]

Together they say that, for this kind of machine, the edge between the smooth physics and the digital world wants roughly four to ten bits per state, and was not thinned to a single threshold by adding neurons, with this rounding scheme. A one-bit readout may still win where the task only needs a decision, or where the readout is trained with the coarse states in the loop; we did not test either.

What this does not show: bits are counted as equal, though a comparator costs far less than a converter, so this is not an energy comparison; there is one task, three reservoir draws per size, two seeds, and an idealised rounding with no converter noise. [Code, plan and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e026-bits-or-neurons/RESULTS.md) are in the lab repository.
