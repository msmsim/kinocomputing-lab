---
kind: paradigm
question: q-004
paradigm: ai-accelerators
pin: false
change_note: Added Cerebras's production claim for splitting prompt processing from output generation, a review of 92 energy-measurement studies, and a Korean nonlinear-function accelerator; the earlier numbers are unchanged.
---

**AI accelerators: who wins depends on the model and precision**

Chips stripped to what neural networks need (TPUs, Cerebras, Groq): less general, still digital at heart.

**Where it stands.** The cleanest comparison is still a benchmark run by SemiAnalysis, [InferenceX](https://inferencex.semianalysis.com/hardware/tpu-v7-ironwood-vs-gb300-nvl72-agentx-results): Google's TPU v7 beats Nvidia's GB300 rack by 1.85 times per dollar on one model at 8-bit precision, but loses (0.54 times) when the Nvidia system runs at 4-bit. Its per-megawatt figures use assumed power ratings, not measured power. New since 23 November: Cerebras says its [disaggregated inference](https://www.cerebras.ai/blog/cerebras-launches-disaggregated-inference), GPUs for prompt processing and its wafer-scale chips for output generation, is in production and gives five times more tokens per megawatt at the same speed. That is a vendor claim on its own traffic, with no baseline or method published. A [review of 92 energy-measurement studies](https://doi.org/10.5281/zenodo.24559922) (a preprint, 26 November) argues that reported inference efficiency depends on operating conditions and on how energy is measured, which is why vendor numbers don't compare. In Korea, a team's [EMLUT](https://arxiv.org/abs/2612.04439) (arXiv, 2 December) targets the activation and softmax steps that become the bottleneck once matrix multiplies are cheap; we have read the abstract only.

**What an outsider can use.** MLPerf's public results; [JAX's Pallas for TPUs](https://docs.jax.dev/en/latest/pallas/tpu/); an open [measured-energy corpus](https://doi.org/10.5281/zenodo.24014979) on rented H100, H200 and B200 GPUs.

**What the lab could test.** Joules per token on one laptop across batch sizes and 8-bit versus 4-bit, with idle power subtracted: how much of an "efficiency" claim is precision, not silicon?

Checked 5 December 2026.
