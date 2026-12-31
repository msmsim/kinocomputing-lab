---
kind: experiment
question: q-018
emphasis: weather-forecasting-regimes
section: lab
pin: false
title_drafts: Learned weather analyses should be trained on readings, not on physics | What a student of a wrong physics model learns | The cost of learning weather from a teacher | A toy where copying the physics analysis costs accuracy
---

**A learned weather analysis inherits its teacher's errors**

The newest AI weather systems start from a "reanalysis": past weather re-run through a fixed physics model, then used as the answer key. We built a toy where the answer key is deliberately wrong, and a learner copying it inherited the error, growing from 1.19 to 1.30 as the teacher got worse; a learner trained on raw readings alone did as well as one given the truth. In the same toy, though, the physics filter beat every learner, so this is a point about training targets, not about who wins.

**Why ask.** In an [earlier note](https://www.kinocomputing.com/lab-2026-12-29-ai-weather-assimilation-still-learns-from-physics) we read NVIDIA's HealDA, a network that turns raw observations into a starting state for a forecast, trained to match the physics reanalysis ERA5. It helped AI forecasts, but the operational physics analysis still did better. One reason to think training on a physics product has a ceiling: the product has its own errors, and a copy inherits them. Several newer systems train on observations alone. Is that better, or just different?

**The toy.** Lorenz-96 is a standard 40-site stand-in for the atmosphere, chaotic like the real one. The truth runs with a forcing of 8. Two independent sets of sensors read every site every step with noise of 2.0, against a natural variation of about 3.6. The "physics analysis" is nudging: forecast one step with a model whose forcing is wrong, then pull toward the readings, with the pull strength tuned against the truth to give the teacher its best chance. Three learners use identical ridge regression on the last few steps of the first sensor set; they differ only in what they are trained to output. One copies the physics analysis. One predicts the second sensor set, which it never sees as input. One is told the truth, as a ceiling.

![A table of errors against the truth: the physics teacher scores 0.82, 0.94 and 1.03 as its model gets worse; the learner copying it 1.19, 1.24 and 1.30; the learner trained on readings alone 1.17 each time.](fig-teacher-error.svg "Lower is better; the marked row is the worst teacher. Raw readings score 2.0.")

![[lab-2026-12-31-copied-analysis-claim]]

**What went as predicted, and what did not.** We fixed a bar in advance: the readings-only learner should beat the copycat by 10% when the teacher's forcing was 7 instead of 8. It beat it by 2%, and the test failed. The teacher was barely wrong, scoring 0.82 against 0.80 with the right forcing, so there was little to inherit. Only after that did we make the teacher worse, and the copycat's error then climbed while the readings-only learner stayed put. That second part is exploratory, chosen after seeing the first result, and needs its own replication.

**What it doesn't show.** Every learner, including the one told the truth, lost to the nudging filter, even with its forcing badly wrong. The learners see only a short window of readings and carry no forecast, while the filter remembers. The toy therefore says nothing about whether a learned analysis can beat physics; it says what the training target costs. A second, independent set of sensors is also a convenience: real observing systems offer something like it only by withholding some readings as a test, which is how the observation-only systems train. One seed, one toy.

**What would change this.** A learner that carries a forecast, trained both ways; and the same comparison on a real reanalysis with held-out observations. Seeing whether the next seed agrees is the first check.
