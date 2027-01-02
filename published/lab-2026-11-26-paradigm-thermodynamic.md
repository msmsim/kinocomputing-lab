---
kind: paradigm
question: q-004
paradigm: thermodynamic
pin: false
change_note: Checked 2 January 2027; still no independent joules-per-answer measurement. Added a theory-plus-device result on the best sampling temperature for polymer p-bits, and an open European Ising benchmarking platform.
---

**Thermodynamic computing: a digital chip sets the energy bar**

Thermodynamic (or probabilistic) computing uses a chip's randomness as the engine: parts fluctuate, and the answer is read off the statistics they settle into, in the hope of cheap sampling and probabilistic maths.

**Where it stands.** The energy bar is set by a digital rival: a four-chip, 28 nm Ising machine (a chip that flips coupled spins to solve optimisation problems) reported at [1.2 picojoules per update](https://arxiv.org/abs/2609.07907) (peak) and, in a later paper, [4.81 picojoules per flip](https://arxiv.org/abs/2611.23883) sustained; we have not read either in full. A [magnetic-tunnel-junction p-bit machine](https://arxiv.org/abs/2612.10587) folded a 73-nucleotide RNA at 0.2 watts: one small instance, no laptop comparison. New on 31 December: a [polymer p-bit paper](https://arxiv.org/abs/2612.49745) proves that when sampling at a raised temperature and reweighting, the best temperature is above twice the target; calibrated devices reached a given error with up to 30 times fewer sweeps than ideal ones (abstract only; sweeps, not joules). Normal Computing's CN101 has [silicon measurements](https://arxiv.org/abs/2608.00754) up to 128 dimensions but defers energy; Extropic's figures are company specifications. Nothing new cites the two Ising papers since 21 December.

**Outside the US.** KU Leuven's [OpenIsing](https://github.com/KULeuven-MICAS/openising) benchmarks Ising solvers, hardware and software.

**What an outsider can use.** [THRML](https://github.com/extropic-ai/thrml) (Extropic), [thermox](https://oldblog.normalcomputing.ai/posts/thermox/thermox.html) (Normal), [thermospike](https://github.com/tlcdv/thermospike), which counts the cost of each sample, and OpenIsing.

**What the lab could test.** Joules per useful sample against a CPU or GPU at equal accuracy, with 1.2 to 4.81 pJ as the digital baseline.

Checked 2 January 2027.
