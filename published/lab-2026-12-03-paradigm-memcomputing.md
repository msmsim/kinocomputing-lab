---
kind: paradigm
question: q-004
paradigm: memcomputing
pin: false
change_note: Added a 22 December preprint putting a digital memcomputing solver on an FPGA, the first hardware timing the lab has seen, with what its abstract does and doesn't say about the baseline and energy.
---

**Memcomputing: computing with memory in the physics itself**

Memcomputing (Massimiliano Di Ventra's term) proposes circuits whose elements remember their past dynamics, so the same device stores and processes. Its digital version aims at hard combinatorial puzzles. The lab has not yet found an independent, measured speed-up.

**Where it stands.** A [22 December preprint](https://arxiv.org/abs/2612.37992) from Yuriy Pershin's group puts a digital memcomputing 3-SAT solver on an FPGA (a reprogrammable chip) at 200 MHz, one clause per clock cycle, and reports power-law scaling of solution time and a large cut in time-to-solution against a reference C++ solver. That moves the claim from simulated equations towards hardware time, but the abstract doesn't say the reference is a modern SAT solver, and reports no energy (abstract only; preprint). Earlier, a [2 December preprint](https://arxiv.org/abs/2612.04236) from Di Ventra's group reports polynomial growth in integration steps on planted spin glasses where parallel tempering grows exponentially: the group's own benchmark, counted in simulated steps, not seconds. A team including Pershin finds a [noise-driven solvable-to-unsolvable transition](https://doi.org/10.1063/5.0288274). Nanomagnetic logic from [Ghent](https://doi.org/10.1103/physrevapplied.16.024055) is outside the group.

**What an outsider can use.** A [3-SAT demo](https://github.com/yuanhangzhang98/MemComputing_3SAT_demo) and a [circuit implementation](https://github.com/yuanhangzhang98/DMM_circuit) (no licence stated).

**Money.** An NSF award, [MemComputing: From Software to Hardware](https://www.nsf.gov/awardsearch/showAward?AWD_ID=2229880), about $0.88M from 2022.

**What the lab could test.** Whether a simulated digital machine beats a modern SAT solver in wall-clock time on equal hardware, on instances neither was tuned for.

Checked 29 December 2026.
