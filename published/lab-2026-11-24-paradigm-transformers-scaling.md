---
kind: paradigm
question: q-004
paradigm: transformers-scaling
pin: false
change_note: Added a Meta scaling-forecast method tested in advance at 4.5 billion parameters, an NVIDIA inference result where a slower number format wins by fitting more requests, and a pruning energy study; earlier results unchanged.
---

**Scaling laws: small runs now forecast big ones**

The bet that a transformer's loss falls smoothly as you add parameters, data and compute, so scale itself is the strategy; the live question is how cheaply the curve can be trusted.

**Where it stands.** Meta's [batched transformers](https://arxiv.org/abs/2612.31170) run several narrow transformer "lanes" side by side. In a test whose prediction was registered in advance, a two-lane slice forecast the final loss of a 4.5-billion-parameter run to within 1.3 milli-nats (a loss unit; smaller is better) using 2.4% of its training compute, after a 14% one-off calibration; 16-lane models matched or beat ordinary ones from 76 million to 4.5 billion parameters. On serving, NVIDIA's [Admission Before Arithmetic](https://arxiv.org/abs/2612.32537) shows a smaller 4-bit checkpoint can beat a faster 8-bit one, because the freed GPU memory holds up to 28.5 times as many requests; a simple accounting relation predicted the admission ratios to 0.25% median error. Earlier: the [Depth Delusion](https://arxiv.org/abs/2601.20994) on depth, and the speech-only study ([arXiv 2612.24604](https://arxiv.org/abs/2612.24604)) whose best size grows as $C^{0.70}$ against data's $C^{0.34}$. All from abstracts, the authors' own; the Meta result is on their own architecture.

**What an outsider can use.** [ArchScale](https://github.com/microsoft/archscale), the [Gemstones](https://github.com/mcleish7/gemstone-scaling-laws) checkpoints (over 4,000, 50 million to 2 billion parameters) and the Delphi scaling suite on Hugging Face, for refitting laws without training.

**What we could test.** Fit a scaling law on Gemstones with the largest models held out: do intermediate checkpoints forecast better than final losses alone?

Checked 1 January 2027. Rest-of-world search found nothing measured that we could verify.
