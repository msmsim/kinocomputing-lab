# e025 results (seed 1)

Killed: both predictions failed.

NMSE on NARMA-10 (1.0 = guessing the mean), mean of 3 reservoir draws:

    bits   readout-only   inside-loop
    cont       0.196          0.196
    1          0.804          1.062
    2          0.776          0.875
    3          0.659          0.786
    4          0.542          0.686
    6          0.348          0.410
    8          0.259          0.290
    10         0.209          0.219
    12         0.196          0.198

- Predicted edge 4-bit within 1.25x of continuous; observed 2.77x.
- Predicted inside-loop 4-bit at least 1.5x worse than readout-only; observed 1.26x.
- Readout-only reaches within 10% of continuous at 10 bits (+7%), 8 bits is +32%.
- Inside-the-loop rounding costs a small constant extra, shrinking to 1% at 12 bits; it does not recirculate catastrophically here because the reservoir's contraction (spectral radius 0.9) damps the rounding error.
- 1-bit inside the loop is worse than guessing the mean (1.06).

Limits: one seed so far (the lab's re-run adds a second), one task, one size (100 neurons), uniform quantiser, no converter noise, no energy model. Extending the sweep to 10 and 12 bits was done after the first run (PLAN addendum); the kill condition was not changed.

## After review (2026-12-16)
A reviewer checked the code and found the quantiser spans (-1, 1) while states stay within about +-0.7 (median 0.12), so about a bit of range is wasted. A third arm, `fit` (readout-only, full scale = the largest state seen), seed 1: 4 bits 0.496 (2.5x continuous), 6 bits 0.326, 8 bits 0.246 (+25%), 10 bits 0.206 (+5%), 12 bits 0.197. A hand-run of seed 2 (separate from the lab's automatic re-run): continuous 0.189; full-range readout 4 bits 0.519, 8 bits 0.249, 10 bits 0.206 (+9%); fitted 4 bits 0.474, 10 bits 0.199 (+5%). The prediction is killed on both seeds. So: a sensible converter needs about 9-10 bits here, not 4; about one bit fewer than a full-range one.
Inside the loop costs about 27% more than readout-only at 4 bits (0.686 vs 0.542), 12% more at 8, 1% at 12.
