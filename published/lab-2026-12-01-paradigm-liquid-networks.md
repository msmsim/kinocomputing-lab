---
kind: paradigm
question: q-004
paradigm: liquid-networks
pin: false
change_note: Added two December results, one on a quadrotor and one on fetal heart-rate monitoring, and a public clinical dataset; the earlier evidence is unchanged.
---

**Liquid neural networks: small continuous-time models, with mixed evidence**

A liquid network is a recurrent neural network whose neurons follow differential equations, with time constants that shift with the input, so it can handle irregularly timed data with few units.

**Where it stands.** Evidence is application-specific. A [quadrotor controller](https://arxiv.org/abs/2611.40124v1) used an eight-unit closed-form (CfC) liquid network to predict the drone's motion and tracked five trajectories on hardware, with about 19% lower sine-tracking error than an LSTM. A [fetal heart-rate model](https://arxiv.org/abs/2612.29750v1) reached an AUC of 0.789 against 0.766 for a cross-attention network on 552 recordings, a difference the authors report as not significant; it did beat the guideline category (0.594). Heart-rate-from-video ([PhysLNN](https://iopscience.iop.org/article/10.1088/1361-6579/aecb12)) fell from 0.14 to 4.3–5.8 beats per minute on another dataset. A public [reproduction](https://github.com/everest-an/O1) withdrew its earlier 42× claim as an evaluation artefact. The frequently repeated 10–1,000× energy saving still has no head-to-head measurement we could find. Figures are from abstracts.

**What an outsider can use.** [ncps](https://github.com/mlech26l/ncps) (Apache-2.0; PyTorch and TensorFlow) and the [reference CfC code](https://github.com/raminmh/CfC); the heart-rate recordings are public ([CTU-UHB](https://archive.physionet.org/physiobank/database/ctu-uhb-ctgdb/), non-commercial use).

**What the lab could test.** Train CfC, LTC, GRU and LSTM on a damped oscillator at regular intervals and test on widened gaps, with true time steps given only to the continuous-time models.

Checked 26 December 2026.
