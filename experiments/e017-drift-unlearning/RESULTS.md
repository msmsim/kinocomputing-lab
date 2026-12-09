# e017 results (seeds 1 and 2, 10 repeats each, 3,000 queries, rule changes at 1,500)

Prediction held on its kill condition: the windowed distiller (refit on the last 300 queries) recovered faster than the all-history distiller in 6 of 6 settings, on both seeds. The second prediction (the compact distiller is not saved by being compact: all-history distiller faster than all-history kNN in fewer than 3 settings) failed narrowly: 3 of 6 on both seeds, all of them rotations at d=2..10 being close (e.g. d=5 rotate seed 1: 1397 vs 1462 queries).

Recovery = queries after the change until trailing-100 accuracy against the clean label first reaches 0.85; 1,500 = not within the remaining 1,500 queries (capped, so means are lower bounds).
Seed 1, recovery (queries):
  d=2  flip:   dist_all 1500, dist_win 277, knn_all 1500, knn_win 290
  d=5  flip:   dist_all 1500, dist_win 293, knn_all 1500, knn_win 332
  d=10 flip:   dist_all 1500, dist_win 310, knn_all 1500, knn_win 735
  d=2  rotate: 1258 / 245 / 1302 / 244
  d=5  rotate: 1397 / 268 / 1462 / 328
  d=10 rotate: 1486 / 279 / 1493 / 557
Seed 2 agrees in order (files result.seed1.json, result.seed2.json hold all numbers).

The price of forgetting, accuracy over the 500 queries before the change (seed 1, d=2/5/10): dist_all 98.7/97.8/97.5%, dist_win 98.2/95.6/94.2%. kNN windows lose more (95.7/87.2/79.2% vs 97.1/90.3/82.0% all-history).

Reading: a rule fitted to all history flips only when new evidence outweighs the old, which for a full reversal takes about as many queries as there were before it (about 1,500 here): it did not recover within the run. Forgetting recovers in roughly 250-310 queries, about the window length, at a steady-state cost of about 0.2-3.5 points of accuracy that grows with dimension.

Limits: a toy; a single abrupt change; linear rule matched to the model class; window length (300) and refit interval (50) chosen once, not swept; a window shorter than the data needs would degrade; no language model; the "never recovered" values are caps. The recovery time of a windowed learner is mostly the window length, so the result says "forgetting must be built in", not how much.

Reviewer (adversarial check): held at `simulated`, with wording fixes applied: the pre-change cost range is 0.2-3.5 points; on reversals none of the 10 repeats recovered for the all-history rule; on random replacements its mean (984-1,486, cap counted as non-recovery) is a lower bound; the whole-log search ties at the cap on reversals, is slightly slower on replacements and less accurate before the change at d>=5. The window (300) was not swept.
