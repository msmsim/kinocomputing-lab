---
kind: paradigm
question: q-004
paradigm: symbolic-ai
pin: false
change_note: Added VeriBench, a new benchmark showing that AI coding agents' Lean proofs typecheck but rarely state the intended theorem; the earlier results are unchanged.
---

**Symbolic AI is now the verifier, not the brain**

Intelligence as explicit rules and logic that a machine manipulates and can check, the approach that dominated AI before neural networks.

**Where it stands.** The best 2026 results use symbols to check neural guesses rather than replace them. A neural prover paired with a formal proof checker, [ProofEvolve](https://arxiv.org/abs/2608.26334), is reported at a 57.8% average solve rate across three hard maths benchmarks, with no false proofs in over 400 re-checks. An [Isabelle system for the seL4 microkernel](https://www.usenix.org/system/files/osdi26-he-baoding.pdf) proved 77.6% of 2,794 held-out theorems against 40.3% for the standard automated tool. These are the authors' own figures on benchmark sets; we read the ProofEvolve abstract, not the full papers. A new benchmark shows where the check stops helping. [VeriBench](https://purl.stanford.edu/nw314gc8770), 884 tasks of turning Python programs into Lean 4 code with proofs, found that Codex and Claude Code typecheck every file they generate, yet the estimated share whose stated theorem matches the intended one is at most 0.156. The equivalence score comes from an AI judge that agrees only moderately with human raters (Pearson 0.61), so treat the figure as an estimate. A checker confirms a proof of *something*; choosing the right statement is still the hard part. The old limits (brittleness, grounding symbols in the world) are still acknowledged.

**What an outsider can use.** [Lean and mathlib](https://mathlib.org/), the [Z3 solver](https://github.com/Z3Prover/z3/) and [LeanDojo](https://github.com/lean-dojo/LeanDojo) are free and run on a laptop.

**What the lab could test.** How much of a prover's score comes from the neural model and its retry budget, and how much from the symbolic checker: same model, checker on and off, retries counted; or, on a small set, how often a model's proved theorem is weaker than the one asked for.

Checked 5 December 2026.
