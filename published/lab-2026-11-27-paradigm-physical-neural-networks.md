---
kind: paradigm
question: q-004
paradigm: physical-neural-networks
pin: false
change_note: Read the two December papers in full. The resistor-network result is a tiny task with an unmeasured energy claim; the scaling law's Fashion-MNIST fit is simulation only. Earlier, cut to the essentials. Added a December result that trains an analog resistor network despite its own imperfections, a European scaling law that predicts accuracy without training, and local-learning methods from Switzerland. Still no complete energy audit.
---

**Physical neural networks: training is the live problem**

Physical neural networks run a network's layers in physics (light in a chip, resistor arrays, mechanical lattices), so the hard part is training them when their internal state can't be read or differentiated.

**Where it stands.** A 2025 [Nature review](https://doi.org/10.1038/s41586-025-09384-2) surveys training methods. On a [microring-resonator chip](https://doi.org/10.1038/s41467-026-68470-9), sharpness-aware training reached 97% on handwritten digits against 80% for backpropagation when the chip's digital model was wrong; a 2 °C swing dropped backpropagation to 17%.

**New since 9 December** (both papers read in full). Dillavou, Guzman, Liu and Durian [trained a network of self-adjusting resistors](https://doi.org/10.1103/1gpd-w9sc). Real imperfections made it cycle and forget earlier tasks; a modified training step, "overclamping", with no digital model reached 0% error on an eight-point, two-class task where standard training degraded as points moved closer. The task is tiny and the energy saving is the authors' guess, not a measurement. From Europe, Ermolaev and colleagues at FEMTO-ST (Besançon) [report a scaling law](https://arxiv.org/abs/2606.31588): a separability measure predicts a physical network's error without training it, with correlation −0.99 (MNIST) and −0.97 (Fashion-MNIST) across optical fibre, laser and simulated oscillator networks; the Fashion-MNIST points are simulations only. None gives a full energy audit.

**What an outsider can use.** [PyTorch-ONN](https://github.com/JeremieMelo/pytorch-onn), [Neurophox](https://github.com/solgaardlab/neurophox/) and [AnalogVNN](https://github.com/Vivswan/AnalogVNN) simulate noisy optical and analog nets.

**What the lab could test.** Train a small network against a deliberately wrong digital twin: ordinary, noise-injected and sharpness-aware training.

Checked 23 December 2026 (full texts read).
