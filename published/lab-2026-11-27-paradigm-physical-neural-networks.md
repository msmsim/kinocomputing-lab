---
kind: paradigm
question: q-004
paradigm: physical-neural-networks
pin: false
change_note: Added the newest training methods (a local information-bottleneck method, a mechanical-electrical analogy for recurrent networks, Ising-machine training from China) and a phononic mechanical classifier; still no complete energy audit.
---

**Physical neural networks: training is the live problem**

Physical neural networks run a network's layers in physics (light in a chip, resistor arrays, mechanical lattices), so the hard part is training them when their internal state can't be read or differentiated.

**Where it stands.** A 2025 [Nature review](https://doi.org/10.1038/s41586-025-09384-2) frames the training methods. On a [microring-resonator chip](https://doi.org/10.1038/s41467-026-68470-9), sharpness-aware training reached 97% on handwritten digits against 80% for backpropagation when the chip's digital model was wrong; a 2 °C swing dropped backpropagation to 17%. A [Tokyo and NTT optoelectronic system](https://doi.org/10.1038/s43588-026-01075-w) cut computation about 40%, by the authors' figure.

Three more routes appeared in 2026, found by a search limited to China, Hong Kong and Macao institutions (we have only read abstracts). A [Physical Information Bottleneck](https://doi.org/10.48550/arxiv.2602.09569) proposes training deep physical networks layer by layer with local learning under arbitrary dynamics. An [analog resonant recurrent network](https://doi.org/10.48550/arxiv.2604.17277) maps a trained recurrent network one-to-one onto coupled resonators through a mechanical-electrical analogy, so memory comes from the physics. And a [coherent Ising machine](https://doi.org/10.1007/s11433-026-3105-4) was used to train energy-based networks. A University of Michigan [news release](https://news.engin.umich.edu/2026/12/building-mechanical-intelligence-through-phononic-wave-dynamics/) reports a 33 × 33 cm phononic metastructure that sorted squares, triangles and crosses at 100% on its test set; we have not seen the paper. None of these reports a full energy audit of lasers, converters and control.

**What an outsider can use.** [PyTorch-ONN](https://github.com/JeremieMelo/pytorch-onn), [Neurophox](https://github.com/solgaardlab/neurophox/) and [AnalogVNN](https://github.com/Vivswan/AnalogVNN) simulate optical and analog nets with noise.

**What the lab could test.** Train a small network against a deliberately wrong digital twin; compare ordinary training, noise injection and sharpness-aware training.

Checked 9 December 2026.
