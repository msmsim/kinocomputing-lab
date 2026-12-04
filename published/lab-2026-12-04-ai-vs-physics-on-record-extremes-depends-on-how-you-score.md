---
kind: notebook
question: q-018
section: lab
pin: false
emphasis: weather-forecasting-regimes
---

**AI vs physics on record extremes depends on how you score**

Two sets of studies ask whether AI weather models can forecast weather that has never happened, and they disagree. Scored on a single best-guess forecast, the physics-based model beats the AI models on record-breaking heat, cold and wind. Scored on probabilistic forecasts, a newer study finds AI models beat the physics ensemble on record heat everywhere it looked. The disagreement is mostly about what is being compared, which makes it a good lens on how the regimes of forecasting differ.

**Deterministic, record by record.** A Swiss–German team ([Zhang, Fischer, Zscheischler and Engelke, 2025](https://arxiv.org/abs/2508.15724)) compared the European Centre's physics model, HRES, with GraphCast, Pangu-Weather and Fuxi, three well-known models trained on past weather. For record-breaking heat, cold and wind the AI models' errors were larger than HRES's at nearly every lead time. They underestimated how often records occur and how large they are: too cool on hot records, too warm on cold ones, worse the further a day beat the old record.

**A controlled version of the worry.** A team led by Pedram Hassanzadeh ([Sun et al., 2024](https://arxiv.org/abs/2410.14932)) trained copies of the AI model FourCastNet on 1979–2015 data with the strongest tropical cyclones (Category 3–5) removed, then asked each to forecast the Category 5 storms of 2018–2023. All copies were about equally good at global weather, but the one that never saw a strong storm could not forecast a Category 5 one. A copy missing strong storms in only one ocean basin showed some skill there, which suggests it borrowed from other basins.

**The counter-claim.** [Wessel, Spuler, Ferro, Kretschmer and Sippel (2026)](https://arxiv.org/abs/2610.20519) evaluate probabilistic AI models, which produce many forecasts at once, against the European Centre's ensemble of physics runs, raw and statistically corrected. On heat extremes over land, including records, they report the AI models ahead in all regions and at all lead times tested, better calibrated in the tail, missing fewer records, and confirmed against station observations. Their argument is that many reported AI weaknesses come from unsuitable verification: comparing deterministic forecasts that target different quantities, when extremes call for probabilistic scoring. We read the abstracts of all three papers, not the full texts.

**What reconciles them, and what doesn't.** The studies test different models, different forecasts (one best guess against a spread of possibilities) and, for the first two, different things: records in general against strong storms. The cyclone result is not touched by the scoring argument, since it removes the storms from training altogether. So the safest reading is narrow: trained models can forecast records in some settings, and cannot forecast what lies entirely outside their training, a claim only the cyclone study tests, for one model and one hazard.

**Why it matters for the picture.** If the answer turns on the verification method, then the regimes differ less in raw skill than in what they are asked to do. Probabilistic AI models need many samples, which is where sampling hardware could help; a physics model remains the reference for what the trained ones have never seen.
