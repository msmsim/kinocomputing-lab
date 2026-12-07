# e016: when does distilling a recurring pattern beat searching the log?

Question: q-008 (descendability). Tests the prediction at the end of the published
note on agent memory and consolidation.

## Hypothesis
On a stream where one hidden rule recurs, an agent that fits the log into a standing
rule ("distils") overtakes an agent that answers each query by searching the raw log,
on cost per correct answer, after some number of repeats N*; and N* is later for a
stronger reader (one that reads more of the log).

## Setup (a toy; the cost model is assumed, the accuracy is measured)
- Hidden rule: label = sign(w.x), x in R^d Gaussian, 10% of logged labels flipped.
  d in {2, 5, 10}. Stream of 4000 queries; each answered, then its true label logged.
- Searcher: kNN over the log. Weak reader k=5, strong reader k=40 (reads more, same
  answer rule). Cost per query: indexed lookup = log2(N+1) + k*0.5 units;
  full-scan lookup = 0.01*N + k*0.5 units.
- Distiller: logistic regression refit at N = 8,16,32,... (cost 5 units per refit per
  log entry doubling = 0.02*N units), query cost 1 unit.
- Metric: cumulative cost per correct answer over the stream, and N* = first N after
  which the distiller's cumulative cost per correct answer stays below the searcher's.
- 20 repeats per setting (seeds from SEED).

## Kill condition (decided in code)
Killed if, for any d, the distiller never overtakes the strong-reader searcher under
BOTH cost models within 4000 queries, or N* for the strong reader is not later than
for the weak reader in a majority of settings (cost model x d).

## Cost to the claim
The cost constants are assumptions; only the shape (when accuracy gain beats cost)
is a finding. It says nothing about language-model agents, which is a toy-to-LLM gap.
Budget: seconds on CPU.

## 2026-12-07 addition, before the second run
The first run (cost constants as above) was killed on the second condition, and
looked uninformative: with lookup costing 15+ units against 1 for the standing rule,
the distiller wins by construction within ~6 queries. Added a third cost model,
"flat": lookup costs the same 1 unit as the standing rule, so only accuracy and the
refit cost decide. Kill condition is unchanged and still evaluated over the idx and
scan models only (it was fixed before running); the flat model is reported beside it.
