# e014: does a gate that checks old skills protect them from a genuine, conflicting lesson? (question q-008)

Written 2026-12-03 before any code runs. Follows e011, whose persistence gate lost to one small step size because nothing in that stream could hurt an old skill.

## Why
Where a lesson is genuine but conflicts with something already known, a small step size can't tell the difference: it learns the lesson and forgets at the same speed. A gate that tests each proposed write-down against a held-back sample of old skills (the "rollback" idea) is the thing that could win here. If it can't, descent by a gate has no support in this toy.

## Setup
- Linear model, d=10, y = w.x + noise (sd 0.1). Two skills, A and B, differ in which inputs they see: A's inputs have variance 1 on dims 0-6 and 0.1 on dims 7-9; B's have variance 1 on dims 3-9 and 0.1 on dims 0-2. (Overlap: dims 3-6.)
- T=3000. Steps 0-1499: A and B alternate at random, one true weight vector w0. The learner starts at w0.
- At step 1500 the world changes for B only: dims 3-9 of B's truth become w1 (rotated and rescaled), dims 0-2 stay. A's truth stays w0 and A stops appearing. The learner is one shared weight vector, so fitting B perfectly drags dims 3-6 away from what A needs: the lesson is genuine and conflicts.
- Poison: each step's label is corrupted by +-15 with probability 0.03.
- Learners, identical streams:
  1. single-rate SGD, lr in {0.001, 0.002, 0.005, 0.01, 0.02, 0.05}; best by tuning (20 streams, seeds 1000+) on the score below.
  2. write-all: fast layer (lr 0.05, leak 0.02) writes 2% of itself into the slow layer every step.
  3. persistence gate: e011's gate exactly (not retuned).
  4. rollback gate: same fast layer. Every 25 steps propose slow += 0.3*fast. Accept (and subtract from fast) only if (a) error on a replay set of 100 trusted old A samples (kept from steps <1500, uncorrupted labels) does not rise by more than 25% (floor 0.02 of absolute rise) and (b) the median absolute error on the last 50 stream samples falls. Else the proposal is dropped and fast keeps it. Settings fixed now, not tuned.
  5. rehearsal (reported, not in the kill test): single-rate learner at the tuned lr that, at each post-shift step, also takes one SGD step on a random replay sample.
- Score: mean over steps 1500-3000 of eA + eB, where eA = (w-w0)' S_A (w-w0), eB = (w-w1_B)' S_B (w-w1_B), S = input covariances, w1_B the B-world truth (w0 on dims 0-2, w1 on 3-9). Also reported: eA and eB separately, and the worst single-step eA.
- Evaluation: 30 streams, seeds SEED*100..+29.

## Kill condition
Killed if the rollback gate's score is not at least 10% lower than the best tuned single-rate learner's, or it beats it on fewer than 21 of 30 streams. Also reported, not killing: the others, and the rehearsal baseline.

## Cost to the claim
A linear toy; the replay set is handed to the gate (a real system would have to store it); hand-set gate; one kind of conflict, and the score weights A and B equally, which is a choice. A win says a rollback check can protect an old skill here, not that it scales.

Budget: numpy, seconds.

## Addendum 2026-12-03, after the pre-registered run (post hoc, not part of the kill test)
Best tuned single rate landed at the grid's slow edge (0.001), so I also scored 0.0005, a learner that never updates, and the rollback gate scored on the slow layer alone, on fresh seeds 5000-5029 (`run_post.py`, `post.json`). Gate not retuned.
