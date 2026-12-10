---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
---

**A third of weather compute goes to the step AI borrows**

The forecast people picture, one model stepping the atmosphere ten days ahead, is about 5% of the operational computing at Europe's main weather centre. In the centre's own 2020 accounting of its listed production runs, a third goes to data assimilation (blending the day's observations into a starting state), another third to the ensemble of forecasts, and nearly a quarter to re-running past weather. That split says where a faster forecaster, or a new kind of computer, could save anything, and it is the number our earlier maps of the forecasting regimes were missing.

![Horizontal bars of the share of the listed operational suites at the European weather centre: data assimilation 33%, ensemble forecasts 31%, reforecasts 24%, products 6%, the high-resolution forecast 6%.](fig-cost-split.svg "Share of the listed production suites, 2020. The high-resolution forecast (4.9% for the 10-day run, 1.2% for a short one) is the smallest bar. Source: ECMWF Research Report 857, Table 1, grouped by us.")

**What the table says**

ECMWF's [2020 report on its scalability programme](https://www.ecmwf.int/sites/default/files/elibrary/2020/19380-ecmwf-scalability-programme-progress-and-plans.pdf) lists every suite of its operational system (cycle 46r1) with a "relative cost of operational allocation", the share of the node-hours set aside for operations. Adding up the rows (we did the grouping; the table marks some values as 365-day estimates, and the plain-text copy we read does not show which):

- **Data assimilation, 33%.** The 4D-Var analyses that produce the starting state (4.9% for the early-delivery run, 5.2% for the long-window one), plus an ensemble of 51 lower-resolution assimilations (18%, with 3% for its short forecasts and 1.1% for estimating errors) that gives the starting states their spread.
- **Ensemble forecasts, 31%.** Fifty-one 15-day forecasts at 18 km (29.3%), plus a smaller monthly ensemble (1.4%).
- **Reforecasts, 24%.** Re-running past dates with the current model, so today's forecasts can be calibrated against how the model has erred before.
- **Forecast products, 6%**, and **the high-resolution forecast, 6%**: 4.9% for the 10-day run and 1.2% for a 60-hour one.

The rows we added sum to 99.3%. They are shares of the listed production suites only, which the report puts at "nearly 20%" of one cluster's node-hours: observation processing, boundary-condition runs and other tasks are left out ("a substantial additional use"), and research runs share the machines. So the single 10-day forecast is nearer 1% of a cluster than 5%. These are node-hours, not energy.

Two older numbers agree. A 2014 ECMWF talk says the [overall cost of 4D-Var is about the same as one 10-day forecast](https://www.ecmwf.int/sites/default/files/elibrary/2014/13816-data-assimilation-and-scalability-ecmwf.pdf), with the forecast model itself 80% of the assimilation's run time; the 2020 table has them both at 4.9%. And a [2006 slide](https://www.ecmwf.int/sites/default/files/elibrary/2006/14416-development-ecmwf-forecasting-system.pdf) gives the history: the single forecast fell from 80% of core computing in 1979 to 17% in 2006 while ensembles grew from nothing to 61%. The same slide notes that assimilation's cost relative to a single forecast had grown more than ten-fold, and in the 2006 and 2020 figures assimilation's share rose from 22% to 33% (different denominators, so a rough comparison). The extra computing went mostly into many forecasts, and also into assimilation.

**What learned models take over, and what they borrow**

The learned regime does best exactly where the bill is. ECMWF's [AIFS-CRPS](https://arxiv.org/abs/2412.15832) ensemble model makes one 15-day member in about a minute on a single A100 GPU at its coarser grid (four minutes at its finer one), and its authors report that it beats the centre's physics ensemble on most upper-air variables. The ensemble and reforecast rows, 54% together, are the ones a model like this competes for (that the reforecasts would go too is our inference; the paper does not say it).

The paper compares against the centre's 9 km ensemble, not the 18 km one in the table, and scores against analyses. It also says plainly that it "relies on the analysis states of ECMWF's physics-based NWP model for both training and forecasting", and its members start from the operational ensemble's initial conditions, built from the assimilation ensemble's perturbations combined with singular-vector ones (the latter an omitted suite). It trains on the ERA5 reanalysis, and uses the operational analyses only to fine-tune, so the dependence on the assimilation rows is strongest at forecast time. So, on this accounting, the step a learned ensemble does not retire is the one-third bill it starts from. The paper adds that attempts to start from raw observations instead, at ECMWF and elsewhere, "currently these do not outperform physics-based data assimilation systems" (as of late 2024).

This gives an indicative bound, in the manner of Amdahl's law. If learned models took over the ensemble, the single forecast and the reforecasts for nothing (60.3% of the listed 99.3%), what remains is $39.0/99.3 \approx 0.39$ of the listed bill, so the saving is about $1/0.39 \approx 2.5\times$. It is a rough number under stated assumptions, not a ceiling: training and GPU time are not charged (which lowers it), the omitted suites cut both ways, some assimilation suites may not be needed (which raises it), and the cited paper replaces the ensemble, not the single forecast. Read it as the order of magnitude of what is left to attack while assimilation stays physical.

**Where new computing could fit**

The assimilation bill is mostly forecast-model integration, forward and backward, so a cheaper way to step the physics would help there. A cheaper sampler would help the ensembles. Our own [look at one radar patch](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr) and our [earlier map of the regimes](https://www.kinocomputing.com/lab-2026-12-02-forecasting-regimes-stack) found no hardware edge so far. What this accounting adds is where an edge would have to land to matter: assimilation, the contested third. Learned assimilation is now being claimed: a March 2026 [preprint from Shanghai](https://arxiv.org/abs/2603.15358) reports a learned system that takes raw observations to analyses and 10-day forecasts in minutes, with analyses that beat the European physics analysis (HRES) in lower-atmosphere and surface variables and forecasts that beat it on 91% of its metrics, over one year (July 2023 to June 2024). Those are its authors' figures, on one year of data and not an operational test, and we have not checked them against the paper's tables.

**What this does not show**

This is one centre in 2020. Its configuration has moved on, and we have not re-costed the current one. Node-hours are not joules, and the learned models' training cost sits on the other side of the ledger: [a 2026 study of the energy of data-driven forecasts](https://www.kinocomputing.com/lab-2026-12-05-ai-forecast-energy-bill-moves-to-training) puts training far above the cost of one physics forecast, repaid over a year of use. A measurement of joules per suite on a current system, with the training charged, would replace our bound with a number.
