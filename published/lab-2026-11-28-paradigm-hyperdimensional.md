---
kind: paradigm
question: q-004
paradigm: hyperdimensional
pin: false
change_note: Added the new survey of hypervector encodings and two 2026 applications from Korea; checked, and no new measured energy comparison since 28 November.
---

**Hyperdimensional computing: robust and cheap to train, rarely benchmarked fairly**

Hyperdimensional computing represents everything as very long random vectors, thousands of dimensions wide, and computes by combining them with a few simple operations; its appeal is that it tolerates noise and trains in one pass.

**Where it stands.** A 2025 [review with comparative analysis](https://doi.org/10.1007/s10462-025-11181-2) found that simple classical classifiers often match it on tabular tasks. New since 28 November: a [survey of hypervector encodings](https://doi.org/10.1145/3863975) (Aygün, Najafi, Imani and others, November 2026), which has already drawn a cluster of citations, and two Korean applications that show where the idea is being used: [direction-of-arrival estimation for radar and sonar signals](https://doi.org/10.1109/icassp55912.2026.11464439) and [text-to-video search over a million videos](https://doi.org/10.1145/3767295.3803610), which squeezes each video into one 3,072-bit vector. We read the abstracts, not the papers. We found no new head-to-head energy measurement against a tuned conventional model.

**What an outsider can use.** [Torchhd](https://github.com/hyperdimensional-computing/torchhd), an MIT-licensed Python library, runs on a laptop.

**What the lab could test.** A tuned small classifier against a hyperdimensional one at equal memory, with the cost of encoding the input counted.

Checked 10 December 2026; nothing here is our own measurement.
