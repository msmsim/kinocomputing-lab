---
kind: paradigm
question: q-004
paradigm: spintronic-magnonic
pin: false
change_note: Added a measured seven-neuron magnonic circuit from Huazhong University of Science and Technology with Vienna and Kaiserslautern-Landau (June preprint) and a Vienna majority-gate dataset; the other results have no follow-up since 15 December.
title_drafts: Magnonic computing: a seven-neuron circuit classifies letters | Spin-wave neurons cascade without amplifiers, at small scale | Magnonic neurons now chain, in a lab | Magnonic computing: spin waves get memory and neurons, in the lab
---

**Magnonic computing: seven spin-wave neurons chain and classify, in a lab**

Magnonic computing uses spin waves, ripples in a magnet's orientation whose quanta are called magnons, to carry and process signals without moving charge; spintronics more broadly uses electron spin for memory and logic.

**Where it stands.** Parts are arriving; a computer is not. A [seven-neuron circuit](https://doi.org/10.48550/arxiv.2606.11703) in nanoscale yttrium iron garnet, led from Huazhong University of Science and Technology with Vienna and Kaiserslautern-Landau, sums spin-wave inputs and fires above a pump-set threshold; output strength is nearly independent of input strength, so one neuron drives the next without an amplifier. It shows tunable thresholds, two cascaded stages and classification of binary letter patterns ("HUST"): a small task of the authors' choosing, with no energy figure counting electrical-to-magnon conversion (abstract read; preprint). It builds on an [all-magnonic neuron with tunable memory](https://doi.org/10.1126/sciadv.aeg1429), and Münster and Heidelberg [proposed](https://doi.org/10.1038/s41563-026-02778-1) non-volatile memory for magnonic networks. A Japanese [ensemble reservoir](https://doi.org/10.48550/arxiv.2601.21807) averages noisy oscillators (reported 99% on a task they chose). The unpriced part of the "no Joule heating" story is signal conversion; a [Zenodo dataset on transducer losses](https://doi.org/10.5281/zenodo.18630269) is the place to start.

**What an outsider can use.** [MuMax3](https://mumax.github.io/), [magnum.np](https://pypi.org/project/magnumnp/) and [Ubermag](https://ubermag.github.io/) for simulation; a [Zenodo dataset](https://doi.org/10.5281/zenodo.25094636) of measured data behind a Vienna spin-wave majority gate.

**What the lab could test.** Whether a simulated thresholded neuron keeps its self-normalised output when the pump drifts by ±25%.

Checked 29 December 2026.
