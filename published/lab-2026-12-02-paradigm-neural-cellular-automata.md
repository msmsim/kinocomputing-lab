---
kind: paradigm
question: q-004
paradigm: neural-cellular-automata
pin: false
change_note: Added two December preprints: a cellular automaton that learns to solve large Boolean satisfiability problems from its own failed searches, and one that treats morphogenesis as attractor dynamics.
---

**Neural cellular automata: tiny local rules that now solve mazes and Sudoku**

A neural cellular automaton (NCA) is a grid of identical cells that each update from their neighbours using one small learned neural network, so any global pattern has to emerge from local exchange alone.

**Where it stands.** The 2026 shift is from growing pretty shapes to reasoning. A [Google team](https://arxiv.org/abs/2609.36126) reports strictly local NCAs solving mazes, Sudoku and ARC-AGI-1 puzzles. In its tables an NCA scores 100% on out-of-distribution mazes up to 201×201 and 98.5% on out-of-distribution Sudoku, but that Sudoku score picks the most confident of 2,048 parallel rollouts; with one rollout it scores 66.1%. It is not best everywhere: on Sudoku-Extreme a recursive-model baseline reaches 98.8% against 92.7%, and on ARC-AGI-1 a looped vision transformer beats the NCA. A [controlled study](https://arxiv.org/abs/2609.36797) found 8 of 10 grow-only models off-target by 4,096 steps, while all persist- and regenerate-trained models held. No energy or wall-clock measurement exists, only FLOP estimates.

**Outside the US.** In Japan, Omija, Takadama and Iba [relate NCAs to ConvLSTM](https://doi.org/10.1162/isal.a.992); in Korea, a group [opens up a trained Neural Particle Automaton](https://arxiv.org/abs/2612.09387v1) to see what it computes. Others test NCAs as cheap [PDE time-steppers](https://doi.org/10.48550/arxiv.2608.30328) and for [sea-level prediction](https://doi.org/10.1109/acsos-c70952.2026.00070).

**What an outsider can use.** [CAX](https://github.com/maxencefaldor/cax) (JAX, MIT), [NCAtorch](https://github.com/mspitzna/NCAtorch) and a [browser simulator](https://www.neuralca.org/simulator).

**What the lab could test.** Whether a tiny NCA trained only to grow keeps its shape for 4,096 steps, against one trained to persist.

Checked 15 December 2026; no new citations of the Google paper had appeared.
