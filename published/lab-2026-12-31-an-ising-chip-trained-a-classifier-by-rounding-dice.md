---
kind: notebook
question: q-004
pin: false
emphasis: discrete-continuous-seam
change_note: added a simulation of the recipe at 3 to 29 coupling levels, with a chart; it shows one randomly rounded model is worse than nearest rounding and only the vote recovers accuracy
title_drafts: A coupled-oscillator chip trains binary classifiers 900 times faster | Stochastic rounding lets a 29-level chip learn | Training on an Ising chip: precision was the obstacle | Random rounding rescues a low-precision optimiser chip
---

**An Ising chip learned to classify digits by rounding with dice**

A small chip built to solve combinatorial puzzles has been used to train a classifier, and the trick that made it work is a lesson about how few levels a physical machine needs. A December preprint reports that 96 binary-weight models trained on the chip came within 0.8 percentage points of software training on two handwritten-digit tasks, 3 versus 5 and 4 versus 9, while training over 900 times faster and, the authors say, with five orders of magnitude less energy than the same training on a six-core CPU. These are the authors' figures from the abstract, on one preprint, not yet peer reviewed.

**What the chip is.** A coupled-oscillator [Ising chip](https://arxiv.org/abs/2612.47238) (Yin and Kim, 28-nanometre CMOS) is a ring of tiny electronic oscillators wired so that, as they settle, they minimise a quadratic energy over spins that are $+1$ or $-1$. That is the same maths as fitting a linear classifier by least squares when its weights are restricted to $\pm 1$, so settling the oscillators is training the model. An FPGA beside the chip, a reprogrammable logic board, feeds it the problem.

**The obstacle was precision.** The chip accepts only 29 integer levels for each coupling, while the correlations computed from the data run into the hundreds. Rounding to the nearest level collapses most couplings to $\pm 1$ and wrecks accuracy. The fix is stochastic rounding: round up or down at random with probabilities chosen so that each coupling is right *on average*, then let many models vote so the rounding noise cancels. A coarse discrete knob, rounded randomly, gives a continuous quantity back in expectation. This is the seam between the discrete and the continuous at work: the chip never represents the number, only a distribution whose mean is the number.

![Accuracy rises with the number of coupling levels for all three methods. The 33-model vote sits above nearest rounding at every level, and a single randomly rounded model sits below it.](fig-levels-accuracy.svg "Our simulation of the recipe: held-out accuracy against the number of coupling levels. A single randomly rounded model is worse than nearest rounding; a 33-model vote stays close to the dashed no-rounding line down to about nine levels.")

**What we checked.** In a [toy simulation](https://www.kinocomputing.com/lab-2027-01-02-random-rounding-needs-a-crowd) the recipe held only as a vote: at five levels 33 randomly rounded models scored 77.7% against 69.1% for nearest rounding, but one randomly rounded model scored 63.9%. The chart shows all three.

**What it doesn't show.** Two fairly easy digit pairs and a 45-weight model are a long way from anything people use. The energy comparison is to a CPU running one training method, and counts only the time after features are loaded and extracted. We have not read beyond the abstract.
