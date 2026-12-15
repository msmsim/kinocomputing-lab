# e023 results (seed 1, 2026-12-15)

Prediction held; kill did not fire. Best descent rate by lifetime L (10, 30, 100, 300, 1000, 3000 steps): 0, 0, 0, 0.1, 0.1, 0.1. A sharp switch between L=100 and L=300, not a gradual rise.

MSE at d = 0 / 0.1: L10 0.029/0.030; L30 0.054/0.061; L100 0.070/0.079; L300 0.090/0.079; L1000 0.160/0.078; L3000 0.308/0.068.

Not shown: why the switch sits near 300 (candidates: the 100-step leak time of the fast layer, the 300-step gap between events; not separated here). Grid stops at 0.1, so the optimum for long lifetimes may be higher. Linear toy, one seed (replication adds the second), grid coarse in L.
