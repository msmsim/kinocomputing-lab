---
kind: claim
question: q-008
pin: false
emphasis: descendability
title_drafts: Steady descent beat scheduled retraining once lessons last | Retraining won only when nothing needed to last | In a toy, a slow leak of lessons beats batch retraining
---

**A steady trickle of lessons beat scheduled retraining**

In a noise-free linear toy where lessons arrive every ~300 steps and are permanent or fade after 100, a learner passing 3% of its fast weights to a slow layer each step had lower error than one refitting its slow weights every 300 or 1,000 steps, at every mix with a quarter or more permanent lessons (error 0.042 vs 0.072 and 0.124 when all permanent), on two seeds. Retraining won only when no lesson was permanent, where never descending was best. Thin margin at a quarter permanent; retraining periods untuned. In simulation only. [Experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e032-retrain-vs-continuous-descent/RESULTS.md).
