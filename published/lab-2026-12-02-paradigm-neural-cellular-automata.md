---
kind: paradigm
question: q-004
paradigm: neural-cellular-automata
pin: false
---

**Neural cellular automata: tiny local rules that now solve mazes and Sudoku**

A neural cellular automaton (NCA) is a grid of identical cells that each update from their neighbours using one small learned neural network, so any global pattern has to emerge from local exchange alone.

**Where it stands.** The 2026 shift is from growing pretty shapes to reasoning. A [Google team](https://arxiv.org/abs/2609.36126) reports strictly local, asynchronous NCAs solving large mazes, Sudoku and ARC-AGI-1 puzzles, generalising to bigger grids, longer runs or parallel trials, and recovering from damage; it finds that this depends on training with sample replay and random perturbation. By the scan's account (we read the abstract, not the full text), that includes 100% on out-of-distribution mazes and 98.5% on out-of-distribution Sudoku with 2,048 random rollouts, so the cost of locality is paid in time and repeated trials. A separate [controlled study](https://arxiv.org/abs/2609.36797) found that, among 30 growing-pattern models passing the same short-horizon test, 8 of 10 trained only to grow drifted off-target by 4,096 steps, while every model trained to persist or regenerate held. Passing a test does not mean a stable pattern. Citations are still few, and no energy or wall-clock measurement exists, only FLOP estimates.

**What an outsider can use.** [CAX](https://github.com/maxencefaldor/cax) (JAX, MIT), [NCAtorch](https://github.com/mspitzna/NCAtorch) and a [browser simulator](https://www.neuralca.org/simulator). **Outside the US.** Fudan University (long-horizon retention), the University of Tokyo (repair dynamics), and NCA-driven [swarm morphogenesis](https://doi.org/10.48550/arxiv.2610.31900).

**What the lab could test.** Whether a tiny NCA trained only to grow keeps its shape for 4,096 steps, against one trained to persist, on a laptop.

Checked 2 December 2026; first pass.
