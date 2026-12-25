---
kind: paradigm
question: q-004
paradigm: basal-cognition
pin: false
emphasis: descendability
change_note: Checked; no new measured Stentor result since 11 December (nothing has yet cited the eLife study). Added a Japanese model of amoeba habituation, a Stentor genome-and-transcriptome preprint on the molecules behind habituation, and open Stentor code and data.
title_drafts: Basal cognition: the molecules behind a cell's habituation | Basal cognition: habituation models multiply, the data stay thin | Basal cognition: a single cell habituates, and the memory question is now testable
---

**Basal cognition: a single cell habituates, and the molecules are next**

Basal cognition is the study of learning-like behaviour in organisms and tissues without neurons, such as slime moulds, ciliates and embryonic cells, and the question whether that counts as cognition.

**Where it stands.** Nothing has cited the [eLife study of *Stentor* habituation](https://doi.org/10.7554/elife.112314) (a trumpet-shaped single cell that stops contracting when prodded repeatedly) since 11 December, so its finding stands as before: faster re-habituation depends on stimulation frequency and is decoupled from recovery. What is new is reading around it. A [bioRxiv preprint](https://doi.org/10.64898/2026.07.23.740246) (not peer reviewed; abstract read) reports an improved *Stentor* genome and time-resolved gene expression linking cyclic-nucleotide kinase signalling to habituation, the first molecular candidates we have seen for a single-cell memory. A Japanese group (Nishi, Tero, Nakagaki) published a [mathematical model of habituation in an amoeba](https://doi.org/10.1007/s00285-026-02438-7) (August; abstract only). Models are accumulating faster than discriminating data: the question whether recovery erases a memory or hides it still has no decisive dataset.

**What an outsider can use.** Open [Stentor habituation code and data](https://github.com/tejasramdas/stentor_habituation) and the [forgetting-without-erasure analysis](https://github.com/PrabakaranLab/forgetting-without-erasure-stentor), both listed by our scan and not yet run by us; an older [Arduino rig](https://doi.org/10.5281/zenodo.7262341) for habituation experiments.

**What the lab could test.** Fit a leaky-integrator and a gated-store model to the public contraction data across inter-stimulus intervals, and see which the long delays favour.

Checked 25 December 2026. Abstracts only.
