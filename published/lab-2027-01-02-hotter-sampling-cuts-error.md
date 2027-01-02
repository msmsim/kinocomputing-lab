---
kind: experiment
question: q-004
section: lab
pin: false
emphasis: descendability
title_drafts: Sampling hotter and reweighting beats sampling at the target | A toy confirms that the best sampling temperature is well above the target | Why a chip might sample at the wrong temperature on purpose | Hot samples, cold answers
---

**Sampling hotter and reweighting cut error by a quarter**

A sampler that is asked for the odds of each state can do better by deliberately sampling at the wrong temperature, then correcting the counts afterwards. In a small simulation the correction cut the typical error by about a quarter, and the best temperature was two to three times the target, in line with a new proof about probabilistic-computing devices.

**The claim being checked.** Thermodynamic computers, in the [tracker's](https://www.kinocomputing.com/tracker) sense, draw samples from a Boltzmann distribution: a state with energy $E_i$ turns up with probability proportional to $e^{-E_i/k_BT}$, where $T$ is the temperature. A [preprint posted on 31 December](https://arxiv.org/abs/2612.49745) on polymer probabilistic bits (p-bits, devices that flip randomly with a tunable bias) proves that for long runs of independent samples, the best temperature to sample at, if you then reweight, is above twice the target. We read only the abstract; it also reports four calibrated p-bits reaching a given error with up to 30 times fewer sweeps than ideal ones, a device effect we did not test.

**What we did.** We built 100 random landscapes of 8 states, energies spread over four units of the target $k_BT$, drew 5,000 independent samples at a range of temperatures, and reweighted each count by the ratio of the true to the sampling probability, $\hat p_i \propto c_i\,p_i/q_i$, where $c_i$ is the count of state $i$. Error is the average Kullback-Leibler divergence, a measure of how far the estimated odds sit from the true odds, over 200 repeats. We fixed in advance that the test fails if the median best temperature ratio is 2 or below. It did not fail: the median best ratio was 3.0, the best point was above 2 in 86 of 100 landscapes (84 on a second seed), and the median error at the best ratio was 0.68 of the error at the target temperature.

![A curve falling from 1.0 at the target temperature to about 0.73 at twice the target, then staying between 0.71 and 0.77 out to six times.](fig-temperature.svg "Median error against sampling temperature, as a fraction of the error at the target temperature. Most of the gain comes by twice the target; after that the curve is nearly flat.")

**How to read it.** Most of the gain arrives by about 1.5 times the target and the curve is flat from 2 to 6, so "3.0" is the middle of a noisy plateau, not a sharp optimum. The mechanism is plain: at the target temperature the rare states are barely visited, so their estimated odds are noisy; a hotter sampler visits them more, and the reweighting removes the bias. Go too hot and the weights themselves get noisy.

**What this does not show.** It is a toy with independent samples. It has no slow mixing (the paper says a barrier pushes the optimum higher), no device, no calibration effect, and no energy count: a hotter sampler is judged here by error, not joules. It was also run once in code and then written up, so the second seed is the only clean check. Nothing in it says any chip does this; it says the proof's simplest case is not a quirk of one landscape.

**Evidence.** [Plan, code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e039-raised-temperature-sampling/RESULTS.md).
