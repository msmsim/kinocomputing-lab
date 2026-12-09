# e017: when the rule changes mid-stream, who unlearns fastest?

Follows e016 (distil a pattern vs search the log), whose next step was: drift the rule so the distilled rule must unlearn.

## Hypothesis
Descent (distilling experience into a fast-to-use rule) has an undo cost the log doesn't: a rule fitted to all history is dragged by stale evidence after the world changes. A distiller that is allowed to forget (fit on a recent window) recovers faster than one that keeps everything, and a log-searcher with all history is slow too, since its neighbours are mostly stale.

## Setup
Stream of 3,000 queries in d in {2,5,10}; hidden linear rule, 10% label noise; at query 1,500 the rule changes (two kinds: `flip`, w to -w; `rotate`, replaced by an independent random w). Four learners, all seeing logged (noisy) labels after each query:
- `dist_all`: logistic rule refit every 50 queries on all history.
- `dist_win`: same, on the last 300 queries only (forgetting).
- `knn_all`: 5 nearest neighbours in the whole log.
- `knn_win`: 5 nearest in the last 300 queries.
Metric: recovery time = queries after the change until accuracy against the clean label, over a trailing 100 queries, first reaches 0.85 (cap 1,500 = never). Mean over 10 repeats; 6 settings (3 d x 2 kinds).

## Prediction
`dist_win` recovers faster than `dist_all` in at least 5 of 6 settings, and `dist_all` recovers faster than `knn_all` in fewer than 3 (the distiller isn't saved by being compact).

## Kill condition
Killed if `dist_win` is faster than `dist_all` in fewer than 5 of 6 settings, on either seed. (The second part is reported, not part of the kill.)

## Budget
Runs in under a minute. Toy: linear rule matched by the distiller's model class; no language model. A windowed refit pays a forgetting cost in steady state, which is also reported (accuracy before the change).
