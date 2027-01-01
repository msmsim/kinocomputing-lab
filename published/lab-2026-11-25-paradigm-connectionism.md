---
kind: paradigm
question: q-004
paradigm: connectionism
pin: false
change_note: Added a December study of energy per correct answer under token pruning, and the first paper to build on the Wattribution meter work; earlier results unchanged.
---

**Deep learning: the fastest setting is not the greenest**

Deep learning, the design of many simple units with learned connections behind today's neural networks, has an energy bill that neither parameter count nor speed predicts, and the newest studies measure it per correct answer.

**Where it stands.** [Faster Is Not Always Greener](https://arxiv.org/abs/2612.42553) measured GPU energy per correct answer for a 7-billion-parameter multimodal model answering video questions. Squeezing the weights to 4 bits saved memory but used more energy per question than 16 bits; pruning input tokens in two stages cost some accuracy yet cut energy per correct answer by about 35%, and under 16 simultaneous requests on an H100 cut energy per request by 39.3%, though the fastest setting was not the most frugal. A [study of how joules per token are metered](https://arxiv.org/abs/2612.41490) is the first paper we found citing Wattribution, the layer-by-layer energy meter below; we covered it in a separate note. [Wattribution](https://arxiv.org/abs/2611.40821) (20 ms sampling, 11 models) finds prefill can take two thirds of the energy on long prompts; [BUTTER-E](https://doi.org/10.2172/3015048) and [Kareus](https://arxiv.org/abs/2601.17654) are unchanged. All abstract-level, the authors' own.

**What an outsider can use.** [Zeus](https://github.com/ml-energy/zeus/), the [ML.ENERGY benchmark](https://ml.energy/data/), [CodeCarbon](https://github.com/mlco2/codecarbon/), [PyTorch](https://github.com/pytorch/pytorch/).

**What we could test.** Energy above idle per correct answer for a small CNN at 8-bit and 32-bit on a CPU runner: does the cheaper format still win once accuracy is counted?

Checked 1 January 2027. Rest-of-world search: nothing we could verify.
