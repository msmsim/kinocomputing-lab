---
kind: paradigm
question: q-004
paradigm: slime-mould-chemical
pin: false
emphasis: discrete-continuous-seam
change_note: The slime-mould travelling-salesman study is now peer reviewed (Science Advances, 11 December), with its prediction result and exact quality figures; the earlier entry cited the preprint and described the 37% as a share of valid runs, when it is 15 of 41 trials. Added open Physarum time-lapse and robot BZ data, and a Japanese amoeba model.
title_drafts: Slime-mould computing: now peer reviewed, still approximate | Physarum solves small tours, and its rhythm gives the answer away early | Slime-mould computing: a tour predicted halfway through
---

**Slime-mould computing: valid tours, mostly mediocre, readable halfway**

Slime-mould computing uses the single-celled *Physarum*, which grows a network of tubes toward food, as a problem solver; chemical computing uses reactions such as Belousov–Zhabotinsky (BZ), whose chemical waves oscillate and propagate, to route signals.

**Where it stands.** The travelling-salesman study we cited as a preprint is now in [Science Advances](https://www.science.org/doi/10.1126/sciadv.aeh5542) (Howard University with Amoeba Energy, Tokyo, 11 December). Across 41 trials with valid tours on four to eight cities, *Physarum* produced a valid tour 80–90% of the time. Only 15 of the 41 tours (about 37%) came within 1.3 times the optimal length, and 30 within 1.5 times. The new result is a readout: the authors report that the oscillation synchronisation in the tubes predicted 100% of the chosen tours by the midpoint of the light-feedback period ([full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13860261/), partly read). On the chemical side nothing measured has moved: the [silicon BZ chip](https://pubs.acs.org/aamick/article/18/46/64795/5470543/Oscillatory-Chemical-Networks-in-Silicon) still reports only the reaction's own energy.

**What an outsider can use.** A [768-reaction BZ dataset](https://zenodo.org/records/24685778) (CC BY 4.0), a [Physarum time-lapse set](https://kyleharrington.com/physarum/) (24 dishes, CC BY 4.0, per its page), and a [browser simulator](https://karstensiemer.github.io/physarum-slime-mold/).

**What the lab could test.** Whether a simple agent simulation of four to eight food sites reproduces the 37% figure against nearest-neighbour tours, and how early a tour can be called from the published lane data.

Checked 25 December 2026.
