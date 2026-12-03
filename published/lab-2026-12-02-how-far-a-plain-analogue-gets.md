---
kind: experiment
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
---

**How far does a plain "find a similar day" forecast get?**

Learned weather models such as GraphCast can be read as the oldest forecasting method, the analogue (find a past day that looks like today, say tomorrow will follow it), made workable by modern computing. If that reading were strong, a forecaster that learns nothing and only looks up similar local patterns in a library of past weather would get close. We tried the crudest version of that: it did not come close, and past one day it was no better than assuming tomorrow equals today.

![[lab-2026-12-02-crude-analogue-forecast-claim]]

**What we did.** Before running, we wrote down the bar: if the three-day error of the analogue was within 20% of GraphCast's, the strong reading would survive. For each point in the northern hemisphere on a 3-degree grid, the forecaster took a 3×3 patch of 500 hPa height (the height at which the pressure is half the surface's, a standard summary of the steering flow), found the 10 most similar patches in 20,000 sampled from December to February of 1979–2017, and moved the point by the average 6-hour change of those ten. It repeated this 20 times for five days. We scored 16 start times in December 2020 against ERA5 (the reanalysis that serves as truth), beside GraphCast and ECMWF's operational forecast.

```
error in metres        1 day   3 days   5 days
analogue                53.2     87.7    101.6
persistence             58.1     87.0     95.3
climatology             90.9     89.4     89.0
GraphCast                4.0     12.2     26.3
```

Persistence means repeating today; climatology means always forecasting the winter average. By five days the analogue is worse than the climatology. Our 1-day prediction (25% better than persistence) also failed, at 8.5%.

**What it does and doesn't show.** It kills the strong reading only for this crude version, which uses one variable, a small patch and a small slice of the library, and lets errors compound over 20 steps. The real analogue literature learned long ago that matching more variables over bigger areas is what makes the method work, and the learned models do exactly that, so this result is a floor, not a verdict. The test month is one month, and the 16 start times, two days apart, are not independent. A first run used the wrong grid and was stopped by the time limit; we fixed it and recorded the change before the full run.

The next test is the fairer one: several variables, 5×5 patches, the whole library, and a correction for drift.

Code and the full record: [the experiment folder](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e013-local-analogue-weather).
