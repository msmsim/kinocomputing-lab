---
kind: paradigm
question: q-004
paradigm: von-neumann
pin: false
change_note: Added a new measurement of the memory wall on a small edge computer (a Raspberry Pi 5 running a language model), author-reported and under review, and what an outsider can rerun. Earlier results unchanged.
---

**Digital von Neumann computing: the memory wall, measured on today's chips**

Thirteen times the memory bandwidth bought about five times the speed: a Swiss group measured that when it ran the same database queries on two Nvidia chips, and found the instruction rate limited the gain. A new measurement at the other end of the scale says the same thing: on a Raspberry Pi 5, a language model generates text at almost exactly the speed its memory can deliver the model's bytes.

**Where it stands.** The [two-GPU measurement](https://arxiv.org/abs/2608.13696) (Valk and colleagues, ETH Zurich) is still the clearest large-chip result. The new one is [an open artifact](https://github.com/manunicholasjacob/edge-llm-memory-wall) from a single author, running llama.cpp on a 2 GB Pi 5: generation speed (tokens per second) fits memory bandwidth divided by model size with R² = 0.98 across seven configurations (1.0 would be a perfect fit), using 73 to 86% of the chip's peak memory bandwidth. An x86 chip with 3.3 times the bandwidth fits the same one-line law. Raising the clock by half bought about 18% more speed. And the memory chips themselves drew only 4 to 5% of power: the energy went to processor cores waiting. The paper is under review after one rejection, and we have not rerun it. These are the author's numbers.

**What an outsider can use.** The artifact's scripts recompute the headline figures from its raw results without a Pi. Simulators such as [PIMID](https://arxiv.org/abs/2607.24196) model how much processing in memory could win back.

**What the lab could test.** Whether the one-line law holds on a laptop's CPU, and on which model sizes it breaks.

Checked 4 December 2026.
