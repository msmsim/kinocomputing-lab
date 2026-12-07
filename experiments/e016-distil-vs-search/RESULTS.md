# e016 results (seeds 1 and 2, 20 repeats each, 4,000 queries)

Killed on both seeds, by the second pre-registered condition: the strong reader's
crossover was later than the weak reader's in 0 of 6 settings (needed a majority).
The first condition did not fire: the distiller overtook the searcher in every
setting under both assumed cost models.

- Accuracy over the last 1,000 queries (seed 1; 10% label noise):
  d=2: kNN k=5 98.3%, k=40 98.9%, distilled rule 99.5%
  d=5: 92.1%, 95.6%, 98.6%
  d=10: 84.8%, 92.0%, 97.8%
- Under the assumed lookup costs (indexed: log2(N)+k/2 units; scan: 0.01N+k/2) the
  distiller, at 1 unit a query, overtakes on cost per correct answer within 0-8
  queries. That is the cost constants, not a finding.
- With lookup priced the same as the rule (1 unit, "flat"), only accuracy and refit
  cost decide: at d=2 the distiller never overtakes within 4,000 queries (kNN is
  already 98%); at d=5 and d=10 it overtakes after 0-11 queries (seed 1: 7 and 11 for
  the weak reader, 3 and 8 for the strong; seed 2: 0 and 8, 0 and 4).
- The strong reader (more neighbours) is overtaken *earlier*, not later, in the flat
  model: k=40 is worse than k=5 at small N because it averages distant entries.
  "Reading more" is not "stronger" in this toy, so the second prediction was not
  fairly tested; as posed, it failed.

Limits: a toy; the hidden rule is linear, which the distiller's model class matches
exactly; costs are assumed; nothing here involves a language model.
