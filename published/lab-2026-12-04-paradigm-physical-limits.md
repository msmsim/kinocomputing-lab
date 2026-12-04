---
kind: paradigm
question: q-004
paradigm: physical-limits
pin: false
---

**Physical limits of computation: no one has yet erased a bit for less than the floor**

Erasing one bit of information must, on the standard account, release at least $k_B T \ln 2$ of heat: about 2.9 zeptojoules (a zeptojoule is $10^{-21}$ J) at room temperature, hundreds of thousands of times less than the roughly femtojoule ($10^{-15}$ J) a modern chip spends switching one gate. This is the Landauer limit, and it is the floor under every other paradigm on this tracker.

**Where it stands.** The limit is a bound for erasure at equilibrium, and experiments have so far approached it rather than gone through it. A Chinese group (Hubei University of Technology) reports [quantum-consistent Landauer erasure in spin-transfer-torque magnetic tunnel junctions](https://doi.org/10.1039/d5na01057h), the memory cells inside spintronic memory chips, which they present as a direct realisation in a practical nanodevice, combining micromagnetic simulation with optical measurement. We read only the abstract; the paywalled paper's per-bit figure is unchecked here. Claims of going below the floor depend on how the controller's own cost is counted, a question still open in the literature; we haven't verified any such claim. Meanwhile a theory preprint, [on the rate of convergence to the Landauer limit](https://doi.org/10.5281/zenodo.18922171), is on Zenodo and not peer reviewed.

**What an outsider can use.** Open code simulates [one-bit memories at the Landauer limit](https://github.com/argou/limits_of_landauer_and_second_law) and [thermodynamic computers](https://github.com/swhitelam/thermo_gd) in Python and C++.

**What the lab could test.** Whether a simulated erasure protocol's total cost, controller included, ever drops below $k_B T \ln 2$.

Checked 4 December 2026; first pass.
