---
kind: experiment
question: q-021
section: lab
emphasis: discrete-continuous-seam
pin: false
title_drafts: A chemical switch needs tens of molecules to be a memory | A chemical switch needs tens of molecules | Tens of molecules decide whether a bistable reaction remembers | Bistable on paper, forgetful in practice: counting molecules | Why a molecular switch is only as good as its copy number | Counting molecules turns a continuous switch into a bit
---

**A switch's memory is a head-count of its molecules**

On paper a chemical switch can have two stable states and stay in either one for ever. In a simulation it did not: it took about 46 molecules in its low state for a billion of its own relaxation times to pass, on average, before it reached the tipping point, and about 12 for a thousand. Below that, random collisions between a handful of molecules carry it over the barrier that the smooth equations say it can never cross.

This is the chemical sibling of an earlier result about a particle in a double well, where a stored bit needed a barrier tens of times the noise ([A bit is a barrier](https://www.kinocomputing.com/lab-2026-12-19-how-high-a-barrier-makes-a-bit)). There the noise was a dial we set. Here it comes free with counting: when a quantity is made of $N$ discrete molecules, its relative fluctuations are of order $1/\sqrt{N}$, and nothing has to be added.

![[lab-2026-12-23-chemical-switch-lifetime-claim]]

**The switch.** We took the standard textbook shape of a chemical switch: one species $X$ that makes more of itself (autocatalysis), so that its production rate rises steeply with concentration $x$, against a removal rate that rises more steeply still. In the rate equations (the continuous description, where concentration is a smooth number) there are three steady states: a low one at $x=1$, a high one at $x=9$, and an unstable one at $x=5$ between them. Start below 5 and the concentration settles at 1 and stays; start above and it settles at 9. That is a bit.

**What counting does.** Now make the same chemistry out of whole molecules. A "size" $\Omega$ says how many molecules correspond to one unit of concentration, so the low state holds about $\Omega$ molecules and the high one about $9\Omega$. Reactions fire one at a time, at random, with the same rates scaled by $\Omega$. The system lingers near 1, but a lucky run of removals-without-births can carry it up to 5, and from there it falls to the other side. How often? For a chain of birth-and-death events there is a classical formula for the mean time to get from one count to another. Its leading behaviour is

$$T \sim e^{\,\Omega\,\Delta\Phi}, \qquad \Delta\Phi=\int_{1}^{5}\ln\frac{d(x)}{b(x)}\,dx,$$

where $b$ and $d$ are the production and removal rates. In words: the barrier is an integral of how lopsided the two rates are on the way up the hill, and it grows in direct proportion to the number of molecules, so the lifetime grows exponentially with it. For this switch $\Delta\Phi = 0.403$.

**What we measured.** We evaluated the exact first-passage formula, with no approximation, at sizes from 5 to 60 and fitted the slope of the logarithm of the lifetime against $\Omega$: 0.4045, within 0.3% of the barrier computed from the rate equations. At sizes 2 to 10 we also simulated the chain event by event, 300 runs each; the average escape time came out between 0.94 and 1.03 times the formula's on one random seed and within 10% of it on a second. Then we asked the formula how many molecules a given memory needs, measuring time in units of how fast the switch relaxes after a nudge (here, 32 per unit time):

- 12 molecules in the low state: a mean lifetime of a thousand relaxation times;
- 29 molecules: a million;
- 46 molecules: a billion.

![Line chart of the logarithm of the switch's lifetime against system size, rising as a straight line from about 3 at 12 molecules to above 9 at 46, with simulated points on the line at small sizes.](fig-lifetime.svg "Lifetime is exponential in size: each extra molecule in the low state multiplies it by about 1.5.")

**The seam.** The smooth equations are the exact answer as the number of molecules goes to infinity, for any fixed stretch of time. But the question "does it remember?" is about a time horizon, and here the two limits fail to commute: at any finite size the switch eventually forgets, however large; at infinite size it never does. What makes the continuous picture a good one is the ratio of the time you care about to $e^{\Omega\Delta\Phi}$, and the ratio is exponential in the count. So a few dozen molecules cross the seam from "describe it with a number" to "describe it with a bit", for any memory a person would notice, while a few molecules do not.

**What this does not show.** The formula and the simulation describe the same simple chain, so their agreement checks our code and the scaling, not real chemistry. Real switches have several species, are not well mixed, and can be rescued by other cell machinery. The lifetime here is the mean time to first reach the unstable midpoint, not to settle in the other state (about half of such trips fall back), which changes the figures by a factor of order two, little on this scale; the lifetime of the high state differs. A relaxation time is taken as 1/32, the linearised rate at the low state. The larger sizes are formula values, never simulated. The $\Delta\Phi$ of 0.4 belongs to the switch we chose: a switch with a shallower valley needs far more molecules, a deeper one far fewer. Whether copy numbers of the regulators in living switches sit near such thresholds is a question this experiment doesn't answer, and would be worth checking against measured data.

[Code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e030-molecules-make-a-bit/RESULTS.md).
