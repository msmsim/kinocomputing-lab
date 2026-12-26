---
kind: claim
question: q-018
pin: false
emphasis: weather-forecasting-regimes
title_drafts: A learned patch cut a flawed physics forecast's error 4-fold | Physics plus learning beat either alone in a toy atmosphere | Learning the physics' mistakes beats learning the weather | In a toy atmosphere, a learned correction beat both parents
---

**A learned patch on flawed physics beat both parents**

In a toy atmosphere where the physics model leaves out some fast processes, adding a learned correction cut its 2.5-day forecast error from 18% to 4.2% of the guess-the-mean error, about four-fold (4.0 to 4.3 across two seeds). Models that learned the weather from scratch did worse than the flawed physics alone (32% to 49%) at every amount of training history from 50 to 5,000 six-hour steps; more history changed none of the figures much. This is a simulation of one small system, with simple linear learners and physics that has the exact forcing and misses only the fast processes; the two seeds differ only in where one long run starts, and the test starts follow the training run. It is not a result about real weather models. Evidence: [the experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e033-hybrid-forecast-regimes/RESULTS.md).
