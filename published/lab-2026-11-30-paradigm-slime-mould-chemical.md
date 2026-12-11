---
kind: paradigm
question: q-004
paradigm: slime-mould-chemical
pin: false
change_note: Added an open Belousov-Zhabotinsky dataset (768 robot-run reactions, released 30 November) checked at its Zenodo record, and the open Physarum simulators; checked, no new measured Physarum computing result since 30 November.
---

**Slime-mould and chemical computing: a big open dataset, no new Physarum result**

Slime-mould computing uses the single-celled *Physarum*, which grows a network of tubes toward food, as a problem solver; chemical computing uses reactions such as Belousov–Zhabotinsky (BZ), whose chemical waves oscillate and propagate, to route signals.

**Where it stands.** Physarum gives approximate answers to small problems: in a [2026 travelling-salesman study](https://arxiv.org/html/2504.03492), valid tours came up 80–90% of the time on four- to eight-city instances, but only about 37% of valid runs landed within 1.3 times the optimum. We found no new measured Physarum computing result since 30 November. On the chemical side, a [silicon BZ chip](https://pubs.acs.org/aamick/article/18/46/64795/5470543/Oscillatory-Chemical-Networks-in-Silicon) held oscillations in more than 6,000 coupled microreactors, though its energy figure counts only the reaction. The new item is data: a [raw dataset](https://zenodo.org/records/24685778) (CC BY 4.0, 1.1 GB) of 768 robot-run BZ reactions, comparing a grid search with Bayesian and language-model-guided searches for oscillating conditions, released 30 November.

**Outside the US.** Japan's slime-mould work is the field's origin; searches limited to Indian institutions found slime-mould *optimisation algorithms* and a fungus pest, not Physarum computing.

**What an outsider can use.** The dataset above; [a browser Physarum simulator](https://github.com/KarstenSiemer/physarum-slime-mold) (MIT) with maze and Tokyo-rail setups; a free [Physarum image dataset](https://doi.org/10.5281/zenodo.23075204).

**What the lab could test.** A seeded BZ simulation swept for wave speed and noise robustness, or a check of how the dataset's optimisers compare.

Checked 11 December 2026. The Tokyo-rail story has been audited separately.
