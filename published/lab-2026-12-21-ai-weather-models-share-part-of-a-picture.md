---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Six AI weather models learn partly the same picture of the atmosphere | AI forecasters trained apart arrive at similar insides | What do AI weather models know in common? | Representational similarity of AI weather models
---

**AI weather models trained apart end up with partly shared insides**

Six AI weather models built by different teams, three of them variants of one design, all carry some of the same structure about the atmosphere in their hidden layers, and that similarity is learned, not built in. An 18 December 2026 preprint measured it, and the careful part is how: raw comparisons mostly pick up that every model knows the tropics are warm and winter is cold.

![A table of the models compared: three WeatherNext 1 Graph variants (the GraphCast family), AIFS-CRPS, Aurora and ArchesWeather, with where similarity was strongest.](fig-models.svg "Similarity is strongest among the three GraphCast variants; for the rest it depends on the measure.")

**What was done.** The authors compared the internal activations of six models, WeatherNext 1 Graph (GraphCast) in three variants, AIFS-CRPS, Aurora and ArchesWeather, using five similarity measures, among them CKA (a score of how alike two sets of activations are, up to a rotation) and orthogonal Procrustes (how well one set can be rotated onto the other). Because latitude and season dominate any weather data, they built a null calibration that keeps that large-scale structure, so the scores respond to the representation of weather systems themselves.

**What they report.** Every pair of models shows non-zero calibrated similarity, strongest and most consistent inside the GraphCast family; the ranking among the others depends on the measure and on the region. Untrained copies of the same models score low, so the similarity is acquired through training. Global similarity is steady through the year; regional similarity in the mid-latitudes varies with season. Within a model, GraphCast and AIFS-CRPS change smoothly with depth, while Aurora and ArchesWeather change more sharply at the boundaries between processing blocks.

**Why it bears on the regimes.** The "independent learning" regime is often described as one thing, models trained on past weather. This says they are partly one thing: they converge, in part, on a shared description of the atmosphere, which is a point in favour of a regime having a stable core rather than being a collection of quirks. It cuts the other way for a different hope, that an ensemble of different AI models gives independent errors: partly shared insides suggest partly shared mistakes, though the paper tests representations, not forecast errors, so that stays a guess.

**What it doesn't show.** Preprint, six models, one set of similarity measures, and the authors' own caution that the choice of measure and region changes the rankings. Similar representations need not mean similar behaviour, and the paper does not say what the shared part encodes beyond weather systems in general.

Source: Tempest et al., ["Representational Similarity Across AI Weather Models"](https://arxiv.org/abs/2612.30599v1). Where this sits among the regimes: [seven regimes at once](https://www.kinocomputing.com/lab-2026-12-02-forecasting-regimes-stack).
