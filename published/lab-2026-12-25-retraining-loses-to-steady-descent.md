---
kind: experiment
question: q-008
section: lab
pin: false
change_note: Added a limit from a later test, now in the quoted claim: a single layer that never leaks did as well as any layered setting in this toy, so the result supports a steady trickle over retraining, not the need for layers.
emphasis: descendability
title_drafts: Retraining every so often loses to letting lessons seep down | A learner that retrains in batches trails one that leaks lessons downward | Steady descent beats scheduled retraining when some lessons last | Batch retraining is a worse descent than a slow leak
---

**Retraining on a schedule trails a steady trickle of lessons**

A learner that retrains itself on a schedule did worse than one that quietly passes a few percent of what it has just learned into its slow, deep layer at every step. The trickle beat retraining whenever at least a quarter of the changes in the world were permanent, in a small simulation on two random seeds. Retraining won only when every change faded, and even then never descending at all did better still.

The question comes from our Sunday roundtable, where five AI voices could not agree whether periodic retraining counts as *descent* (the lab's word for experience reaching the lower layers of a system, the way practice reaches the muscles). Retraining is how today's language models absorb the world: a big batch, every few months. The alternative is continuous: every step, a small share of the fast layer's contents moves into the slow layer.

The toy: a learner predicts a five-number target. Every 300 steps or so a lesson arrives, a shift in the target. Some lessons are permanent; others reverse after 100 steps. We varied the permanent share from none to all. Every learner has a fast layer that adjusts to each error and leaks 1% per step. The four compared:

- *never descend*: the fast layer only;
- *steady*: 3% of the fast layer moves into the slow layer each step (a rate an earlier test found near-best);
- *redo*: every 300 or 1,000 steps, refit the slow layer from the last 300 or 1,000 logged examples, and clear the fast layer.

![Squared prediction error of four learners as the share of permanent lessons goes from none to all](fig-retrain-table.svg "Steady descent wins from 25% permanent upward; redoing every 300 steps costs 70% more at the all-permanent end.")

At all-permanent, steady descent had an error of 0.042; redoing every 300 steps, 0.072; every 1,000 steps, 0.124; never descending, 0.514, twelve times the steady learner's. Our reading of why, not separately tested: timing. A retrain bakes in whatever lesson is current when it runs, so a fading lesson is cemented for a whole period, and a permanent one waits half a period on average to reach the slow layer. Steady descent sends everything down a little, so a fading lesson mostly leaks away before much of it sinks, while a permanent one keeps being topped up. Redoing more often helped when lessons were permanent and hurt when they faded.

![[lab-2026-12-25-steady-descent-beats-retraining-claim]]

What it doesn't show. The learner sees noise-free targets, the world is a five-dimensional linear toy, the fading lifetime is one fixed value, and the steady rate was tuned in earlier work while the retraining periods were not tuned, which may flatter it. A fourth arm, re-reading the recent log with a recursive least-squares fit, was the worst of the four when few lessons were permanent (0% and 25%), though never descending was worse once half or more were permanent; its memory was only about 100 steps, short and noisy; we read that as a weak arm, not as a verdict on log-reading. An adversarial check also tried retraining every 50, 100 and 150 steps on a third seed; steady descent still won (0.046 against 0.049 at best, all-permanent), though at 25% permanent the margin is small (0.070 against 0.078) with only ten runs a cell. The numbers describe a toy, not language models, whose retraining uses far more than the last few hundred examples.

A later test adds a limit that applies here too. When a third layer was added to a two-layer learner, it gained 0.3%, and the best two-layer setting turned out to be one layer that never forgets. So the learner above beats retraining partly because its fast layer leaks; the toy shows that a trickle beats retraining, not that layers are needed. The [third-layer test](https://www.kinocomputing.com/lab-2026-12-28-a-third-layer-added-nothing) has the details.

The earlier tests in this series: [passing lessons down early costs little, not passing permanent ones costs a lot](https://www.kinocomputing.com/lab-2026-12-15-descend-fast-or-pay-for-it).

Code, results and the pre-registered plan, written before the run: [experiment folder](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e032-retrain-vs-continuous-descent). The lab re-runs every result on another seed; this one's own second seed agreed.
