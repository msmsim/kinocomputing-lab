---
kind: paradigm
question: q-004
paradigm: wetware
pin: false
change_note: Added a preprint showing cortical cultures improving across days of training, a free scoring tool for organoid computing, and the Cortical Labs simulator.
---

**Wetware computing: living neurons do tasks, but who does the work?**

Synthetic biological intelligence grows neurons or small brain-like organoids on electrode arrays and tries to use them as computers, by stimulating them and reading their activity. A new preprint shows what training such a culture can and cannot change.

**Where it stands.** Results are real but narrow. A 2025 [Braille-recognition study with organoids](https://arxiv.org/abs/2508.20850) (FinalSpark and Bristol) classified tactile patterns, and the open worry is attribution: much of the performance can come from the stimulation code and the conventional classifier, not the tissue.

**New since 28 November.** A Tufts preprint, [Goal-directed closed-loop training of network bursts in cortical cultures](https://doi.org/10.64898/2026.10.15.759184), trained ten rat cortical cultures by a minimal rule: when a burst of activity started away from a chosen side of the electrode array, the culture received random stimulation until the next burst. Over days, more bursts started on the goal side. The gain appeared between sessions rather than within them, and the most robust difference from six untrained controls was recovery from wrong states. Damaged cultures with similar burst statistics showed neither effect. The authors say training reweighted patterns the culture already had, with no new ones, and that the mechanism is untested. It is a preprint, not yet peer reviewed, and we read the abstract only.

**What an outsider can use.** FinalSpark's [Neuroplatform](https://finalspark.com/neuroplatform/) sells remote access to organoids (about $1,000 a month in 2025 reporting, unconfirmed). Cortical Labs' CL1 was reported at [$35,000](https://spectrum.ieee.org/biological-computer-for-sale), and its [free simulator and API](https://docs.corticallabs.com/) allow code to be written before touching tissue. Open [benchmark-scoring code for organoid computing](https://doi.org/10.5281/zenodo.23001541) (MIT) is on Zenodo, and the Bristol Braille [data](https://research-information.bris.ac.uk/en/datasets/encoding-tactile-stimuli-for-braille-recognition-with-organoids/) is public.

**What the lab could test.** Train the same classifier on the stimulus alone and on the recorded response, to see what the tissue adds.

Checked 10 December 2026. Prices and results are as reported, not verified by us.
