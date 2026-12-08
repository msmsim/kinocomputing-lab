---
kind: paradigm
question: q-004
paradigm: thermodynamic
pin: false
change_note: Added two new measured results (a 28 nm digital Ising chip at 4.81 pJ per spin update; four polymer p-bits run for about 50 hours), a note on a theory paper on energy-time-accuracy trade-offs, and an open simulator route. Energy claims for Extropic and Normal Computing remain unmeasured projections.
---

**Thermodynamic computing: a digital chip sets the energy bar**

Thermodynamic (or probabilistic) computing uses a chip's randomness as the engine: parts fluctuate, and the answer is read off the statistics they settle into, in the hope of cheap sampling and probabilistic maths.

**Where it stands.** The newest measured energy figure comes from a digital rival. A fabricated [four-chip, 28 nm Ising machine](https://arxiv.org/abs/2611.23883) (an Ising machine is a chip that flips coupled spins to solve optimisation problems) is reported at 28.1 billion spin flips a second and 4.81 picojoules per spin update, across 27,648 spins; its MaxCut answers reached 97.11% of the best known energy (as relayed to us by a research scan; we read the abstract only). That is the number any analogue or probabilistic chip must beat at equal quality. On the physical side, [four polymer-memristor p-bits](https://arxiv.org/abs/2611.14782) sampled 16-state Bayesian problems within the spread expected of ideal bits, and 15 of 18 runs ran in a row for about 50 hours: small, but a stability result. Extropic's Z1 (a stated 269,568 p-bits, under 1 W) and Normal Computing's CN101 energy advantages are still vendor projections; we found no independent end-to-end measurement. A [theory paper](https://doi.org/10.48550/arxiv.2601.04358) on energy-time-accuracy trade-offs in thermodynamic computing (abstract only) is the right yardstick to hold such claims against.

**What an outsider can use.** Extropic's open-source [THRML](https://github.com/extropic-ai/thrml) and [Torx](https://github.com/extropic-ai/torx), which run on an ordinary CPU or GPU.

**What the lab could test.** Joules per useful sample against a GPU at equal accuracy, now with 4.81 pJ per update as the digital baseline.

Checked 8 December 2026. In Europe, OpenAlex shows oscillator-network work from the Todri-Sanial group and theory from Rolandi and colleagues; we found no public UK grant on probabilistic hardware (the UKRI hits were software verification).
