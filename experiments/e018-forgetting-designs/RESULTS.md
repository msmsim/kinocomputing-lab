# e018 results (seeds 1 and 2, 10 repeats each, same stream as e017)

Pre-registered kill did not fire: the change-detector learner failed neither part of the first prediction in any of the 6 settings, on either seed (0 failures; kill needed 2). `decay` recovered faster than `win1000` in 6/6 on both seeds (second prediction held).

Recovery (queries) / accuracy over the 500 queries before the change, seed 1, d=2, 5, 10, reversal:
  all history   1500 1500 1500 / 98.7 97.8 97.5%
  window 1000    627  664  700 / 98.8 97.6 96.7%
  decay (half-life 300) 416 475 503 / 98.7 97.3 96.8%
  window 300     277  293  310 / 98.2 95.6 94.2%
  window 100     171  181  197 / 97.0 92.4 89.9%
  detector       138  147  154 / 98.7 97.8 97.5%
Seed 2 and the random-replacement cases are in result.seed1.json and result.seed2.json; same order. The detector's steady-state accuracy equals the all-history rule's to the last digit in almost every setting, which means it raised no false alarm that cost anything in the 500 queries measured; its recovery is 120-170 queries, faster than window 100 at d=2 and about as fast as window 100 at d=10, with no steady-state loss. The window sweep shows the trade directly: each cut in memory length buys recovery time and costs accuracy, more in higher dimensions.

Limits (important): the detector is tuned to the easy case: an abrupt, total change (agreement drops from about 90% to about 10% or 50%), noise at a known level, threshold 65% set in the plan not swept, window of 50. A small or gradual change would not trip it; a higher noise rate would trip it by accident. Not tested here. A toy, a matched model class, 3,000 queries, one change.

False alarms: counted in an instrumented copy of run.py (same seed 1 streams): 0 alarms in the 1,500 queries before the change across all 60 runs, and exactly one alarm after the change in each of the 60 runs. So "no loss" is not a window artefact at this noise level and threshold.

Reviewer (adversarial check): weakened. The detector uses only logged labels (no peeking), and 0 false alarms before the change was confirmed independently. But the change at 1,500 is a multiple of the 50-query check interval, so the first check after it restarts history exactly at the change; moving the change to 1,520 raised detector recovery to 137-189 on seed 1 (d=5 flip 175, d=10 flip 189). The claim is worded for an on-grid change with the off-grid figure stated. Range corrections: window-300 recovery 229-311; its pre-change loss up to 3.5 points. Means over 10 repeats.
