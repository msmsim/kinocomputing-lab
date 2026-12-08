---
kind: paradigm
question: q-004
paradigm: reversible
pin: false
change_note: Checked; no new measured hardware since 26 November. Added a July 2026 theory proposal for reversible logic by quantum coherence and the regional check.
---

**Reversible computing: energy recovery in small parts only**

Reversible and adiabatic computing tries to avoid throwing away the energy of every switch: change signals slowly and return the charge to a resonating power supply, rather than dissipating it as heat.

**Where it stands.** Nothing measured has moved since 26 November. Vaire's 22 nm test chip, Ice River, was [reported](https://www.eetimes.com/vaire-demos-energy-recovery-with-reversible-computing-test-chip/) in 2025 to recover more energy than it spends in its resonator on a capacitor array (a factor near 1.77, per the company; we did not see the data). A September 2026 [simulation of 16 nm adiabatic logic](https://arxiv.org/abs/2609.19999) finds advantages over ordinary CMOS in a few small circuits and lists its sources of loss; nothing was fabricated. A superconducting [shift register](https://doi.org/10.1109/tasc.2026.3653711) is reported to dissipate less than the Landauer limit per shift, which does not break the limit because bits are moved, not erased (abstract only). New on the theory side: a July 2026 [proposal](https://doi.org/10.48550/arxiv.2607.06219) by Daniel Loss for classical reversible logic carried out by quantum coherence, and a [study of the thermodynamic complexity of circuits](https://doi.org/10.48550/arxiv.2610.33193) asking how much heat above the Landauer limit logically irreversible steps cost. Both are abstracts we read, with no hardware.

**What an outsider can use.** [MQT SyReC](https://github.com/munich-quantum-toolkit/syrec) for reversible circuit synthesis; the [Adiabatic Analysis](https://revcomp.org/aa-software/) ngspice models.

**What the lab could test.** Sweep the power-clock ramp time in a SPICE model and see where leakage ends the gain.

Checked 8 December 2026. The UKRI search found only a 2009 workshop and a programming-language studentship on reversibility: no public UK funding for reversible hardware that we could find.
