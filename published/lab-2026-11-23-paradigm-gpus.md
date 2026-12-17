---
kind: paradigm
question: q-004
paradigm: gpus
pin: false
change_note: Added three December preprints (sharing a GPU's memory bandwidth, an LLM serving cost model, automated quantisation), a Turkish-led survey of GPU-to-GPU communication, and an open GPU energy-per-token benchmark that matches the test we propose; the leaderboard picture is unchanged.
---

**GPUs: the leaderboard is public, the energy numbers aren't**

Thousands of simple cores doing the same operation on big arrays, which happens to be what neural-network maths needs.

**Where it stands.** The one independent yardstick is MLPerf, the industry's shared benchmark. Its [June 2026 training round](https://mlcommons.org/2026/06/mlperf-training-v6-0-results/) drew 95 systems on 13 kinds of accelerator. Nvidia's blog reports its GB300 systems [training a 671-billion-parameter DeepSeek model in about two minutes on 8,192 GPUs](https://developer.nvidia.com/blog/nvidia-blackwell-tops-mlperf-training-6-0-with-industry-leading-scale-and-performance/). Those are submitted results; the announcement reports no energy figures.

**New in December.** Work now targets idle silicon in language-model serving. [Edro](https://arxiv.org/abs/2612.16178) lets a background job borrow a GPU's memory bandwidth at microsecond scale while a latency-critical one keeps its deadlines; [a token cost model](https://arxiv.org/abs/2612.10291), built from DeepSeek's published data, derives cost per token from capital, operating cost and utilisation; [QScientist](https://arxiv.org/abs/2612.12957) has an agent search for quantisation recipes. Abstracts only; none is peer reviewed. From Türkiye, a Koç University-led [survey of GPU-to-GPU communication](https://doi.org/10.1145/3813799) (June) argues the CPU is being cut out of that path.

**What an outsider can use.** MLPerf's [public results](https://github.com/mlcommons/training_results_v6.0); the [Zeus toolkit](https://github.com/ml-energy/zeus); and a new MIT-licensed [GPU energy-per-token benchmark](https://github.com/moshesipper/gpu-energy-bench) that sweeps batch size, power limit and clock lock using the GPU's own energy counters (unreviewed by us).

**What the lab could test.** Energy per token against batch size and numeric precision on a rentable GPU, using that benchmark.

Checked 17 December 2026.
