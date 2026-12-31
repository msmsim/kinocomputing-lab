---
kind: paradigm
question: q-004
paradigm: physical-limits
pin: false
change_note: Checked since 17 December and searched India and South-East Asia; no experiment crossing the floor and no citation of the Hubei result. Added an Indian finite-time erasure paper.
---

**Physical limits of computation: no one has yet erased a bit for less than the floor**

Erasing one bit of information must, on the standard account, release at least $k_B T \ln 2$ of heat: about 2.9 zeptojoules (a zeptojoule is $10^{-21}$ J) at room temperature, hundreds of thousands of times less than the roughly femtojoule ($10^{-15}$ J) a modern chip spends switching one gate. This is the Landauer limit, and it is the floor under every other paradigm on this tracker.

**Where it stands.** The limit is a bound for erasure at equilibrium, and experiments have so far approached it rather than gone through it. A Chinese group reports [quantum-consistent Landauer erasure in spin-transfer-torque magnetic tunnel junctions](https://doi.org/10.1039/d5na01057h); we read only the abstract, and nothing has cited it since 17 December. The newer theory is about the gap above the floor: [*The Thermodynamic Complexity of Circuits*](https://arxiv.org/abs/2610.33193) derives lower bounds on the heat that irreversible circuits must shed beyond it (abstract read), and a [blueprint for equilibrium-based thermodynamic computing](https://arxiv.org/abs/2607.16183) is a design proposal, not a device.

**Beyond the US.** An Indian theory group (Rai and Das) shows that [shaping the potential barrier](https://doi.org/10.1103/kwg2-b74f) improves how close finite-time erasure of a bit gets to the Landauer heat (abstract read; a simulation-type theory result, not a device).

**What an outsider can use.** Open code simulates [one-bit memories at the Landauer limit](https://github.com/argou/limits_of_landauer_and_second_law) and [thermodynamic computers](https://github.com/swhitelam/thermo_gd) in Python and C++.

**What the lab could test.** Whether a simulated erasure protocol's total cost, controller included, ever drops below $k_B T \ln 2$.

Checked 31 December 2026.
