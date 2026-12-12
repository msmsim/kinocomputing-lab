---
kind: notebook
question: q-008
emphasis: descendability
section: lab
title_drafts: Requirements as the way intent descends|The more AI writes code, the more the specification matters|Specification debt and the cost of descent|What biology's set points teach software specifications
---

**Requirements are how intent descends, and biology revises them**

A preprint argues that the better AI gets at writing code, the more a project depends on a correct, complete, human-written specification: its "Specification Paradox". Read as a problem of layers, it describes the top-down half of what we call descendability, and biology suggests what the software version is missing.

**What the paper says.** In [The Specification Paradox](https://arxiv.org/abs/2608.16618) the authors argue that AI cuts the effort of writing source code but not the complexity of professional software; the difficulty moves to understanding the domain, eliciting requirements, writing and validating specifications, and maintaining them. They name risks: automation bias, ambiguity that spreads from one layer to the next, "specification overfitting", and "specification debt" that accumulates as the intended behaviour drifts from what is written down. It is a position paper; we found no measurements in the abstract.

**The layering.** Descendability, as we use it, is experience at the top of a system writing itself down through the layers beneath. A requirement runs the other way first: intent at the top, descending into design, code and tests. The paper's worry is that nothing flows back. When a deployed system teaches its users what they actually wanted, that lesson reaches the specification only through people, slowly, and often not at all. That is specification debt: a lower layer that learned something the upper one never recorded.

**What biology does differently.** An organism also holds requirements at the top: a body temperature, a blood-sugar range, in some animals a target body shape that damaged tissue rebuilds towards. The lower layers satisfy them by whatever means work. The difference is that these set points are not fixed. In allostasis, a standard idea in physiology, the body shifts its targets in anticipation of demand, so experience rewrites the requirement itself, not just the machinery meeting it. That is the part we think the software version lacks: a requirement that is a revisable target, with a channel for the layers below to change it, rather than a document someone must remember to edit.

**What would change our mind.** This is an inference from a position paper and a general physiological idea, not a test. If projects that give the layers below an explicit, audited way to propose revisions to the specification (for instance, test failures that must be resolved by amending the spec or the code, never silently by either) show no less specification debt than those that don't, the analogy fails. We would like to see that measured.
