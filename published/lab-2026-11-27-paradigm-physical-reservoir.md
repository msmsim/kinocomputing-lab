---
kind: paradigm
question: q-004
paradigm: physical-reservoir
pin: false
change_note: Cut from 2,400 to about 1,700 characters; checked 21 December, no new measured result since 9 December; added Indian work and a free benchmark package.
---

**Physical reservoir computing: tiny energy figures, thin comparisons**

Physical reservoir computing lets a material's own dynamics (vibrating membranes, ion-filled channels, transistors) turn a signal into a rich internal state, and trains only a simple linear readout on top.

**Where it stands.** The energy claims keep getting smaller and the comparisons stay thin. Two coupled [micromechanical drums](https://arxiv.org/abs/2601.02617) score 0.6 to 0.8 on the NARMA-10 task (a standard memory-and-nonlinearity test), where 1.0 is the error of always guessing the average. They quote 12.5 femtojoules per input, but that counts the electrical drive alone; mechanical dissipation over each 40-millisecond input is 8.3 picojoules, about 660 times more. A Huazhong group's [single diffusive memristor](https://doi.org/10.1002/adfm.79802) reached 93.0% on handwritten digits at 1.35 picojoules per reservoir operation, which the authors call three orders of magnitude below digital reservoirs; we have not checked that. A [2026 review](https://doi.org/10.1002/advs.75476) says low-power claims rarely count sensing, conversion and readout; none of these counts them. Nothing new has cited the drum paper since 9 December. From India, a study uses [reservoir computing to predict crises](https://doi.org/10.1103/8b7z-fnjd) in dynamical systems,.

**What an outsider can use.** [RCbench](https://github.com/nanotechdave/RCbench) (NARMA, memory capacity), [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) for mechanical reservoirs.

**What the lab could test.** Run a digital echo-state network, a delay reservoir and random features through one pipeline, to see how much of a physical advantage survives.

Checked 21 December 2026.
