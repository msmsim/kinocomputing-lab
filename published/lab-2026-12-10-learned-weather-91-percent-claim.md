---
kind: claim
question: q-018
emphasis: weather-forecasting-regimes
pin: false
change_note: Checked the full text for overlap between training and test years. The stated training data end on 1 June 2023 and the test year starts on 1 July 2023, so no overlap is stated; the end year of one pre-training stage is not given.
---

**Learned weather system's 91% win counts cells, one year**

A March 2026 preprint reports that its learned system, which goes from raw observations to analyses and ten-day forecasts, beats the European Centre's HRES forecast in 91.34% of 69 variables by 40 lead times (by RMSE, each system scored against its own analysis) and in 85.40% when scored against the ERA5 reanalysis, over one year (July 2023 to June 2024). The cells count equally; its model is coarser (25 km, 13 levels against 9 km, 137), its upper-air analyses still trail, and it is the authors' preprint, not an operational test. Its stated training data end on 1 June 2023, before the test year; one pre-training stage ("37 years of ERA5") gives no end date. Read in full text; a review confirmed the numbers. [The reading and the review](https://github.com/msmsim/kinocomputing-lab/blob/main/evidence/fuxiweather2-reading.md).
