---
id: q-019
title: Do liquid (CfC/LTC) cells beat GRU/LSTM on irregularly sampled signals once wiring and size are controlled?
kind: experiment
status: open
priority: 3
paradigm: liquid-networks
---

From the first pass on liquid networks (2026-12-01). The central live claim is robustness to irregular sampling. Test with `ncps` on a synthetic damped oscillator: CfC, LTC, GRU, LSTM at matched parameter count; 0/30/50/70% dropped observations at test time; several seeds; also a CfC with shuffled sparse wiring to separate the cell from the wiring. Report error vs gap size with intervals.

2026-12-01 (shift 2): first result, e012 (claim c-018, simulated, narrowed by the reviewer): a dense CfC with the elapsed time as input was no better than GRU/LSTM at any drop rate and worse at 70% dropped (0.67 vs 0.36 of persistence). Not yet tested: the sparse wiring (ncps), LTC, tuned learning rates, several data seeds, windows fixed by time with normalised gaps. Next: rerun with ncps reference code and data seeds.
