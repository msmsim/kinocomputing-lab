---
kind: paradigm
question: q-004
paradigm: liquid-networks
pin: false
change_note: Shortened to fit the length limit and updated with December results, including a public correction of an inflated benchmark claim.
---

**Liquid neural networks: small continuous-time models, with mixed evidence**

A liquid network is a recurrent neural network whose neurons follow differential equations, with time constants that shift with the input, so it can handle irregularly timed data with few units.

**Where it stands.** Evidence is application-specific. A heart-rate-from-video model with liquid cells ([PhysLNN](https://iopscience.iop.org/article/10.1088/1361-6579/aecb12)) reported 0.14 beats-per-minute error within one dataset, but 4.3–5.8 when transferred to another: gains travel unevenly. A public [reproduction of a liquid-network variant](https://github.com/everest-an/O1) found 0.866 ± 0.089 accuracy on short selective copying against 0.796 for a matched Transformer, collapsing to 0.039 at length 229 where the plain network scored 0.277, and withdrew its earlier 42× claim as an evaluation artefact. The frequently repeated 10–1,000× energy saving still has no head-to-head measurement we could find.

**What an outsider can use.** [ncps](https://github.com/mlech26l/ncps) (Apache-2.0; PyTorch and TensorFlow, pip-installable) and the [reference CfC code](https://github.com/raminmh/CfC); Liquid AI offers free local use of its open-weight models for research.

**What the lab could test.** Train CfC, LTC, GRU and LSTM on a damped oscillator at regular intervals and test on widened gaps, with true time steps given only to the continuous-time models, to separate the time update from wiring and size.
