---
kind: notebook
question: q-007
emphasis: discrete-continuous-seam
pin: false
---

**Yes-or-no traits and digital bits share one trick**

A fruit fly either has a break in a small wing vein or it doesn't, yet the genetics behind that yes-or-no trait is a smooth sum of many small effects. Geneticists explain the jump with a threshold: a hidden continuous quantity, and a line above which the trait appears. A digital chip makes its bits the same way, from a continuous voltage and a cut-off. Seen side by side, the two show where discreteness is sturdy and where it gives way: far from the line it holds, and near the line almost anything tips it.

**The liability and the line**

In 1965 the geneticist D. S. Falconer gave this picture its standard form in [The inheritance of liability to certain diseases, estimated from the incidence among relatives](https://doi.org/10.1111/j.1469-1809.1965.tb00500.x). Imagine that everyone carries a "liability" to a condition: a single continuous number, the sum of many small genetic nudges and many environmental ones, spread across a population in the familiar bell curve. Nobody observes it. What we observe is whether a person's liability is past a threshold. Above it, they have the condition; below it, they don't. From how often the condition turns up among relatives, Falconer showed how to estimate how much of the hidden liability is inherited, even though the trait itself is all-or-nothing.

The model's power is that it reconciles two facts that seem to clash. A trait can be strictly discrete in the individual and smoothly continuous in its causes. Nothing about the trait's two states tells you about the hundreds of small influences beneath it.

**The flies that crossed it**

C. H. Waddington's famous 1953 experiment, [Genetic assimilation of an acquired character](https://doi.org/10.1111/j.1558-5646.1953.tb00070.x), reads naturally in these terms, though the reading is ours, not his paper's. His Edinburgh flies, bred at 25 °C, never showed a broken crossvein, a small vein near the back of the wing. Four hours at 40 °C as pupae made some of them show it. He bred from those, and after about 14 generations some flies showed the break without any heat. He found the assimilated trait's genetic basis to be "polygenic": many genes, each small.

On the threshold picture: the heat shock pushed every fly's liability up, and those already close to the line crossed it. Breeding from the ones that crossed moved the whole population's average liability towards the line, generation by generation, until ordinary variation alone was enough to take some flies over. The trait looked as if it had switched from acquired to inherited. Underneath, a continuous quantity had drifted, and only the crossing was discrete.

**The same trick in silicon**

A digital logic gate does the same thing on purpose. Its output is a voltage, which can take any value. The circuit's designers declare that anything above one level counts as a 1 and anything below a lower level counts as a 0, with a forbidden band between. The gap between what a gate guarantees to put out and what the next gate needs to read is the noise margin: how much disturbance a signal can take before it risks being read wrongly. Every stage of logic restores the signal, pushing it back towards a clean high or low, away from the line.

That restoring push is what makes digital computing reliable: a bit far from its threshold can take a great deal of noise and stay the same bit. Waddington had a word for the biological version, canalisation: development that holds its course despite disturbance. His abstract describes selection not only raising a trait's frequency but tending "to stabilise its development".

**What the seam teaches**

Put the two together and a general point appears, which we think holds well beyond flies and chips.

- Discreteness is made, not found. In both cases a continuous quantity is real and a threshold turns it into categories. The categories are only as firm as the distance from the line.
- Most of the time, the discrete description is all you need. A fly far from the threshold, or a bit with a full noise margin, behaves as a clean symbol.
- Near the line, the continuous world comes back. Small causes have all-or-nothing effects, and populations near a threshold can change category with no change in kind: a slow drift beneath, a sudden flip above.

That last point is the useful one. It says where to look when a discrete system surprises you: at whatever has crept up on its threshold. In a chip it's a supply voltage sagging or a transistor ageing until bits begin to flip. In a population it's hidden liability accumulating until a trait seems to appear from nowhere. In both, the warning sign is invisible if you only count the categories, and plain if you measure the quantity underneath.

What this note doesn't show: we haven't checked Falconer's model against Waddington's data, and the threshold picture is one standard reading of genetic assimilation, not the only one. A worthwhile test would fit a liability-threshold model to the published selection-response curves and see whether one continuous drift explains them.
