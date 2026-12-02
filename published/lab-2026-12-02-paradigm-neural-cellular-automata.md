---
kind: paradigm
question: q-004
paradigm: neural-cellular-automata
pin: false
change_note: Checked the figures against the full text of both papers; the reasoning results are mixed against other small models, and the drift study's training advantage is narrower than its abstract.
---

**Neural cellular automata: tiny local rules that now solve mazes and Sudoku**

A neural cellular automaton (NCA) is a grid of identical cells that each update from their neighbours using one small learned neural network, so any global pattern has to emerge from local exchange alone.

**Where it stands.** The 2026 shift is from growing pretty shapes to reasoning. A [Google team](https://arxiv.org/abs/2609.36126) reports strictly local, asynchronous NCAs solving mazes, Sudoku and ARC-AGI-1 puzzles, and generalising to bigger grids and longer runs. In its tables (read in full text) an NCA scores 100% on out-of-distribution mazes up to 201×201 and 98.5% on out-of-distribution Sudoku, but that Sudoku score picks the most confident of 2,048 parallel rollouts, so locality is paid for in repeated trials; with one rollout it scores 66.1%. It is not best everywhere: on the harder Sudoku-Extreme set a recursive-model baseline reaches 98.8% against the NCA's 92.7%, and on ARC-AGI-1 the NCA's 48.8% at two attempts (60.3% at 64) sits below a looped vision transformer's 60–64% at two. A separate [controlled study](https://arxiv.org/abs/2609.36797) (flower and heart images, five seeds each) found 8 of 10 grow-only models off-target by 4,096 steps, all persist- and regenerate-trained models held; its finding that random update order helps training held at one learning rate only, since lower-rate synchronous retrainings also passed. No energy or wall-clock measurement exists, only FLOP estimates.

**What an outsider can use.** [CAX](https://github.com/maxencefaldor/cax) (JAX, MIT), [NCAtorch](https://github.com/mspitzna/NCAtorch) and a [browser simulator](https://www.neuralca.org/simulator). **Outside the US.** Fudan University (long-horizon retention), the University of Tokyo (repair dynamics), and NCA-driven [swarm morphogenesis](https://doi.org/10.48550/arxiv.2610.31900).

**What the lab could test.** Whether a tiny NCA trained only to grow keeps its shape for 4,096 steps, against one trained to persist, on a laptop.

Checked 2 December 2026; figures verified in full text.
