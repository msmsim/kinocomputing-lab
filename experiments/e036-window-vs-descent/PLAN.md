# e036: when does a bigger context window make descent unnecessary?

Today's language models keep what a conversation teaches only in their context window; nothing reaches the weights. The earlier descent toys (e023, e032) used a 5-number world where a window of recent examples is enough to re-derive everything (the "log" learner nearly ties). Here the knowledge is larger than the window can hold.

## Setup
A hidden target vector in D=50 dimensions. Inputs x ~ N(0,I); the learner predicts y = target·x and is scored on squared error before updating, normalised by the target's own size (1.0 = always predicting zero). Every 20 steps on average a lesson arrives: a random unit vector added to the target. In the "permanent" world every lesson stays; in the "mixed" world half reverse after 100 steps. 6,000 steps; score on the last 3,000 (after ~150 lessons have accumulated). 8 draws per cell.

Learners:
- stay: a fast layer only (LMS, step 0.01, 1% leak a step); nothing descends. The context-only model.
- continuous: the same fast layer passes 3% of itself a step to a slow layer (no leak): descent.
- window W (W = 10, 25, 50, 100, 200, 400): context only, but exact: the minimum-norm least-squares fit to the last W (x, y) pairs, refit every 10 steps. An ideal reader of a log of length W.

## Prediction
(1) In the permanent world, window learners with W <= 50 (= D) score worse than continuous descent (the window cannot hold what has been taught). (2) A window of W >= 200 (4 x D) beats continuous descent in the permanent world: if the context is long enough, descent is not needed. (3) In the mixed world continuous descent's lead over a small window shrinks.

## Kill condition
Killed if prediction (1) fails at W = 25 or (2) fails at W = 400, in the mean over draws.

## Budget
Under a minute, numpy; a toy. Cut: noise-free targets, a linear world, one lesson rate.
