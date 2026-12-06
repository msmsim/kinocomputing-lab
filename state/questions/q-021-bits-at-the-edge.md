---
id: q-021
title: How many bits must the edge of a post-digital computer carry, and what does each bit cost?
kind: notebook
status: open
priority: 3
watch: "binary neural network" AND "in-memory" OR "1-bit ADC" OR "comparator-based readout"
note: lab-2026-12-06-roundtable-digital-at-the-edges
---

Opened by the Sunday roundtable of 2026-12-06 (the discrete-continuous seam emphasis). All five voices agreed the answer of an analog, photonic or living computer becomes discrete somewhere; they split on whether the edge must be a precise multi-bit, auditable conversion or can be a cheap threshold built into the device (or skipped when a control loop closes through the world). Converter energy at least doubles per bit (Murmann ADC survey), so the crux has a price.

Five dated bets (all end 2028) are in the note: best analog-memory energy/MAC from a <=4-bit readout (Bompa); no shipped accelerator with converters <40% at 8-bit (Concrete); a 1-bit threshold chip within 2 points of 8-bit on CIFAR-10 at half the energy (Santa Feist); a <=2-bit closed-loop analog controller within 10% of digital error at a tenth the energy (Post-Liquid); no continuous-tolerance tender or warranty (Absent Dimension).

Cheap next steps: extend the converter-share simulation (lab-2026-11-25) with a bits axis (1, 2, 4, 8) and an accuracy column, to see where accuracy falls off against energy; check the published record on 1-bit in-memory chips (sense-amplifier readout) against Santa Feist's bet, which may already be close to true.
