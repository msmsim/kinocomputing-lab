# e022: does the right rate of descent depend on how long a lesson lasts?

Follows the descendability work (gated descent, rollback gate): a fast top layer learns from experience, and a slow lower layer absorbs ("descent") what the top layer has learned. The theory says descent should match how long a lesson stays true.

## Hypothesis
In a two-layer online linear learner, the transfer rate d from the fast layer to the slow layer that minimises error is much higher when lessons are permanent than when they are transient (revert after 100 steps).

## Setup
5-dim linear regression stream, 20,000 steps, 20 draws. Truth = base + transient. Events arrive at rate 1/300 per step, each adding a random unit-norm shift. Permanent world: the shift is added to base for good. Transient world: the shift is added to the transient part and removed 100 steps later. Prediction = (slow + fast) . x. Fast weights learn by LMS (step 0.05) and leak 1%/step; each step a fraction d of the fast weights moves into the slow weights. Sweep d over 0, 0.001, 0.003, 0.01, 0.03, 0.1. Metric: mean squared error over the run.

## Prediction
Best d in the permanent world is at least 3x the best d in the transient world, and the transient world's best d is at most 0.003.

## Kill condition
Killed if best d (permanent) < 3 x best d (transient), or best d (transient) > 0.003.

## Budget
Seconds, numpy only. A toy: it shows the logic of matching descent to lifetime, not a measurement of any real system.
