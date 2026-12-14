---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Hurricane forecasts show where AI beats physics and where not | Learned weather models find the storm but misjudge its strength | The cure for AI's weak hurricanes was better teaching data | Tropical cyclones split the forecasting regimes by task
---

**AI weather models find the storm but misjudge its strength**

Tropical cyclones are the sharpest test of how weather forecasting's regimes differ, because one storm poses several separate questions, and the answers do not line up. Trained models (neural networks fitted to decades of past weather) now steer a storm's path better than the physics-based ensemble, yet several independent studies find them underestimating how strong the storm gets. The newest work suggests the fix was not more physics but a better teacher.

![A table of six storm questions with who is ahead: learned models on where a storm goes and on its track score, physics on how strong it gets and on storms unseen in training, neither on rapid strengthening, and a learned model trained with a storm database on strength.](fig-who-wins-storms.svg "Who is ahead on each question, in the studies linked below. The marked row is the one that changed in 2026.")

**Path: learned models are ahead.** A study of four leading trained models ([Sahu, Sandeep and Kodamana, 2025](https://doi.org/10.1029/2025jh000594)) found average track errors under 200 km at four days. A 2026 benchmark on 178 storms ([Chalumeau and colleagues](https://arxiv.org/abs/2610.22077)) found trained probabilistic models forecasting tracks better than the European Centre's physics ensemble, one of them with the better track score on 90% of 2025's storms.

**Strength: physics is ahead, and the reason is the teacher.** Both studies find the trained models underestimate intensity. Sahu and colleagues link the low bias to "similar bias in their training data", the reanalysis (past weather re-run through a physics model) that every one of these models learns from. They add a second cause, the "double penalization" effect, a known pull towards smoothed forecasts when models are trained to minimise squared error (our gloss; the abstract does not say more). Rapid intensification, a storm's sudden strengthening, defeats all the models, the physics ensemble included.

**The test no score can fix.** In a controlled experiment, a team led by Pedram Hassanzadeh ([Sun and colleagues, 2025](https://doi.org/10.1073/pnas.2420914122)) trained copies of one model with the strongest storms removed; the copy could not forecast a Category 5 storm it had never seen, which a physics solver can attempt in principle. This is the regimes' deepest difference: physics extrapolates from equations, learning only from examples.

**The change in 2026.** Google DeepMind's [WeatherNext Cyclones](https://doi.org/10.1038/s41586-026-10953-2) (Nature, August 2026) is trained on global analyses plus a database of historical cyclones, and its authors report a lead-time advantage of a day or more over leading operational models for track, intensity and wind radius, on 2023 to 2025 storms, using inputs far coarser than regional models use. They say the coarse data "contain more intensity signal than has been previously recognized". If that holds, the weakness was in what the models were taught, not in the resolution. It also fits the picture of regimes feeding each other: the learned model improved by taking in a different kind of data, observed storms, rather than by borrowing more from the physics beneath it. Its ensembles of up to 1,000 members, against 50 for the conventional kind, are better at catching rare events, which makes the cost of drawing many forecasts a live question for the sampling hardware this lab tracks.

**What this does not show.** We read abstracts, not full texts; the Nature paper was closed to our fetcher. The Nature result is a developer's own evaluation of its own system, over three seasons, and the studies test different models and different storms, so the table is a reading, not a ranking. Whether a storm-database fix survives a storm outside the record, the Sun experiment's question, is untested here; a repeat of that experiment with the storm database in play would settle it.
