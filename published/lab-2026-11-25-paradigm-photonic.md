---
kind: paradigm
question: q-004
paradigm: photonic
pin: false
change_note: Added an independent supercomputing-centre evaluation of a commercial photonic accelerator, with what it does and does not show about energy.
---

**Photonic computing: an outside lab tested a real card**

Photonic computing multiplies matrices with light passing through chips, hoping for speed and low energy; the first independent supercomputing-centre test of a commercial photonic accelerator is now public.

**Where it stands.** The Leibniz Supercomputing Centre in Germany [evaluated two generations](https://zenodo.org/records/24112408) of Q.ANT's photonic accelerator card (a Native Processing Unit) on matrix operations, neural-network training and inference, and image preprocessing. It confirms performance consistent with the vendor's specifications, a per-card speed-up between generations of about 25 times for image-classifier inference and over 50 times for matrix multiplication, and falling energy per operation. It also reports limits: fixed-point arithmetic only, so higher precision needs emulation, and no mature instruction set or compiler. Its projection that the cards could compete with GPUs "within the next 2–3 generations" is an extrapolation from two data points, not a measurement. Earlier, a [16×16 optical processor](https://www.nature.com/articles/s41467-026-68452-x) reported about 20 attojoules per multiply-add in the light itself but 250 femtojoules counting the whole system, over 10,000 times more: converters between electrical and optical signals dominate. We read the report's executive summary and searched its text, not every chapter.

**What an outsider can use.** The report is free (CC BY 4.0). Simulators: [torchonn](https://github.com/JeremieMelo/pytorch-onn), [Neuroptica](https://github.com/fancompute/neuroptica), [LuxIA](https://github.com/smilies-polito/Luxia). Q.ANT's software kit has a simulated backend; the cards need partner access.

**What the lab could test.** Rebuild the energy accounting from the optical core out to the converters, and see how large a matrix must be before optics wins.

Checked 7 December 2026; new since 25 November: the Leibniz report.
