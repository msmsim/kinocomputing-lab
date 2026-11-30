# e011: does a persistence gate on descent beat writing everything down? (question q-008)

Written 2026-11-30 before any code runs.

## Why
The descendability idea says experience should write into lower layers, but every channel for that is also a channel for corruption, and biology gates it. Smallest honest test: an online linear learner with a fast layer (context) and a slow layer (weights), a stream with rare corrupted labels, and one genuine, permanent change of the world halfway through.

## Setup
- Stream of T=3000 steps, d=10 inputs, y = w*.x + noise (sd 0.1). At t=1500 w* changes permanently (a rotation plus rescale of 40% of it): the "good lesson" that must descend.
- With probability 0.03 a step's label is corrupted by +-15 (the "poison"), isolated.
- Prediction = (slow + fast).x. The fast layer learns by SGD (lr 0.05) and leaks toward 0 (0.02 per step).
- Variants, all on identical streams:
  1. never: slow frozen at its pre-trained value (the world at t<1500), fast only.
  2. write-all: every step, slow absorbs a fraction 0.02 of fast (straight write).
  3. gated: every 25 steps, slow absorbs 30% of the mean fast vector only if the last 3 snapshots of fast all point the same way (cosine > 0.7 with their mean) and the mean has norm > 0.1. Gate settings fixed now, not tuned.
  4. single-rate: one weight vector, SGD, lr in {0.005, 0.01, 0.02, 0.05, 0.1, 0.2}; best lr is picked on 20 separate tuning streams (seeds 1000+), then scored on the evaluation streams.
- Score: mean squared error against the true w* on fresh clean inputs, averaged over all steps (captures poison damage and the delay in learning the real change). Also reported separately: pre-shift, post-shift (steps 1500-3000), and the worst single-step error.
- Evaluation: 30 streams, seeds SEED*100..+29.

## Kill condition
Killed (the gate does not earn its keep) if gated's mean score is not at least 10% lower than the best tuned single-rate learner's, or gated beats it on fewer than 21 of 30 streams. Also reported, not killing: write-all and never.

## Cost to the claim
A linear toy with one kind of poison; it says what a gate can do, not that networks behave so. Hand-set gate, so a positive result is about this design, not gates in general.

Budget: numpy, seconds.

## Addendum 2026-11-30, after the pre-registered run (post hoc, not part of the kill test)
The tuned single rate landed at 0.005, inside the grid's lower end; I checked 0.001 and 0.002 on the tuning streams and both were worse, so the edge is not hiding a better rate. I also reran the two-layer variants (in `run_post.py`, on fresh seeds 5000-5029) with a slower fast layer (lr 0.01 and 0.02) to see whether the gate's failure was just a badly chosen fast rate. These are exploratory: the gate settings were not retuned.
