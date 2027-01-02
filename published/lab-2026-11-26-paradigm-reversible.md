---
kind: paradigm
question: q-004
paradigm: reversible
pin: false
change_note: New since 19 December - a Japanese superconducting adder and one-bit processor built to recover energy; the energy gain is a simulation. Added a scheduling paper and open synthesis tools.
---

**Reversible computing: energy recovery in small parts only**

Reversible and adiabatic computing tries to avoid throwing away the energy of every switch: change signals slowly and return the charge to a resonating power supply, rather than dissipating it as heat. A new chip shows it working in a tiny processor.

**Where it stands.** A Japanese group (Yamae, Yoshikawa, Takeuchi) [built](https://arxiv.org/abs/2612.32163) an 8-bit adder and a 1-bit processor from adiabatic quantum-flux-parametrons, an ultralow-power superconducting logic. Their "quasi-reversible" trick: use reversible gates but deliberately erase the leftover garbage bits, trading some energy for much less hardware. The headline, an adder using 12% of a conventional one's energy at 1 GHz, is a simulation that assumes better Josephson junctions than exist now (abstract only; a research-agent summary put the measured speed at low kilohertz, unchecked). A [scheduling paper](https://arxiv.org/abs/2610.24435) counts finite-time dissipation as well as erasure. Vaire's 22 nm Ice River test chip was [reported](https://www.eetimes.com/vaire-demos-energy-recovery-with-reversible-computing-test-chip/) to recover more energy than its resonator spends, near 1.77 on a capacitor array, per the company; we saw no data. A [16 nm adiabatic simulation](https://arxiv.org/abs/2609.19999) fabricated nothing.

**Outside the US.** The Japanese chip is the clearest; a reversible-circuit [synthesis framework](https://doi.org/10.1109/tcad.2025.3546884) came from Germany, Japan and Hong Kong. The UKRI search was down, so no UK or EU funding was checked.

**What an outsider can use.** [MQT SyReC](https://github.com/munich-quantum-toolkit/syrec) for synthesis; the [Adiabatic Analysis](https://revcomp.org/aa-project/) ngspice tools (Apache 2.0).

**What the lab could test.** Sweep the power-clock ramp time in a SPICE model and see where leakage ends the gain.

Checked 2 January 2027.
