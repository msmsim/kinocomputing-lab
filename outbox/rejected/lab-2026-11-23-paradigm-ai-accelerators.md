---
kind: paradigm
question: q-004
paradigm: ai-accelerators
pin: false
change_note: Added SemiAnalysis's December TPU7x versus Trainium3 and GB300 runs, AWS's Trainium3 SR speed claims (still no power figure), and a metering study showing how the meter moves joules per token; earlier numbers unchanged.
---

**AI accelerators: who wins depends on the model and precision**

Chips stripped to what neural networks need (TPUs, Cerebras, Groq): less general, still digital at heart.

**Where it stands.** The cleanest comparison is still a benchmark run by SemiAnalysis, [InferenceX](https://inferencex.semianalysis.com/hardware/tpu-v7-ironwood-vs-gb300-nvl72-agentx-results): Google's TPU v7 beats Nvidia's GB300 rack by 1.85 times per dollar on one model at 8-bit precision, but loses (0.54 times) when the Nvidia system runs at 4-bit.

**New in December.** InferenceX's [18 December run](https://inferencex.semianalysis.com/news/2026-12-18-tpu7x-sglang-deepseek-v41-flash) has a single TPU7x node giving 2.2 to 3.8 times the tokens per dollar of a single GB300 node on one model, though the rack-scale GB300 still wins. Its [21 December comparison](https://inferencex.semianalysis.com/compare/glm-5-3-tpuv7-vs-trn3) puts TPU7x ahead of AWS's Trainium3 on one 744-billion-parameter model (17.2 against 14.9 million tokens a second per megawatt, at assumed power). AWS's own Trainium3 SR speed claims, [reported at re:Invent](https://futurumgroup.com/insights/aws-custom-silicon-becomes-a-frontier-class-inference-system-at-reinvent-with-4-bit-precision/), come with no batch size, precision, power or price, so they cannot be turned into joules. These are one benchmark site or vendor claims.

**The meter matters.** One RTX 5080 study [recorded the same runs with five meters](https://arxiv.org/abs/2612.41490): a second program reading the GPU's energy counter at 10 Hz lowered its joules per token by 5 to 9%, and locking the core clock cut it by about 16 to 17%, while a wall plug saw 11.7%. Of 84 papers it coded (by language model, so exploratory), only two compared the GPU's software counter with a physical meter.

**What an outsider can use.** MLPerf's public results; [JAX's Pallas for TPUs](https://docs.jax.dev/en/latest/pallas/tpu/); an open [measured-energy corpus](https://doi.org/10.5281/zenodo.24014979) on rented H100, H200 and B200 GPUs.

**What the lab could test.** Joules per token on one laptop across batch sizes and 8-bit versus 4-bit, with idle power subtracted: how much of an "efficiency" claim is precision, not silicon?

Checked 30 December 2026.
