# e039: where is the best sampling temperature when you reweight?

Question: q-004 (paradigm watch: thermodynamic). Note on order: the code and
the kill condition below were fixed before the first run, but this file was
written after it, so it is not pre-registered in the strict sense; the
seed-2 replication is the clean test.

## Hypothesis

A polymer p-bit paper (arXiv 2612.49745, abstract read) proves that for long
runs of independent samples from a Boltzmann distribution on a finite set of
states, sampling at a raised temperature and reweighting gives the smallest
mean KL divergence above twice the target temperature. The mechanism:
rare states are under-sampled at the target temperature, and a raised
temperature visits them more, at the price of noisy weights. We check the
independent-sampling half of the claim numerically, on a toy the abstract
does not cover (random landscapes). Slow mixing and device calibration are not
modelled.

## Prediction

Across 100 random 8-state landscapes (energies uniform on 0 to 4 in units of
the target k_B T), the median best temperature ratio is above 2.

## Kill condition

Median best ratio (over the grid 1.0 to 6.0 in steps of 0.25) is 2.0 or
below: `killed: true`.

## Data

Synthetic: 100 random landscapes, 5,000 independent samples per run, 200
runs per point; stands in for an ideal (unit-efficiency) sampler.

## Method

For each landscape and ratio r, draw multinomial counts from the Boltzmann
distribution at temperature r, reweight by p/q, normalise, and score the
mean KL(p || estimate) over runs. The best ratio per landscape is the argmin
over the grid. SEED draws landscapes and samples.

## Budget

Seconds on one CPU.
