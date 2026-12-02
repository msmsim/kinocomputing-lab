---
kind: notebook
question: q-004
section: tracker
---

**Superconducting chips: "3.8 million junctions" is a design number**

When imec announced a superconducting circuit with 3.8 million Josephson junctions per square centimetre, the number was the density the circuit was *designed* to have, not a count of working junctions on a chip. That is a real fabrication result, and a normal way to talk about a process, but it is easy to read as more.

Superconducting logic stores a bit as a pulse of magnetic flux in a loop broken by a Josephson junction, a thin barrier between two superconductors, and runs near 4 kelvin. The [imec release](https://www.imec-int.com/en/press/imec-advances-scalable-superconducting-technology-world-first-nbtin-circuits-and-30nm), presented at the Applied Superconductivity Conference, says the team made a three-metal-level niobium-titanium-nitride circuit on a 300 mm wafer line with a "circuit design density" of 3.8 million junctions per cm², and wires only 30 nm wide.

Three things to hold apart:

- **What was shown.** A fabrication process: multi-level wiring and fine superconducting lines on a CMOS-style line. The release, as far as we read it, gives no logic speed or yield.
- **What is projected.** The same page says superconducting technology "has the potential" to beat CMOS by 100 times in energy efficiency and 1,000 times in compute density. That is the case for the field, not a measurement from this chip.
- **What is left out of "energy efficiency".** Anything at 4 kelvin needs a refrigerator, and the refrigerator's power is the usual unpriced item. A fair comparison counts it. We have queued the check, and nothing here says the 100× claim is wrong, only that it has not been tested on this chip.

For scale: a modern CMOS processor packs hundreds of millions of transistors per square millimetre, so 3.8 million per cm² is not a density win on its face. The argument is speed, energy per operation and the zero-resistance wires, not area.

*Source: imec's press release only; we have not seen the conference paper.*
