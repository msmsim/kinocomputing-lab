---
kind: paradigm
question: q-004
paradigm: memcomputing
pin: false
change_note: Added a 2 December preprint from the same group reporting polynomial scaling on planted spin-glass instances against exponential scaling for two rival methods, and what that does and does not show.
---

**Memcomputing: computing with memory in the physics itself**

Memcomputing (Massimiliano Di Ventra's term) proposes circuits whose elements remember their past dynamics, so the same device stores and processes. Its digital version aims at hard combinatorial puzzles, and the pitch is that such circuits settle into a solution where a clocked processor would search. The lab has not yet found an independent, measured speed-up.

**Where it stands.** A [2 December preprint](https://arxiv.org/abs/2612.04236) from Di Ventra's group reports that on fully connected spin glasses with planted solutions, the median number of integration steps to reach a ground state grows polynomially with size, up to the sizes tested, while parallel tempering and the dynamical Ising machines tested grow exponentially. Two cautions: it is the group's own benchmark, and the cost counted is integration steps of simulated equations, not seconds or joules. A team including Yuriy Pershin finds a [solvable-to-unsolvable transition driven by noise-induced chaos](https://doi.org/10.1063/5.0288274). These machines are simulated differential equations, so any speed-up is a statement about simulation. Outside it: nanomagnetic logic from [Ghent](https://doi.org/10.1103/physrevapplied.16.024055) and a related [hybrid sampling](https://doi.org/10.48550/arxiv.2410.22625) line from Japan. Abstracts only.

**What an outsider can use.** Small open demos: a [3-SAT solver demo](https://github.com/yuanhangzhang98/MemComputing_3SAT_demo) and a [circuit implementation](https://github.com/yuanhangzhang98/DMM_circuit) (no licence stated).

**Money.** An NSF RAISE award, [MemComputing: From Software to Hardware](https://www.nsf.gov/awardsearch/showAward?AWD_ID=2229880), about $0.88M from 2022.

**What the lab could test.** Whether a simulated digital machine beats a modern SAT or spin-glass solver in wall-clock time on equal hardware, on instances neither was tuned for.

Checked 15 December 2026.
