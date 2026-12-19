---
kind: paradigm
question: q-004
paradigm: analog-in-memory
pin: false
change_note: Cut to the essentials (it was over the length limit). Added a China-limited search and a new open simulator; no new measured hardware since 7 December.
---

**Analog in-memory chips: diffusion models tolerate noise**

Analog in-memory computing does a neural network's multiply-and-add inside the memory array, as electrical current, instead of moving stored weights to a separate processor; its price is noise, and one kind of language model shrugs it off better than the usual kind.

**Where it stands.** A [study of diffusion language models](https://arxiv.org/abs/2611.32223) (which refine a whole masked sentence over several rounds) reports they degrade more gracefully than same-size autoregressive models under weight noise: on a 16-chip 28 nm flash cluster, hybrid measurements show 1.4 to 3 times larger tolerated noise. The authors' explanation is that a diffusion model can revise an early error. A [1-megabit memristor chip](https://pmc.ncbi.nlm.nih.gov/articles/PMC12217836/) reports 88.51 trillion 1-bit operations per second per watt, and an IBM-linked [3D-NAND prototype](https://arxiv.org/abs/2611.27479) 4.2 TOPS/W at about 3 to 4 effective bits; efficiencies are not comparable across chips. All figures are the authors' own, from abstracts.

**Outside the US.** A search limited to China, Hong Kong and Macao found a 2026 [ferroelectric-transistor design](https://doi.org/10.1109/tc.2026.3662915) that folds shift-and-add into the array to reach higher-precision multiplies (abstract only, not checked); the diffusion paper is itself from a China-based group.

**What an outsider can use.** [IBM AIHWKit](https://github.com/ibm/aihwkit), [Sandia CrossSim](https://github.com/sandialabs/cross-sim), [NeuroSim](https://github.com/neurosim/NeuroSim), and, new, the C++ [analog-cim-sim](https://github.com/rpelke/analog-cim-sim) crossbar simulator.

**What the lab could test.** Repeat the noise sweep in a simulator: does a model that revises beat one that commits word by word, at equal noise?

Checked 19 December 2026.
