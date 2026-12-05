---
kind: notebook
change_note: Added a published estimate of the energy of learned versus physics forecasts (from an abstract) where the note said no figure was found.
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

**Where new kinds of computing fit**

Look at where the money goes. A trained GraphCast is cheap to run: under a minute per ten-day forecast. So an energy-saving chip for the learned regime's inference saves little, because the expense sits elsewhere: in the physics runs that make the training data, in training itself, and in assimilating the day's observations. We have not measured those shares, but a [2026 study](https://doi.org/10.1002/wea.70035) of the energy of data-driven forecasts puts one year of use at 21 to 1,273 times less energy than a physics-based model once training is counted, and that is the nearest published number to the missing one. Our own earlier [look at thermodynamic hardware](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr) came to a similar place for the physics regime: it doesn't shortcut it yet.

The one place where the hardware's nature seems to match the job is ensembles, which need many random draws. Our test of that idea, on one rainy radar patch, found that most of a simulated chip's edge was extra spread, not structure:

![[lab-2026-11-21-chip-native-spread-matched]]

That is a narrow result: simulation, one patch, three forecasts. It says an ordinary noise generator given the same spread nearly matches the chip on that score, which is the opposite of a case for new hardware in that regime. It leaves open the structure the score cannot see.

**What would change this picture**

A measured split of the cost of one operational forecast cycle into data assimilation, physics runs, training and inference would tell us which regime's bill a new kind of computer should attack; we have only found the total (21 to 1,273 times less energy for the learned models, [on one study's abstract](https://doi.org/10.1002/wea.70035)), not the split. A plain nearest-neighbour forecaster scored against GraphCast, the test we have queued, would show how much of the learned regime is search through a library of past weather. Until one of those is done, "new computing for weather" is a guess about where the cost lies.
