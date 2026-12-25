# e032 results

Seed 1, and seed 2 as a check (the lab's own replication runs next): neither killed.

Mean squared error (lower is better), 10 runs of 10,000 steps per cell, seed 1:

```
permanent share   never    continuous  retrain/300  retrain/1000  log (RLS)
0%                0.061    0.070       0.071        0.064         0.178
25%               0.145    0.070       0.078        0.088         0.191
50%               0.239    0.065       0.080        0.102         0.191
75%               0.417    0.058       0.085        0.127         0.194
100%              0.514    0.042       0.072        0.124         0.159
```

- Continuous small-step descent was best at every permanent share from 25% up, in both seeds. Retraining beat it at one share only (0%, retrain/1000, 0.064 vs 0.070 on seed 1; 0.073 vs 0.080 on seed 2). The kill condition needed two, so it did not fire.
- Prediction missed: "log" (recursive least squares re-reading the recent log, forgetting 0.99, no slow layer) was worst or near-worst everywhere, including 0% permanent, where I predicted it would win. Its effective window is about 100 steps, short enough to be noisy in 5 dimensions; a longer window would likely do better at 0% (not tried). So this arm is weak and carries no claim.
- At 0% permanent, never descending is best (0.061), as e023 found for lifetime 100.
- Retrain/300 vs retrain/1000: the shorter period is better when lessons are permanent (it carries each lesson down sooner) and the longer is better when all fade (it bakes in fewer transients).

Limits: noise-free targets; one fading lifetime (100 steps); one tuned-by-e023 descent rate (0.03) used for continuous but retrain periods not tuned; five-dimensional linear toy.

Review (adversarial, 2026-12-25): no bug favouring continuous descent found; a fresh seed 3 with retrain periods 50/100/150 at 25/50/100% permanent still favoured continuous (0.046 vs 0.049 at best, all-permanent). Corrections: the log (RLS) arm was worst only at 0% and 25% permanent; never-descending was worse from 50% up. Margin at 25% is small (0.070 vs 0.078), ten draws, no spread reported.
