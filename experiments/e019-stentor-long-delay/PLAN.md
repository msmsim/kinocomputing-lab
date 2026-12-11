# e019: how long a delay, and how many cells, separate a decaying memory cascade from a permanent store?

Follows the Stentor note (decaying cascade of leaky integrators vs a permanent gated store; both fit habituation data; they differ at long delay).

## Hypothesis
Data at delays up to one day cannot tell the two apart, and a test at 7 days is enough to tell them apart with 50 cells or fewer per arm, if the cascade's slowest timescale is 30 days or less.

## Setup
Savings (fraction of the first-series learning kept at delay D after full visible recovery) in a toy world. Cascade truth: 4 leaky integrators, equal weights, timescales log-spaced from 1 hour to tau_max (tau_max in 3, 10, 30, 100 days). Alternative: a permanent store, savings = A*(c + (1-c)*exp(-D/tau)), free A in [0,1], c in [0,1], tau. Short-delay data: delays 0.25, 0.5, 1, 2, 4, 8, 24 h, 30 cells per delay, per-cell noise sd 0.3 on the savings scale. Fit the alternative to the cascade's noisy short-delay curve (grid + least squares); compare their predictions at D in 2, 7, 14, 30 days. Power: n per arm for 80% power at alpha 0.05, two-sample, per-cell sd 0.3, from the median predicted gap over 100 repeats. Also the reverse (truth = permanent store with c = 0.3; alternative = cascade with free tau_max), to see whether the test is symmetric.

## Prediction
At D = 7 days with tau_max = 30 days, needed n per arm <= 50 in both directions, and at tau_max = 100 days it is above 50 (the cascade then mimics a permanent store within a week).

## Kill condition
Killed if, for tau_max = 30 days at D = 7 days, the median needed n per arm exceeds 50 in either direction.

## Budget
Seconds. A toy: it says what a real experiment would need under stated noise, not what a cell does.

## 2026-12-11 addendum (before the final run)
Added a sensitivity run after seeing the first result: a more flexible permanent store (two fast timescales instead of one), cascade truth. The kill condition is unchanged and uses the original alternative only.
