---
kind: paradigm
question: q-004
paradigm: von-neumann
pin: false
change_note: Added four December results on the memory wall in language-model serving (a bandwidth profile, two modelled in-memory designs, a measured CXL cache), with a note that most are simulations. Earlier measurements unchanged.
---

**Digital von Neumann computing: the memory wall, measured on today's chips**

Thirteen times the memory bandwidth bought about five times the speed: a Swiss group measured that when it ran the same database queries on two Nvidia chips, and found the instruction rate limited the gain. This month's work asks the same question of language models, and mostly answers it by simulation.

**Where it stands.** The [two-GPU measurement](https://arxiv.org/abs/2608.13696) (Valk and colleagues, ETH Zurich) is still the clearest large-chip result, and a Raspberry Pi 5 [fits](https://github.com/manunicholasjacob/edge-llm-memory-wall) generation speed to memory bandwidth divided by model size (author-reported, under review). Since 4 December: a group around Onur Mutlu [profiled a small ternary-weight model](https://arxiv.org/html/2612.09494) generating one token at a time and found it used only 5.3 to 14.6% of the compute available, the rest waiting on memory (from a research agent's summary; we have not read the paper). A model of [resistive memory built into high-bandwidth memory](https://arxiv.org/html/2612.07388) claims 4 to 5 times the decode speed at under half the energy per token, but it is a model of a device that does not exist yet. The one measured system, a [CXL shared-memory cache for serving](https://arxiv.org/html/2612.13607), cut mean time to first token to 422 ms against 894 to 1,086 ms for two rival caches at 100 sessions, again as reported by its authors.

**What an outsider can use.** Open simulators: [Ramulator 2.0](https://github.com/CMU-SAFARI/ramulator2) for DRAM, and the profiling group's [released code](https://github.com/Jihochau/bitacc_release).

**What the lab could test.** Whether the one-line bandwidth law holds on a laptop CPU, and where it breaks.

Checked 16 December 2026.
