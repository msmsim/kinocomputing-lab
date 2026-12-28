---
kind: paradigm
question: q-004
paradigm: superconducting-logic
pin: false
change_note: Added a December 2026 demonstration of a quasi-reversible adder and one-bit microprocessor in AQFP, with its energy figure labelled as simulated; no new measurement of the refrigerator-inclusive comparison.
---

**Superconducting logic: denser chips, still no cryogenic computer**

Superconducting logic encodes bits as single pulses of magnetic flux in Josephson-junction circuits cooled to a few kelvin, where switching is fast and can dissipate very little, before the refrigerator is counted.

**Where it stands.** Measured circuits are small but real. A Chinese [double-active-layer niobium process](https://doi.org/10.1088/1361-6668/aeaeb2) measured dividers at 136.8 and 108.4 GHz and a working 8-bit shift register at roughly 4×10⁵ junctions per cm²; imec's 3.8 million is a design density, not a measured circuit. A 16-bit [flux-pulse memory](https://synapsesocial.com/papers/6b1a42059f3160adcb5f2bba) ran at 45 Gb/s with 320 junctions and 2.51 fJ per bit. The adiabatic AQFP family was [shown working to 5 GHz](https://ieeexplore.ieee.org/document/11674122); flux-pulse cells have [run at 16 millikelvin](https://doi.org/10.1587/transele.2025sep0002) on under 0.5 µW, aimed at qubit control; a [Josephson neuron](https://arxiv.org/abs/2612.09609) measured a logistic response at 4.2 K within 5%. The lab's [own arithmetic](https://www.kinocomputing.com/lab-2026-12-13-superconducting-logic-and-the-fridge) shows AQFP's lead over silicon shrinking from tens of times to a few times or less once a small cryocooler is counted.

**What an outsider can use.** [JoSIM](https://github.com/JoeyDelp/JoSIM) (MIT), the [RSFQlib](https://github.com/sunmagnetics/RSFQlib) cell library, and [FluxSynth](https://github.com/Single-Flux-Quantum/fluxsynth) for synthesis.

**What the lab could test.** How far a transmission line's operating margin survives device spread, in JoSIM.

Checked 14 December 2026.
