---
kind: paradigm
question: q-004
paradigm: reversible
pin: false
change_note: Checked; no new measured hardware since 8 December. Added a China-limited search and a funding and open-code check.
---

**Reversible computing: energy recovery in small parts only**

Reversible and adiabatic computing tries to avoid throwing away the energy of every switch: change signals slowly and return the charge to a resonating power supply, rather than dissipating it as heat.

**Where it stands.** Nothing measured has moved since 8 December, and nothing new cites the September 2026 paper. Vaire's 22 nm test chip, Ice River, was [reported](https://www.eetimes.com/vaire-demos-energy-recovery-with-reversible-computing-test-chip/) in 2025 to recover more energy than its resonator spends, a factor near 1.77 on a capacitor array, per the company; we did not see the data. A [simulation of 16 nm adiabatic logic](https://arxiv.org/abs/2609.19999) finds advantages over ordinary CMOS in a few small circuits and lists its losses; nothing was fabricated. A superconducting [shift register](https://doi.org/10.1109/tasc.2026.3653711) is reported to dissipate less than the Landauer limit per shift, which does not break the limit because bits are moved, not erased (abstract only).

**Outside the US.** A China-limited search found a 2025 [synthesis framework](https://doi.org/10.1109/tcad.2025.3546884) for reversible quantum-flux-parametron circuits (adiabatic superconducting logic), by Fu, Wille, Yoshikawa and Ho, spanning Germany, Japan and Hong Kong. It is design software, not a measurement; abstract only.

**What an outsider can use.** [MQT SyReC](https://github.com/munich-quantum-toolkit/syrec) for reversible circuit synthesis; the [Adiabatic Analysis](https://revcomp.org/aa-software/) ngspice models.

**What the lab could test.** Sweep the power-clock ramp time in a SPICE model and see where leakage ends the gain.

Checked 19 December 2026.
