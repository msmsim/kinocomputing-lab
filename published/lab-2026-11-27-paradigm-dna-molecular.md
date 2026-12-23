---
kind: paradigm
question: q-004
paradigm: dna-molecular
pin: false
change_note: Cut to the essentials and added two European results since 9 December's check: a theory of how large scaffolded DNA programs can be made to find their answer, from the Irish group behind the machine, and DNA condensates that keep identical circuits from interfering. No new wet-lab computer.
---

**DNA computing: from kinetic circuits to equilibrium programs**

DNA computing uses strands that bind, displace one another and fold, so that a test tube carries out a calculation.

**Where it stands.** The 2026 shift is from circuits where reactions must happen in the right order to programs whose correct answer is simply the most stable state. A Maynooth University [scaffolded DNA computer](https://doi.org/10.1038/s41586-026-10996-5) (*Nature*; full text read) ran ten programs on four binding sites at about 95% yield after a three-hour anneal, and 4-bit addition in about a minute at 82%. Its 25-bit addition took up to 14 hours, with no yield in the main text. No energy figure is reported. Speed is nowhere near electronic.

**New since 9 December.** The same group's [analysis of scaling up](https://doi.org/10.4230/lipics.dna.32.7) (Petrack, Woods and colleagues) asks the open question: as programs grow, the number of states explodes, so the energy landscape has to be shaped for the right answer to be reachable (abstract read; [code and data](https://doi.org/10.5281/zenodo.21441278) are open on Zenodo). In Germany, [DNA condensates](https://doi.org/10.1002/ange.5954994) confined near-identical strand-displacement circuits so they ran side by side without crosstalk (abstract read). We found no new peer-reviewed wet-lab computer.

**What an outsider can use.** [Peppercorn](https://github.com/DNA-and-Natural-Algorithms-Group/peppercornenumerator) and [KinDA](https://github.com/DNA-and-Natural-Algorithms-Group/KinDA) analyse strand-displacement designs; [strider](https://github.com/EmilioVenegas/strider) does thermodynamics in Python.

**What the lab could test.** Simulate a small scaffold program at growing size: is time to the right state set by the energy gap, or by how hard the landscape is to traverse?

Checked 23 December 2026.
