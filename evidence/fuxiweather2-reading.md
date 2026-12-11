# FuXiWeather2 (arXiv:2603.15358v1, 16 Mar 2026), read in full text 2026-12-10

What the preprint says (section numbers as in the paper's text; quotes verbatim):
- Abstract: analyses "surpass the NCEP-GFS across most variables and demonstrate superior accuracy over both ERA5 and the ECMWF-HRES system in lower-tropospheric and surface variables"; deterministic forecasts "exceed the skill of the HRES system in 91% of evaluated metrics".
- 3.2: "All models were verified using their own analysis fields as the ground truth." "across the combinations of all 69 variables and 40 forecast lead times, FuXiWeather2 outperforms HRES in 91.34% of the RMSE metrics and 88.99% of the ACC metrics." With ERA5 as ground truth: "85.40% of cases for RMSE and 84.75% for ACC". Z500 effective lead time (ACC >= 0.6): 9.75 days vs 9.25 for HRES. For upper-air Z, "higher RMSE ... during the initial lead days".
- Test period: one year, 1 July 2023 - 30 June 2024, 00 and 12 UTC. Analysis dataset released for that year.
- Discussion/limitations: 25 km and 13 levels vs HRES 9 km and 137 levels; "analysis accuracy at higher atmospheric levels still lags behind HRES"; forecasts "exhibit lower activity compared to NWP systems", underestimating extremes; deterministic only; empirical weights between observation and reanalysis targets; training observations partly simulated through physical forward models.
- Training: forecast module pre-trained on 37 years of ERA5; ERA5 is the reference target alongside in-situ observations (L1 loss); trained on 8-32 A100 GPUs (various stages).
- It is a preprint (not peer reviewed as of reading); run is not described as an operational deployment.

Not done: tables/figures were not re-computed; the 91.34% is a count of (variable, lead time) cells, equally weighted, and depends on the choice of each system scoring against its own analysis.

## Training/test overlap check, 2026-12-11 (full text, arXiv:2603.15358v1)
- Joint (coupled) training data: "June 1, 2018, to June 1, 2023" (hybrid of real observations and simulations from forward models).
- Assimilation module pre-trained June 2018 to June 2022.
- Forecast module pre-trained on "37 years of ERA5"; the paper does not state the end year (a 1979 start would end 2015, but the text does not say so).
- Cold start 20 June 2023; evaluation 1 July 2023 to 30 June 2024. So the stated training windows end before the test year starts; the unstated pre-training end date is the one gap.
- Caveats that remain: ERA5 targets for the test year exist and the HRES comparison is against each system's own analysis, so the model is partly scored against what it is trained to resemble; in-situ observations before June 2023 are partly simulated.
