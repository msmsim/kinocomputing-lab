# e041 results

Seed 1, 100 random 12-weight binary problems, 200 training and 2,000 held-out
examples each (10% label noise). Mean held-out accuracy (first run, with the
scale bug, discarded; see PLAN.md):

- No rounding (exact binary solution): 82.9%.
- 3 levels: nearest 63.8%, one random-rounded model 58.3%, 33-model vote 70.7%.
- 5 levels: nearest 69.1%, one 63.9%, vote of 33 77.7%.
- 9 levels: nearest 70.6%, one 69.3%, vote of 33 81.5%.
- 29 levels: nearest 79.5%, one 76.8%, vote of 33 84.1%.

Prediction (b) held: at 5 levels the vote beats nearest rounding by 8.6 points
(kill threshold 3). Prediction (a) failed: the vote is 5.2 points below the
unquantised solution at 5 levels, not within 2. At 29 levels the vote is 1.2
points above the unquantised solution: voting is an ensemble and regularises,
which is more than undoing the rounding.

What is weak: one model rounded at random is worse than nearest rounding at
every level, so the whole gain is the vote, and the vote costs 33 solves
against one; the comparison is not matched for compute. There is no control
for the ensemble effect itself (33 models trained on resampled data with no
rounding). Synthetic data, exact solver, 12 weights. Seed 1; the lab re-runs
it on seed 2. Not reviewed adversarially. `curve.csv` has the numbers.
