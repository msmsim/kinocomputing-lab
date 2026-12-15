# e021 results (seed 1, 2026-12-15)

Noise-free NMSE 0.181 (0 = perfect, 1 = predicting the mean). At sigma 0.1 a single noisy copy scores 0.889; 4 copies 0.791; 16 copies 0.659; 64 copies 0.498. Averaging 64 copies closes 55% of the gap to noise-free: the prediction (at least half) held, narrowly, so the kill did not fire. It never got near noise-free: 0.498 against 0.181.

Other noise levels (K=1, 4, 16, 64): sigma 0.05: 0.769, 0.633, 0.483, 0.370. sigma 0.2: 1.029, 0.855, 0.770, 0.715 (still worse than guessing the mean at K=1, and 64 copies barely help).

What it does not show: one task, one reservoir size, noise injected in software, not oscillator physics; single reservoir draw, one seed (the replication adds the second). The cause (noise enters the recurrence, so the mean of noisy states is biased away from the clean state) is the hypothesised reason, not isolated here.

## Replication, seed 2 (2026-12-15)
Closed 0.490 of the gap (seed 1: 0.553). The pre-registered bar (at least 0.5) is missed by 1 point on seed 2: the result is "about half", not reliably above the bar. Does not support or refute more than that.
