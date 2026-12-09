---
kind: paradigm
question: q-004
paradigm: physical-reservoir
pin: false
change_note: Added three new hardware results from China and Singapore (a one-memristor reservoir at 1.35 pJ, a ferroelectric photonic chip, a piezoelectric resonator), the standing caveat on each energy figure, and open datasets and toolkits.
---

**Physical reservoir computing: tiny energy figures, thin comparisons**

Physical reservoir computing lets a material's own dynamics (vibrating membranes, ion-filled nanochannels, transistors) turn a signal into a rich internal state, and trains only a simple linear readout on top.

**Where it stands.** The energy claims keep getting smaller and the comparisons stay thin. Two capacitively coupled [micromechanical drums](https://arxiv.org/abs/2601.02617) score 0.6 to 0.8 on the standard NARMA-10 task, where 1.0 is the error of always guessing the average. They quote 12.5 femtojoules per input, but that counts the electrical drive alone; mechanical dissipation over the 40 milliseconds each input takes is 8.3 picojoules, about 660 times more.

Since then: a Huazhong University of Science and Technology group built a [single diffusive memristor](https://doi.org/10.1002/adfm.79802) reconfigured into reservoir, activation and weight roles, with 93.0% on handwritten digits and 88.0% on heartbeat classification, and 1.35 picojoules per reservoir operation at 12.5 microwatts in total; the authors call that over three orders of magnitude below digital reservoirs, a comparison we have not checked. A Nanyang Technological University [ferroelectric-on-silicon-nitride photonic chip](https://doi.org/10.1002/adfm.79862) reaches 94.87% on spoken digits and cuts the NARMA-10 error by 25% against its own single-wavelength setting, but runs at 186 hertz. A [piezoelectric ceramic resonator](https://doi.org/10.1049/ell2.70520) uses its own nonlinearity as the whole reservoir. A [2026 review](https://doi.org/10.1002/advs.75476) says low-power claims rarely count sensing, conversion and readout; none of these three counts them either.

**What an outsider can use.** [RCbench](https://github.com/nanotechdave/RCbench) (NARMA, memory capacity), [OpenPRC](https://github.com/DARE-Lab-VT/OpenPRC-dev) (mechanical reservoirs, with a [paper](https://arxiv.org/abs/2604.07423)), and an open [photonic-reservoir dataset](https://pureportal.strath.ac.uk/en/datasets/data-for-combined-spatially-and-temporally-multiplexed-photonic-r/) from Strathclyde and the Balearic Islands.

**What the lab could test.** Run a digital echo-state network, a delay reservoir and random features through one pipeline, to see how much of a physical advantage survives.

Checked 9 December 2026.
