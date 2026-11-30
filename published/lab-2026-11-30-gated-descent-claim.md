---
kind: claim
question: q-008
emphasis: descendability
pin: false
---

**A gate on what a learner writes down lost to a small step size**

In a simulated linear learner whose labels were randomly corrupted 3% of the time, a gate that let experience sink into long-term weights only if it persisted did worse than one learner with a single small learning rate: error 1.62 against 0.28, losing on all 30 streams. The gate did beat writing everything down (by 5 to 14%), but at best tied the plain learner. Simulation only, ten weights, one kind of corruption, one hand-built gate; a hostile check narrowed the wording. [Evidence](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e011-gated-descent/RESULTS.md).
