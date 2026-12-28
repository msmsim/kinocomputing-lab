# Neural cellular automata / self-organising systems

First pass 2026-12-02 (from the round-up entry; no earlier file).

## Found
- Etcheverry et al. (Google Paradigms of Intelligence, 2026-09-28) arXiv 2609.36126 "Reasoning with Neural Cellular Automata": strictly local, asynchronous NCAs solve mazes, Sudoku, ARC-AGI-1; generalise to larger grids/longer rollouts/parallel trials; need sample replay and stochastic perturbation in training. Abstract read; numbers (100% Maze-OOD, 98.5% Sudoku-OOD at 2,048 rollouts, 60.3% ARC Pass@64) are from the Exa scan, not checked in the full text.
- Shi et al. (Fudan) arXiv 2609.36797: asynchronous training 10/10 vs synchronous 3/10 on short-horizon quality; all ten retain target 4,096 steps; among 30 models passing the same reconstruction test, 8/10 grow-trained go off-target at 4,096 steps. Abstract read, confirmed.
- Tokyo group (PMC13512756; arXiv 2607.15726): information dynamics of repair; repair depends on small distributed updates. Scan only.
- Regional (openalex, rest of world): Verma/Tzes/Ferrante swarm morphogenesis with NCA (arXiv 2610.31900, UAE/NYUAD-linked); Falcao et al., Brazil, NCA image compression (2025); Rittikar & Ramanna, Canada, NCA for low-resource MT (2026).
- Citation trail (openalex-cites of 2609.36126): Hoover et al. 2611.17309 "Classical Energies Learn to Reason 1,000x Faster than Looped Models"; Wu et al. 2611.01441; LoopSight 2611.28575. Few citations yet (≤4).
- Money: NSF search returned nothing relevant (no NCA-specific grants found). arXiv 403 and S2 busy tonight, so s2 not obtained; OpenAlex used.
- Outsider: CAX (JAX, MIT), NCAtorch, neuralca.org simulator, Growing-NCA PyTorch repos.
## Leads
- Cheap experiment: retention at 4,096 steps, grow-trained vs persist-trained 32x32 NCA (small enough for a runner).
- Founding story for the ledger: Distill "Growing CA" (2020) self-repair; later work says repair depends on training with damaged states.

## 2026-12-28 (shift 2): regional lens, money, outsiders
Europe/UK OpenAlex since 2025 (the earlier 400 on the country list is not repeated): Etcheverry et al., "Reasoning with Neural Cellular Automata" (Sep 2026; arXiv 2609.36126); Béna, Faldor, Goodman, Cully (Imperial), "A Path to Universal NCAs" (GECCO 2025); Kalkhof et al. (Germany), Diff-NCA, 336k-parameter diffusion models for pathology slices; Pajouheshgar et al. "NCA: from cells to pixels" (2026); Stovold (UK), "identity" layer for NCA stability. OpenAIRE found no NCA-specific funded project. GitHub unreachable from the sandbox (api.github.com denied), so open code is unchecked.
