# e040 results

Seed 1, grid of temperature ratios 1 to 16 (extended from 8 after the first
run put the optimum on the edge; see PLAN.md). Error is the root-mean-square
error in the probability of the right-hand well (true value 0.38 to 0.39).

- Barrier 2: error 0.042 at the target temperature, 0.030 at best: gain 1.4x.
- Barrier 4: 0.090 to 0.030: 3.0x.
- Barrier 6: 0.184 to 0.034: 5.4x.
- Barrier 8: 0.330 to 0.032: 10.2x.

Prediction 1 (barrier 8: best ratio above 1.5, error at most a third of the
target-temperature error): held; not killed. Prediction 2 (barrier 2: best
ratio at most 2): failed; the best on the grid was 12, though the curve is flat
from 3 to 16 (0.030 to 0.034), so "best" means little there.

What is weak: all four curves flatten to a floor near 0.03 to 0.037 for ratios
of 6 and above, so where the best ratio falls on the grid is noise; only "the
gain grows with the barrier, and one needs to be at least a few times hotter
than the target" is supported. One dimension, one tilt, one step size, 300
chains per point, a seed-1 result (the lab re-runs it on seed 2). The cold
chain's error at barrier 8 is nearly the whole answer: started in the left
well it almost never crosses. No calibration or hardware model. Not reviewed
adversarially: the claim stays a conjecture. `curve.csv` holds the numbers.
