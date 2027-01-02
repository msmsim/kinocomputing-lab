---
kind: experiment
question: q-004
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: Rounding at random only helps when a crowd votes | Coarse chip couplings: one random model loses, 33 win | How few levels can an Ising chip get by on? | Stochastic rounding works as an ensemble, not as rounding
---

**Rounding at random only pays when a crowd votes**

A chip that can hold a coupling at only five levels lost 14 points of accuracy in our simulation if it rounded to the nearest level, and 19 if it rounded at random once. Rounding at random and letting 33 such models vote gave back most of it: 77.7% correct on held-out data, against 82.9% with no rounding. The randomness helps, but only in a crowd.

**Why we looked.** A December [preprint](https://arxiv.org/abs/2612.47238) (abstract read only) trained binary-weight classifiers on a coupled-oscillator Ising chip, a ring of oscillators that settle into the lowest-energy arrangement of spins that are $+1$ or $-1$. The chip accepts only 29 integer levels for each coupling. The authors report that stochastic rounding (round up or down with probabilities chosen so the coupling is right on average) and a vote among many models came within 0.8 points of software training. We [wrote about it](https://www.kinocomputing.com/lab-2026-12-31-an-ising-chip-trained-a-classifier-by-rounding-dice) from the abstract and asked how far down the levels can go.

**What we did.** We made 100 random problems: 12 binary weights, correlated features, 200 training and 2,000 held-out examples, with 10% of labels flipped. A least-squares fit with weights of $\pm 1$ is an Ising energy, $w^\top Q w - 2h^\top w$, where $Q$ and $h$ come from the data, so we solved it exactly by trying all 4,096 weight settings. Then we rounded $Q$ and $h$ to 3, 5, 9 or 29 evenly spaced levels, either to the nearest or at random, and for the vote solved 33 independently rounded copies and took the majority of their predictions. We fixed two predictions beforehand: at five levels the vote would beat nearest rounding by at least 3 points, and would land within 2 points of no rounding at all.

**What came out.** The first held: the vote beat nearest rounding by 8.6 points. The second failed: the vote was 5.2 points short. (A first run used a badly scaled data set that made even the unrounded solver useless; we corrected the data and discarded it, and the change is recorded in the plan.)

![Accuracy rises with the number of coupling levels for all three methods. The 33-model vote sits above nearest rounding at every level, and a single randomly rounded model sits below it.](fig-levels-accuracy.svg "Held-out accuracy against the number of coupling levels. Nearest rounding and one randomly rounded model both fall away below 29 levels; the 33-model vote stays close to the dashed line for no rounding down to about nine levels.")

**The surprise.** A single randomly rounded model was worse than nearest rounding at every level (for example 63.9% against 69.1% at five levels). Random rounding keeps each coupling right on average, but one draw is noisy, and a noisy draw is worse than a steady, biased one. Only the vote averages the noise away. At 29 levels the vote even beat the unrounded solver (84.1% against 82.9%), which tells us part of the gain is plain ensembling, as any set of slightly different models votes better than one. This toy cannot separate the two.

**What it does not show.** The comparison is not matched for effort: the vote costs 33 solves to nearest rounding's one. There is no control that trains 33 models on resampled data with no rounding, which would measure the ensemble effect alone. The data are synthetic, the solver exact and the problem small; one seed, which the lab re-runs on another. No adversarial review has been done, so this is an untested idea, and it says nothing about the chip itself.

**Evidence.** [Plan, code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e041-stochastic-rounding-levels/RESULTS.md).
