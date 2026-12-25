# e032: periodic retraining vs continuous small-step descent, when some lessons last and some fade

The Sunday roundtable (20 Dec) disagreed on whether periodic retraining counts as descent and which beats continuous learning. e022/e023 tested continuous descent only, with all lessons of one lifetime. Here lessons are mixed.

## Setup
Same world as e023: 5-number target, inputs x ~ N(0,I), a "lesson" (a random unit vector added to the target) arrives on average every 300 steps. Each lesson is permanent with probability p, otherwise it reverses after 100 steps. p in {0, 0.25, 0.5, 0.75, 1}. 10,000 steps, 10 draws per cell. The learner sees the target value each step (noise-free) and is scored on squared prediction error before updating.

Learners (all have a fast layer: eta 0.05, leak 1% a step):
- stay: fast layer only, nothing descends (d=0).
- continuous: fast layer passes a share d=0.03 of itself to the slow layer each step (the e023 near-best).
- retrain P: every P steps (P=300, 1000) the slow weights are refit by least squares on the last P logged (x, target) pairs and the fast layer is reset to zero.
- log: recursive least squares with forgetting 0.99 over the log; no slow layer (re-reads the recent log, never descends).

## Prediction
Continuous descent has the lowest error at every p >= 0.25. Retraining beats continuous nowhere; log-reading beats everything only at p = 0.

## Kill condition
Killed if any retrain setting (P=300 or 1000) has lower mean error than continuous at two or more of the five p values, or if continuous is not best at p=1.

## Budget
Under a minute, numpy only; a toy. Cuts: noise-free targets; one lesson lifetime for fading lessons.
