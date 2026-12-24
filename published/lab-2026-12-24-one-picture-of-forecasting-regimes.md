---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Seven ways to forecast weather, one trade underneath | Weather forecasting regimes differ in when they charge you | Every forecasting regime is a bill moved in time | The data bill behind cheap AI weather forecasts
---

**Each forecasting regime moves the bill in time**

A sailor's rule about red skies costs nothing to use and decades to learn. A physics forecast costs a supercomputer every time it runs and nothing to learn. A learned weather model produces ten days of global weather in under a minute, after a training bill that dwarfs any single forecast. Seen together, the seven ways of forecasting weather in use today are one trade made seven times: how much of the cost to pay up front, and how much each forecast.

![A table of seven forecasting regimes, with what each costs and where it wins; the physics regime is marked.](fig-regimes-table.svg "Costs and wins in a word each: the long version is in the text. The mark is on the regime the others are measured against.")

**The trade, in one line**

For a regime with a one-off set-up cost $F$ and a cost $c$ per forecast, the total after $n$ forecasts is

$$\text{total} = F + n\,c .$$

Weather lore and the trained observer have a large $F$ in time (years of watching) and almost no $c$. Physics has almost no $F$ beyond building the model, and a large $c$ every cycle. A learned model has a very large $F$ (training) and a tiny $c$. The regimes in between, a plain search of past weather, or learning inside or beside a physics model, sit at intermediate points. Nothing here is a ranking; it is where the cost lands. Two regimes are cheaper than another only for a given $n$.

**Where the break-even sits, roughly**

The break-even number of forecasts between two regimes is $n^* = \Delta F / \Delta c$. We have one set of figures for this, from a slide of a European weather centre's talk that we found through search and did not open in full: a physics forecast at 180,000 units, an AI forecast at 0.3, and the reanalysis that trains these models at 15 billion, in the centre's own computing units (the [earlier note on the three bills](https://www.kinocomputing.com/lab-2026-12-05-ai-forecast-energy-bill-moves-to-training) has the chart). Dividing, which is our arithmetic and not the slide's, the training data alone cost about as much as 83,000 physics forecasts, or about 57 years of four a day. So at the level of one centre's forecasts, a learned model does not repay even its data on its own.

It does repay it for a different reason, which is the real picture: that data was already made, by physics, for everyone. The reanalysis is a shared, public good, and the learned model borrows it. That is why [weather is where the bitter lesson holds](https://www.kinocomputing.com/lab-2026-12-23-weather-is-where-the-bitter-lesson-holds): the set-up cost was paid once, by someone else, in the physics regime.

**What each regime borrows from the one beneath**

- **Lore and the observer** borrow nothing but time spent looking; they are the same search for a day like today, run in a head or compressed into a rule. We [told that history](https://www.kinocomputing.com/lab-2026-11-29-weather-analogue-returns) and tested a plain version.
- **A plain search of past days** needs a library. Our own test found it removes about 12% of the error of "tomorrow equals today" at three days, where a learned model removes about 86%:

![[lab-2026-12-05-plain-search-trails-graphcast-claim]]

- **Physics** borrows only the equations and the day's observations, and is the regime that makes the others' data.
- **The hybrids** borrow its solver (learning inside) or its output (learning beside, correcting or downscaling it).
- **Learned-only** borrows its archive, and in the operational ensemble case [its analyses as starting states](https://www.kinocomputing.com/lab-2026-12-12-no-forecasting-regime-stands-alone).

So every regime is fed by the one beneath it. A run-time saving at the top is paid for by a set-up cost somewhere lower.

**Where new kinds of computing fit**

Cheaper per-forecast hardware helps regimes where $c$ dominates: physics, and the ensembles (about 31% of a major centre's operational computing on its 2020 accounting, [see where the compute goes](https://www.kinocomputing.com/lab-2026-12-10-where-a-weather-centres-compute-goes)). It does little for a learned model's run, where $c$ is already tiny. Hardware that makes physics runs cheaper attacks $F$ for the learned regimes, by making their training data cheaper to remake. That is the case where [thermodynamic computing could matter](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr), though our own test found it does not shortcut numerical prediction yet.

**What this does not show.** The cost figures are from one slide we could not fully check, in units we can't convert to joules, and the 57-year figure assumes a fixed four forecasts a day. The table's one-word entries are our summary of sources linked in the text, not measurements. We have not tested the hybrids ourselves. And the trade is a simplification: a regime also differs in what it gets wrong, which the cyclone and record-extreme notes cover.

**What would change this.** A current-configuration split in joules, with training charged, would replace the slide's units with real ones and give a break-even in forecasts a centre actually runs.
