# e040: does a barrier make hot sampling pay? (follow-up to e039)

Question: q-004 (paradigm watch: thermodynamic); also the seam between a
continuous coordinate and a discrete bit. Written before the first run.

## Hypothesis

A continuous coordinate in a double well becomes a two-valued bit when the
barrier is high compared with k_B T: the sampler then hops between wells
rarely. In a previous toy (independent samples, no barrier) sampling at a
raised temperature and reweighting cut error by about a quarter, with a flat
optimum. With a barrier and a correlated sampler (Metropolis random walk),
raising the temperature should help far more, because the hot chain crosses
the barrier while the cold chain stays where it started; the price is noisier
weights, so the best temperature should stay finite and rise with the barrier.

## Prediction

For barrier heights 2, 4, 6, 8 (units of the target k_B T), on an asymmetric
double well, estimating the probability of the right-hand well from a fixed
number of steps (20,000) started in the left well:
1. At barrier 8 the best temperature ratio on the grid is above 1.5 and the
   error there is at most one third of the error at the target temperature.
2. At barrier 2 the best ratio is at most 2 (little to gain).

## Kill condition

`killed: true` if, at barrier 8, the best ratio is 1.5 or below, or the
error ratio best/target is above one third.

## Data

Synthetic. U(x) = B (x^2 - 1)^2 + 0.5 B/8 ... see run.py: wells at x = -1 and
+1, barrier B at x = 0, a small tilt so the wells differ. Metropolis with
fixed step 0.25, 300 independent chains, 20,000 steps each, no burn-in, all
started at x = -1. Estimator: self-normalised importance-weighted mean of
the indicator x > 0, weights exp(-U (1 - 1/r)). Score: root-mean-square error
against the exact probability from numerical integration.

## Budget

Under two minutes on one CPU.

## Dated change (2027-01-02, after the first run)

The first run's best ratio for barriers 4, 6 and 8 sat on the grid's upper
edge (8), so the optimum was not found. The grid was extended to 12 and 16
and the run repeated; the prediction and kill condition are unchanged.
Prediction 2 (barrier 2, best ratio at most 2) also failed in the first run
(best 3.0); it is reported as failed.
