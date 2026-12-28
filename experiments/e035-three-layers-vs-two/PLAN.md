# e035: does a third layer help when lessons last for many different times?

Question: q-008. Emphasis: descendability.

Hypothesis: earlier toys (e023, e032) had lessons that were either permanent or faded after one lifetime (100 steps), and a two-layer learner (fast + slow, a fixed share passed down each step) did well. If lesson lifetimes are spread over decades of timescale (heavy tail: 30 to 3000+ steps, plus some permanent), a two-layer learner must pick one transfer rate and will be wrong for some lessons. A three-layer cascade (fast -> middle -> slow, each passing down a smaller share) should beat the best two-layer rate.

Prediction: at lifetimes log-uniform over 30..3000 steps with 20% permanent, the best three-layer cascade has lower mean squared error than the best two-layer learner (best over a rate grid for each, same grid size handicap in favour of two-layer: it gets 6 rates, three-layer gets 6 x 6 pairs).

Kill condition: if best three-layer error is not at least 5% lower than best two-layer averaged over 10 draws, on this seed, the hypothesis is dead (killed = true). Also killed if the three-layer advantage vanishes in the all-short-lifetimes control (it should, a third layer has nothing to do there: control reported, not part of kill).

Setup: 5-dim linear target; a lesson (random unit vector added to the target) arrives at rate 1/300 per step; lifetime drawn log-uniform 30..3000 with prob 0.8, else permanent. Noise-free targets, x ~ N(0,I). Learner prediction = (w_fast + w_mid + w_slow)·x. Fast layer: LMS with eta 0.05 and leak 0.01. Each step a share a1 of fast moves to mid; share a2 of mid moves to slow (two-layer: only a1 to slow). Rate grids: a1 in {0.003,0.01,0.03,0.1,0.3? no: 0.003,0.01,0.03,0.1}, a2 in {0.0003,0.001,0.003,0.01}. T=10000, 10 draws. Fixed budget of grid: two-layer 4 rates; three-layer 16 pairs (an advantage of search; noted as a limit: a fairer comparison also reports a three-layer with a2=a1/10 fixed).
Runs in seconds. Replicated by the lab on the next seed.

## Dated change, 2026-12-28 (before any valid run)
The first run gave identical errors for two and three layers (gain 0.0000 to 1e-16). That was a design error, not a result: the learner predicts with the sum of layers, and only the fast layer leaked, so moving weight between mid and slow could change nothing. Fix: each layer forgets at its own rate. Fast leak 0.01, mid leak LM (grid 0.0003, 0.001, 0.003), slow leak 0 (as before). Three-layer search is now a1 x a2 x LM (48 cells); two-layer keeps its 4 rates. The search handicap favours the three-layer learner; reported as a limit. The kill condition is unchanged.

## Dated change 2, 2026-12-28 (after the first valid run, from a hostile check)
The first valid run's best two-layer rate (0.1) and best three-layer cell (a1 0.1, smallest a2 and LM) sat at the edges of the grids, and a wider two-layer rate kept lowering error (0.0618 at 0.1 to 0.0597 at 0.5), so "no gain" was only shown inside a narrow grid. The grids are widened: A1 {0.003, 0.03, 0.1, 0.3, 1.0}; A2 {0.0003, 0.001, 0.003, 0.01, 0.1}; LM {0.0003, 0.001, 0.003, 0.01, 0.03} (125 three-layer cells). The kill condition (a gain under 5%) is unchanged. The first valid run's numbers (gain 0.4%) are superseded by the rerun.
