---
kind: paradigm
question: q-004
paradigm: von-neumann
pin: false
change_note: Checked; no new measured result on the memory wall since 23 November. Added a China search, which found reviews of compute-in-memory but no new measurement.
---

**Digital von Neumann computing: the memory wall, measured on today's chips**

Thirteen times the memory bandwidth bought about five times the speed: that was the result a Swiss group measured when it ran the same database queries on two Nvidia chips, one with 13.4 times the bandwidth, and found the instruction rate (2.5 times higher) limited the gain to 5.2 times. Moving data, not arithmetic, is where today's stored-program machines spend their effort.

**Where it stands.** That [measurement of two GPU generations](https://arxiv.org/abs/2608.13696) (Valk and colleagues, ETH Zurich) is the clearest we have found. Simulation tools such as the [PIMID simulator](https://arxiv.org/abs/2607.24196) model how much of this processing-in-memory could win back. Since 23 November we found no new measurement that changes the picture. A search of Chinese institutions turned up surveys of [RRAM compute-in-memory integration](https://doi.org/10.1038/s44287-025-00250-x) and [memristor designs](https://doi.org/10.1155/int/8837606): reviews of the alternatives, not measurements of the incumbent.

**What an outsider can use.** The PIMeval simulator from the University of Virginia, and any laptop, can run a memory-latency sweep.

**What the lab could test.** A roofline sweep on a laptop: how close ordinary code gets to its chip's memory bandwidth.

Checked 4 December 2026.
