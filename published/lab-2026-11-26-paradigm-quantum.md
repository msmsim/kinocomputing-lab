---
kind: paradigm
question: q-004
paradigm: quantum
pin: false
change_note: Added three December results (error-detected single-ion gates, real-time GPU decoding at Quantinuum, active surface-code operations at USTC), the open tools for reproducing them, and a caveat on how each was measured.
---

**Quantum computing: errors fall, no useful machine yet**

Quantum computing stores information in quantum states, aiming at factoring and molecule simulation; its main obstacle is errors, corrected by combining many physical qubits into one logical one.

**Where it stands.** Error correction has moved from keeping memories alive towards running logic, in small pieces. A trapped-ion team encoded a [logical qubit in a single atom](https://arxiv.org/abs/2611.40935) and measured an entangling-gate infidelity of $1.9(1.3)\times 10^{-5}$ with 99.97% of errors flagged; but that is conditional on no error being detected, and about 6.3% of gates were rejected. In China, a [107-qubit superconducting processor](https://www.science.org/doi/10.1126/science.aek2102) ran merging, splitting and logical gates on distance-three surface-code patches, without discarding runs (headline from the journal page; we did not read the paper). Quantinuum [reports](https://www.quantinuum.com/press-releases/quantinuum-demonstrates-first-fault-tolerant-quantum-computation-enabled-by-real-time-gpu-decoding) real-time GPU decoding cut the effective logical error from 10.79% to 0.719% per layer, a company press release. Earlier: Google's [magic-state cultivation](https://blog.google/innovation-and-ai/models-and-research/quantum-computing/magic-state-cultivation-quantum-computing/), about 40-fold. Distance three is the smallest useful code, and nobody has shown a long-lived logical computer doing useful work.

**What an outsider can use.** [Stim](https://github.com/quantumlib/Stim) for sampling surface-code circuits; [IBM's free Open Plan](https://www.ibm.com/quantum/blog/open-plan-updates); Amazon's [Braket SDK](https://github.com/aws/amazon-braket-sdk-python).

**What the lab could test.** Recompute a resource estimate under measured, not target, error rates, using Stim.

Checked 8 December 2026. On the decoding side, [real-time FPGA decoding on superconducting qubits](https://doi.org/10.1038/s41467-026-73331-6) (Caune and colleagues, 2026) is the measured low-latency decoding result.
