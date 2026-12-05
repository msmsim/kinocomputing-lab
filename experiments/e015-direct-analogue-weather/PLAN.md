# e015: Does a direct, whole-library analogue forecaster close the gap to GraphCast on Z500?

Question: q-018. Written before any code runs.

## Hypothesis
The first, crude analogue (e013) was killed, but it rolled forward in 6-hour steps (drift compounds over 20 steps) and used a sample of the library, one variable and a tiny patch. If learned weather models are "mostly search through past weather", a fairer search (the whole library, several variables, a forecast made directly at each lead with no rollout) should get much closer.

## Prediction
Whole-field analogue (the classical Lorenz method) beats persistence at 1 day by at least 10% and at 3 days by at least 5%, but its 3-day Z500 RMSE stays above 2x GraphCast's.

## Kill condition
The strong form ("the network is mostly an expensive search") survives only if the best of the two analogues has 3-day Z500 RMSE within 20% of GraphCast's (ratio <= 1.2). `killed` is true when the best ratio exceeds 1.2. Headline value: that best ratio.

## Data
WeatherBench 2 public zarrs, 3-degree grid, northern hemisphere. Library: ERA5 all 6-hourly states Nov 15 to Mar 15, 1979-2017 (no sampling). Variables: Z500 and T850. Test: 00 UTC every second day of December 2020 (16 inits), ERA5 truth, GraphCast Z500 from its 2020 forecasts. Climatology from the library by calendar day-of-year-free winter mean (anomalies against the winter mean).

## Method
Two analogue forecasters, both direct (forecast at lead L = init anomaly + mean of the observed L-day change of the k nearest library states, k=20, not a rollout):
1. Global: features = Z500 and T850 anomalies over the whole hemisphere at 6-degree spacing (each variable scaled by its own std, cosine-latitude weighted); neighbours from the library, excluding nothing (test is 2020, library ends 2017).
2. Local: features = 5x5 patch at 3 degrees of Z500 and T850 anomalies plus latitude; library = every grid point of every 4th library state (a subsample by time, not by point); the change of the centre point is predicted, all points at once.
Score: latitude-weighted RMSE of Z500 against ERA5 at the valid time at 1, 3, 5 days, beside persistence, climatology and GraphCast. k is fixed in advance (20); nothing tuned on the test month. SEED seeds the random draw of local library samples (corrected 2026-12-05 after review).

Stated weaknesses: one test month, 16 autocorrelated inits, no uncertainty interval, northern hemisphere only, coarse grid (RMSEs are not comparable with published full-resolution scores, only with the same-grid GraphCast computed here).

## Budget
10 minutes, 2 CPUs. Download a few hundred MB, cached in data/ (not committed).

## 2026-12-05, before the first run: one change to the local method
Using every grid point of every 4th state would be 9 million library patches, too many to search against 60,000 queries in the time box. The local method instead uses 100,000 randomly drawn (state, grid point) library samples (seeded: SEED), drawn from the whole library. This weakens the local analogue (a sample, not the whole library); the global analogue still uses the whole library. Neighbours are found once and reused for all three leads.
