---
id: q-019
title: Do liquid (CfC/LTC) cells beat GRU/LSTM on irregularly sampled signals once wiring and size are controlled?
kind: experiment
status: open
priority: 3
paradigm: liquid-networks
---

From the first pass on liquid networks (2026-12-01). The central live claim is robustness to irregular sampling. Test with `ncps` on a synthetic damped oscillator: CfC, LTC, GRU, LSTM at matched parameter count; 0/30/50/70% dropped observations at test time; several seeds; also a CfC with shuffled sparse wiring to separate the cell from the wiring. Report error vs gap size with intervals.
