---
kind: paradigm
question: q-004
paradigm: spintronic-magnonic
pin: false
change_note: Added a Japanese result on making noisy spin-torque oscillators work as a reservoir, and a note on the magnonic time-crystal work; nothing from the two papers the entry already cites has been followed up since 2 December.
---

**Magnonic computing: spin waves get memory and neurons, in the lab**

Magnonic computing uses spin waves, ripples in a magnet's orientation whose quanta are called magnons, to carry and process signals without moving charge; spintronics more broadly uses electron spin for memory and logic.

**Where it stands.** Device parts are arriving; a computer is not. Groups at Münster and Heidelberg [proposed](https://doi.org/10.1038/s41563-026-02778-1) built-in non-volatile memory for a magnonic network and *suggest* a low-energy way to switch it. Kaiserslautern-Landau built an [all-magnonic neuron](https://pmc.ncbi.nlm.nih.gov/articles/PMC13787459/); its benchmark was a model, not hardware. Magnonic [reservoir work](https://doi.org/10.1063/5.0313414) is mostly numerical. The unpriced part of the "no Joule heating" story is converting signals to magnons and back; a [Zenodo dataset on transducer losses](https://doi.org/10.5281/zenodo.18630269) is where to start.

**Japan.** A Japanese team proposes [ensemble reservoir computing](https://doi.org/10.48550/arxiv.2601.21807): average many spatially multiplexed noisy oscillators so noise and fluctuations cancel. They prove this under stated conditions and report 99% accuracy on an error-detection test where a single oscillator reservoir with linear readout was at chance (abstract read; the 99% is a reported figure, on a task of their choosing). 

**Money.** A €202,000 European fellowship on magnonic auto-oscillators, a [UK grant](https://gtr.ukri.org/projects?ref=EP%2FX015661%2F1) on artificial spin ice, and an ERC grant: small, academic sums.

**What an outsider can use.** [MuMax3](https://mumax.github.io/) and [magnum.np](https://magnum.np.gitlab.io/magnum.np/) for micromagnetic simulation; open datasets on Zenodo.

**What the lab could test.** Whether ensemble averaging rescues a simulated noisy oscillator reservoir on a standard benchmark, and how many oscillators it takes.

Checked 15 December 2026.
