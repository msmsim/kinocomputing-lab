---
kind: paradigm
question: q-004
paradigm: analog-in-memory
pin: false
change_note: Added a regional search (outside the US and Europe) and a look at open code and data; no change to the measured results.
---

**Analog in-memory chips: diffusion models tolerate noise**

Analog in-memory computing does a neural network's multiply-and-add inside the memory array, as electrical current, instead of moving stored weights to a separate processor; its price is noise, and a new paper finds one kind of language model shrugs it off better than the usual kind.

**Where it stands.** A [study of diffusion language models](https://arxiv.org/abs/2611.32223) (which refine a whole masked sentence over several rounds, rather than committing one word at a time) reports they degrade more gracefully than same-size autoregressive models when weights are perturbed. The authors' explanation: an autoregressive model commits each word as it is written, so an early error cascades, while a diffusion model can revise. On a 16-chip 28-nanometre flash-memory analog cluster, their hybrid on-board measurements show diffusion models tolerating 1.4 to 3 times larger weight noise; more refinement steps shrink the gap further, at a cost in latency. Chips themselves: a [1-megabit memristor chip](https://pmc.ncbi.nlm.nih.gov/articles/PMC12217836/) reports 88.51 trillion 1-bit operations per second per watt; an IBM-linked [3D-NAND flash prototype](https://arxiv.org/abs/2611.27479) reports 4.2 TOPS/W at about 3 to 4 effective bits; IBM's [phase-change system](https://www.nature.com/articles/s41586-023-06337-5) remains the system-scale reference. Headline efficiencies still aren't comparable across chips. All figures are the authors' own, from abstracts.

**What an outsider can use.** Free simulators: [IBM AIHWKit](https://github.com/ibm/aihwkit), [Sandia CrossSim](https://github.com/sandialabs/cross-sim), [NeuroSim](https://github.com/neurosim/NeuroSim), and the newer [loopus²](https://github.com/polimi-nedl/loopuss), which can run circuit-level (SPICE) simulations.

**What the lab could test.** Repeat the noise sweep in a simulator on a small model: does a model that revises its output beat one that commits word by word, at equal noise?

**Outside the US.** A search limited to institutions in Canada, Turkey, Israel, Brazil and other non-US, non-European countries turned up an [all-in-one analog chip platform](https://doi.org/10.1002/adfm.202504688) combining on-chip training and long-term inference on metal-oxide/HfOx memory devices (a 2025 paper with 24 citations), and a Turkish researcher's [code and data](https://doi.org/10.5281/zenodo.24602232) on predicting when hardware-aware training of noisy analog networks collapses to a trivial solution. We read titles and abstracts only; we have not checked either result.

Checked 7 December 2026; new since 25 November: the diffusion-noise result.
