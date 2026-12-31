---
kind: paradigm
question: q-004
paradigm: whole-brain-emulation
pin: false
change_note: Checked since 17 December and searched India and South-East Asia again; no new measured emulation result. Added a newer open fly-brain simulator that runs the larger male connectome on a laptop.
---

**Whole-brain emulation: a fly's wiring is not yet its behaviour**

Whole-brain emulation means copying a brain's wiring into a simulation. The only whole brain simulated end to end is an adult fruit fly's, 127,400 neurons and 52.8 million synapses, and the live argument is now over whether a wiring diagram is enough at all.

**Where it stands.** A preprint (not peer reviewed) [corrupted the published fly model with ten kinds of copying error](https://doi.org/10.5281/zenodo.24117928): predictions survived losing 30% of synapses after rescaling, but a wrong transmitter sign in 5% of neurons broke most copies. Neuroscientist Ben de Bivort [asked whether the optimism is warranted](https://www.thetransmitter.org/connectomics/is-our-optimism-about-the-fly-connectome-warranted/): worms have had a connectome for 40 years without being "solved". An opinion, not an experiment. Since 17 December nothing measured has cited the field's reference, the [State of Brain Emulation Report 2025](https://arxiv.org/abs/2510.15745): only essays and a position paper on why human complexity cannot be exhaustively modelled.

**Beyond the US.** Searching institutions in India and South-East Asia again turned up only speculative essays, nothing measured. UK funding includes [a C. elegans digital twin](https://gtr.ukri.org/projects?ref=BB%2FZ514317%2F1).

**What an outsider can use.** The PyPI package [flybrain](https://pypi.org/project/flybrain/) runs the 166,700-neuron male fruit-fly connectome (Janelia's MaleCNS) as an untrained spiking network, on CPU or an NVIDIA GPU; it downloads about 260 MB. Also the [FlyWire-based simulation](https://github.com/snedea/flybrain) and a [list of fly-connectome projects](https://github.com/cobanov/awesome-fly).

**What the lab could test.** Whether the transmitter-sign result holds in an independent implementation, now on a second connectome.

Checked 31 December 2026.
