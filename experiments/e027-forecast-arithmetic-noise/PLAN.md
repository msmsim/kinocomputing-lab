# e027: How noisy can a forecast model's arithmetic be before it costs skill?

Question: q-018 (weather regimes; where new hardware could fit). Written before any code runs.

## Hypothesis
Weather centres already run forecast models in single precision with no loss and have tested half precision and "inexact" hardware. The mechanism: a chaotic model amplifies initial-condition error by a large factor, so arithmetic error far below the analysis error is invisible. Analog or thermodynamic hardware has noise of a few percent per operation, not 1e-7. Toy test: Lorenz-96 (40 variables, F=8), where the forecast model's tendencies get multiplicative noise of relative size eps at every step (a stand-in for analogue arithmetic), inside an ensemble Kalman filter cycling assimilation with noisy observations.

## Prediction
Headline: 5-step (1 model-day-ish) forecast RMSE from the analysed state, vs eps in {0, 1e-4, 1e-3, 1e-2, 3e-2, 1e-1}. Prediction: eps <= 1e-2 changes forecast RMSE by under 5% relative to eps=0; eps=1e-1 changes it by over 20%.
Secondary: the analysis RMSE (assimilation cycle) vs eps.

## Kill condition
Killed if eps=1e-2 raises the forecast RMSE by 5% or more over eps=0 (so "1% analogue noise is free" fails). Decided in code on the mean over 3 sub-seeds.

## Data
Synthetic: Lorenz-96 truth run, observations of every variable with N(0,1) noise every 0.2 time units (~1 day), stand-in for the weather cycle. Not real weather; it says only how error-tolerance scales in a chaotic model with assimilation.

## Method
Truth integrated at eps=0 (RK4, dt=0.05). Stochastic EnKF (perturbed obs), 20 members, inflation 1.05, localisation none (40 vars, 20 members: use covariance localisation radius 8). Forecast model: RK4 with tendency f(x)*(1+eps*N(0,1)) per variable per evaluation. 300 analysis cycles after 100 spin-up. Verification forecast: from analysis mean, 5 steps (0.25 units... lead of 1 and 2.5 time units too) against truth at eps. Seed varies truth, obs noise, initial ensemble, arithmetic noise.

## Budget
Seconds on one CPU; under 2 minutes.

## Change of plan, 2026-12-17 (after a first look at seed 1)
The first run (3 sub-seeds) gave a +31% outlier at eps=1e-3 while eps up to 1e-1 looked slightly *better* than eps=0: a sign that one sub-seed's filter diverged, and that small arithmetic noise can act as free ensemble inflation. Three sub-seeds are too few to tell. The kill condition is unchanged but is now decided on the median over 10 sub-seeds, and the per-sub-seed values and the fraction of diverged runs (analysis RMSE > 2) are reported. The first 3-sub-seed result is kept in RESULTS.md. This was decided after seeing that result, so the headline is exploratory, not pre-registered.

## Added arm, 2026-12-17 (before running it)
Real analogue error is partly fixed (device mismatch), not only fresh each step. Second arm "fixed": each variable's tendency is scaled by (1 + eps*g_i), g_i drawn once per run from N(0,1), same every step. Same eps grid, same 10 sub-seeds, same median reporting. Prediction: a fixed error is worse than a fresh one of the same size, because the filter cannot average it out; forecast RMSE at eps=3e-2 rises by over 5% vs eps=0. Secondary and exploratory; the kill condition above is for the random arm only.

## Disclosure, 2026-12-17 (after review)
The first PLAN named a "5-step" lead; the code's headline lead is 12 steps (0.6 time units, about 3 model days), chosen when writing run.py because 5 steps is under a quarter-day of the cycle. It was not recorded then. Also added after review: an inflation control (INFLATION env, default 1.05) to test whether random arithmetic noise only works as free ensemble inflation; results in inflation-control.json.
