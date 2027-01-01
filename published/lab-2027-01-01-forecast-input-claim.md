---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Hand a learned analysis the forecast and it beats its teacher | A forecast input is what a learned analysis was missing | Learned analysis with a physics forecast matches right physics | Why a learner with memory beats a wrong filter
---

**Adding a forecast input cut a learned analysis's error 13%**

In a 40-site toy atmosphere, a learner given a physics filter's own forecast (from a model with the wrong forcing) and trained to predict independent readings scored 0.81 against the truth, against 0.93 for the filter, 1.17 for the same learner without the forecast, and 0.80 for a filter with the right physics. The result was 0.863 to 0.871 of the filter's error on five seeds, against a bar of 0.95 set in advance, and stayed within 0.3% of a learner trained on the truth. Simulated, one toy, linear learner; it does not beat a filter with the right model. [Evidence](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e038-forecast-input/RESULTS.md).
