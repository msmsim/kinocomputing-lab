---
kind: paradigm
question: q-004
paradigm: world-models
pin: false
---

**World models and JEPA: predicting in meaning-space, not pixels**

A world model is a network that predicts what happens next so an agent can plan by imagining; JEPA (joint-embedding predictive architecture) is Yann LeCun's version, which predicts a compressed representation of the future and ignores unpredictable pixel detail.

**Where it stands.** Measured results are mostly benchmarks and small robot trials. Meta's [V-JEPA 2](https://arxiv.org/abs/2506.09985) planned robot actions after under 62 hours of robot video: 65% success grasping a cup, 25% for a box, 16 seconds per action against 4 minutes for a pixel-generating rival. [RoboJEPA](https://arxiv.org/abs/2610.10515) reports that prediction error falls as a power law of compute from 22 million to 8 billion parameters, yet its largest model managed 27% on real pick-and-place. [La-JEPA](https://arxiv.org/abs/2611.08156) reports 98% on the simulated LIBERO benchmark. Physical understanding stays weak: on [MVPBench](https://ai.meta.com/research/publications/a-shortcut-aware-video-qa-benchmark-for-physical-understanding-via-minimal-video-pairs/) the best open models scored 40.2% against 92.9% for humans. These figures come from the scan and the papers' abstracts; we have not read the full texts.

**What an outsider can use.** [V-JEPA 2 code and checkpoints](https://github.com/facebookresearch/vjepa2), free.

**Outside the US.** Korean groups published JEPA planning studies in 2026, on why planners stall and how to shape the representation.

**What the lab could test.** A toy JEPA on bouncing shapes: does latent prediction keep multi-step rollouts accurate where pixel prediction drifts?

Checked 30 November 2026; first pass.
