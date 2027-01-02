# e039 results

Seed 1: the median best temperature ratio was 3.0 (prediction: above 2), so
not killed. In 86 of 100 random landscapes the best grid point was above 2,
and in all 100 it was above 1. Median error at the best ratio was 0.68 of the
error at the target temperature (gain 1.46 times).

Seed 2 (run by hand): median 3.0, 84 of 100 above 2, not killed.

What is weak: the curve is flat from about 2 to 6 (0.71 to 0.77 of the
target-temperature error), so the "best" ratio on a 0.25 grid is noisy and
the median 3.0 should not be read as a sharp optimum. Only "well above 1,
about 2 or more, and not critical" is supported. Eight states, independent
samples, no mixing, no device model: the paper's polymer-p-bit effects
(negative correlation between sweeps, slow mixing at a barrier) are not
tested here. `curve.csv` is the median curve for seed 1.
