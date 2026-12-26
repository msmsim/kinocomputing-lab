# e033: hybrid forecasting regimes on a toy atmosphere

Question (q-018, weather-regimes emphasis): with a deliberately wrong physics model, when does adding a learned correction beat physics alone and a learned model alone, as the amount of training history grows?

System: Lorenz-96, 40 variables, forcing F=8 (chaotic), RK4 dt=0.01, "truth" sampled every 0.05 time units (~6 h). Physics model: same equations with forcing F=7 (a wrong parameter) — imperfect physics.

Regimes, one-step map over 0.05 time units, rolled out to lead time 1.0 (20 steps, ~5 days):
- physics: integrate model with F=7.
- learned-only: ridge regression from state (with local neighbour features, shared across sites) to next-state increment.
- hybrid-beside: physics one-step prediction, plus ridge correction of its residual (learned from same features + physics prediction).
Training history N in {50, 200, 1000, 5000} steps; test on 200 held-out start states. Metric: RMSE at lead 0.5 (about 2.5 days) and at lead 1.0, relative to climatological spread (1.0 = guessing the mean).

Prediction: hybrid beats physics at every N; learned-only loses to hybrid at small N and closes the gap by N=5000 but does not beat it.
Kill condition (hybrid story): hybrid not better than physics-only at lead 0.5 at N=1000 by at least 10% of physics RMSE, OR learned-only beats hybrid at N=50.
Budget: seconds of CPU. One seed per run; replication uses SEED+1.

## 2026-12-26 revision (v1 was degenerate)

The first run (kept as result-v1-degenerate.json) gave hybrid RMSE ~0.003 of the climatological spread at every N, even N=50. A wrong forcing is a constant offset, which the learner's bias feature represents exactly, so the hybrid was never tested. Not a finding about forecasting; we threw it out.

v2: the truth is the two-scale Lorenz-96 system (40 slow variables each coupled to 8 fast ones; c=10, b=10, h=1, F=10, dt=0.005, forecast interval 0.05), which the models see only through the 40 slow variables. Physics model: single-scale L96 with F=10, ignoring the fast variables (a missing process, which no feature set of the slow state captures exactly). Learned and hybrid models as before. Predictions (stated before the rerun): hybrid beats physics at N>=1000; learned-only loses to hybrid at small N and closes much of the gap by N=5000. Same kill condition as above. Metric reported at leads 0.5 and 1.0 on the slow variables.
Added after v2 first run: a richer learned-only (all pairwise products of the stencil), so learned-only is not a straw man; the kill condition uses the better of the two learned-only models.
