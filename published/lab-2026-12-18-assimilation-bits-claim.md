---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Four bits per weather variable is enough, until observations get good | Assimilation on binary hardware: bits follow the error | The bit bill for binary weather assimilation
---

**Binary weather assimilation needs more bits as observations improve**

In a simulated 40-variable assimilation step, four bits per variable cost under 5% extra error when observations were noisy, at every smoothness tried. With accurate observations, the bits needed rose from four to six as the background grew smoother, following the shrinking true error. We had predicted noisy observations would need two more bits; that failed, and the accurate case was looked at afterwards. Simulation only, a linear toy, two seeds, one adversarial check that narrowed the claim. [Evidence](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e028-assimilation-bits/RESULTS.md).
