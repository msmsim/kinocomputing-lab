---
kind: paradigm
question: q-004
paradigm: embodied-cognition
pin: false
---

**Morphological computation: letting a soft body do part of the thinking**

Embodied cognition holds that intelligence is not only in the brain: a body's shape, materials and contact with the world do work that a controller would otherwise do. Morphological computation is the engineering version, treating a deformable body as a computer.

**Where it stands.** The claim is moving from slogan to measurement. In a [five-pouch pneumatic soft arm](https://arxiv.org/abs/2609.02157), independently sealed pouches cut median error in estimating the bending angle from 0.842 to 0.148 (82%) over 36 matched trials, and two well-placed sensors recovered 97.6% of the gain. An [origami soft arm](https://arxiv.org/abs/2609.20970) told which side a hidden weight was on from one shake: 78 of 80 held-out trials with embedded sensors for a 100 g payload, falling to 54 of 80 at 20 g. A [simulated co-optimisation study](https://arxiv.org/html/2608.00484) improved soft reservoirs by 33.7% on average, reaching 90.9% of a digital reference; no hardware yet. A standing objection is that much of what is called morphological computation is really morphology helping control or perception ([Müller and Hoffmann](https://direct.mit.edu/artl/article/23/1/1/2858/What-Is-Morphological-Computation-On-How-the-Body)). Energy is rarely measured. Figures are from the scan and abstracts, not full texts.

**What an outsider can use.** [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) for mechanical reservoirs, [SoftZoo](https://github.com/zswang666/softzoo) for soft-body design, both free.

**Outside the US.** Thai-affiliated work, with Poramate Manoonpong among the authors, covers soft crawling robots and embodied timing in robot teams.

**What the lab could test.** A damped spring chain "shaken" with hidden masses, a linear readout, and how the result degrades as the payload difference shrinks.

Checked 1 December 2026; first pass.
