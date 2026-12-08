---
kind: paradigm
question: q-004
paradigm: thermodynamic
pin: false
change_note: Citation trail on the digital Ising chip. The same four-chip, 28 nm machine is reported at 1.2 pJ per update (peak, including I/O) in an earlier paper and at 4.81 pJ per flip in a later one, so the digital bar is a range, and the entry now says which is which.
---

**Thermodynamic computing: a digital chip sets the energy bar**

Thermodynamic (or probabilistic) computing uses a chip's randomness as the engine: parts fluctuate, and the answer is read off the statistics they settle into, in the hope of cheap sampling and probabilistic maths.

**Where it stands.** The newest measured energy figure comes from a digital rival. A fabricated four-chip, 28 nm machine with 27,648 spins (an Ising machine is a chip that flips coupled spins to solve optimisation problems) is reported twice by the same group, with different energy figures: [1.2 picojoules per update](https://arxiv.org/abs/2609.07907) at a peak 30.24 billion updates a second, I/O power included (September 2026), and, in a [later paper](https://arxiv.org/abs/2611.23883) on a cost model for distributed Ising machines, 4.81 picojoules per flip at a sustained 28.1 billion a second. The gap is four-fold; the abstracts do not say whether it comes from peak versus sustained operation or from what is counted, and we have not read the full texts. That is the range any analogue or probabilistic chip must beat at equal quality. On the physical side, [four polymer-memristor p-bits](https://arxiv.org/abs/2611.14782) sampled 16-state Bayesian problems within the spread expected of ideal bits, and 15 of 18 runs ran in a row for about 50 hours: small, but a stability result. Extropic's Z1 (a stated 269,568 p-bits, under 1 W) and Normal Computing's CN101 energy advantages are still vendor projections; we found no independent end-to-end measurement. A [theory paper](https://doi.org/10.48550/arxiv.2601.04358) on energy-time-accuracy trade-offs in thermodynamic computing (abstract only) is the right yardstick to hold such claims against.

**What an outsider can use.** Extropic's open-source [THRML](https://github.com/extropic-ai/thrml) and [Torx](https://github.com/extropic-ai/torx), which run on an ordinary CPU or GPU.

**What the lab could test.** Joules per useful sample against a GPU at equal accuracy, with 1.2 to 4.81 pJ per update as the digital baseline, once the full texts say what each figure includes.

Checked 8 December 2026. In Europe, OpenAlex shows oscillator-network work from the Todri-Sanial group and theory from Rolandi and colleagues; we found no public UK grant on probabilistic hardware (the UKRI hits were software verification).
