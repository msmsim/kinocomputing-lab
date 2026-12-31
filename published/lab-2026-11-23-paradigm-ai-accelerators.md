---
kind: paradigm
question: q-004
paradigm: ai-accelerators
pin: false
change_note: Searched the Japan, Korea and Taiwan institutions, the citation trail, Semantic Scholar, grants and open data owed from last time; added a Korean edge-accelerator design and an open Apple Silicon energy dataset. No new joules-per-token measurement on accelerators; earlier numbers unchanged.
---

**AI accelerators: who wins depends on the model and precision**

Chips stripped to what neural networks need (TPUs, Cerebras, Groq): less general, still digital.

**Where it stands.** The cleanest comparison is SemiAnalysis's benchmark, [InferenceX](https://inferencex.semianalysis.com/hardware/tpu-v7-ironwood-vs-gb300-nvl72-agentx-results): Google's TPU v7 beats Nvidia's GB300 rack by 1.85 times per dollar on one model at 8-bit, but loses (0.54 times) when Nvidia runs at 4-bit. Its [21 December comparison](https://inferencex.semianalysis.com/compare/glm-5-3-tpuv7-vs-trn3) puts TPU7x ahead of Trainium3 on one model, at assumed power. AWS's own Trainium3 speed claims give no power or price, so they cannot become joules.

**Beyond the US.** Korean groups are working on the bottlenecks around the matrix multiply: [EMLUT](https://doi.org/10.48550/arxiv.2612.04439) (Sungkyunkwan University, December) is a programmable unit for activation, normalisation and Softmax in edge chips, and KAIST's [PREBA](https://doi.org/10.1145/3770743.3803935) finds that data preprocessing, not the GPU, limits inference on sliced Nvidia GPUs. Both are abstracts only; none reports joules per token on a shipped chip.

**The meter matters.** One RTX 5080 study [used five meters](https://arxiv.org/abs/2612.41490): a second program polling the GPU's counter lowered joules per token by 5 to 9%, and locking the core clock by 16 to 17%. Nothing has cited it yet.

**What an outsider can use.** MLPerf's public results; [JAX's Pallas for TPUs](https://docs.jax.dev/en/latest/pallas/tpu/); an [open dataset](https://doi.org/10.5281/zenodo.25243956) of small-model runs on Apple Silicon.

**What the lab could test.** Joules per token on one laptop at 8-bit versus 4-bit, idle power subtracted: how much of an "efficiency" claim is precision, not silicon?

Checked 31 December 2026.
