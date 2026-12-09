# e018: which kind of forgetting? Window, decay, or change detector

Follows e017, whose note said: a learner keeping all history but weighting by recency, or with a change detector, might recover as fast as the window at no steady-state cost; and the window (300) was never swept.

## Hypothesis
Forgetting by design beats fixed-window forgetting on the trade between recovery speed and steady-state accuracy. A change detector (drop history when the last 50 predictions are right <65% of the time) keeps all history while the world is stable and discards it on change; it should recover about as fast as the 300-window and lose no steady-state accuracy.

## Setup
As e017 (3,000 queries, change at 1,500, d in 2,5,10, flip or rotate, 10% label noise, 10 repeats, refit every 50). Learners: `win100`, `win300`, `win1000`; `decay` (all history, weights 0.5^(age/300)); `detect` (all history since the last detected change; detector as above checked at each refit). Metrics: recovery time (as e017, to 0.85 trailing-100) and accuracy over the 500 queries before the change.

## Prediction
`detect` has a steady-state accuracy within 0.5 points of the all-history rule (e017 values: 97.5-98.9%) and recovers within 150 queries of `win300` in at least 5 of 6 settings. `decay` recovers faster than `win1000`.

## Kill condition
Killed if `detect` fails either part of the first prediction in 2 or more settings on either seed (that is, the detector gives no free lunch).

## Budget
Under a minute. Toy, as e017.
