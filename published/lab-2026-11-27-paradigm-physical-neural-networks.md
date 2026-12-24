---
kind: paradigm
question: q-004
paradigm: physical-neural-networks
pin: false
change_note: European lens and a citation trail added. New since 23 December - a Twente group on choosing which device variables to use, a Besançon argument for frugal optical AI, and a Japanese photonic in-sensor paper - all abstract only; no energy audit yet.
---

**Physical neural networks: training is the live problem**

Physical neural networks run a network's layers in physics (light in a chip, resistor arrays, mechanical lattices), so the hard part is training them when their internal state can't be read or differentiated.

**Where it stands.** A 2025 [Nature review](https://doi.org/10.1038/s41586-025-09384-2) surveys training methods. On a [microring chip](https://doi.org/10.1038/s41467-026-68470-9), sharpness-aware training reached 97% on digits against 80% for backpropagation when the chip's digital model was wrong.

**Read in full.** Dillavou and colleagues [trained a network of self-adjusting resistors](https://doi.org/10.1103/1gpd-w9sc): a modified step, "overclamping", reached 0% error on an eight-point, two-class task with no digital model; tiny task, energy saving a guess. Ermolaev and colleagues at FEMTO-ST (Besançon) [report a scaling law](https://arxiv.org/abs/2606.31588) predicting a physical network's error without training, correlation −0.99 (MNIST) and −0.97 (Fashion-MNIST); the Fashion-MNIST points are simulated.

**Europe, new since 23 December** (abstracts only). Wilfred van der Wiel's group at Twente [studies which device variables to feed a physical network](https://doi.org/10.48550/arxiv.2610.33522) (October). Daniel Brunner of Besançon argues for ["frugal" optical AI built as physical networks, not accelerators](https://hal.science/hal-05878632v1). Citations of the 2022 Nature paper on deep physical networks include a [Japanese photonic in-sensor paper](https://doi.org/10.48550/arxiv.2612.33095). No European grant found (UKRI errored). None audits full energy.

**What an outsider can use.** [PyTorch-ONN](https://github.com/JeremieMelo/pytorch-onn) and [AnalogVNN](https://github.com/Vivswan/AnalogVNN) simulate noisy optical and analog nets.

**What the lab could test.** Train a small network against a deliberately wrong digital twin, three ways.

Checked 23 December 2026 (full texts read).
