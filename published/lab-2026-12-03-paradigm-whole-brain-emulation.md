---
kind: paradigm
question: q-004
paradigm: whole-brain-emulation
pin: false
---

**Whole-brain emulation: simulating a fly brain, not yet a mind**

Whole-brain emulation means copying a brain's wiring into a simulation and running it. The only whole brain with a complete wiring diagram that is simulated end to end is an adult fruit fly's, 127,400 neurons and 52.8 million synapses, and the live question has shifted from "can we?" to "how accurate must the copy be?"

**Where it stands.** A preprint (not peer reviewed) takes the published fly model, [reproduces its firing rates, and corrupts the wiring with ten kinds of copying error](https://doi.org/10.5281/zenodo.24117928): predictions survived losing 30% of synapses after one rescaling, but a wrong transmitter sign in 5% of neurons broke most copies, consistent with about 24 individually critical neurons. In March 2026 Eon Systems posted an [embodied virtual fly](https://eon.systems/updates/weve-uploaded-a-fruit-fly); fly neuroscientists told [The Verge](https://www.theverge.com/ai-artificial-intelligence/894587/fly-brain-computer-upload) the claim was under-documented, the behaviour was not scored against real data, and "the fly does not fly".

**Who and what.** UK funding includes [a C. elegans whole-brain digital twin](https://gtr.ukri.org/projects?ref=BB%2FZ514317%2F1) (BBSRC). Open code exists for [connectome-fidelity metrics](https://github.com/michaela10c/connectome-fidelity).

**What the lab could test.** The error-tolerance sweep is runnable on a laptop: the first thing to repeat is whether its transmitter-sign result holds with an independent implementation.
