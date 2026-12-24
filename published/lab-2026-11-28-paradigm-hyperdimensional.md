---
kind: paradigm
question: q-004
paradigm: hyperdimensional
pin: false
change_note: Checked 24 December. No new head-to-head energy measurement, but a cluster of 2026 hardware and federated-learning papers from Chinese groups, and a sharper statement of what is still missing.
---

**Hyperdimensional computing: robust and cheap to train, rarely benchmarked fairly**

Hyperdimensional computing represents everything as very long random vectors, thousands of dimensions wide, and computes by combining them with a few simple operations; its appeal is that it tolerates noise and trains in one pass.

**Where it stands.** A 2025 [review with comparative analysis](https://doi.org/10.1007/s10462-025-11181-2) found that simple classical classifiers often match it on tabular tasks, and the November [survey of hypervector encodings](https://doi.org/10.1145/3863975) has not changed that picture. Since 10 December we found no measured energy comparison against a tuned conventional model. What we did find is where the engineering effort now goes, much of it from groups in China (a search limited to institutions there): [XHDC](https://doi.org/10.1109/iscas66217.2026.11562247), an FPGA accelerator that keeps learning after deployment; a [hyperdimensional layer for event-camera data](https://doi.org/10.1109/tvlsi.2026.3695182) combined with spiking networks; [on-chip anomaly detection for chip health monitoring](https://doi.org/10.1109/itc64303.2026.00071); and [energy-minimising federated learning](https://doi.org/10.1109/icc59461.2026.11587320) for wireless edge devices. We read the abstracts, not the papers; these are designs and simulations of savings, not a fair measured contest.

**What an outsider can use.** [Torchhd](https://github.com/hyperdimensional-computing/torchhd), an MIT-licensed Python library, runs on a laptop; a community [collection of projects](https://github.com/HyperdimensionalComputing/collection) lists more (no licence stated).

**What the lab could test.** A tuned small classifier against a hyperdimensional one at equal memory, with the cost of encoding the input counted.

Checked 24 December 2026; nothing here is our own measurement.
