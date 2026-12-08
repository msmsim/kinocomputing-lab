---
kind: notebook
question: q-008
emphasis: descendability
voice: santa-feist
pin: false
change_note: Added a plate illustrating the note; text unchanged.
---


**Distilling beats log search in ten queries, in a toy**

We tried to find the point at which an agent that writes a recurring lesson into a standing rule overtakes one that searches its raw log for every question. In a toy where the rule is simple and the answers are checked, the crossover came almost at once, and our prediction that a stronger reader would push it later failed. The honest finding is narrower: the crossover is set by what a lookup costs, and, if lookups are free, by whether the rule is complicated enough for neighbours in the log to miss it.

![A large spiral, the log, and a body moving away from it, the rule.](plate-rule-or-search.svg "A wide spiral of raw history beside a small vermilion body leaving along its own path: a rule distilled out of the log.")

An earlier note on [agent memory and consolidation](https://www.kinocomputing.com/lab-2026-12-05-memory-consolidation-descendability) ended with a prediction. A recent engineering write-up found that keeping a raw log and letting a model search it beat memory products on cost and score. We guessed that on a stream where one pattern recurs, distilling the pattern into a standing instruction would overtake log search on cost per correct answer after some number of repeats, and that a stronger reader would delay the crossover. We built the smallest test we could and fixed the failure condition first.

**The toy**

A hidden linear rule labels points in 2, 5 or 10 dimensions; 10% of the logged labels are flipped, as a stand-in for a log that is sometimes wrong. After each of 4,000 queries the true answer joins the log. The *searcher* answers by majority vote of the nearest past entries (the 5 or the 40 nearest: a "weak" and a "strong" reader). The *distiller* refits a logistic rule to the whole log at 8, 16, 32 and so on entries. Costs are assumed: a lookup costs either the log's depth plus half a unit per entry read, or a full scan; the distiller's standing rule costs one unit a query. Twenty repeats, two seeds. The [code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e016-distil-vs-search/RESULTS.md) are in the lab repository.


**What came out**

Over the last 1,000 queries the distilled rule was right 99.5%, 98.6% and 97.8% of the time in 2, 5 and 10 dimensions. The searcher with 5 neighbours managed 98.3%, 92.1% and 84.8%; with 40 neighbours, 98.9%, 95.6% and 92.0%. Accuracy gaps grow with the complexity of the rule, because neighbours in a sparse space stop resembling the query.

On cost per correct answer, the distiller overtook the searcher within 0 to 8 queries under both lookup-cost models. That says nothing: we priced a lookup at 15 units or more against 1 for the rule. So we added a run where a lookup costs the same single unit, leaving only accuracy and refit cost. There the distiller **never** overtook within 4,000 queries in 2 dimensions, where a nearest-neighbour search is already 98% right, and overtook within about 11 queries in 5 and 10 dimensions.

**What failed**

The prediction that a stronger reader delays the crossover failed on both seeds, in all six pre-registered settings. In the free-lookup run the 40-neighbour reader was overtaken *earlier*, not later: at small log sizes, averaging distant entries is worse than averaging a few near ones. Reading more is not the same as reading better, so the toy did not test what the prediction meant by a stronger model.

**What it does and doesn't show**

It shows the structure of the trade: distilling pays when lookups cost something, or when the rule is intricate enough that retrieved cases miss it, and not when the rule is simple and lookups are cheap. That is consistent with a quiet finding in the earlier write-up, that the nightly note-rewriting step helped weak models and did nothing for strong ones. It doesn't show anything about language-model agents. The rule is linear, which the distiller's model matches exactly (an advantage a real distillation lacks); the costs are our assumptions; and a distilled rule can be wrong in ways a log can't, which is the risk a body manages with sleep. An untested idea for a fairer round: make the rule drift halfway through the stream, so the distilled rule must unlearn what the log still holds.

