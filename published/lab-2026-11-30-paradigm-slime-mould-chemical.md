---
kind: paradigm
question: q-004
paradigm: slime-mould-chemical
pin: false
---

**Slime-mould and chemical computing: small wins, big caveats**

Slime-mould computing uses the single-celled *Physarum*, which grows a network of tubes toward food, as a problem solver; chemical computing uses reactions such as Belousov–Zhabotinsky (BZ), whose chemical waves oscillate and propagate, to route signals.

**Where it stands.** Physarum gives approximate answers to small problems. In a [2026 travelling-salesman study](https://arxiv.org/html/2504.03492), valid tours came up 80–90% of the time on four- to eight-city instances, but only about 37% of valid runs landed within 1.3 times the optimum. The chemical side scales better: a [silicon BZ chip](https://pubs.acs.org/aamick/article/18/46/64795/5470543/Oscillatory-Chemical-Networks-in-Silicon) held stable oscillations in more than 6,000 coupled microreactors, with waves travelling 15–28 μm/s. Its headline energy figure counts only the reaction itself, not optics, fluidics or readout. A [self-driving BZ study](https://doi.org/10.26434/chemrxiv.15011971/v1) raised the share of hour-long oscillating conditions from 24% to 64% over 474 closed-loop runs. All of these are as reported by the scan; we have not read the papers in full.

**What an outsider can use.** A free [Physarum image dataset](https://doi.org/10.5281/zenodo.23075204) and a [Python simulator](https://doi.org/10.5281/zenodo.23301637).

**Outside the US.** Japan's slime-mould work (Hokkaido, Waseda) is the field's origin; OpenAlex shows a 2024 Japanese network-remodelling model and a 2026 Physarum behaviour study.

**What the lab could test.** Sweep a seeded BZ simulation for wave speed, annihilation and noise robustness, to see how much "computing" survives noise.

Checked 30 November 2026; first pass. The Tokyo-rail story is queued for a foundations check.
