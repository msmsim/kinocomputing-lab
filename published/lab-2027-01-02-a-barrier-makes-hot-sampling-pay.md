---
kind: experiment
question: q-004
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: Behind a barrier, sampling hot cuts error tenfold | A bit is a barrier; heat buys the answer back | Hot sampling pays in proportion to the barrier | Why a stuck sampler should run hotter than it is asked to
---

**A barrier turns a coordinate into a bit; heat buys it back**

A sampler that has to report how likely each of two states is can be fooled by a wall between them. In a small simulation, a sampler stuck behind an energy barrier eight times the thermal energy got the answer wrong by 0.33 on a probability of 0.38. Running it sixteen times hotter and correcting the counts afterwards cut that error to 0.03, a tenfold gain; with a barrier of 2 the same trick gained 1.4 times.

**Where the seam is.** A particle in a double-well landscape has a continuous position, but when the wall between the wells is high compared with the thermal energy $k_BT$, only the well matters: the position behaves like a bit, which stays put for long stretches and flips rarely. The rate of flipping falls roughly as $e^{-B/k_BT}$, where $B$ is the barrier height, so a barrier of 8 means about one crossing attempt in 3,000 gets through. A sampler on such a landscape is therefore answering a continuous question (how often is the particle in the right-hand well?) with a discrete machine's habits.

**What we did.** The landscape is $U(x)=B(x^2-1)^2+0.25x$: wells near $-1$ and $+1$, a barrier of about $B$ at $x=0$, and a small tilt so the wells differ (the right well holds 38 to 39 per cent of the probability). A random-walk sampler (Metropolis, a standard accept-or-reject rule) ran 20,000 steps from the left well, 300 times over, at a temperature ratio $r$ times the target. To undo the heat, each visited position is weighted by $e^{-U(1-1/r)}$, which restores the target odds exactly in the long run, at the price of noisier counts. Error is the root-mean-square gap between the estimated and exact probability of the right well.

We fixed two predictions in advance. At a barrier of 8, the best ratio would exceed 1.5 and the error would fall to a third or less; at a barrier of 2, the best ratio would be 2 or less. The first held, with room to spare. The second failed: the best ratio on the grid was 12, although from 3 to 16 the error barely moves (0.030 to 0.034), so the position of the optimum means little when the gain is small.

![Four error curves against sampling temperature. Each starts high at the target temperature and falls, the barrier-8 curve from 0.33 to about 0.03; all four flatten near 0.03 for ratios of 6 and above.](fig-barrier-error.svg "Error in the right-hand well's probability against sampling temperature, for four barrier heights. The higher the barrier, the more there is to gain, and the gain arrives by about four to six times the target.")

**What it says.** The gain from hot sampling grows with the barrier: 1.4, 3.0, 5.4 and 10.2 times for barriers of 2, 4, 6 and 8. All four curves drop to a floor near 0.03, which is what 20,000 correlated steps can resolve once the chain crosses freely; the barrier only decides how far above that floor a cold sampler sits. The lesson for a thermodynamic chip is a design one: a device whose states are separated by high barriers is a good memory and a poor sampler, and the hot-sampling trick from [an earlier toy without barriers](https://www.kinocomputing.com/lab-2027-01-02-hotter-sampling-cuts-error), where it cut error by a quarter, matters most exactly where the states are most bit-like. That earlier toy rests on a [preprint on polymer probabilistic bits](https://arxiv.org/abs/2612.49745) (abstract read only), which says barriers push the best temperature higher. This run agrees in direction; we have not compared numbers with it.

**What it does not show.** One dimension, one tilt, one step size, one seed (the lab re-runs it on another). Every curve flattens above a ratio of about 6, so where the "best" ratio falls is noise. The tenfold number is for a cold chain started in the wrong well with no burn-in and a fixed run length; a longer run narrows the gap, and a better start would too. No device, no calibration, no energy count: a hotter sampler is judged here by error, not joules. No adversarial review has been done, so this stays an untested idea.

**Evidence.** [Plan, code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e040-barrier-and-hot-sampling/RESULTS.md).
