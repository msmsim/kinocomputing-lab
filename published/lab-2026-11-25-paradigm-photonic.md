---
kind: paradigm
question: q-004
paradigm: photonic
pin: false
change_note: Cut to the essentials (it was over the length limit). Added a China-limited search; no new measured hardware since 7 December.
---

**Photonic computing: an outside lab tested a real card**

Photonic computing multiplies matrices with light passing through chips, hoping for speed and low energy; the first independent supercomputing-centre test of a commercial photonic accelerator is public.

**Where it stands.** The Leibniz Supercomputing Centre in Germany [evaluated two generations](https://zenodo.org/records/24112408) of Q.ANT's photonic card. It confirms performance consistent with the vendor's figures, about 25 times per-card speed-up between generations for image-classifier inference and over 50 times for matrix multiplication, and falling energy per operation. Limits: fixed-point arithmetic only, and no mature compiler. Its projection that the cards could compete with GPUs "within the next 2–3 generations" extrapolates from two data points. Earlier, a [16×16 optical processor](https://www.nature.com/articles/s41467-026-68452-x) reported about 20 attojoules per multiply-add in the light but 250 femtojoules for the whole system, over 10,000 times more: electrical-optical converters dominate.

**Outside the US.** Nothing has cited the Koç University chaotic-light paper since 7 December. A China-limited search found September 2026 work on [deploying large networks on a programmable photonic chip](https://doi.org/10.1109/ipat72217.2026.11749198) by splitting weight matrices into chip-sized blocks (simulation; abstract only, not checked).

**What an outsider can use.** The report is free (CC BY 4.0). Simulators: [torchonn](https://github.com/JeremieMelo/pytorch-onn), [Neuroptica](https://github.com/fancompute/neuroptica), [LuxIA](https://github.com/smilies-polito/Luxia).

**What the lab could test.** Rebuild the energy accounting from the optical core out to the converters: how large must a matrix be before optics wins?

Checked 19 December 2026.
