# e015 results

Seed 1, 290 seconds, no extra settings (no `run.env`). 16 initialisations (00 UTC every second day of December 2020), northern hemisphere, 3-degree grid, latitude-weighted RMSE of Z500 in metres against ERA5. Library: all 18,916 six-hourly winter states (mid-November to mid-March, 1979-2017); the local method draws 100,000 (state, point) samples from it.

```
lead     global     local      persistence  climatology  GraphCast
1 day    54.2       51.4       58.1         88.6         4.0
3 days   83.5       76.1       87.0         87.3         12.2
5 days   96.1       81.9       95.3         87.1         26.3
```

Gain over persistence: global 6.7%, 4.0%, -0.9% at 1, 3, 5 days; local 11.5%, 12.5%, 14.0%.

Headline: best analogue / GraphCast at 3 days = 6.2 (local 76.1 m against 12.2 m). Kill condition (ratio <= 1.2 to keep the "mostly search" form alive) failed by a wide margin: `killed: true`. Compared with e013's crude rollout analogue (ratio 7.2) the fairer one improves the ratio only to 6.2.

Prediction check: part two (3-day RMSE above twice GraphCast's) held. Part one failed: the whole-field analogue beat persistence by 6.7% at 1 day (predicted at least 10%) and 4.0% at 3 days (predicted at least 5%). The local direct analogue did better than the whole-field one, 11.5% and 12.5%, but the whole-field result is what the prediction named.

What it says: with 39 winters of library, searching for a similar past day, locally or over the whole hemisphere, removes at most about an eighth of persistence's error at three days, while GraphCast removes about 86%. At 5 days the local analogue (81.9 m) beats climatology (87.1 m) only slightly. The old result that natural analogues are too few for a good forecast (the library of past days is far too small to contain a close match of a whole-hemisphere state) shows up here again.

What it does not say: one month, 16 autocorrelated starts, no interval; northern hemisphere only; coarse grid; two variables; k fixed at 20, untuned; the local library is a 100,000-sample subset. Better analogues (more variables and levels, learned metrics, a larger library such as the full ERA5 record) are not tested; a learned metric is, arguably, what a network is. This kills "a plain search with this much history nearly matches the network", not "the network is not doing something search-like".

## Review check
An adversarial review found no leakage and confirmed the lead indexing and the headline arithmetic (76.06 / 12.18 = 6.245). It asked for these corrections, made here: "at most about an eighth" is wrong for the local method, which removed 12.5% at 3 days and 14.0% at 5 days: the claim is for this configuration, not a ceiling. Handicaps to state: anomalies come from one winter-long mean, not a seasonal cycle (the "climatology" row uses the same mean, so it is a weak baseline); the local method searches 100,000 of about 68 million possible samples (0.15%); the global method thins to 6 degrees, uses two variables and an untuned k=20. PLAN.md's remark that SEED picks a time offset is out of date: SEED seeds the random draw of local library samples. Not done: day-of-year anomalies, a larger local library, more seeds, a second test month; and GraphCast's 1-day 4.0 m on this coarse grid was not compared with published full-resolution scores.
