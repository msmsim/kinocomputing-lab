---
kind: paradigm
question: q-004
paradigm: liquid-networks
pin: false
---

**Liquid neural networks: small continuous-time models, with mixed evidence**

A liquid network is a recurrent neural network whose neurons follow differential equations, with time constants that shift with the input, so it can handle irregularly timed data with a small number of units.

**Where it stands.** Results since June are application-specific rather than one decisive benchmark. A closed-form variant (CfC) used as a [deformation field for 3D Gaussian splatting](https://arxiv.org/html/2606.07670) matched a standard network on synthetic scenes (38.25 vs 38.26 dB) and beat it on real ones (23.86 vs 23.39 dB). A [multi-task health-monitoring model](https://arxiv.org/abs/2609.33232) reached AUROC 0.84 and 0.94 on two ICU datasets with about 105,000 parameters. Against that, a [controlled fraud-detection study](https://doi.org/10.1038/s41598-026-79835-x) found the sparse-wiring CfC model was not the best on PR-AUC (0.765, against 0.802 for an LTC-style model), and that training was over 99.9% of lifecycle energy. The famous "19 neurons drive a car" is a 19-neuron controller fed by a convolutional network, about 75,000 trainable parameters in all ([source](https://www.nature.com/articles/s42256-020-00237-3)). The "10 to 1,000 times less energy" figures attributed to Liquid AI rest on secondary commentary, not a published benchmark. These figures are from the scan and abstracts; we have not read the full texts.

**What an outsider can use.** [ncps](https://github.com/mlech26l/ncps) (LTC, CfC and wiring layers, Apache-2.0) and Liquid AI's [open-weight models](https://www.liquid.ai/pricing), free for research.

**Outside the US.** Indian groups mostly apply liquid networks to stock forecasting and text extraction; little measured head-to-head work.

**What the lab could test.** Liquid cells against a GRU and an LSTM on irregularly sampled signals, with test-time gaps widened and wiring shuffled to separate the cell from the sparsity.

Checked 1 December 2026; first pass.
