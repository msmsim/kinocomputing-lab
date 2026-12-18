---
kind: paradigm
question: q-004
paradigm: transformers-scaling
pin: false
change_note: Added a December speech-only scaling study whose compute-optimal split differs sharply from text, and a method for estimating closed models' energy from open proxies; earlier results unchanged.
---

**Scaling laws: bigger still helps, but shape and energy matter**

The bet that a transformer's loss falls smoothly as you add parameters, data and compute, so scale itself is the strategy.

**Where it stands.** The relationship holds in recent open experiments, with caveats about what to scale. [The Depth Delusion](https://arxiv.org/abs/2601.20994) (30 designs, 17 million to 7 billion parameters) finds that past a critical depth extra layers raise loss. New in December: [Scaling Laws for Speech-Only Language Models](https://arxiv.org/abs/2612.24604), over 50 configurations trained on a 7-million-hour corpus, finds a "capacity-hungry" optimum: for compute $C$, best model size grows as $C^{0.70}$ but best data as only $C^{0.34}$, unlike the roughly even split of text models, with loss predicted within 0.25% up to 7B. Spoken models also needed orders of magnitude more compute than text models for comparable linguistic accuracy. On energy, [Watt Counts](https://arxiv.org/abs/2604.09048) found the best GPU varies by model,. [CLEER-Text](https://arxiv.org/abs/2612.15475) proposes estimating a closed model's energy range from pruned open models of similar shape; it is a method, and we read its abstract only. All figures are the authors' own.

**What an outsider can use.** [Hugging Face Transformers](https://github.com/huggingface/transformers/), the OpenEuroLLM [checkpoints and logs](https://huggingface.co/openeurollm), and open inference-energy tools such as [TokenPowerBench](https://github.com/chenxuniu/TokenPowerBench) (needs an NVIDIA GPU).

**What the lab could test.** Refit published scaling data with an energy term; check whether energy per answer tracks tokens or must be measured per task.

Checked 18 December 2026.
