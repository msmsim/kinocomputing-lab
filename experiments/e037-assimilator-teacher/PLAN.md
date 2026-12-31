# e037: does a learned assimilator need its physics teacher?

Date: 2026-12-31. Emphasis: weather-forecasting regimes. Follows up a note on
HealDA (a learned analysis trained on a physics reanalysis, which beats its
teacher as a starting state only where the comparison is fair, and loses to the
operational physics analysis).

**Hypothesis.** A learned analysis trained only on observations (to predict a
second, independent set of noisy readings it never sees as input) beats an
otherwise identical learner trained to imitate a physics analysis that uses a
wrong model, because imitation inherits the teacher's error and the
observation-only target does not.

**Setup (Lorenz-96, a 40-site toy atmosphere).** Truth: F=8. Two independent
noisy sensor sets read every site each step, sd 2.0 (the sd of the climate is
about 3.6). Teacher: nudging (forecast with a wrong F=7, pull toward sensor set 1 with gain g,
g picked best on a held-out slice *against the truth*, which gives the teacher its
best shot). Learners: same ridge regression on the same features (a 7-site
stencil over the last 4 steps of sensor set 1, plus products of the current
stencil), differing only in target: (a) the teacher's analysis, (b) sensor set 2
(observation-only), (c) the truth (oracle bound). Reference: nudging with the
right F=8.

**Prediction.** At N=2000 training steps, RMSE vs truth: obs-only < 0.9 x distilled.

**Kill condition (in code).** obs-only RMSE >= 0.9 x distilled RMSE at N=2000.

**Data.** Simulated; 3 sample sizes (100, 500, 2000, 8000); budget well under 1 minute.

## 2026-12-31 addendum (after the first run, before the second)

First run (saved as result-v1.json; only the original configuration): the
prediction failed (kill fired): obs-only / distilled = 0.98 at N=2000. Two
things were visible: the wrong-F teacher (F=7) was barely wrong (nudging RMSE
0.82 vs 0.80 with the right F), so imitation had little error to inherit; and
every learner (1.16 to 1.19) lost to the nudging filter itself (0.82), because a
4-step window carries less memory than a filter. The run now also sweeps the
teacher's model error (F = 7, 5, 3) and the learner's window (4 and 12 steps),
reporting those at N=2000. The kill condition and the primary configuration
(F=7, window 4) are unchanged; the sweep is post hoc and exploratory.
