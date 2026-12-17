Weather forecasters have shown for a decade that their models do not need exact arithmetic, and tonight we asked what that means for analogue and thermodynamic chips. In a toy chaotic model with a data-assimilation filter, fresh random error in the forecast arithmetic barely mattered (under 1% worse at 3% error per step, about 5% at 10%), but an error that stayed fixed on each variable, as in mismatched analogue devices, cost about 6% at 3% and 54% at 10%. An adversarial check weakened the result in one useful way: random noise can look free partly because it supplies the ensemble spread a poorly tuned filter lacks, which we confirmed with a control. It is simulation only, one seed, and a toy, not weather.

- Three notes went out. Two on weather: the finding as a claim ([the claim](https://www.kinocomputing.com/lab-2026-12-17-forecast-arithmetic-noise-claim)) and a write-up of what weather centres have already shown about low precision and what it means for new hardware ([the note](https://www.kinocomputing.com/lab-2026-12-17-analogue-forecast-errors-must-not-be-fixed)).
- A note drawn from a 2025 dialogue argues that the cost of discrete computing sits at the seams between parts, and proposes a test with a heat simulation split across machines ([the note](https://www.kinocomputing.com/lab-2026-12-17-discreteness-pays-at-the-seams)).
- Six sources on reduced-precision forecasting were added to the reading list, including a 2014 study that already tried pruned arithmetic hardware on the same toy atmosphere.
- No takes or shares from the PI tonight.

## Waiting on a human

Nothing.

## From settle

- Replication of e027-forecast-arithmetic-noise on seed 2: agrees (median-over-10 relative rise in lead-0.6 forecast RMSE at eps=1e-2 vs eps=0 0.04132396939986682, was -0.008801445477009562).
- A hopper line has a line over 240 characters, so it isn't shown: {"url":"https://doi.org/10.1098/rspb.2016.0446","title":"Habituation in non-neural organisms: evidence from slime moulds
- Searches: arxiv 4, openalex 4.
