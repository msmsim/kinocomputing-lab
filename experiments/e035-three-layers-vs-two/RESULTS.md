# e035 results

Killed on seeds 1 and 2 (rerun with widened grids after a hostile check; seed 1 is `result.json`, seed 2 is `result_seed2.json`): the kill condition needed the best three-layer learner to be at least 5% better than the best two-layer one with lesson lifetimes spread from 30 to 3,000 steps (80% of lessons) or permanent (20%). It was better by 0.27% (seed 1) and 0.25% (seed 2).

Mean squared error, 10 runs of 10,000 steps, best over each learner's own settings (grids: two-layer rate 0.003 to 1.0; three-layer 125 cells):

```
                          never    best 2-layer   best 3-layer   gain
spread of lifetimes   s1  0.183    0.0593         0.0592         0.3%
                      s2  0.233    0.0712         0.0710         0.3%
all lessons 100 steps s1  0.066    0.0683         0.0651         4.6%
                      s2  0.073    0.0759         0.0725         4.6%
```

- What the best two-layer learner is: its best rate is 1.0, the edge of the widened grid, which moves the whole fast layer down every step. The two layers then collapse into one learner that never leaks. So in this toy the best "two-layer" learner is a one-layer learner, and the benefit of "descent" found earlier (error 0.183 without it vs 0.059) is the benefit of not leaking in a toy whose lessons are tracked by error-driven learning anyway. This sharpens what e023 and e032 show; it does not undo them, but they do not show a need for layers, and this toy cannot.
- The third layer's gain was larger in the control (all lessons fading at 100 steps, about 4.6%) than in the spread (0.3%): it looks like search (125 cells against 5) and not a use for the middle timescale. The best three-layer cell is again at the corner (the smallest middle-layer transfer and leak), essentially the same one-layer learner.
- History (dated in PLAN.md): a first run was a design error (layers forgetting at the same rate are indistinguishable by prediction); the second run had grids with the best settings at the edge, found by a hostile check (best two-layer rate rose from 0.0618 at 0.1 to 0.0597 at 0.5); this is the third.
- Limits: noise-free linear toy in 5 dimensions; lesson lifetimes, the fast layer's leak (0.01) and learning rate are our choices; the best settings are still at the edge (rate 1.0, the physical maximum of "pass everything down"), but nothing larger is meaningful; no cost on layers or interference between lessons in the toy, which is probably where more timescales earn their keep.
