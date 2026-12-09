---
kind: claim
question: q-008
pin: false
emphasis: descendability
---

**A rule learned from all history cannot unlearn; one that forgets can**

In a toy stream whose hidden rule reverses halfway, a classifier refit on all past data had not recovered 1,500 queries later (none of 10 repeats did), while the same classifier refit on only the last 300 queries recovered in about 230 to 310. Forgetting cost 0.2 to 3.5 points of accuracy before the change, more as the inputs gained dimensions. Searching the whole log was no faster than the all-history rule and less accurate before the change at 5 and 10 dimensions. In simulation only, two seeds, one abrupt change, a window of 300 that was not varied, and a rule the classifier fits exactly: it shows forgetting has to be built in, not how much. An adversarial check held it at this stage. [Evidence](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e017-drift-unlearning/RESULTS.md).
