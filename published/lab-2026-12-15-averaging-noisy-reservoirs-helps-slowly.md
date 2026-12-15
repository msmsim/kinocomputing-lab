---
kind: experiment
question: q-003
pin: false
change_note: a second run on another random seed closed 49% of the gap, just under the half-way bar we set, so the result is about half, not reliably over it
title_drafts: Averaging noisy reservoirs does not restore them | A hundred noisy copies still lose to one clean one | Noise inside a reservoir's loop is not averaged away | Ensembles of noisy reservoirs: slow gains, no recovery
---

**Averaging 64 noisy reservoirs recovers only half the loss**

A Japanese preprint proposes a fix for noisy physical computers: build many copies, average their outputs, and the noise should cancel. We tried the idea in simulation, with noise injected inside a reservoir computer's feedback loop (a reservoir computer is a fixed, randomly wired dynamical system; only a linear readout is trained). Averaging 64 copies closed just over half the accuracy lost to noise, and never came close to the noise-free score.

The test: a 100-neuron reservoir predicting NARMA-10, a standard benchmark where the next output depends on the last ten inputs and outputs. Scores are normalised error, where 0 is perfect and 1 is no better than predicting the average. Noise-free, the reservoir scores 0.18. With noise of 0.1 added to each neuron at every step, one copy scores 0.89. Averaging the states of 4, 16 and 64 independent noisy copies before the readout gives 0.79, 0.66 and 0.50.

```
noise-free             0.18
noise 0.1, 1 copy      0.89
noise 0.1, 4 copies    0.79
noise 0.1, 16 copies   0.66
noise 0.1, 64 copies   0.50
```

We fixed the bar in advance: 64 copies should close at least half the gap between one noisy copy and the clean reservoir. On the first random seed it did, narrowly (55%); on a second seed, with a different reservoir and data, it fell just short (49%). So the honest summary is about half, give or take a few points, and never the near-full recovery the idea promises. At noise 0.05 the 64-copy score is 0.37; at 0.2 it is 0.72, barely better than guessing.

Why the gap remains: here the noise enters the loop, so it is fed back and bent by each neuron's nonlinearity. The average of noisy trajectories is then not the clean trajectory, so more copies shrink the random scatter but not the bias. The preprint's proof holds "under certain conditions" (abstract read; not the full text), and its 99% result is on spin-torque oscillators and a task of the authors' choosing, so this does not contradict it. It does suggest that where noise sits in the dynamics decides whether averaging works, and that 64 copies of a device is a real cost to set against the gain.

Limits: one task, one reservoir size, two seeds, and software noise rather than device physics. The [paper](https://doi.org/10.48550/arxiv.2601.21807) is the source of the idea; [code and plan](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e021-ensemble-averaging-noisy-reservoir/RESULTS.md) are in the lab repository.
