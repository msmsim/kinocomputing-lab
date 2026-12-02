# e013: How close does a nothing-learned local-analogue forecaster get to GraphCast on Z500?

Question: q-018. Written before any code runs.

## Hypothesis

Learned weather models are mostly a very good search through a library of past weather, made workable by locality. If so, a nearest-neighbour forecaster with nothing trained, looking only at small local patches, should get close to GraphCast.

## Prediction

At 1 day the local analogue beats persistence clearly (RMSE of Z500 at least 25% below persistence's). At 3 days it falls well short of GraphCast: its RMSE is more than 1.5 times GraphCast's.

## Kill condition

The strong form of the hypothesis ("the network is mostly an expensive search") is killed unless the analogue's 3-day Z500 RMSE is within 20% of GraphCast's (ratio <= 1.2). `killed` is true when the ratio exceeds 1.2 (the strong form fails), false otherwise. The headline value is that ratio.

## Data

WeatherBench 2 public zarrs (anonymous Google Cloud read), 3-degree subsample of the 1.5-degree grid, northern hemisphere 0 to 90N, 500 hPa geopotential (Z500).
- Library: ERA5, December to February, 1979 to 2017, 6-hourly; a random sample (seeded) of 40,000 (time, grid point) pairs.
- Test: initialisations 00 UTC of every second day in December 2020, ERA5 as truth and as initial state, GraphCast's published 2020 forecasts (same grid, same initial times) for comparison. 

## Method

Features per query: Z500 anomaly (from the library's per-grid-point mean) on a 3x3 patch (about 9 degrees across), plus latitude. Prediction of the 6-hour change at the centre point: mean 6-hour change of the k=10 nearest library patches (Euclidean, patch features standardised, latitude weighted). Roll forward 6-hourly to 1, 3, 5 days, every grid point updated at once; longitudes periodic, latitude edges replicated. Score: latitude-weighted RMSE of Z500 over the hemisphere against ERA5 at the valid time, beside persistence, climatology (library mean) and GraphCast (same points and times, computed here). SEED sets the library sample and the test-day parity subset is fixed.

Known weaknesses, stated in advance: the library is a sample, not all patches; nothing in the method sees other variables, so it should be a weak analogue; the hemisphere ignores the tropics; one test month. A pass of the kill condition is evidence about this particular crude analogue, not about analogues in general.

## Budget

10 minutes on 2 CPUs; a few hundred MB of download, cached in data/.

## 2026-12-02, before the first complete run

A first attempt ran at 1.5 degrees in latitude (61 rows) by 3 degrees in longitude, inconsistent with this plan, and was stopped by the 10-minute box after the 1-day lead (about 58 s per 6-hour step). Fixed: latitude is also subsampled to 3 degrees (31 rows) and the library sample is 20,000 patches (NLIB=20000, in run.env) so 20 steps fit the box. Nothing else changed; no result from the aborted attempt was used beyond the timing. The cost to the claim: a smaller library makes the analogue weaker, which favours the prediction that it falls short, so a kill (analogue within 20% of GraphCast) would be the more informative outcome.
