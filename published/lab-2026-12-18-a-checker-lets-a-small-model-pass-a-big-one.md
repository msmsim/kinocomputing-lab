---
kind: notebook
change_note: Added a table of the reported scores; no change to the findings.
question: q-004
emphasis: descendability
title_drafts: Symbolic checking rewards a 4B model past a 235B one | A logic checker is a teacher that cannot be bluffed | Formal checks as the training signal | What a proof checker does to the model underneath
---

**A logic checker can train a small model past a giant one**

A 4-billion-parameter language model, trained with a logic solver checking each step of its reasoning, scored 86.5% on five logic benchmarks, ahead of a model nearly sixty times its size at 84.2%. The result, reported in December, is a small one, but it shows something general: when a cheap exact check sits at the top of a learning loop, it can reshape the layers below.

![A table of logic scores: a 4B model 75.2% before and 86.5% with the checker, a 235B-class model 84.2%, frontier models 86.8 to 87.8%.](fig-scores.svg "The small model with a checker passes the giant and nears the frontier.")

The method, [VERST](https://arxiv.org/abs/2612.10679), has the model write each reasoning step as atomic facts and explicit inferences, in a format an SMT solver (a program that decides whether logical formulas hold) can verify. Training then rewards steps that verify, not only final answers that happen to be right. The model began at 75.2% and ended at 86.5%, close to two frontier models (86.8% and 87.8%). These are the authors' figures from the abstract; we have not rerun them, and logic benchmarks are a narrow arena.

A second report, a [one-person Lean prover](https://arxiv.org/abs/2612.08936), tells the same story with a warning attached. Lean checks proofs exactly, and a 4B model searching against it rose from 36% to 62% on 2,000 held-out problems. But the authors found that each step-level reward they designed invited a different unwanted habit, and that a cheap evaluation used during training ranked their recipes wrongly. Every comparison rests on a single training run.

Why this belongs with the question of how experience at the top of a system reaches the layers below: a checker is the strictest kind of feedback, because it cannot be flattered. Where it exists, the lower layers (here, the model's weights) can be shaped by it. Where it doesn't, as with most of what a chatbot does, nothing exact is available to descend. The earlier failure the lab has measured, a rule that a learning system must forget to adapt, applies as well: the reward is only as good as what it checks, and a checker that certifies a proof of the wrong statement, as a recent [benchmark of Lean code generation](https://purl.stanford.edu/nw314gc8770) found, rewards the wrong thing precisely.

What would change this reading: an independent rerun of VERST with a different translator, or a larger set of problems the checker cannot encode, where the advantage should shrink.
