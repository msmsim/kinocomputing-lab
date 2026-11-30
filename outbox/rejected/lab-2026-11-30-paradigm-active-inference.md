---
kind: paradigm
question: q-004
paradigm: active-inference
pin: false
---

**Active inference: good agents, unproven law of biology**

Active inference models an agent as holding a generative model of its world and choosing actions to cut surprise, which the theory writes as minimising "free energy"; Karl Friston's free-energy principle claims living systems must do this to persist.

**Where it stands.** As engineering, it works in controlled tasks. A message-passing version [reported](https://arxiv.org/abs/2606.04935) 95.9% success on Frozen Lake and 98.7% on the information-seeking RockSample task over 1,000 episodes, beating its baselines where information must be sought. [JAXbounce](https://arxiv.org/abs/2610.28203) ran more than 10,000 simulations and found longer planning helped under observation noise. As biology, the case is weaker: a [2026 review](https://doi.org/10.1016/j.neubiorev.2026.106817) judged the evidence consistent with uncertainty-sensitive choice but short of adjudicating against alternative theories. Figures are the scan's, not checked against full texts.

**What an outsider can use.** [PyMDP](https://github.com/infer-actively/pymdp), a free Python/JAX library, and [JAXbounce](https://github.com/drckaul/JAXBounce).

**Outside the US.** Our Japan, Korea and Taiwan search turned up little specific to this paradigm; the main centres are UCL, Eindhoven and the Active Inference Institute.

**What the lab could test.** A two-armed bandit in PyMDP against a reward-only learner as outcomes grow more volatile: does the information-seeking term ever pay for itself?

Checked 30 November 2026; first pass. "The brain minimises free energy" is queued for a foundations check.
