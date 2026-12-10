# Where ECMWF's operational compute goes (read in full text, 2026-12-10)

Primary source: ECMWF Research Report No. 857, "The ECMWF Scalability Programme: Progress and Plans" (Feb 2020),
Table 1 (pp. 12-13), https://www.ecmwf.int/sites/default/files/elibrary/2020/19380-ecmwf-scalability-programme-progress-and-plans.pdf
Table 1 gives, for IFS cycle 46r1, each suite's nodes, wall-clock and "relative cost of operational allocation".
Text beside it: omitted from the table are the 06/18 UTC boundary-condition runs, observation processing, EDA error
calculation, wave runs, singular vectors and post-processing ("substantial additional use"); production runs are
"nearly 20% of the total node-hours available from a single cluster"; COMPO (CAMS) and OCEAN carry no figure; SEAS 0%.

Suite percentages as printed: 4DV ED 4.9; SEKF ED 0.2; HRES 4.9; HRES PGEN 4.3; 4DV LWDA 5.2; SEKF LWDA 0.4;
HRES LWDA 1.2; EDA 18; EDA FC 3; EDA JB 1.1; ENS leg-A 29.3; ENS leg-B 1.4; ENS PGEN 1.9; REF 23.5; SEAS 7/13 0.

Grouped by the lab (drafts/fig/costsplit.py recomputes):
- Data assimilation = 4DV ED + SEKF ED + 4DV LWDA + SEKF LWDA + EDA + EDA FC + EDA JB = 32.8
- Ensemble forecasts = ENS leg-A + leg-B = 30.7
- Reforecasts = REF = 23.5
- Product generation = HRES PGEN + ENS PGEN = 6.2
- One 10-day forecast = HRES + HRES LWDA = 6.1
- Sum of listed suites = 99.3

Cross-checks:
- Trémolet (ECMWF, 14 Apr 2014 slides): "The overall cost of 4D-Var is approximately the same as one 10-day HRES
  forecast"; the forecast model is 80% of data-assimilation runtime. 2020 table: 4DV ED 4.9 vs HRES 4.9.
- Simmons (ECMWF, 2006 slide "Breakdown of core operational computer usage"): 24h data assimilation 20/20/22% (1979/1994/2006);
  10-day deterministic forecast 80/40/17%; ensemble forecasts -/40/61%. The same slide says assimilation is ~40% of core usage overall
  counting research use. https://www.ecmwf.int/sites/default/files/elibrary/2006/14416-development-ecmwf-forecasting-system.pdf
- Lang et al., AIFS-CRPS (arXiv:2412.15832): one 15-day member in about one minute (O96) or four minutes (N320) on one A100;
  trained ~4 days on 64 H100 (O96), ~7 days on 128 H100 (N320); "relies on the analysis states of ECMWF's physics-based NWP model for
  both training and forecasting"; members start from the operational IFS ensemble's initial conditions.

Bound (lab's arithmetic, not the sources'): if learned models took over the ensemble, deterministic and reforecast work
(30.7 + 6.1 + 23.5 = 60.3) at zero cost, what remains is 99.3 - 60.3 = 39.0, i.e. 39.0/99.3 = 0.393 of today's bill, a speed-up of at most 1/0.393 = 2.5x.
Caveats: node-hours, not energy; 2020 configuration; omitted suites; training and GPU inference not charged.

Review (independent reviewer, 2026-12-10): weakened, then fixed in the note. Table values and grouping confirmed (node-time reproduces the
percentages: 352x60x2 vs 1428x54x2 gives 4.9 vs ~17.9). Changes: shares are of the *listed production suites* (~20% of one cluster's
node-hours), not the whole supercomputer; the 6.1% "forecast" bar is 4.9% (10-day) + 1.2% (60-hour); the 2.5x figure is indicative, not a
ceiling (omitted suites cut both ways; AIFS-CRPS is an ensemble model; its comparison is against the 9 km ensemble and uses analyses
as verification; trains on ERA5, fine-tunes on operational analyses; initial conditions are EDA plus singular-vector perturbations).
Unchecked: which Table 1 rows are starred 365-day estimates (not visible in the text extraction).
