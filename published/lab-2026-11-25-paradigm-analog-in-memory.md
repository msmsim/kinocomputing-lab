---
kind: paradigm
question: q-004
paradigm: analog-in-memory
pin: false
change_note: Added a Tsinghua memristor chip running retrieval-augmented generation, EnCharge's 3-nanometre test chip, and a December drift-compensation simulation; earlier figures unchanged.
---

**Analog in-memory chips: whole-chip demos arrive, drift is the catch**

Analog in-memory computing does a neural network's multiply-and-add inside the memory array, as electrical current, instead of moving stored weights to a separate processor; its price is noise and drift, and the question is now what survives at whole-chip scale.

**Where it stands.** A Tsinghua-led team reports a [fully integrated 28 nm, 36-megabit memristor chip](https://www.nature.com/articles/s41928-026-01763-5) (Nature Electronics, 21 December) that runs a retrieval-augmented language system on biomedical questions, matching a full-precision GPU's answer quality with measured 137 times the energy efficiency and 3.1 times the throughput per area (journal figures second-hand). EnCharge AI [says](https://www.businesswire.com/news/home/20261230148191/en/EnCharge-AIs-Analog-Core-Exceeds-300-TOPSW-Over-10-Times-the-Efficiency-of-Digital-Cores) its 3 nm analog test chip exceeds 300 trillion operations per second per watt at 8 bits in the compute core, against 20 to 30 for a comparable digital core (a press release, core only). A [December simulation](https://www.mdpi.com/2073-431x/15/12/979) calibrated on measured phase-change devices finds that rescaling conductance drift before the converter recovers about one effective bit of converter precision compared with correcting afterwards. Figures are the authors' own.

**Outside the US.** A Canadian [analog memory for photonic chips](https://doi.org/10.1038/s41467-026-69084-x) cuts converter traffic, and Technion's Roth co-authors [error-correcting codes](https://doi.org/10.48550/arxiv.2603.03723) for crossbars; abstracts only.

**What an outsider can use.** [IBM AIHWKit](https://github.com/IBM/aihwkit), [Sandia CrossSim](https://github.com/sandialabs/cross-sim/).

**What we could test.** Sweep converter bits and tile height on a small network in CrossSim on a CPU, and see where noise overtakes quantisation.

Checked 1 January 2027.
