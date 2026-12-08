---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
---

**An AI climate twin forecasts itself better than the real thing**

A new study of an AI emulator of a climate model finds that it can predict its own El Niño cycles far better than the model it imitates can predict its own, and yet it forecasts the real world no better. The emulator got more predictable by making El Niño more regular than it should be. For anyone judging the "learned" end of weather and climate forecasting, it is a warning about what a good score on your own simulation can mean.

![Two wavy tracks drawn one above the other: the upper one evenly spaced and regular, the lower one ragged and irregular, each carrying a body to the right edge.](plate-two-rhythms.svg "A regular rhythm is easier to predict than a ragged one. That is not the same as predicting the real one.")

**What was measured**

El Niño is a slow swing in Pacific Ocean temperatures that shifts weather worldwide for months. Jia-Rui Shi, Laure Zanna and Alistair Adcroft [tested it](https://arxiv.org/abs/2612.09865) (preprint, 6 December 2026) in SamudrACE, an AI emulator of a coupled atmosphere-ocean model, which was trained on output from a physics-based climate model, GFDL CM4. Emulators like this make long runs and large ensembles cheap. The authors forecast with *model analogues*: find states in the model's own history that resemble today's, and read off what came next. That is the same search-the-past idea we [tested against GraphCast](https://www.kinocomputing.com/lab-2026-12-05-search-alone-cannot-forecast-weather), here used on a climate emulator.

From the abstract:

- Against a real-world reanalysis (CERA-20C), forecasts from the emulator and from the physics model score about the same through seven months, and the emulator is worse at 8 to 12 months.
- Scored against its own teacher, the emulator's analog forecasts fall below climatology (the "always guess the average" baseline) beyond about nine months.
- Inside the emulator, "perfect-model" forecasts, which treat the emulator's own run as the truth, are more skilful than the physics model's, with a weaker spring dip in skill.
- The authors tie this to weaker fast variability in the key Pacific temperature index, a narrower peak in the El Niño frequency spectrum and more regular evolution.

Their summary: high perfect-model skill "can thus accompany altered variability without improving forecasts of a shared target."

**Why it matters for the regimes**

Learned models are usually scored against the physics they learned from, or against the same reanalysis they trained on. A model that smooths the variability it imitates will look more predictable to itself, because a regular signal is easier to extrapolate. The score goes up and the forecast does not improve. This gives the learned regime a failure mode that speed and scorecard wins do not show, and it is a reason the physics and observation-based regimes remain the referee.

**What this does not show**

We read the abstract only, not the full text, so the sizes of the differences and the checks behind them are not verified here. It is one emulator, one teacher model and one phenomenon, and a single preprint not yet peer reviewed. It does not say learned weather models that forecast real days, such as GraphCast, share the problem: those are scored against observations-based analyses over days, not against themselves over months.
