---
kind: paradigm
question: q-004
paradigm: embodied-cognition
pin: false
emphasis: discrete-continuous-seam
change_note: Added two conference results from 9 December (a soft panel sensing an obstacle through its own dynamics; a simulated hopper) and more open code; the pneumatic-arm and origami numbers are unchanged.
---

**Morphological computation: letting a soft body do part of the thinking**

Embodied cognition holds that intelligence is not only in the brain: a body's shape, materials and contact with the world do work a controller would otherwise do. Morphological computation treats a deformable body as a computer.

**Where it stands.** Small, task-specific results, and a few more of them. In a [pneumatic soft arm](https://arxiv.org/abs/2609.02157), independently sealed pouches cut median bending-angle error from 0.842 to 0.148 over 36 matched trials. An [origami arm](https://arxiv.org/abs/2609.20970) told which side a hidden weight sat on from one shake: 78 of 80 trials at 100 g, 54 of 80 at 20 g. New, from 9 December conference abstracts: a [soft panel](https://asmedigitalcollection.asme.org/SMASIS/proceedings-abstract/SMASIS2026/89862/V001T08A003/1239832) ran standard memory-and-nonlinearity tasks and located an aluminium bar in water from its own dynamics (no accuracy given), and a [simulated hopper](https://asmedigitalcollection.asme.org/SMASIS/proceedings-abstract/SMASIS2026/89862/V001T08A002/1239839) with nonlinear compliance cut tracking error by at least 50%, even outside its training range. The standing objection ([Müller and Hoffmann](https://direct.mit.edu/artl/article/23/1/1/2858/What-Is-Morphological-Computation-On-How-the-Body)) is that this is morphology helping perception, not computing; energy of pumps and readout is unreported. Figures are from abstracts, not full texts.

**What an outsider can use.** [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) for mechanical reservoirs, [SoftArmRC](https://github.com/GazzolaLab/SoftArmRC), [SoftZoo](https://github.com/zswang666/softzoo).

**What the lab could test.** A damped spring chain shaken with hidden masses and a linear readout: how does accuracy fall as the mass difference shrinks?

Checked 14 December 2026.
