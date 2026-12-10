---
id: q-018
title: How close does a plain local-analogue forecaster get to GraphCast on WeatherBench 2?
kind: experiment
status: open
priority: 3
watch: "analog forecasting" OR "analogue forecasting"
---

Opened 2026-11-29 from the deep dive on weather forecasting's analogue method
(`drafts/weather-analogue-returns.md`, published as
lab-2026-11-29-weather-analogue-returns). Its reading: learned weather models
(Pangu, GraphCast) are the analogue method made workable by locality (van den
Dool 1994: the library needed shrinks steeply with the degrees of freedom to
match) and by the ERA5 library.

The control: a nearest-neighbour forecaster with nothing learned. For each grid
point, take a local patch (say 5x5 at 1.5°, a few variables, 500 hPa height and
850 hPa temperature), find the k nearest patches in a training library from
ERA5 (1979–2017, same season), and predict the 6-hour change as their mean;
roll forward to 1, 3, 5 days. Score RMSE of Z500 against ERA5 2020, beside
persistence, climatology, and the published GraphCast/HRES scores from
WeatherBench 2 (public zarr on Google Cloud, anonymous read).

Prediction: the local analogue beats persistence clearly at 1 day and falls
well short of GraphCast by 3 days. Kill condition for the reading's strong
form ("the network is mostly an expensive search"): analogue within 20% of
GraphCast's Z500 RMSE at 3 days. Fit on a runner: coarse grid (1.5° or
coarser), a subsample of training years, one test month; check download size
first.

Log, 2026-12-02 (e013): ran a crude version (Z500 only, 3x3 patch at 3 degrees, 20,000 library patches, k=10, NH, 16 December-2020 inits). 3-day Z500 RMSE 87.7 m against GraphCast's 12.2 m (ratio 7.2) and persistence's 87.0 m; 1-day gain over persistence only 8.5% (predicted 25%). Strong form killed for this crude analogue; it says little about better ones. Next: several variables, a 5x5 patch, full library, k sweep, tendency correction.

Log, 2026-12-05 (e015): fairer analogue (whole 1979-2017 library of 18,916 winter states, Z500+T850, direct forecasts, k=20; whole-field and 5x5 local). 3-day Z500 RMSE: local 76.1 m, whole-field 83.5 m, GraphCast 12.2 m, persistence 87.0 m (ratio best/GraphCast 6.2). Strong form killed again. Published as lab-2026-12-05-search-alone-cannot-forecast-weather and claim c-021. Untested: day-of-year anomalies, a larger local library, a learned metric (what would a trained distance buy?), more seeds, a second month.

Log, 2026-12-10 (shift 2): found the cost split the regimes note lacked. ECMWF Research Report 857 (2020), Table 1: of the listed operational suites, data assimilation 32.8%, ensemble 30.7%, reforecasts 23.5%, products 6.2%, the single 10-day forecast 6.1% (node-hours, cycle 46r1). Evidence in evidence/ecmwf-compute-split.md. Open: a current-configuration split; FuXiWeather2's learned-assimilation figures (preprint, one year) to be hand-checked.
