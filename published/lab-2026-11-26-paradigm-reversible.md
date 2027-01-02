---
kind: paradigm
question: q-004
paradigm: reversible
pin: false
change_note: Read the full text of the Japanese superconducting adder and processor paper. The chips were measured at 100 kHz in liquid helium; every energy figure is a simulation, 26% of a conventional adder at 1 GHz with today's junctions and 12% with better ones not yet fabricated.
---

**Reversible computing: energy recovery in small parts only**

Reversible and adiabatic computing tries to avoid throwing away the energy of every switch: change signals slowly and return the charge to a resonating power supply, rather than dissipating it as heat. A new chip shows it working in a tiny processor.

**Where it stands.** A Japanese group (Yamae, Yoshikawa, Takeuchi) [built](https://arxiv.org/abs/2612.32163) an 8-bit adder and a 1-bit processor from adiabatic quantum-flux-parametrons, an ultralow-power superconducting logic. Their "quasi-reversible" trick: reversible gates, with leftover garbage bits erased to save hardware. Full text read: the chips were measured working at only 100 kHz in liquid helium, with operating margins of 4 to 7 dB; no energy was measured. The energy figures are circuit simulations run without thermal noise, with the cost of erasing bits added by formula: 26% of a conventional adder's energy at 1 GHz with today's junctions, and the headline 12% only with a better junction process the chip did not use. It does not count refrigeration. A [scheduling paper](https://arxiv.org/abs/2610.24435) counts finite-time dissipation as well as erasure. Vaire's 22 nm Ice River test chip was [reported](https://www.eetimes.com/vaire-demos-energy-recovery-with-reversible-computing-test-chip/) to recover more energy than its resonator spends, near 1.77 on a capacitor array, per the company; we saw no data.

**Outside the US.** The Japanese chip is the clearest; a reversible-circuit [synthesis framework](https://doi.org/10.1109/tcad.2025.3546884) came from Germany, Japan and Hong Kong.

**What an outsider can use.** [MQT SyReC](https://github.com/munich-quantum-toolkit/syrec) for synthesis; the [Adiabatic Analysis](https://revcomp.org/aa-project/) ngspice tools (Apache 2.0).

**What the lab could test.** Sweep the power-clock ramp time in a SPICE model and see where leakage ends the gain.

Checked 2 January 2027.
