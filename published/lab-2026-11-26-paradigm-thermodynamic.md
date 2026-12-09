---
kind: paradigm
question: q-004
paradigm: thermodynamic
pin: false
change_note: Added the first real-hardware biology task (an RNA-folding probabilistic chip, 0.2 W), the first European theory bound on energy, time and accuracy, a Normal Computing result that thermodynamic matrix inversion behaves like a preconditioned gradient descent, and the money and open-code leads we had skipped.
---

**Thermodynamic computing: a digital chip sets the energy bar**

Thermodynamic (or probabilistic) computing uses a chip's randomness as the engine: parts fluctuate, and the answer is read off the statistics they settle into, in the hope of cheap sampling and probabilistic maths.

**Where it stands.** The energy bar is still set by a digital rival: a four-chip, 28 nm Ising machine (a chip that flips coupled spins to solve optimisation problems) reported at [1.2 picojoules per update](https://arxiv.org/abs/2609.07907) (peak, I/O included) in one paper and [4.81 picojoules per flip](https://arxiv.org/abs/2611.23883) sustained in a later one. We have not read either in full, so we don't know which figure counts what. On the physical side, a December preprint ([He and colleagues, Singapore, Korea and Taiwan](https://arxiv.org/abs/2612.10587)) ran a magnetic-tunnel-junction probabilistic Ising machine on a real biology problem: folding a 73-nucleotide transfer RNA, encoded as 37 candidate vertices, at 0.2 watts of dynamic power, matching the reference structure. That is a correctness demonstration on one small instance, with no comparison against a laptop. Earlier, [four polymer p-bits](https://arxiv.org/abs/2611.14782) sampled small Bayesian problems stably for about 50 hours.

The theory is tightening. [Rolandi and colleagues](https://arxiv.org/abs/2601.04358) (TU Wien, Kraków, Warsaw, Barcelona, with Normal Computing) bound the product of energy, time and shortfall in accuracy for sampling hardware; [a Normal Computing team](https://doi.org/10.1038/s44335-026-00098-w) shows that, to first order, thermodynamic matrix inversion behaves like preconditioned gradient descent (abstracts only), which makes it a comparison with a known digital method, not a new class. Normal's CN101 now has [silicon measurements](https://arxiv.org/abs/2608.00754) of correct solutions up to 128 dimensions across four tiles, but its paper defers energy and latency to later chips; Extropic's Z1 figures (269,568 p-bits, under 1 W) are company specifications. We found no independent joules-per-answer measurement.

**What an outsider can use.** Extropic's [THRML](https://github.com/extropic-ai/thrml) and [Torx](https://github.com/extropic-ai/torx), Normal's open [thermox](https://oldblog.normalcomputing.ai/posts/thermox/thermox.html) simulator, and [thermospike](https://github.com/tlcdv/thermospike), a small hobbyist simulator that counts the cost of each sample.

**Money.** A UK Future Leaders Fellowship, ["Reconfigurable Hardware for Thermodynamic Computing"](https://gtr.ukri.org/projects?ref=UKRI3086), is active; we did not find its size or holder.

**What the lab could test.** Joules per useful sample against a CPU or GPU at equal accuracy, using the 1.2 to 4.81 pJ range as the digital baseline.

Checked 9 December 2026.
