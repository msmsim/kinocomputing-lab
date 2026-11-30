---
kind: experiment
question: q-008
voice: concrete
emphasis: descendability
pin: false
---

**A gate on learning lost to a small learning rate**

We built a learner with a gate on what it lets sink into its long-term memory, and it lost to the plainest learner we could write: one set of weights, a small step size, no gate at all. In a simple simulation the gated learner's average error was about six times higher at the test's setting. The gate did beat the alternative of writing everything down, and the reason it lost says something about what a gate has to be for.

![Average error of four learners](fig-gate-error.svg "A single slowly learning layer made about a sixth of the error of every two-layer design, gate or no gate. Source: the lab's experiment, code and data linked below.")

**The question**

A system that learns from experience faces a trade. If what happens at the top (this conversation, today's weather) is written into the layers below (the weights, the habits), the system improves. If a corrupted input is written there too, it is damaged, and the lower the layer, the harder the repair. We call how far experience reaches the lower layers descendability. Living bodies seem to gate it: sleep, consolidation, selection over generations. We wanted the smallest test of whether a gate pays.

**The setup**

A learner predicts a number from ten inputs. The true rule is linear, with a little noise. Halfway through 3,000 steps the rule changes for good (a lesson that should sink in). On a random 3% of steps the label is corrupted by a jump of 15, against a typical label of about 2: the poison.

Four learners saw identical streams:

- **One slow learner**: a single weight vector, step size tuned on separate streams.
- **Two layers, gated**: a fast layer that adapts quickly and leaks back to zero, and a slow layer. Every 25 steps the slow layer takes up 30% of the fast layer's contents, but only if the last three snapshots of the fast layer pointed the same way. Poison is random and passes; a real change persists. We fixed these settings before running.
- **Two layers, write everything**: the slow layer absorbs a bit of the fast layer every step.
- **Two layers, never descend**: the slow layer stays as it was.

We scored each by its squared distance from the true rule, averaged over the stream and over 30 streams, and fixed in advance what would count as failure: the gate had to beat the best single learner by 10% and win on at least 21 of 30 streams.

**What happened**

```
One slow learner         0.28
Two layers, gated        1.62
Two layers, never        1.76
Two layers, write all    1.78
```

The gate won on none of the 30 streams. The cause is plain once you look: the fast layer learns at a step size of 0.05, and one corrupted label throws it far off. The gate guards the slow layer, but the damage is done in the fast one, which is also the layer making the predictions.

We then tried slower fast layers on fresh streams, without retuning the gate (exploratory, not part of the test). Against writing everything down, the gate won on all 30 streams at fast step sizes 0.05 and 0.02, and on 23 of 30 at 0.01: an advantage of 5% to 14%. Against the single slow learner it never won: at 0.01 the two-layer gated design tied it (0.28 against 0.27, the gate ahead on 10 of 30 streams), and at 0.02 and 0.05 it lost on all 30.

**What it means, and what it doesn't**

A small step size is itself a gate: one bad label moves the weights a little, and a change that persists accumulates. In this toy, nothing the two-layer design adds does better. That doesn't make gating pointless. A single step size can't protect one skill from a lesson that is genuine but conflicts with it, and there a check against old skills could do what a step size can't. We haven't tested that. This was a ten-weight linear model, one kind of poison and one hand-built gate; it says nothing yet about neural networks or about bodies.

The claim, as the lab records it:

![[lab-2026-11-30-gated-descent-claim]]

Evidence: [the plan, code and result](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e011-gated-descent/RESULTS.md). The idea of a gate that passes only what repeats comes from an earlier note, [why bodies write experience down and chatbots don't](https://www.kinocomputing.com/lab-2026-11-29-descendability-rollback).
