---
kind: experiment
question: q-008
pin: false
emphasis: descendability
title_drafts: Adding a third layer to a learner's memory bought nothing | A middle layer for medium-term lessons did not help | Passing lessons down once is the whole trick, in a toy | Two timescales were enough for lessons of every length
---

**A third memory layer added nothing to a two-layer learner**

Pass what you learn from the fast, top layer of a system into a slower layer underneath, and it forgets less: in a small simulation, a learner that did this made a third of the error of one that did not. The obvious next idea was that lessons last for very different times, so a middle layer, between the quick and the permanent, should do better still. It did not: across lesson lifetimes from 30 steps to 3,000, plus some that last forever, a three-layer learner beat the best two-layer one by 0.4%, on two seeds.

The setup is the one the lab has used before for passing experience downward ("descent"): a five-dimensional linear target, a new lesson arriving about every 300 steps, and a learner that predicts with the sum of its layers. The top layer learns fast and forgets (1% a step); a fixed share of it moves down each step into a layer that is slow to forget. We fixed in advance what would count as failure: a three-layer learner (fast, middle, slow, each with its own forgetting rate) had to beat the best two-layer learner by at least 5%. We gave the three-layer learner 48 settings to search and the two-layer learner four, an advantage to the idea we were testing.

![Mean squared error: never passing down, 0.18 and 0.23 on two seeds; two layers, 0.06 and 0.07; three layers, the same.](fig-layers.svg "Error of three learners, lower is better. Passing lessons down cuts it about threefold; a third layer changes the second digit at best.")

The gain was 0.39% and 0.37% on the two seeds. In a control where every lesson fades after 100 steps, the third layer gained about 2%, more than in the case built for it, which points to the larger search, not to a use for the middle timescale. A first run of the experiment showed identical errors for two and three layers; that was our mistake (the learner predicts with the sum of layers, so moving weight between two layers that forget at the same rate can change nothing) and we fixed it before the runs reported here.

What it shows: in this toy, the whole benefit of descent comes from having somewhere safe to put what lasts, not from matching each lesson's lifetime with its own layer. What it does not show: the best two-layer rate was at the edge of its grid, the toy is linear and noise-free, and lessons here are independent of one another. Biology has many timescales for reasons (energy cost, interference, the cost of rewiring) that this toy does not contain; the result says only that lifetime spread alone doesn't need them.

The code and numbers are in the [experiment's folder](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e035-three-layers-vs-two/RESULTS.md).
