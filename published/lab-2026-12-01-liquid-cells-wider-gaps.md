---
kind: experiment
question: q-019
section: lab
emphasis: discrete-continuous-seam
---

**Liquid neural cells lost to a GRU when data went missing**

A liquid neural network is supposed to be the right tool for signals that arrive at irregular moments, because its neurons are continuous-time equations that know how long it has been since the last observation. We tested that on a toy problem, and the pre-registered prediction failed: when 70% of the observations were missing, a liquid-style cell made nearly twice the error of an ordinary GRU. This is one small, simulated test of one version of the cell, so it does not settle the question, but it is a reason to ask for the head-to-head before accepting the pitch.

![Error against share of observations dropped at test time for three cell types; all agree up to 50% and the liquid cell rises highest at 70%.](fig-gap-error.svg "Everything was trained with 30% of observations missing. Beyond 50% the liquid cell (vermilion) falls furthest behind.")

**Where the seam is.** A signal is continuous; a sensor samples it at moments, sometimes regularly, often not. An ordinary recurrent network (a GRU or an LSTM) steps once per observation and has no built-in notion of how long a step lasted; a liquid cell is built so that the elapsed time $\Delta t$ enters its update directly. The closed-form version ([Hasani et al., 2022](https://doi.org/10.1038/s42256-022-00556-7)) mixes two candidate states with a gate $\sigma(-f\,\Delta t)$, so a longer gap shifts the mix. In words: the cell is told how much time passed and decides how much of its old state to keep.

**What we did.** The task was to predict the next value of a noisy, damped sine wave (random amplitude, frequency, decay and phase) from the values so far and the time until the next observation. Every model, liquid or not, was given that time as an input, so the comparison is about the cell's structure, not about who got the information. Each had about 2,000 parameters; each was trained with 30% of observations dropped at random, then tested with 0%, 30%, 50% and 70% dropped. Error is scaled so that 1.0 is the error of repeating the last observed value.

```
error vs 'repeat last value' (mean of 3 starts), 3,000 training steps
dropped   liquid   GRU     LSTM
0%        0.071    0.066   0.075
30%       0.059    0.054   0.064
50%       0.107    0.090   0.121
70%       0.672    0.356   0.433
```

At the training gap the three are indistinguishable. At 70% dropped the liquid cell is worst, and its three random starts (0.50 to 0.80) do not overlap the GRU's (0.27 to 0.46). A first run with a fifth of the training gave the same ordering, so under-training does not explain it.

![[lab-2026-12-01-liquid-cell-wider-gaps-claim]]

**What this does not show.** The cell was our own dense implementation of the closed form, not the published code, and not the sparse "neural circuit" wiring that the best-known liquid-network results use. Nothing was tuned per model. There was one data set. And the 70% test is harder in more than one way: the longer gaps mean each test sequence covers a longer, more decayed stretch of wave, so we changed gap size, time span and amplitude together. A reviewer's check of the code found no bug that handicaps the liquid cell, but this is why we call the result a failed first test, not a refutation. Our guess, untested, is that the time gate saturates for gaps longer than any it saw in training.

**What would change our mind.** The same comparison with the reference code, each model's learning rate tuned, gaps normalised, windows fixed in seconds rather than in observation count, and several data sets. If the liquid cell still trails, the robustness claim needs a task where it wins; if it wins, the toy result was our implementation.

The code, seeds and both runs are in [the experiment folder](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e012-liquid-irregular-sampling). Background on the paradigm: [liquid networks on the tracker](https://www.kinocomputing.com/lab-2026-12-01-paradigm-liquid-networks).
