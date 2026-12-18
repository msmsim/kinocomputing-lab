---
kind: paradigm
question: q-004
paradigm: symbolic-ai
pin: false
change_note: Added two December results where a logic checker trains or guides a small model (a 4B logic reasoner and a 4B Lean prover), with the caveats their authors give; earlier results unchanged.
---

**Symbolic AI is now the verifier, not the brain**

Intelligence as explicit rules and logic that a machine manipulates and can check, the approach that dominated AI before neural networks.

**Where it stands.** The best 2026 results use symbols to check neural guesses rather than replace them. [ProofEvolve](https://arxiv.org/abs/2608.26334) pairs a neural prover with a formal proof checker and reports a 57.8% average solve rate on three hard maths benchmarks. New in December: [VERST](https://arxiv.org/abs/2612.10679) has a model write each reasoning step as atomic facts and inferences that an SMT solver (a program that checks logical formulas) verifies, and rewards the model for steps that check. On five logic benchmarks it lifts a 4-billion-parameter model from 75.2% to 86.5%, above a 235-billion-parameter model's 84.2%. A [one-person Lean prover](https://arxiv.org/abs/2612.08936) rose from 36% to 62% on 2,000 held-out problems; at equal budget, retraining on its own verified proofs and a step-level reward scheme solved nearly the same number, each comparison rests on one training run. [VeriBench](https://purl.stanford.edu/nw314gc8770) still marks the limit: proofs typecheck, but the stated theorem is often not the intended one. These are the authors' figures, read from abstracts.

**What an outsider can use.** [Lean and mathlib](https://mathlib.org/), the [Z3 solver](https://github.com/Z3Prover/z3/), [LeanDojo](https://github.com/lean-dojo/LeanDojo), and the open [VERST code](https://github.com/NJUNLP/VERST).

**What the lab could test.** Same prover, checker on and off, retries counted: how much of the score is the checker's?

Checked 18 December 2026.
