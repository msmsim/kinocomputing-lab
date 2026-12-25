---
kind: notebook
question: q-004
section: tracker
title_drafts: A slime mould's tour is valid nine times in ten and good one in three | Slime-mould travelling salesman: reliable, approximate, readable halfway | What a slime mould's 37% really means | Physarum's travelling-salesman tours, scored
---

**A slime mould's tours are valid nine times in ten, good one in three**

A single-celled slime mould, *Physarum polycephalum*, can be steered to "solve" the travelling-salesman problem (the shortest round trip through a set of cities) with light feedback. A peer-reviewed [study in Science Advances](https://www.science.org/doi/10.1126/sciadv.aeh5542) (Howard University with Amoeba Energy, Tokyo) now gives numbers we can score: a valid tour most of the time, a good one rarely, and a tell-tale rhythm that gives the answer away early.

**The numbers.** On four to eight cities, the organism produced a valid tour 80–90% of the time. Among 41 trials with valid tours, 15 (about 37%) were within 1.3 times the shortest possible length and 30 (about 73%) within 1.5 times, per the [full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC13860261/); the rest, 11 by subtraction, were worse. The best eight-city tour, per the scan we ran, was 1.17 times optimal (not checked in the text).

![Share of 41 slime-mould tours by quality](fig-tour-quality.svg "Most valid tours were within 1.5 times optimal; about a third were within 1.3.")

**The part that is new.** The authors report that synchronised oscillations in the organism's tubes predicted 100% of the tours it finally chose by the midpoint of the light-feedback period (paired t test, P < 0.005). That makes the organism's own rhythm a readout of its decision, which is a measurement, not a performance claim.

**What it does and doesn't show.** A good heuristic on a eight-city problem is a pocket calculator's job: a nearest-neighbour rule on a laptop finishes in microseconds, and the paper does not claim speed. Nor does one study say how quality falls as cities are added, or what the energy per answer is. What it supports is narrower and more interesting: a living network can be read, mid-computation, like a circuit. The lab's next step is to run the same instances through a simple agent model and a nearest-neighbour tour, to see whether 37% is what a crude rule would score too. That comparison is untested; we read the abstract and results summary, not the methods in full.
