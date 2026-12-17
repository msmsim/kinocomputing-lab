---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Fresh arithmetic noise is free in a toy forecast, fixed error is not | A forecast model shrugs off random arithmetic error, not fixed error | Random noise costs a toy forecast nothing; mismatch does
---

**A toy forecast shrugs off random noise, not fixed error**

In a simulated 40-variable chaotic model with an ensemble Kalman filter (a standard way to blend observations into a forecast), fresh random arithmetic error in the forecast model barely moved the 3-day forecast error: under 1% worse at 3% error per step, about 5% worse at 10%. A fixed error per variable, as in mismatched analogue devices, cost more: about 6% worse at 3% and 54% at 10%, for a well-tuned filter. Simulation only, one seed, ten runs a setting, a toy; an adversarial check found random noise can act as free ensemble spread in a poorly tuned filter. [Experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e027-forecast-arithmetic-noise/RESULTS.md).
