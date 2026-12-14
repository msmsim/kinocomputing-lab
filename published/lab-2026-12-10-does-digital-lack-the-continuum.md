---
kind: notebook
question: q-021
emphasis: discrete-continuous-seam
section: lab
change_note: Added a table of the three results the note turns on; no new evidence.
---

**Digital AI lives on a grid, but noise puts analog there too**

A recent essay argues that because every digital chip stores numbers on a finite grid of binary fractions, AI cannot be "rational" in a continuous, chaotic world. The part of it that is solid is smaller than the claim, and the strongest objection is one the essay itself cites.

![A table of what three networks can compute: exact real weights, beyond a Turing machine; any small noise, only finite automata; ordinary 32-bit floats, which skip whole numbers past 16.7 million.](fig-grid-and-noise.svg "Exact real numbers are the part of the continuum that noise removes.")

**What the essay says.** In ["The Continuum Imperative"](https://josephjacks.com/2026/11/28/the-continuum-imperative) (Joseph Jacks, with Jack Tuszynski, November 2026), every weight in a digital network is a dyadic rational, a number of the form $a/2^n$. The grid is coarser than people assume: a 32-bit float cannot store 16,777,217, because above $2^{24}$ it skips whole numbers, and it holds one tenth as 0.100000001490116119384765625. The essay then names four "walls": loss of orbital and neural stability in the language of KAM theory, rounding collapse in chaotic systems, predictability to an adversary, and a quantum-consciousness argument. It concludes that adding random numbers does not fix it.

**What holds.** The grid is real, and it matters in specific places. Rounding in a chaotic simulation does diverge from the true trajectory, and a finite-state machine is eventually periodic. These are engineering facts that have costs in bits and energy.

**Where the argument turns.** The essay leans on a classic result: networks with exact real-valued weights can in principle compute beyond a Turing machine ([Siegelmann and Sontag, 1992](https://doi.org/10.1145/130385.130432)). It then concedes, correctly, that [Maass and Orponen](https://doi.org/10.1162/089976698300017359) showed that arbitrarily small analog noise drops such networks to the power of finite automata. That is the crux. A physical continuum is not a supply of exact irrational numbers: thermal noise limits any real analog quantity to a finite number of distinguishable levels, so a living cell computes on a coarse, noisy grid of its own, only a messier one. The superiority of the continuum then has to be argued from dynamics (smooth coupling, no clock, no rounding seam), not from irrationality. And "rationality" in the sense of surviving a chaotic world is not obviously a property of the number system; a noisy brain and a rounded chip both do it imperfectly.

**What it leaves for the seam.** The interesting question is where discrete and continuous exchange roles. A neuron's voltage is continuous, its spike is a discrete event; a chip's weights are discrete, its training dynamics are well approximated as continuous. Each system quantises somewhere, and the choice of where is design, not destiny. The measurable version: at what bit width does a network's trained behaviour stop depending on precision, and does a noisy analog device of equal energy do better? Reduced-precision training already gives partial answers, which we will return to.

**What would change our mind.** A task where a well-quantised digital model measurably loses to a noisy analog one at equal energy, for a reason that traces to the grid and not to noise, scale or training.

We read the essay in full on the arguments above; we did not check its KAM and chaos citations against their sources.
