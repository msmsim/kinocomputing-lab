# e019 results (seeds 1 and 2; both agree, killed = false)

Question: at what delay, and with how many cells per arm, would a long-delay savings test separate a decaying cascade from a permanent store, given short-delay data (0.25 to 24 h, 30 cells per delay, noise sd 0.3) that both fit?

Cells per arm for 80% power (seed 1; seed 2 within a few cells for the simple store):

```
truth / alternative                          2 d    7 d    14 d   30 d
cascade tau_max 3 d  vs simple store         146    30     25     24
cascade tau_max 10 d vs simple store         135    24     15     11
cascade tau_max 30 d vs simple store         184    26     16     10
cascade tau_max 100 d vs simple store        245    41     21     13
permanent store (c=0.3) vs cascade           95     24     20     19
cascade tau_max 30 d vs two-timescale store  807    74     42     23   (seed 2: 662 121 59 36)
cascade tau_max 100 d vs two-timescale store 1268   244    75     41   (seed 2: 749 119 60 33)
```

- Pre-registered prediction, first part: at 7 days with tau_max = 30 days, 26 cells per arm (seed 2: 27) in both directions, under 50. Not killed.
- Second part (tau_max = 100 days should need more than 50 at 7 days): failed. It needed 41 (seed 2: 39).
- Sensitivity (added after the first result, see PLAN addendum): if the permanent store is allowed two fast timescales, the 7-day test needs 74 to 244 cells per arm, and the answer moves around between seeds (74 and 121 for the same case); 30 days needs 23 to 41.

What it says: the separation depends heavily on how flexible the rival model is allowed to be. Against a rigid alternative, a week is enough. Against a flexible one, a month is nearer the mark. Two days is hopeless either way (hundreds of cells).

Limits: a toy. Noise sd 0.3 per cell is assumed, not measured; the cascade (4 equal-weight integrators) and the stores are our simplifications, not the models in either paper; fit-and-predict from noisy means, 100 repeats; no cell-to-cell variation in rates; no real data.
