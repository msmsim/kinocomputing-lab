---
kind: experiment
question: q-018
emphasis: weather-forecasting-regimes
section: lab
pin: false
title_drafts: A learned analysis with memory escapes its teacher's error | Memory, not the training target, was the missing piece | Learned weather analyses need a forecast to look back on | A learner that sees the forecast stops copying its teacher's mistakes
---

**A forecast lets a learned analysis beat its teacher**

Last time a learned weather analysis lost to the physics filter that taught it, whatever it was trained on. This time we handed it one extra input, the filter's own forecast, and it beat the filter on five runs out of five, cutting the error by 13%, reaching within a percent of what a filter with the right physics scores. The forecast, not the training target, was the missing piece.

**Setup.** In an [earlier note](https://www.kinocomputing.com/lab-2026-12-31-a-learned-analysis-inherits-its-teachers-error) we used Lorenz-96, a standard 40-site chaotic stand-in for the atmosphere, with two independent sets of noisy sensors. The physics "filter" forecasts a step with a model whose forcing is wrong (5, against a true 8), then pulls the forecast towards the readings, with the pull tuned against the truth. A learner trained on the readings alone matched one trained on the truth but lost to the filter, because it saw only a short window of readings and carried no memory. Now the learner also receives the filter's background forecast. It is trained, as before, to predict the second sensor set, which it never sees as an input.

![A table of errors against the truth, lower is better: raw readings 2.00; the learner without the forecast 1.17; the best fixed blend of forecast and reading 0.92; the wrong-physics filter and a learner copying it 0.93; the learner with the forecast 0.81; a learner told the truth 0.81; a filter with the right physics 0.80.](fig-forecast-input.svg "Seed 1, filter forcing 5 against a true 8. The marked row is the learner that sees the forecast.")

![[lab-2027-01-01-forecast-input-claim]]

**What we checked.** An adversarial review of the first run found two weak spots, and we fixed both and reran on five seeds, keeping the advance bar (the learner's error below 95% of the filter's). First, the filter's single pull strength had been picked from five values; it is now tuned on a fine grid. Second, nothing showed the forecast was the cause: the same learner without the forecast column scores 1.16 to 1.17 on every seed, where earlier learners sat, so it is. A learner copying the filter's analysis reproduces it to three decimals, which is no surprise: that analysis is a blend of the same inputs.

**It is not only a better blend.** The best single fixed blend of forecast and reading, trained on the second sensor set, reaches 0.91 to 0.92, about 1% better than the filter. The learner, which weights neighbouring sites of both, reaches 0.80 to 0.81. Against a filter with a wrong forcing of 3 it wins by 19%; at 7, by 5%. In every case it lands within 0.3% of a learner trained on the truth, and at forcing 5 it sits just above the right-physics filter's 0.80.

**What it doesn't show.** It is a toy, with a learner that is linear in its features. The second independent sensor set is a convenience real observing systems lack; in practice the held-out target would be later observations, which this toy doesn't test. The comparison is with a one-parameter nudging filter, not the Kalman or variational methods weather centres run. And the learner matches the right-physics filter, it doesn't beat it: what it did was remove the penalty for a wrong model. The ingredients the result points to, a forecast input and observation-only training, are what several AI analysis systems combine; this toy says nothing about whether theirs gain for the same reason. Next: give the learner only later observations as its target, and use a real reanalysis.
