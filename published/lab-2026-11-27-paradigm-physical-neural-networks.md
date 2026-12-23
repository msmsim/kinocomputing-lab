---
kind: paradigm
question: q-004
paradigm: physical-neural-networks
pin: false
change_note: Cut to the essentials. Added a December result that trains an analog resistor network despite its own imperfections, a European scaling law that predicts accuracy without training, and local-learning methods from Switzerland. Still no complete energy audit.
---

**Physical neural networks: training is the live problem**

Physical neural networks run a network's layers in physics (light in a chip, resistor arrays, mechanical lattices), so the hard part is training them when their internal state can't be read or differentiated.

**Where it stands.** A 2025 [Nature review](https://doi.org/10.1038/s41586-025-09384-2) frames the training methods. On a [microring-resonator chip](https://doi.org/10.1038/s41467-026-68470-9), sharpness-aware training reached 97% on handwritten digits against 80% for backpropagation when the chip's digital model was wrong; a 2 °C swing dropped backpropagation to 17%.

**New since 9 December.** Dillavou, Liu, Durian and colleagues [trained a network of self-adjusting resistors](https://doi.org/10.1103/1gpd-w9sc) (published 17 December) by accepting its imperfections rather than modelling them away with a digital twin (abstract read). From Europe: a [scaling law](https://doi.org/10.48550/arxiv.2606.31588) that uses a statistical separability measure to predict a physical network's classification error without training it (June preprint, abstract read), and [FFzero](https://doi.org/10.48550/arxiv.2603.24790), forward-only training without backpropagation (March preprint). Chinese groups proposed a [local information-bottleneck method](https://doi.org/10.48550/arxiv.2602.09569) for deep physical networks. None reports a full energy audit of lasers, converters and control.

**What an outsider can use.** [PyTorch-ONN](https://github.com/JeremieMelo/pytorch-onn), [Neurophox](https://github.com/solgaardlab/neurophox/) and [AnalogVNN](https://github.com/Vivswan/AnalogVNN) simulate optical and analog nets with noise.

**What the lab could test.** Train a small network against a deliberately wrong digital twin; compare ordinary training, noise injection and sharpness-aware training.

Checked 23 December 2026.
