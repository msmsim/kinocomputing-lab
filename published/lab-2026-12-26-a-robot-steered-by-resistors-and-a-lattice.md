---
kind: notebook
question: q-004
paradigm: embodied-cognition
emphasis: discrete-continuous-seam
title_drafts: A mechanical lattice does a robot's nonlinear thinking | Where a robot's computing happens when it has no processor | Physical reservoir computing leaves the benchmark and drives | The digital part of this robot ends at the factory
---

**A robot steered by a squashable lattice and three dials**

A December preprint describes a small wheeled robot that avoids obstacles with no digital processor in its feedback loop. The nonlinear step, the part of a controller that turns "pressed here, this hard" into a useful turning response, is done by a deformable mechanical metamaterial, a patterned structure whose bending carries the signal. What remains is a few variable resistors in an analog circuit.

The idea behind it is physical reservoir computing: take a fixed physical system whose dynamics are rich enough, let it transform the input, and train only a simple linear readout on its outputs. Most such work stays on benchmark tasks. In the [paper](https://arxiv.org/abs/2612.33876v1) (a preprint; we've seen only the abstract) the authors first show that a metamaterial with a few embedded sensors and a linear readout works as a distributed touch sensor. Then they mount it on a three-wheeled platform, so contact deforms the lattice, the deformation passes through the readout, and the result drives the wheels. The readout gains are trained offline and then set in hardware, so reprogramming the robot means turning dials, not shipping code.

The digital era's boundary shows up here in an unusual place. The computer is still there, but only at training time; at run time the continuous physics does the computing and an analog circuit finishes it. That makes the robot a clean example of where the discrete-to-continuous seam can sit: the choice of which resistor values to use is a number, set once, and everything after is a continuous process.

What we can't say: the abstract gives no trial counts, success rates, speeds or energy figures, and we don't know how the robot compares with a conventional bump-sensor controller on a microcontroller. A fair test would measure obstacle courses passed against that baseline, and count the energy of training and of the sensing electronics too. For now it shows that the closed loop is possible, not that it's competitive.

For anyone wanting to experiment, [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) simulates mechanical reservoirs, including kirigami and bistable structures.
