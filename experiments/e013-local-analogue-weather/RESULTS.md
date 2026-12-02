# e013 results

Seed 1, `NLIB=20000` (in `run.env`), 315 seconds. 16 initialisations (00 UTC every second day, December 2020), northern hemisphere, 3-degree grid, Z500 in metres, latitude-weighted RMSE against ERA5.

```
lead     analogue   persistence   climatology   GraphCast
1 day       53.2        58.1          90.9          4.0
3 days      87.7        87.0          89.4         12.2
5 days     101.6        95.3          89.0         26.3
```

Headline: analogue / GraphCast at 3 days = 7.2. The kill condition (ratio <= 1.2 needed to keep the strong form alive) failed by a wide margin: `killed: true`.

The prediction had two parts. Part two (analogue well short of GraphCast at 3 days: ratio above 1.5) held. Part one (analogue at least 25% below persistence at 1 day) failed: the gain was 8.5%. At 3 and 5 days the analogue is no better than persistence, and by 5 days it is worse than just forecasting the climatological mean.

What this is: a deliberately crude analogue (nine Z500 values on a 3x3 patch, nine degrees across, and latitude; 20,000 library patches; mean of the 10 nearest tendencies). It does not show that no analogue method can approach a learned model: it uses one variable, one small patch, a small sample of the library, and averages tendencies of neighbours. Errors compound over 20 rollout steps. A fairer test would use several variables, bigger patches, the whole library, and a correction for the rollout drift.

What failed or was changed: a first attempt used a 1.5-degree latitude grid by mistake and was stopped by the time box; fixed and documented in PLAN.md. No hyperparameter was tuned on the test month. One test month, one library sample (seed 1).

## Review check
A hostile review could not verify GraphCast's scores from memory, so `check_hres.py` scores ECMWF's HRES forecast on the same 16 initialisations, points and ERA5 truth: HRES 4.75, 13.28 and 30.75 m at 1, 3 and 5 days against GraphCast's 4.04, 12.18 and 26.30. GraphCast ahead of HRES by 10 to 15% is the published pattern, so the scoring is consistent. The 16 initialisations are two days apart and autocorrelated; no uncertainty interval is given.
