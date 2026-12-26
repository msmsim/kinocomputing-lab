---
kind: paradigm
question: q-004
paradigm: active-inference
pin: false
change_note: Checked from 12 December; added a December critique of the theory's account of perception and a hospital-triage modelling paper, plus a third open library. The measured results are unchanged.
---

**Active inference: good agents, unproven law of biology**

Active inference models an agent as holding a generative model of its world and choosing actions to cut surprise, which the theory writes as minimising "free energy"; Karl Friston's free-energy principle claims living systems must do this to persist.

**Where it stands.** As engineering, it keeps working in small controlled tasks. A [learned-world-model planner](https://arxiv.org/html/2611.36588) trained with one configuration across four sparse-control tasks beat a tuned exploration baseline on pendulum (27%) and acrobot (13%) over 10 seeds. A conference study (an [abstract](https://asmedigitalcollection.asme.org/imece-india/proceedings-abstract/IMECE-INDIA2026/90080/V005T09A060/1239070), not the full paper) reports that with observation noise of 0.1 active inference kept 49–83% of its performance on pendulum tasks where PPO and SAC kept 0–5%, but cost about five times the compute per decision. A [particle-based navigation system](https://arxiv.org/pdf/2612.12269v1) from Japan reached the goal in 10 of 10 real rover trials at about 30 ms per step. December's new papers are mostly framings, such as a [commentary](https://arxiv.org/abs/2612.37999v1) on a "minimal theory of consciousness" implicit in the theory, not measurements. The theory's biological claim remains untested by any of this.

**What an outsider can use.** [pymdp](https://github.com/infer-actively/pymdp) (MIT, discrete agents), [hybrid-aif](https://noumenal-labs.github.io/hybrid-aif/) (MIT, JAX, continuous and discrete) and [cpomdp](https://github.com/inferogenesis/cpomdp) (MIT, continuous states; unchecked by us).

**What the lab could test.** Sweep observation noise on a pendulum and compare an active-inference agent, a preference-only controller and PPO, with seeds reported.

Checked 26 December 2026.
