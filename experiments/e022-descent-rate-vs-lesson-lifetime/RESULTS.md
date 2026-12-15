# e022 results (seed 1, 2026-12-15)

Prediction held; the kill did not fire. Best descent rate: 0.1 (the top of the grid) when lessons are permanent, 0 when they last 100 steps.

Mean squared error (0 = perfect; a learner that never adapts scores about 1 in the permanent world):
permanent: d=0 0.992, 0.001 0.102, 0.003 0.064, 0.01 0.049, 0.03 0.044, 0.1 0.042.
transient: d=0 0.073, 0.001 0.074, 0.003 0.076, 0.01 0.080, 0.03 0.084, 0.1 0.083.

The asymmetry is the finding: never descending costs 24x the error when lessons are permanent; descending too much costs about 13% when they are transient. The permanent world's best rate was the edge of the grid, so the true optimum may be higher.

Not shown: any real system. Linear model, a leaky fast layer chosen by us, shifts of one size, a lifetime of 100 steps only, no gate, one seed (replication adds the second). The sweep did not vary the lifetime, so "matching rate to lifetime" is shown at two points, not as a curve.
