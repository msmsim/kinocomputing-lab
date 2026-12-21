---
kind: paradigm
question: q-004
paradigm: quantum
pin: false
change_note: Cut to the essentials; checked 21 December, no new measured result beyond one trapped-ion gate preprint; added free error-correction tools.
---

**Quantum computing: errors fall, no useful machine yet**

Quantum computing stores information in quantum states, aiming at factoring and molecule simulation; its main obstacle is errors, corrected by combining many physical qubits into one logical one.

**Where it stands.** Error correction has moved from keeping memories alive towards running logic, in small pieces. A trapped-ion team encoded a [logical qubit in a single atom](https://arxiv.org/abs/2611.40935) and measured an entangling-gate infidelity of $1.9(1.3)\times 10^{-5}$, but only among runs where no error was flagged: about 6.3% of gates were rejected. A Chinese [107-qubit superconducting processor](https://www.science.org/doi/10.1126/science.aek2102) ran merging, splitting and logical gates on distance-three surface-code patches (journal headline; we did not read the paper). Quantinuum [reports](https://www.quantinuum.com/press-releases/quantinuum-demonstrates-first-fault-tolerant-quantum-computation-enabled-by-real-time-gpu-decoding) real-time GPU decoding cut the logical error per layer from 10.79% to 0.719%, a company press release. Distance three is the smallest useful code; nobody has shown a long-lived logical computer doing useful work. Since 8 December, the only paper we found citing the single-atom result is a [preprint on native gates between ions hosting several qubits](https://doi.org/10.48550/arxiv.2612.26643), not yet a measurement of error correction.

**What an outsider can use.** [Stim](https://github.com/quantumlib/Stim) for sampling error-correction circuits, with the [PyMatching](https://pymatching.readthedocs.io/en/stable/) decoder; [IBM's free Open Plan](https://www.ibm.com/quantum/blog/open-plan-updates) and Amazon's Braket SDK.

**What the lab could test.** Recompute a resource estimate under measured, not target, error rates, using Stim.

Checked 21 December 2026.
