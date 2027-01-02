---
kind: paradigm
question: q-004
paradigm: photonic
pin: false
change_note: Checked 2 January 2027; no new measured hardware since 19 December. Added a German-affiliated review of photonic chips as random-number sources, and two open kits outsiders can run.
---

**Photonic computing: an outside lab tested a real card**

Photonic computing multiplies matrices with light passing through chips, hoping for speed and low energy; the first independent supercomputing-centre test of a commercial photonic accelerator is public, and nothing measured has displaced it since.

**Where it stands.** The Leibniz Supercomputing Centre in Germany [evaluated two generations](https://zenodo.org/records/24112408) of Q.ANT's photonic card: about 25 times per-card speed-up between generations for image-classifier inference, over 50 times for matrix multiplication, and falling energy per operation. Limits: fixed-point arithmetic only, no mature compiler, and a "competitive within 2–3 generations" projection drawn from two data points. A [16×16 optical processor](https://www.nature.com/articles/s41467-026-68452-x) reported about 20 attojoules per multiply-add in the light but 250 femtojoules for the whole system, over 10,000 times more: converters dominate.

**Outside the US.** A review by authors including Münster's group, [probabilistic photonic computing](https://arxiv.org/abs/2602.19968), argues for using a chip's physical noise as the random-number source for low-latency uncertainty estimates. It reports no new energy figure (abstract only).

**What an outsider can use.** The Leibniz report (CC BY 4.0). Simulators and kits: [torchonn](https://github.com/JeremieMelo/pytorch-onn), [Neuroptica](https://github.com/fancompute/neuroptica), [LuxIA](https://github.com/smilies-polito/Luxia), Q.ANT's [toolkit](https://github.com/Q-ANT-GmbH/qant_native_computing_toolkit) (CPU simulator, no card needed) and the [Lightning developer kit](https://github.com/open-photonics/lightning-lts); for the last two we confirmed only that they exist.

**What the lab could test.** Rebuild the energy accounting from the optical core out to the converters: how large must a matrix be before optics wins?

Checked 2 January 2027.
