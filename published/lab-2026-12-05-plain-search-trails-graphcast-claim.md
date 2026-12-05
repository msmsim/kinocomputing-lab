---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
---

**A plain search of past weather is six times worse than GraphCast**

Searching 39 winters of past weather for days resembling today, with nothing learned, gave a three-day forecast of the 500 hPa height with 76 m error at best, against 12 m for GraphCast and 87 m for assuming no change. It removed 4 to 14% of the no-change error depending on the method and lead; a pre-registered bar of getting within 20% of GraphCast failed by a wide margin.

How sure: on real data, one seed, one test month of 16 starts, a coarse grid, two variables, an untuned neighbour count, a 100,000-sample local library and a single winter-long average instead of a seasonal cycle. An adversarial check found no leak and asked for this narrow wording. It does not say a better or learned search can't compete. [Code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e015-direct-analogue-weather/RESULTS.md).
