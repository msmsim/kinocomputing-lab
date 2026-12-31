---
kind: paradigm
question: q-004
paradigm: symbolic-ai
pin: false
change_note: Checked since 18 December and searched India and South-East Asia; no new measured result, and the three December results stand. Added open benchmarks and logic libraries an outsider can use.
---

**Symbolic AI is now the verifier, not the brain**

Intelligence as explicit rules and logic that a machine manipulates and can check, the approach that dominated AI before neural networks.

**Where it stands.** The best 2026 results use symbols to check neural guesses rather than replace them. [ProofEvolve](https://arxiv.org/abs/2608.26334) pairs a neural prover with a formal proof checker and reports a 57.8% average solve rate on three hard maths benchmarks. [VERST](https://arxiv.org/abs/2612.10679) has a model write each reasoning step as facts and inferences that an SMT solver (a program that checks logical formulas) verifies, and rewards steps that check: on five logic benchmarks it lifts a 4-billion-parameter model from 75.2% to 86.5%, above a 235-billion-parameter model's 84.2%. A [one-person Lean prover](https://arxiv.org/abs/2612.08936) rose from 36% to 62% on 2,000 held-out problems; at equal budget, plain retraining on its own verified proofs solved nearly the same number, and each comparison rests on one run. [VeriBench](https://purl.stanford.edu/nw314gc8770) marks the limit: proofs typecheck, but the stated theorem is often not the intended one. These are the authors' figures, read from abstracts.

**Beyond the US.** India and South-East Asia: only applied work, such as a Singapore thesis on [neurosymbolic reasoning for software evolution](https://doi.org/10.32657/10356/232823).

**What an outsider can use.** [Lean and mathlib](https://mathlib.org/), the [Z3 solver](https://github.com/Z3Prover/z3/), [LeanDojo](https://github.com/lean-dojo/LeanDojo), the open [VERST code](https://github.com/NJUNLP/VERST) and the [Logic Tensor Networks](https://github.com/logictensornetworks/logictensornetworks) library.

**What the lab could test.** Same prover, checker on and off, retries counted: how much of the score is the checker's?

Checked 31 December 2026.
