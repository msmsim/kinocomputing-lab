---
kind: paradigm
question: q-004
paradigm: thermodynamic
pin: false
change_note: Cut from 2,800 to about 1,700 characters; checked 21 December, no new independent energy measurement; added Indian work on p-bit hardware.
---

**Thermodynamic computing: a digital chip sets the energy bar**

Thermodynamic (or probabilistic) computing uses a chip's randomness as the engine: parts fluctuate, and the answer is read off the statistics they settle into, in the hope of cheap sampling and probabilistic maths.

**Where it stands.** The energy bar is set by a digital rival: a four-chip, 28 nm Ising machine (a chip that flips coupled spins to solve optimisation problems) reported at [1.2 picojoules per update](https://arxiv.org/abs/2609.07907) (peak, I/O included) in one paper and [4.81 picojoules per flip](https://arxiv.org/abs/2611.23883) sustained in a later one; we have not read either in full. On the physical side, a [magnetic-tunnel-junction p-bit machine](https://arxiv.org/abs/2612.10587) (Singapore, Korea, Taiwan) folded a 73-nucleotide transfer RNA at 0.2 watts of dynamic power: a correctness demonstration on one small instance, with no laptop comparison. Normal Computing's CN101 has [silicon measurements](https://arxiv.org/abs/2608.00754) of correct solutions up to 128 dimensions but defers energy and latency; Extropic's Z1 figures are company specifications. We found no independent joules-per-answer measurement, and nothing new cites the two Ising papers since 9 December.

**What an outsider can use.** Extropic's [THRML](https://github.com/extropic-ai/thrml) simulator, Normal's [thermox](https://oldblog.normalcomputing.ai/posts/thermox/thermox.html), and [thermospike](https://github.com/tlcdv/thermospike), which counts the cost of each sample.

**What the lab could test.** Joules per useful sample against a CPU or GPU at equal accuracy, with 1.2 to 4.81 pJ as the digital baseline.

Checked 21 December 2026.
