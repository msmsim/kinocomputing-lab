---
kind: paradigm
question: q-004
paradigm: neuromorphic
pin: false
change_note: Cut to the essentials. Checked since 10 December; no new measured chip result. Added the European picture and a December paper on accepting imperfection in analog learning.
---

**Neuromorphic computing: real wins, but only on sparse work**

Neuromorphic chips imitate neurons: they pass sparse, event-driven spikes and keep memory next to computation, which can save energy when most of the input is silence. The papers' energy numbers are usually estimates, and a new simulator suggests they may be low tenfold or more.

**Where it stands.** The measured wins are narrow: always-on sensing, audio and event cameras. A [Nature review](https://doi.org/10.1038/s41586-024-08253-8) (2025) says the field is ready to scale, and [NeuroBench](https://doi.org/10.1038/s41467-025-56739-4), a community benchmark framework, exists because comparisons with conventional hardware were not standardised. Intel's Hala Point is reported above 15 trillion operations per watt only on a deliberately sparse network.

**The energy caveat.** Seoul National University's [SpikeBill](https://doi.org/10.48550/arxiv.2611.39354) simulator argues that many papers count operations times a per-operation figure and leave out weight reads, spike routing and idle power. Its authors report three published spiking transformers would cost at least 10 to 26 times their stated estimates on Loihi 2, with no silicon measurements behind it (abstract only; not rerun).

**Since 10 December.** No new measured chip result. European chips: SpiNNaker (Manchester, Dresden), Innatera (Netherlands), SynSense (Zurich); recent European papers, like Sorbonne's [SpikeAD](https://doi.org/10.48550/arxiv.2611.00112), are simulation-stage designs.

**What an outsider can use.** [SpikeBill](https://github.com/snuhcs/spikebill), [NeuroBench](https://github.com/NeuroBench/neurobench), [Lava](https://github.com/lava-nc/lava) and the [NIR](https://neuroir.org/) interchange format.

**What the lab could test.** Re-cost one published spiking result with SpikeBill's chip files, to see how much of its energy edge survives.

Checked 23 December 2026. Chip claims are from vendors and papers, not our measurements.
