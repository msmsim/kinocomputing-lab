# e028: How many bits per variable does a binary-encoded assimilation problem need?

Question: q-018 (with q-021). Written before any code runs.

## Hypothesis
Quantum-annealer and Ising-machine demonstrations of data assimilation give each
model variable a few bits (the 2024 annealer study used four) so the problem can
be written as binary optimisation. A fixed range split into 2^k levels adds
roughly white error of size step/sqrt(12) to every variable. The better the
observations and the smoother the background correlations, the smaller the
true analysis error, so the finer the step must be to stay below it: the bits
needed should rise with the length scale of the background correlations (which
also raises the Hessian's condition number), by about log2 of the ratio of
range to analysis error.

## Prediction
Headline: the smallest k at which the analysis RMSE of the best grid point
reachable by rounding the exact optimum is within 5% of the exact (continuous)
analysis RMSE, for correlation length scales 0.5, 2, 4, 8 grid cells. Prediction:
this k is at least 2 higher at length 8 than at 0.5. Secondary: a greedy
grid local search from the rounded point (a stand-in for a good binary solver)
needs at least as many bits as rounding.

## Kill condition
The required k differs by fewer than 2 bits between length 0.5 and length 8
(median over trials), or 4 bits suffices (within 5%) at every length scale.

## Data
Synthetic: 40 variables on a ring, truth drawn from the background distribution
(Gaussian correlation, length scale L, sd 1), observed at every second point with
noise sd 1.0 (also reported at 0.3). Stand-in for one linear(ised) assimilation
step of the kind put on annealers. 200 trials per setting.

## Method
Exact analysis x_a = x_b + K(y - H x_b). Grid: each increment from the background
spans [-3, +3] (3 background sd) in 2^k - 1 equal steps. Rounded point: clip and
round x_a to the grid. Local search: from the rounded point, repeatedly move any
single variable one level if it lowers the cost, until none does. SEED sets the
trials. Report RMSE vs truth, the Hessian condition number, bits per setting.

## Budget
Seconds on one CPU.

## Threats
Fixed range is a choice (adaptive ranges or iterated refinement would need fewer
bits per pass); linear Gaussian only; rounding is not what an annealer does.
Annealers also have embedding and noise costs not modelled here.
