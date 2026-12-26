# e033 results (seed 1; seed 2 gave 0.252 against 0.234, same verdict)

Toy: two-scale Lorenz-96 truth (40 slow variables, 320 fast ones unseen by every model); physics model = single-scale Lorenz-96 with the right forcing and no fast variables. Error is RMSE on the 40 slow variables divided by the climatological spread (1 = guessing the mean), 200 test starts.

Lead 0.5 (about 2.5 days at 6 h per step), by training steps 50 / 200 / 1000 / 5000:
- physics alone: 0.180 at every N (no training)
- learned, simple stencil: 0.494 / 0.458 / 0.439 / 0.432
- learned, richer (pairwise products): 0.338 / 0.321 / 0.320 / 0.319
- physics + learned correction: 0.041 / 0.042 / 0.042 / 0.042

Lead 1.0: physics 0.50; hybrid 0.107-0.111; learned-only 1.2 to 33 (the roll-out goes unstable) at every N.

Kill condition not met: hybrid/physics at N=1000 = 0.234 (needed <= 0.90); learned-only never beat the hybrid at N=50.

Predictions: hybrid beats physics at N>=1000 (held). Learned-only closing most of the gap by N=5000 (FAILED: it plateaued at 0.32 even with the richer features; more data in this range changed nothing for any regime).

What went wrong first: v1 used a wrong forcing as model error; the learner could represent it exactly (result-v1-degenerate.json, thrown out). v2 above.

Limits: the learners are ridge regressions on a five-site stencil, not neural networks; one system, one kind of model error (missing fast variables); the hybrid learns beside the physics (corrects its output), not inside it. Says nothing about GraphCast-scale models.
