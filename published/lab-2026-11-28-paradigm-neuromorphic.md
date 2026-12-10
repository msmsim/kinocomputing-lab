---
kind: paradigm
question: q-004
paradigm: neuromorphic
pin: false
change_note: Added a new open simulator from Seoul that counts what spiking-network energy figures usually leave out, and the size of the gap it reports.
---

**Neuromorphic computing: real wins, but only on sparse work**

Neuromorphic chips imitate neurons: they pass sparse, event-driven spikes and keep memory next to computation, which can save energy when most of the input is silence. The energy numbers in the papers, though, are usually estimates, and a new simulator suggests they may be low by a factor of ten or more.

**Where it stands.** The measured wins are narrow: always-on sensing, audio and event cameras. A [Nature review](https://doi.org/10.1038/s41586-024-08253-8) (2025) says the field is ready to scale, and [NeuroBench](https://doi.org/10.1038/s41467-025-56739-4), a community benchmark framework, exists because comparisons with conventional hardware were not standardised. Intel's Hala Point (1,152 Loihi 2 chips) is reported above 15 trillion operations per watt only on a deliberately sparse network.

**New since 28 November.** Researchers at Seoul National University released [SpikeBill](https://doi.org/10.48550/arxiv.2611.39354), an open simulator of spiking-network energy. It starts from a complaint: many papers report energy as operation counts times a per-operation figure for 45 nm chips, leaving out reads of weights from memory, spike routing, synchronisation and idle power. Its authors report that three published spiking transformers would cost at least 10 to 26 times their stated estimates on Loihi 2 even under the most favourable assumptions, mostly because every synaptic event reads its weight from on-chip memory. Their caveats matter: they have no silicon measurements, and their Loihi 2 figures rest on one calibration workload. This is from the abstract; we have not rerun it.

**Outside the US.** SpiNNaker (Manchester, Dresden), Innatera (Netherlands) and SynSense (Zurich) build chips; SpikeBill and a Korean [single-transistor on-chip learning platform](https://doi.org/10.21203/rs.3.rs-11537086/v1) (a preprint) come from Korea.

**What an outsider can use.** Free software: [SpikeBill](https://github.com/snuhcs/spikebill), [NeuroBench](https://github.com/NeuroBench/neurobench), [Lava](https://github.com/lava-nc/lava) and the [NIR](https://neuroir.org/) interchange format. Hardware is by application or quote.

**What the lab could test.** Take one published spiking result and re-cost it with SpikeBill's chip files, to see how much of the energy edge over a small dense network survives.

Checked 10 December 2026. Chip claims are from vendors and papers, not our measurements.
