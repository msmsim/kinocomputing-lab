---
kind: notebook
question: q-008
emphasis: descendability
pin: false
change_note: Added a small table setting the two rival pictures side by side; no new evidence.
---

**A single cell relearns faster than it learned: where does the memory sit?**

A trumpet-shaped single cell called *Stentor* contracts when prodded, stops contracting if prodded repeatedly, recovers once left alone, and then stops contracting *faster* the second time. That leftover saving after full recovery means something is remembered that the visible response doesn't show, and two December papers disagree on how little it takes to explain it, which is exactly the question about how a system's lower layers hold on to what happened at the top.

![A table of two pictures of the cell's memory: a decaying cascade, whose savings fade after a long rest, and a permanent store, whose savings persist.](fig-two-pictures.svg "The two pictures fit the same data and split only on what a long rest does.")

**What was measured.** A [study in eLife](https://doi.org/10.7554/elife.112314) (Ramdas, Doan, Theroux and Gershman) put *Stentor coeruleus* through stimulation series at different frequencies and recovery periods. It found that the speed-up on the second series depends on how often the cell was prodded, and that recovery and speed-up are decoupled: a cell can look fully recovered and still relearn faster. The authors read this as a serial cascade of "leaky integrators", fast variables that decay quickly feeding slower ones that decay slowly. That is a decaying memory at several timescales, and it is an inference from the response curves, not a measurement of any molecule.

**The rival picture.** A [preprint](https://doi.org/10.64898/2026.11.29.770064) by Sudhakaran Prabakaran (bioRxiv, not yet peer reviewed) separates two architectures. In one, every memory variable relaxes at rest. In the other, a *permanent* store survives and a stimulus-keyed gate decides when it speaks. The author proves that any purely decaying model loses its savings at long delays (savings fall at the slowest rest rate), and checks that in published models to within 1%. Both architectures fit published *Stentor* habituation data, the decaying one slightly better. In 257 recorded cells of a related species, the probability of detaching did not rise with successive contractions, as a stochastic gate predicts. The paper's honest ending is that the two pictures make opposite predictions for long-delay savings, cue-induced reinstatement and inheritance through cell division, and existing data test none of them. We have read both abstracts, not the full texts.

**Why this matters to us.** Our own simulations found two things that sit on either side of this. In a toy stream whose rule reverses, a learner that kept all of history could not recover:

![[lab-2026-12-09-forgetting-claim]]

and a gate meant to let only persistent experience sink into long-term weights lost to a single small learning rate:

![[lab-2026-11-30-gated-descent-claim]]

*Stentor*, if the decaying picture holds, is the cheap solution: no gate, no separate store, only a slow variable that happens to outlast the fast one. If the gated picture holds, a single cell carries a permanent record that rest does not erase. The long-delay test settles it, and it is a test a biology lab can run with a microscope, which is more than we can say for most questions about memory in machines.

**What this doesn't show.** It is one cell type, two groups, and neither result touches a molecular mechanism. A decaying cascade can mimic a permanent store over any experiment shorter than its slowest timescale, so a null result at a long delay would not be conclusive either.
