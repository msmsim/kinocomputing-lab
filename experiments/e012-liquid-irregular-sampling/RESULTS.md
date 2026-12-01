# e012 results

Run: 2026-12-01, seed 1, `uv run run.py` (run.env: STEPS=3000). Raw output: `result.json`; the first, 600-step run is `result-600steps.json`.

## What came out

The hypothesis failed. At 70% of observations dropped (training used 30%), the closed-form continuous-time cell's next-observation error was 0.67 of the "repeat the last value" baseline, against 0.36 for the GRU and 0.43 for the LSTM. At 0%, 30% and 50% dropped the three were close (CfC 0.071, 0.059, 0.107; GRU 0.066, 0.054, 0.090; LSTM 0.075, 0.064, 0.121; mean of three seeds each, about 2,000 parameters each).

```
relative error, mean (sd over 3 seeds), 3,000 steps
drop %   CfC             GRU             LSTM
0        0.071 (0.000)   0.066 (0.003)   0.075 (0.005)
30       0.059 (0.001)   0.054 (0.003)   0.064 (0.002)
50       0.107 (0.009)   0.090 (0.005)   0.121 (0.004)
70       0.672 (0.126)   0.356 (0.079)   0.433 (0.062)
```

## Against the kill condition

Killed: the CfC was 0.32 worse than the better baseline (GRU) at 70%, where the condition asked it to be better by more than that baseline's seed spread (0.08). The 600-step run killed it too (CfC 1.10 against 0.71 and 0.70).

## What didn't work

The first run was probably undertrained, so I reran at 3,000 steps (dated addendum in PLAN.md); the verdict did not change. Not tested: the sparse wiring of the published neural circuit policies, other cell variants (liquid time-constant), tuned learning rates, tasks beyond one synthetic one. Why the CfC degrades is not established; one guess, untested, is that its time gate saturates for gaps longer than any it saw in training.

## Claim

In simulation only, on one easy synthetic task: a dense CfC cell did not generalise to wider observation gaps better than a GRU or LSTM; at the widest gap it was worse.

## Review (adversarial check, before publishing)

Weakened to a narrow wording. One data seed (the three seeds vary only the model's initialisation, and the reported spread uses n=3 without correction); each test sequence is cut at 41 observations, so at 70% dropped it spans a longer, more decayed stretch of signal than at 30%, so the shift is in gap size, horizon and amplitude together; about 12% of 70%-drop sequences fell back to a 63% drop rate; the cell is my own dense version of the closed form, not the published code, untuned. At 50% dropped the CfC is slightly worse than the GRU (0.107 vs 0.090), not equal. What would move it up: several data seeds, windows fixed by time, normalised gaps, the reference code with each model's learning rate tuned.
