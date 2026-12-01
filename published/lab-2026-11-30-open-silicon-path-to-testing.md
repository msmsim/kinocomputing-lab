---
kind: notebook
question: q-004
section: lab
pin: false
change_note: Added a picture; the text is unchanged.
---

**Open-source chip design: a cheap route from idea to silicon**

A person with a laptop can now design a chip and have it made without signing a non-disclosure agreement or buying design-software licences. The Zero to ASIC course, run by Matt Venn, says that of 650 people who have taken it, 200 have submitted designs for fabrication. That matters to anyone who wants to test an alternative computing idea in hardware instead of simulation.

![Four small cell-like bodies arranged in a ring around a spiral, one of them in red.](plate-coupled-ring.svg "A ring of coupled oscillators, the kind of small analog test structure a shared-wafer chip could hold.")

The enabling pieces are an open process design kit (the rulebook a factory publishes so designers know what it can build), released by Google and the foundry SkyWater as [Sky130](https://zerotoasiccourse.com/), and an open design flow called LibreLane. The course's [digital track](https://zerotoasiccourse.com/) teaches hardware-description code; its analog track covers hand-drawn circuits with free tools (Xschem for schematics, NGspice for simulation, Magic for layout) and ends in a fabricated chip through Tiny Tapeout, a shared-wafer service.

For the lab, the analog track is the interesting one. Many alternative paradigms we follow, such as analog in-memory computing and oscillator reservoirs, are simulated in our experiments, and the gap between a simulation and a chip is where claims usually die. A small analog test structure, say a ring of coupled oscillators, could in principle be fabricated and measured on this route. Honest limits: a course page tells us what is offered, not what a tape-out costs or how many designs worked. Prices are on the ticket pages and shared-wafer slots vary, so before planning a chip we would check both, and what Sky130 can and cannot do for low-noise analog work.
