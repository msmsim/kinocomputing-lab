---
kind: paradigm
question: q-004
paradigm: superconducting-logic
pin: false
---

**Superconducting logic: denser chips, still no cryogenic computer**

Superconducting logic encodes bits as single pulses of magnetic flux in Josephson-junction circuits cooled to a few kelvin, where switching is fast and can dissipate very little.

**Where it stands.** The measured progress is in fabrication, not systems. [imec](https://www.imec-int.com/en/press/imec-advances-scalable-superconducting-technology-world-first-nbtin-circuits-and-30nm) showed three-metal-level niobium-titanium-nitride circuits on a 300 mm line with a *design* density of 3.8 million junctions per cm² and 30 nm wires; the same release says the technology has "the potential" for 100 times CMOS's energy efficiency and 1,000 times its density, a projection, not a measurement, and one that must still be set against the refrigerator's power. In China, SIMIT published a [double-active-layer niobium process](https://doi.org/10.1088/1361-6668/aeaeb2); per the scan, it ran an adder, an 8-bit shift register and a divider above 100 GHz (we read the title, not the figures). Adiabatic variants (AQFP) are advancing mainly in layout software, with simulated or benchmark gains rather than chips.

**Money.** A VTT spin-out, [S-Transistors](https://www.electronicsweekly.com/news/business/superconducting-transistors-startup-raises-e2-6m-2026-09/), raised €2.6 million in August, for superconducting transistors to control quantum computers, not for general logic.

**What an outsider can use.** [JoSIM](https://github.com/JoeyDelp/JoSIM), an open Josephson-circuit simulator, with its [analysis tools](https://github.com/qedalab/josim-tools); foundry access at SEEQC and MIT Lincoln Laboratory.

**What the lab could test.** How much parameter spread a flux-pulse cell tolerates before it fails, in simulation, since headline energies are for perfect devices.

Checked 2 December 2026; first pass.
