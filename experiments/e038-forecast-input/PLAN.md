# e038: does handing a learned analysis the physics forecast let it beat its wrong teacher?

Date: 2027-01-01. Emphasis: weather-forecasting regimes. Follows e037, where
learners that saw only a short window of readings lost to the physics filter
they imitated, because the filter carries memory.

**Hypothesis.** If the learner is also given the teacher's own background
forecast (the wrong-physics model run forward from the previous analysis), a
learner trained on held-out independent readings (obs-only) beats the teacher
it was given the forecast of, while a learner trained to copy the teacher's
analysis only reproduces it.

**Setup.** Same 40-site Lorenz-96 toy as e037 (truth F=8, two independent
sensor sets, sd 2.0). Teacher: nudging with a wrong F=5, gain tuned on a held-out
slice against the truth. Learner features: sensor set 1 stencil (7 sites, last 4
steps), the teacher's background forecast at the same 7 sites, and products of
the current stencil and of the forecast stencil. Ridge regression, targets:
(a) teacher analysis, (b) sensor set 2, (c) truth (oracle). N=2000 training steps.

**Prediction.** obs-only RMSE vs truth < 0.95 x teacher's RMSE vs truth.

**Kill condition (in code).** obs-only RMSE >= 0.95 x teacher RMSE.

**Secondary (not part of the kill, reported):** the same with teacher F=7 and F=3,
and the copycat's ratio to the teacher.

**Budget.** Under 1 minute.

## 2027-01-01 addendum (after the first run and an adversarial review, before the second)

First run (result-v1.json) held: ratio 0.868 (seed 1), 0.869 (seed 2). A review
found the teacher weakly tuned (5-value gain grid) and no check that the forecast,
rather than the learner's extra features, did the work. The run now: tunes the
teacher's gain on a 0.05 grid; adds an ablation (same features, no forecast
columns); adds a fixed optimal two-weight blend of forecast and reading trained on
the second sensor set; reports the right-physics filter under the same tuning; and
five seeds (seeds.json). The prediction and kill condition (ratio < 0.95 against the
now stronger teacher) are unchanged.
