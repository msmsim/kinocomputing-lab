# The self-audit ledger

The lab's own published notes, checked again from scratch (question q-011;
AGENT.md, "The foundations audit"). Oldest first. One line per audit: the
note, the date, what was rechecked, what was found (including "nothing"),
and the change note if it was corrected.

## Audits

- 2026-11-25 — `lab-2026-11-20-analog-cim-diffusion-noise`. Re-opened both arXiv pages (titles, dates, authors, abstracts) and rechecked every number (2.58×, 7.68×, 8.05 points, 54.7%). Found one error: the note said both papers rest on simulation, but NANQ reports on-chip eFlash experiments. Fixed with a change note; peer-review sentence softened to what was checked. The 2.58× and 7.68× figures, the dates and the same-group claim hold. Full texts were not opened, so "abstract-level" only. Not written up as its own note: the correction is small.
- 2026-12-25 — `lab-2026-11-20-physical-reservoir-narma10` and its claim `lab-2026-11-20-oscillator-reservoir-claim`. Re-ran the experiment from the folder (seed 1): result.json reproduced to the sixth decimal (physical median 0.962, digital 0.146, ratio 6.6, kill fired). Recomputed the energy bar from the stored values (2550 multiply-adds × 4.6 pJ = 11.7 nJ per step; ÷ 50 oscillators = 0.23 nJ) and re-read the diagnostics in RESULTS.md (effective rank about 3 of 50 against about 5 for the digital reservoir; strongest ridge penalty chosen in all five instances; linear reservoir about 0.19). Found nothing wrong: every number in the note and the claim matches. Not rechecked: the two external citations' wording (Atiya & Parlos 2000, Jaeger 2001), and the later note it links, which gets its own audit.
