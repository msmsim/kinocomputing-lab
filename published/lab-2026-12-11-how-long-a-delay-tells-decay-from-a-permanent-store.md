---
kind: experiment
question: q-008
emphasis: descendability
pin: false
---

**How long a delay tells fading memory from a stored one**

Two ways a cell could keep a memory look identical for the first day and part ways later: either every trace fades, only some of them slowly, or a permanent record survives and rest does not erase it. In a toy simulation, telling them apart took about 25 to 30 cells per group if we waited a week and the rival picture was simple, but 70 to 250 if the rival picture was allowed a little more flexibility, and about 25 to 40 if we waited a month. The delay matters more than the number of cells.

![Cells per group needed to tell the two memories apart, against the delay before testing, falling as the delay grows, with the flexible rival needing many more cells at short delays.](fig-cells-needed.svg "Cells per group for 80% power, on a log scale. The flexible rival makes short delays very expensive; a month is cheap against either.")

**The setup.** A [single-celled organism called *Stentor*](https://www.kinocomputing.com/lab-2026-12-11-a-cell-that-relearns-faster-after-forgetting) stops contracting when prodded repeatedly, recovers when left alone, and then re-habituates faster. Two December papers read that saving differently: as a cascade of fast and slow decaying variables, or as a permanent store that a gate opens. Prabakaran's [preprint](https://doi.org/10.64898/2026.11.29.770064) shows that purely decaying models must lose their savings at long delays, so the long delay is the test. We asked how long, and how many cells.

We simulated savings as the fraction of learning kept after full recovery. The decaying truth was four leaky variables with timescales from one hour to a chosen slowest one (3, 10, 30 or 100 days). The rival was a permanent store plus one fast decay. We generated noisy short-delay data (seven delays from 15 minutes to 24 hours, 30 cells each, noise of 0.3 per cell on a 0 to 1 scale), fitted the rival, and measured how far its prediction lands from the truth at 2, 7, 14 and 30 days. That gap, and the noise, give the cells per group for 80% power.

**What came out.** The short-delay data could not separate them: the best fit differed from the truth by at most 0.08 at any fitted delay. At 7 days with the slowest variable at 30 days, 26 cells per group were enough (27 on a second seed), as predicted; the reverse direction, a permanent store scored against a fitted cascade, needed 24. We had also predicted that a 100-day cascade would mimic a store for a week and need more than 50 cells; it needed 41 (39), so that part of the prediction failed. Two days was expensive: 95 to 245 cells.

Then we gave the rival a second fast timescale, a change we made after seeing the first result. The 7-day test now needed 74 to 244 cells on one seed and about 120 on the other, and a month needed 23 to 41. A rival with more freedom can imitate a cascade for longer.

**What this doesn't show.** Nothing here is about a real cell. The noise, the equal weights and the model forms are our assumptions, and the sample sizes use a rough formula that ignores the uncertainty in the fitted rival, so they are orders of magnitude, not a protocol. A review of the run found no bug and asked for the narrower wording in the claim:

![[lab-2026-12-11-long-delay-test-claim]]

The practical reading: a lab that wanted to settle this would do better to hold cells for weeks than to add cells at short delays. [Code, results and the sensitivity run](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e019-stentor-long-delay/RESULTS.md).
