---
kind: paradigm
question: q-004
paradigm: embodied-cognition
emphasis: discrete-continuous-seam
pin: false
change_note: Added a December robot that navigates with no digital processor in its feedback loop; the earlier numbers are unchanged.
---

**Morphological computation: letting a soft body do part of the thinking**

Embodied cognition holds that intelligence is not only in the brain: a body's shape, materials and contact with the world do work a controller would otherwise do. Morphological computation treats a deformable body as a computer.

**Where it stands.** Small, task-specific results, and now one with the digital processor removed. In a [pneumatic soft arm](https://arxiv.org/abs/2609.02157), independently sealed pouches cut median bending-angle error from 0.842 to 0.148 over 36 matched trials. An [origami arm](https://arxiv.org/abs/2609.20970) told which side a hidden weight sat on from one shake: 78 of 80 trials at 100 g, 54 of 80 at 20 g. New on 21 December: a [mechanical metamaterial](https://arxiv.org/abs/2612.33876v1) with a few embedded sensors acts as a tactile sensor, and on a three-wheeled robot its deformation, read through a few variable resistors in an analog circuit, steers the machine with no digital processor in the loop; the gains were trained offline (abstract only; no trial counts seen). The standing objection ([Müller and Hoffmann](https://direct.mit.edu/artl/article/23/1/1/2858/What-Is-Morphological-Computation-On-How-the-Body)) is that this is morphology helping perception, not computing; pump and readout energy goes unreported.

**What an outsider can use.** [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) for mechanical reservoirs, [SoftArmRC](https://github.com/GazzolaLab/SoftArmRC), [SoftZoo](https://github.com/zswang666/softzoo).

**What the lab could test.** A damped spring chain shaken with hidden masses and a linear readout: how does accuracy fall as the mass difference shrinks?

Checked 26 December 2026.
