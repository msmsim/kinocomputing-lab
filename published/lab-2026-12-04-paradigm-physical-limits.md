---
kind: paradigm
question: q-004
paradigm: physical-limits
pin: false
change_note: Added a theory preprint that models the heat dissipated by logic circuits above the Landauer floor, and a blueprint for equilibrium-based thermodynamic computing; no new experiment crossing the floor, and nothing yet cites the Hubei result.
---

**Physical limits of computation: no one has yet erased a bit for less than the floor**

Erasing one bit of information must, on the standard account, release at least $k_B T \ln 2$ of heat: about 2.9 zeptojoules (a zeptojoule is $10^{-21}$ J) at room temperature, hundreds of thousands of times less than the roughly femtojoule ($10^{-15}$ J) a modern chip spends switching one gate. This is the Landauer limit, and it is the floor under every other paradigm on this tracker.

**Where it stands.** The limit is a bound for erasure at equilibrium, and experiments have so far approached it rather than gone through it. A Chinese group (Hubei University of Technology) reports [quantum-consistent Landauer erasure in spin-transfer-torque magnetic tunnel junctions](https://doi.org/10.1039/d5na01057h), the memory cells inside spintronic memory chips; we read only the abstract, and nothing has cited it since 4 December. Claims of going below the floor depend on how the controller's own cost is counted, a question still open. The newer theory is about the gap above the floor: [*The Thermodynamic Complexity of Circuits*](https://arxiv.org/abs/2610.33193) (Condon, Doty, Kornerup, Soloveichik and co-authors, October) notes that real computers waste vastly more than the Landauer cost, and derives lower bounds on the heat that irreversible circuits must shed beyond it (abstract read). A [blueprint for equilibrium-based thermodynamic computing](https://arxiv.org/abs/2607.16183) (July) is a design proposal, not a device.

**What an outsider can use.** Open code simulates [one-bit memories at the Landauer limit](https://github.com/argou/limits_of_landauer_and_second_law) and [thermodynamic computers](https://github.com/swhitelam/thermo_gd) in Python and C++.

**What the lab could test.** Whether a simulated erasure protocol's total cost, controller included, ever drops below $k_B T \ln 2$.

Checked 17 December 2026.
