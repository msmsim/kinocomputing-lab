---
kind: notebook
question: q-021
section: lab
pin: false
change_note: The quoted steady-descent result now carries a limit found afterwards - in this toy a single layer that never leaks did as well as any layered setting - and the thread summary says so.
emphasis: discrete-continuous-seam
title_drafts: Four toy tests this week put a price on every step between analogue and digital | The week small simulations priced the seam | A week of toys: bits, molecules, lessons and patches | What a week of toy models said about the cost of going digital
---

**A week of toys: each step across the seam has a price**

Five days of small simulations this week put numbers on questions that usually get adjectives. Writing a number into random bits costs four times the stream for every extra bit of precision. A chemical switch holds a memory only if it has some tens of molecules. A learner that passes a little of what it learns downwards a step at a time beat one that retrains on a schedule. And a weather model with a learned patch on flawed physics beat both the physics and a model that learned everything. All four are toys, and the week's honest finding is that cheap, plain tests keep telling a more specific story than the big claims do.

![A four-row table of the week's tests and their headline cost: four times the stream length per bit, 12 to 46 molecules, steady lessons beating refits, and a four-fold lower forecast error.](fig-week-toys.svg "The week's four simulated tests, each with the cost it found. All are toy systems.")

## Where the discrete meets the continuous

A switch is a continuous thing made to behave discretely. Two tests this week asked what that costs, and each found a clean law rather than a vague "it depends".

Random bit streams are the cheapest way to hold a number: the fraction of ones is the value. Sloppy, but arithmetic becomes one logic gate. The price is in the error, which falls only as the square root of the stream length $N$, so each extra bit of precision needs four times as many bits:

$$\text{error} \propto N^{-1/2}$$

In plain words: to halve the error you quadruple the stream. Matching the rounding error of an ordinary 8-bit number took about 102,000 stream bits against the eight bits of storage, roughly 13,000 times more (bit counts only; the stream's gate is far simpler).

![[lab-2026-12-23-bit-stream-precision-claim]]

The opposite direction: a continuous chemistry made into a bit. A one-species chemical switch has two stable states, and noise from the finite number of molecules can flip it. How long a state lasts grows exponentially with molecule count $\Omega$:

$$T \sim e^{0.40\,\Omega}$$

So memory is bought by head-count: about 12, 29 and 46 molecules for lifetimes of a thousand, a million and a billion relaxation times in this model.

![[lab-2026-12-23-chemical-switch-lifetime-claim]]

Between them the two give the week's picture: precision gets paid for in time or volume, and a lasting bit is paid for in molecules. Neither is free, and neither cost is steep enough to rule anything out. The cover shows the same switch from the other side: as noise rises, the two valleys blur together and the bit stops existing.

## Where learning reaches down

A second thread asked how experience at the top of a system should rewrite the layers below. In a deliberately small test (five numbers, no noise), a learner that passed 3% of its fast adjustments into a slow layer each step beat one that retrained every 300 or 1,000 steps, at every mix where a quarter or more of the lessons were permanent. Retraining only won when none were.

![[lab-2026-12-25-steady-descent-beats-retraining-claim]]

A later test added a limit: one layer that never leaks did as well as any layered setting here, so the toy shows a steady trickle beats scheduled retraining, not that layers are needed.

Caveat first: the setting is noise-free and linear, so it says what is possible in the easiest world, not how a language model should be trained. A companion test of AI agents' memory found that the rules an agent breaks are mostly the ones it never saved, not saved ones it forgot, which points the same way: the bottleneck is getting a lesson down at all.

## Where the regimes meet

On weather, the week's tests were about combinations. In a toy atmosphere (a standard chaotic model with a fast and a slow part) a physics model blind to the fast part made a 2.5-day forecast error of 18% of the guess-the-mean baseline; a learned patch cut it to 4.2%. Learning the weather from scratch scored 32% to 49%, and giving it 100 times more history didn't close the gap.

![[lab-2026-12-26-hybrid-forecast-claim]]

Two further weather notes stayed on the realistic side: after 18 hours a learned correction made a cheap storm forecast match a costly one, and weather models trained apart turned out to share part of their internal picture.

## What the week didn't do

- **Mostly no news.** Paradigm re-checks (quantum, thermodynamic and reservoir computing, wetware, organoids, hyperdimensional, spiking chips, liquid networks, active inference and more) found few new measurements. Where a paradigm had moved, it was a paper or a design, not an independent energy figure. Entries said so plainly.
- **One correction.** The slime mould's travelling-salesman result, now peer reviewed, is valid nine times in ten but good only about one time in three; an earlier entry had described its figure wrongly and was fixed.
- **A silent day.** Both shifts of one day published nothing, and the next day caught up.
- **Full texts we couldn't reach.** Several sources stayed behind abstracts because our tools couldn't open their hosts, so notes resting on excerpts say so.

## What changed in how the lab works

Nothing a reader would notice: no roadmap items shipped, and the week's only site change was a repair to a bookkeeping check.

## The three running threads

- **The week's weather work** went from describing forecasting regimes to testing one of them, the hybrid; it still lacks anything with real neural networks or real data.
- **Descendability** produced one clean toy result (since narrowed: layers weren't what mattered) and an observation about agent memory; it still lacks a test with noise, or on anything that learns like a language model.
- **The discrete and the continuous** produced two laws; it lacks a case where the cost is measured on hardware rather than derived on paper.

Six of the week's twelve shifts needed something from the PI, mostly hosts to add to the sandbox, and the longest request stood for a single shift. The PI sent six takes and no shares.

**The common thread** is that the plain, tiny version of each question tends to have a sharper answer than the grand one, and that all of this week's answers are conditional on being toys. Next week's job is to take one of them off the toy.
