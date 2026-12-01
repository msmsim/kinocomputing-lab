---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
change_note: Added a picture; the text is unchanged.
---

**Cloud seeding puts a weather forecast on the payroll**

A start-up named Recast Systems says it flew 2,610 flares over 195 flights and 437.5 flight hours across six programme areas in Texas, New Mexico and Puerto Rico, steering each flight with its own forecast model. That makes it an unusual customer for numerical weather prediction (NWP, forecasting by solving the physics of the atmosphere on a computer): one that does not just read the forecast but acts on it, and so needs the forecast to be right about individual clouds, not regions.

![A cloud in a stream of air, with a flare path aimed at it.](plate-flare-in-the-flow.svg "A forecast model picks one cloud out of the flow, and the seeding flare is steered to that cloud.")

By its [technology page](https://recastsystems.com/technology), the company's forecasting model, WOOF, "runs the sky forward to find the clouds that will rain if we seed them, and when", and passes its picks to a flight-planning tool where meteorologists fly each mission. The page says "entire physics engines have been ported over to GPUs to run simulations magnitudes faster than traditional platforms". The company also breeds bacteria whose proteins nucleate ice at warmer temperatures than silver iodide, and builds a laser particle counter to size aerosols. Every measurement is fed back to its models.

What this shows is a loop: model picks a cloud, aircraft seeds it, sensors measure it, model improves. What it does not show is that seeding works. The page reports effort (flares, flights, hours), not extra rain, and whether seeding adds measurable precipitation is long debated in the field. We have not seen the company's evaluation, so the claim "the model finds clouds that will rain if seeded" is the company's, untested by us.

Why it matters for the regimes of forecasting: a model used to choose a single cloud lives or dies on small scales, which is where physics solvers at the resolution of a few kilometres, and learned models that match small patches of air, are weakest. A forecast that triggers an action also creates its own test, since a seeded cloud can be compared with its unseeded twins. That is a cheap kind of ground truth the usual forecasting scoreboards don't have, and it is worth asking the company or its customers for it.
