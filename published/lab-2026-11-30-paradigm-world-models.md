---
kind: paradigm
question: q-004
paradigm: world-models
pin: false
change_note: New December results show JEPA planners failing at long goals and a lot of reported failure coming from the search step, not the model.
---

**World models and JEPA: strong at short hops, weaker at long plans**

A world model is a network that predicts what happens next so an agent can plan by imagining; JEPA (joint-embedding predictive architecture) predicts a compressed representation of the future and ignores unpredictable pixel detail.

**Where it stands.** Two December studies, both in simulation, say the planner matters as much as the model. A [planner-controlled evaluation](https://arxiv.org/abs/2611.41001) found that changing only the search step (holding each action for the model's five-step block) lifted success on Push-T, Wall and PointMaze from 64.6%, 75.0% and 86.5% to 78.1%, 90.6% and 96.9%; across nine model–benchmark settings at least 55% of failures traced to search under the paper's bound, against an 11.5% model-error bound. A [long-horizon study](https://arxiv.org/html/2612.11606v1) saw Push-T success fall from 92% at a 25-step goal to 31% at 50 steps and 17% at 75, then recover to 70% and 63% with a training-free planner that hops between nearby waypoints. Earlier [V-JEPA 2](https://arxiv.org/abs/2506.09985) robot results (65–80% pick-and-place with image goals, Meta's figures) still stand but are short-horizon.

**What an outsider can use.** Meta's [JEPA world-model code and checkpoints](https://github.com/facebookresearch/jepa-wms) (research licence; the robot video set is terabytes), Apache-licensed [EB-JEPA examples](https://github.com/facebookresearch/eb_jepa), and a small Push-T benchmark, [JEPA Dojo](https://github.com/halcdev/jepa-dojo), that generates data on a CPU.

**What the lab could test.** Rerun a released Push-T checkpoint with independent-action versus held-action search at identical budgets, and report model and search failures separately.
