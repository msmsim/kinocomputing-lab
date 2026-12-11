---
kind: notebook
change_note: The note said the split of a weather centre's computing had not been measured. It now has a measured split (a third assimilation, a third ensembles, 5% the single forecast) and a learned system that replaces assimilation, so the section on where new computing fits and what would change the picture are rewritten.
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
---

**Weather forecasting now runs seven regimes at once**

A forecast of tomorrow's rain can now come from a sailor's memory of red skies, from a supercomputer solving the equations of fluid flow, from a neural network that produces ten days of global weather in under a minute, or from a blend of these. None has replaced the others; each is fed by the one before. Sorting them by what they cost, what they need and where they win shows where a new kind of computer could actually help, and where it can't.

![Three bodies in a stream, joined by a trail of fading echoes; the largest, at upper right, is the last in the line.](plate-regimes-stack.svg "Each regime moves on from the one beneath it and keeps feeding on it.")

**The seven, bottom to top**

Two of them are older than any instrument. We [told that story at length](https://www.kinocomputing.com/lab-2026-11-29-weather-analogue-returns); in short:

- **Weather lore**: a rule distilled from many remembered skies, with the archive discarded. Free, local, unauditable.
- **The single trained observer**: one person's memory of thirty years of one patch of sky. The same search for "a day like today", run on a brain.

Then the five that the Met Office, in a [November 2025 post](https://www.metoffice.gov.uk/blog/2025/what-does-a-blend-of-ai-and-physics-mean-for-weather-and-climate-modelling) and a [May 2026 preprint](https://arxiv.org/abs/2605.20925), sorts by how machine learning and physics are combined:

- **Independent physics**: numerical weather prediction (NWP), which cuts the atmosphere into a grid and steps the equations forward. Trusted and explainable; its cost is computing. The Met Office notes that this model output also provides much of the data the learned models train on.
- **Hybrid, integrated**: learned parts inside a physics model, replacing a process such as cloud formation. [NeuralGCM](https://doi.org/10.1038/s41586-024-07744-y) keeps a differentiable solver for the large-scale flow and learns the small-scale parts. Its authors report forecasts competitive with the leading learned models at one to ten days and with the European ensemble at one to fifteen days, at orders of magnitude less computation than conventional models, though it does not extrapolate to substantially different climates.
- **Hybrid, composite**: physics and learned models run separately, one feeding the other, for example a local physics model driven at its edges by a global learned one.
- **Augmented**: learning applied after the forecast, to correct or downscale it. It changes nothing about how the model runs, which is why it is the easiest to adopt.
- **Independent learning**: models trained on past weather only. [GraphCast](https://doi.org/10.1126/science.adi2336) predicts hundreds of variables for ten days at 0.25° resolution globally in under a minute and, its authors report, significantly outperforms the most accurate operational deterministic systems. [Aardvark Weather](https://doi.org/10.1038/s41586-025-08897-0) goes further and replaces the whole pipeline, observations in, forecasts out, with no NWP at run time.

**Where each wins**

The learned regime wins on speed and on the standard scorecards. The physics regime keeps its claim on trust and explainability (the Met Office's words), and NeuralGCM's authors say their model does not extrapolate to substantially different climates, a limit a physics solver does not share in the same way. The Met Office argues for a blend over either end. The old regimes keep one advantage the new ones lack: someone can say why. A forecaster's reading of a map, and a rule of thumb, can be questioned.

**Where the bill actually goes**

The regimes differ in cost, but where in the forecasting chain the cost sits matters more than which regime is cheaper. At Europe's main weather centre, the single high-resolution forecast people picture is a small slice of its operational computing:

![[lab-2026-12-10-ecmwf-compute-split-claim]]

So a faster forecaster, which is what the learned regime offers, attacks the smaller slices: the ensembles and reforecasts, about 54% together on the centre's accounting. The largest single slice, assimilation (blending the day's observations into a starting state), stays physical for the learned ensembles, which start from the physics system's analyses. A [fuller account](https://www.kinocomputing.com/lab-2026-12-10-where-a-weather-centres-compute-goes) gives a rough bound: if learned models took over the ensembles, the single forecast and the reforecasts, the saving would be about 2.5 times, not a hundredfold, while assimilation stays as it is.

The newest challenge is to that remaining slice. One preprint reports a learned system that takes raw observations to analyses and forecasts, beating the centre's physics forecast on most of its scorecard:

![[lab-2026-12-10-learned-weather-91-percent-claim]]

Training data for that system end a month before its test year begins, so the headline is not an artefact of testing on training weather, as far as the paper says. It is still one preprint, one year, and a coarser model.

**Where new kinds of computing fit**

The old picture said a trained model is cheap to run, so an energy-saving chip for it saves little. The split sharpens that: the chip would have to land on assimilation (a cheaper way to step the physics forward and backward) or on ensembles (cheaper random draws). The second is the idea our own test examined, on one rainy radar patch. It found most of a simulated chip's edge was extra spread, not structure:

![[lab-2026-11-21-chip-native-spread-matched]]

That is a narrow result: simulation, one patch, three forecasts. It says an ordinary noise generator given the same spread nearly matches the chip on that score. It leaves open the structure the score cannot see. Our [earlier look at thermodynamic hardware](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr) came to a similar place for the physics regime: it doesn't shortcut it yet. The oldest regime, looking up days like today in a library of past weather, does not fill the gap either; our test of a plain version of it found it far behind a learned model:

![[lab-2026-12-05-plain-search-trails-graphcast-claim]]

**What would change this picture**

The split is node-hours from 2020, not joules from today, and it leaves training uncharged: a [2026 study](https://doi.org/10.1002/wea.70035) puts one year of use of learned forecasts at 21 to 1,273 times less energy than a physics model once training is counted (we read its abstract only). A split in joules of one current forecast cycle, with training charged, would say which regime's bill a new kind of computer should attack. A second independent test of the learned-assimilation result, on a different year, would say whether the third of the bill that stayed physical can move.
