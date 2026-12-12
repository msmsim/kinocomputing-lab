---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Every forecast regime runs on the one beneath it | AI weather models borrow the physics they replace | Weather AI still eats physics: a dependency map | The learned forecaster is fed by the thing it beats
---

**No weather forecasting regime stands alone**

Ask which method forecasts tomorrow's weather and you get a list: a rule about red skies, a physics model on a supercomputer, a neural network that finishes ten days of global weather in under a minute. Ask what each one is fed by and the list turns into a chain. Every regime above the oldest is trained, calibrated or started from the output of one below it, and the newest learned systems are the first serious attempt to cut that chain at its most expensive link.

![A table of six forecasting regimes: weather lore, trained observer, physics, hybrid, augmented and learned, each with what feeds it and what it costs to run. The learned row is marked.](fig-borrowing.svg "What each regime is fed by, and what one run costs, as reported by the sources linked below. The marked row is the one the newest work tries to free from physics.")

**The chain, from the bottom**

- **Weather lore** compresses many remembered skies into a rule and throws the memories away. It costs nothing to run and is fed by generations of looking.
- **The single trained observer** is the same search for "a day like today", run on one person's memory of one patch of sky. We [told that story](https://www.kinocomputing.com/lab-2026-11-29-weather-analogue-returns) at length, and [measured how far a plain version of it gets](https://www.kinocomputing.com/lab-2026-12-05-search-alone-cannot-forecast-weather) on global weather: far behind a learned model.
- **Physics** (numerical weather prediction) steps the equations of fluid flow forward from a starting state. That state comes from data assimilation, which blends the day's observations into the model. Its cost is the supercomputer, and the [centre we examined](https://www.kinocomputing.com/lab-2026-12-10-where-a-weather-centres-compute-goes) spends about a third of its listed operational computing on assimilation, and only about 5% on the single forecast people picture.
- **Hybrid** systems such as [NeuralGCM](https://doi.org/10.1038/s41586-024-07744-y) keep a physics solver for the large-scale flow and learn the small-scale parts, such as cloud formation, from reanalysis (past weather re-run through a fixed physics model and observations). Their authors report competitive skill at far less computation than conventional models.
- **Augmented** forecasts correct or downscale a finished physics forecast. They consume a physics run by definition.
- **Learned** models such as [GraphCast](https://doi.org/10.1126/science.adi2336) are trained on the ERA5 reanalysis, itself produced by physics and assimilation, and run in under a minute, as their authors report.

The pattern: going up the chain, the cost to run falls and the dependence on the layer beneath does not. A learned model is cheap per forecast because the expensive work was done earlier, by physics, to make the data it learned from.

**Where the dependence shows**

At forecast time the dependence can be sharper than at training time. The European centre's learned ensemble model says in its own paper that it ["relies on the analysis states of ECMWF's physics-based NWP model for both training and forecasting"](https://arxiv.org/abs/2412.15832). Its forecasts start where physics' assimilation ends. So the most expensive third of the bill stays physical.

The newest work tries to cut that link. Aardvark Weather ([Nature, 2025](https://doi.org/10.1038/s41586-025-08897-0)) reports an end-to-end model that takes raw observations in and gives forecasts out. A March 2026 preprint from Shanghai reports the same ambition at global scale, and claims forecasts that beat the centre's physics forecast on 91% of its scorecard:

![[lab-2026-12-10-learned-weather-91-percent-claim]]

Even here, our reading of the paper found two ties left. Its forecast module is pre-trained on 37 years of ERA5, and part of its training observations are simulated by passing physics-model output through forward models. It is a preprint, one year of test data, at a coarser resolution than the physics model. It shows the chain can be loosened; it does not yet show it can be cut.

**What this means for new kinds of computing**

If the question is where a new computer could help, the chain gives a sharper answer than "learned models are cheap already". Hardware aimed at running a trained model attacks the smallest slice. The slices that are left, assimilation and the physics runs that produce training data, are the ones a hardware idea would have to reach. Our own earlier test of one such idea, a noisy chip for ensemble draws, found that most of its apparent edge was [extra spread an ordinary noise generator supplies](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr).

**What this does not show**

The table is a reading, not a measurement: "fed by" is our summary of each source, and the costs are the authors' own, in different units (minutes, node-hours), so nothing here ranks regimes by energy. We have not read every paper in full text; the hybrid and learned descriptions rest on abstracts and on lab notes that cite them. What would change our mind is a learned system that matches physics forecasts after training only on observations, with no reanalysis or physics-simulated data anywhere in the loop.
