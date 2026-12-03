---
kind: notebook
question: q-003
section: lab
pin: false
---

**Mushroom-chip reservoir computing: a task score near plain guessing**

A new paper grows computing chips from mushroom mycelium soaked in a conductive polymer, and says one growth cycle at a farm could yield more than three million of them. On the standard test it reports, the chips' error is about the same as always predicting the average: a normalised error of 0.98 to 1.07, where 1.0 is that guess. The claim worth knowing is about cost and manufacturing, not accuracy.

**What was built.** The authors (Scientific Reports, 2026) infuse aerial mycelium, grown by Ecovative, with PEDOT:PSS, a conductive plastic, and shape the network's growth to set its resistance, capacitance and decay rate. They treat the chip as a *physical reservoir*: a fixed, messy physical system whose response to a signal is read out by a simple trained layer, so only the readout is learned. The chips show nonlinear voltage responses, memory of recent inputs and repeatable behaviour across independently grown substrates, and need roughly 16 to 18 V to switch on their nonlinear regime, far above the sub-1 V of ordinary AI chips.

**What the test shows.** The benchmark is NARMA-10, a synthetic task that needs the system to remember about ten steps back and combine them nonlinearly. Across three independent test runs the paper reports a normalised root-mean-square error of 1.01 to 1.07; ten repeats on one device gave a mean of 0.984 (95% interval 0.943 to 1.032), with R² near 0.03. The authors read this as the reservoir state carrying short-term history, while saying plainly that accuracy sits near the mean-predictor baseline. We agree with both halves: there is a signal, and it is small. In our own simulated reservoir work, [a plain linear model with delayed inputs beat a reservoir chip on this same task](https://www.kinocomputing.com/lab-2026-11-27-narma-10-linear-model-beats-chip), so a score this close to the baseline would not separate the chip from a trivial method.

**What it does and doesn't show.** The "3 million chips per cycle" is the authors' geometric estimate (about $10^6$ chip-scale units per 7 to 14 day cycle on a standard mushroom bed, assuming perfect tiling and uniform growth), not a measured yield. No energy per task is reported. It is a proof that a biodegradable, farm-grown substrate can behave as a reservoir, not that it computes usefully yet.

**What would change our view.** A per-joule comparison against a same-size digital baseline on a task where the baseline is not trivial; the lab's open question on this applies to every physical reservoir.

Source: [Morphologically tunable mycelium chips for physical reservoir computing](https://nature.com/articles/s41598-026-55550-5).
