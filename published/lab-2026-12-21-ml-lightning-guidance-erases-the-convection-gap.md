---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: A learned correction makes a cheap forecast as good as a costly one | Machine learning narrows the gap between coarse and fine weather models | Postprocessing changes which weather model is worth paying for | Thunderstorm forecasts: learning closes most of the resolution gap
---

**After 18 hours, a learned correction makes a cheap storm forecast as good as a costly one**

A fine-grained weather model costs roughly a hundred times more to run than a coarse one, and for thunderstorms it used to be clearly better. A German-led preprint from 18 December 2026 finds that putting a small neural network on the coarse model's output erases that advantage after the first 18 hours of a 48-hour forecast. This is the "augmented" regime of weather forecasting, learning applied after the physics, doing the work of more physics.

![A table comparing two ensembles: coarse, 13 km, 40 members, cost 1x; fine, 2 km, 20 members, cost about 140x.](fig-ensemble-cost.svg "The fine ensemble has fewer members but each is far costlier; the cost column is our estimate, not the paper's.")

**What was compared.** The authors, working with the German Meteorological Service's models, forecast hourly lightning over Central Europe for summer 2025, scored against a ground-based lightning detection network. One model, ICON-D2-EPS, resolves convection explicitly on a 2 km grid with 20 ensemble members (an ensemble is a set of slightly different runs of the same forecast). The other, ICON-EU-EPS, is coarser, 13 km with 40 members, and has to approximate storms with rules of thumb. Each ensemble's output was turned into a lightning probability two ways: a hand-built index based on the physics (the Lightning Potential Index) and a neural network that reads vertical profiles of temperature and humidity.

**What they found, from the abstract.** With the index, the fine ensemble is more skilful at nearly every forecast hour. With the neural network, its edge is limited to the first 18 hours, after which both are equally skilful. The coarse model's gain is the larger one: a network trained for it clearly beats the index applied to it, and from forecast hour 3 on it is competitive with the index applied to the fine ensemble. The paper reports that the network keeps its skill when its member-wise output is averaged over the ensemble, and that a saliency analysis (which inputs the network leaned on) shows physically plausible patterns.

**What it costs.** The paper does not report computing costs, so this is our rough arithmetic. Refining a grid from 13 km to 2 km multiplies the number of grid columns by $(13/2)^2 \approx 42$ and, because a finer grid needs a shorter time step, the number of steps by about $13/2 = 6.5$ more. Together, per unit of area, one member costs about $6.5^3 \approx 275$ times as much. Halving the member count brings that to roughly 140 times for the ensemble. That ignores vertical levels, domain size and the fact that the two models run over different areas, so read it as "about two orders of magnitude", not a measurement.

**Why it matters for the picture of regimes.** The usual argument for learned models is that they replace the physics. This result is the humbler version: learning bought back much of what two orders of magnitude of computing bought, for one variable, using only the coarse model's own output. The other half of the finding is as important: for the first 18 hours, where the forecast is still anchored by initial conditions, the physics resolution still wins. That is where explicit storms matter, and where a learned correction has least to add.

**What it doesn't show.** One summer, one region, one variable (lightning within 15 km and one hour), and one pair of models from one centre. The abstract reports no numbers for the skill scores, so we can't say how large "equally skilful" is. It does not test whether the network would hold in another season, or in a year unlike its training reanalysis. It also says nothing about what the learned step costs to train, which the coarse ensemble must pay once.

**Where new computing could fit.** The correction network is small and runs once per forecast: not a target for new hardware. The 2 km ensemble is: a ~140-fold cost, in members drawn with random perturbations, is the kind of workload the lab's [earlier look at thermodynamic hardware](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr) asked about. This result raises the bar such a chip must clear: it competes with a coarse ensemble plus a small network, not with a coarse ensemble alone.

Source: Yousefnia et al., ["Machine-learning-based thunderstorm guidance from NWP: Quantification of the benefit of convection-permitting simulations"](https://arxiv.org/abs/2612.31047v1) (preprint, not peer reviewed). The wider picture is in [seven regimes at once](https://www.kinocomputing.com/lab-2026-12-02-forecasting-regimes-stack).
