---
kind: paradigm
question: q-004
paradigm: world-models
pin: false
change_note: Added a week of new JEPA planning results (abstract-level) and the open small-scale libraries; the earlier finding that search, not the model, causes many failures still stands.
title_drafts: World models and JEPA: benchmarks climb, the planner still decides | World models: new scores in simulation, a camera result that beats Dreamer | JEPA world models: strong on camera pixels, weaker on tidy maps
---

**World models and JEPA: better scores, mostly on simulated benchmarks**

A world model is a network that predicts what happens next so an agent can plan by imagining; JEPA (joint-embedding predictive architecture) predicts a compressed representation of the future and ignores unpredictable pixel detail.

**Where it stands.** A burst of mid-December preprints, all in simulation and all abstract-level reads. [DreamJEPA](https://arxiv.org/abs/2612.37926) beat DreamerV3, a pixel-reconstructing world model, on camera-based driving tasks (68.7% against 47.3% interquartile-mean success) but trailed it on tidy bird's-eye-view maps (77.3% against 88.5%): dropping pixel detail helps most when the pixels are messy. [Res-JEPA](https://arxiv.org/abs/2612.30832) predicts only the change an action causes and reports a higher average success on four planning benchmarks; we did not verify its figures. The earlier [planner-controlled evaluation](https://arxiv.org/abs/2611.41001), which attributed most failures to search, has no citing papers yet, so it stands unreplicated.

**Outside the US.** Our Japan, Korea and Taiwan search was rate-limited tonight and returned nothing; the new papers above are mostly Chinese or European groups.

**What an outsider can use.** Small, permissive libraries: [stable-worldmodel](https://github.com/galilai-group/stable-worldmodel) (MIT) and [PyTorch World](https://latent-horizon.github.io/pytorch-world/) (Apache 2.0), plus Meta's [checkpoints](https://github.com/facebookresearch/jepa-wms) (non-commercial licence).

**What the lab could test.** Whether a tiny JEPA's latent can be decoded for velocity, and whether its predicted-latent error ranks continuations better than a constant guess.

Checked 25 December 2026.
