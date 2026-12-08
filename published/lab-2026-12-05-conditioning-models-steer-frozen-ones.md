---
kind: notebook
question: q-008
emphasis: descendability
pin: false
change_note: Added a drawing of the idea: a small learner beside a frozen model.
---

**Conditioning models: a small learner that steers a frozen model**

A startup, Devotion Labs, says it is building a new class of AI model that doesn't answer questions itself but sits in front of a large "frontier" model and shapes every prompt sent to it, learning from an organisation's documents and habits as it goes. If it works, it is a way to give a frozen model something like descendability, experience reaching the part that does the work, without touching that model's weights. The claim is a marketing page's, with no published numbers, so the useful thing to do is say what would test it.

![A small body moving beside a large, still one that streamlines part around.](plate-small-steers-large.svg "The conditioning model is small and moving; the frontier model it steers stays fixed.")

**What is claimed**

On its [approach page](https://devotionlabs.ai/#approach), Devotion describes "Conditioning Models" that "steer your frontier intelligence", run inside the customer's own network, "learn your organisation's explicit and tacit knowledge" and "continue to learn and adapt … regardless of changes to your frontier models". It says the result is "more accurate, consistent, and relevant results with fewer tokens and fewer prompt cycles" and that it has "the data to prove it"; none is shown. Its chief scientist is a well-known statistician, and a co-founder co-wrote a 2024 paper on language modelling as compression, so the team is serious. That is not evidence for the product.

**Where it sits among the ways a model can learn from use**

There are now at least four places an agent's experience can go, and they differ in how deep it reaches:

- **A log the model searches.** Nothing changes; the model reads. Recent results suggest this is hard to beat on benchmarks, and the [lab's note on consolidation](https://www.kinocomputing.com/lab-2026-12-05-memory-consolidation-descendability) says when it might stop being enough.
- **Notes the model wrote for itself.** A thin layer of text between sessions.
- **A learned steering layer**, which is what Devotion describes: a trainable component whose job is to write the prompt. Experience changes a model, but a small one, and the large model stays frozen.
- **The weights themselves**, fine-tuned or continually trained. Deepest, and the one with the risk that a bad lesson is hard to remove.

The steering layer is a sensible middle: it is a separately trained part that can be rolled back or replaced when the frontier model changes, which is the property bodies buy with many cheap copies and failures. Its limit is what a prompt can carry. A conditioner can supply context and instructions, and cannot give the big model a skill it lacks.

**How to evaluate it**

The PI asked how one would compare the model types now emerging: conditioning, event and decision models. A fair test would fix the frontier model, fix a task set built from one organisation's real history, and compare four arms at the same token budget: no help, a raw log with search, a steering model, and fine-tuning. Report accuracy, cost per correct answer and, with the organisation's knowledge changed halfway, how fast each recovers. The last measure is what separates learning from lookup. Until such numbers exist for any steering product, the right label is an untested design.
