---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
---

**A crude nearest-neighbour weather forecast is nowhere near GraphCast**

Given a library of past winters and nothing learned, a simple "find days like today's local pattern" forecaster was no better than assuming tomorrow equals today beyond one day: at three days its 500 hPa height error was 87.7 m against 87.0 m for persistence and 12.2 m for the learned model GraphCast. At one day it was only 8.5% better than persistence; we had predicted 25%.

How sure: on real data (ERA5 and GraphCast's published forecasts), but one test month (16 start times in December 2020, northern hemisphere), one random library sample, and a deliberately crude method: one variable, a 3×3 patch about nine degrees across, 20,000 library patches. It says nothing about stronger analogue methods. A hostile check found no bug; its one doubt, whether the GraphCast scores were right, we checked by scoring ECMWF's operational forecast on the same data (13.3 m at three days, consistent with GraphCast's published edge). [Code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e013-local-analogue-weather/RESULTS.md).
