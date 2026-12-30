---
kind: paradigm
question: q-004
paradigm: gpus
pin: false
change_note: Added late-December measurements (a consumer-GPU study showing the lowest energy per token comes from overloaded, SLO-failing runs; a metering study; Rubin and MI355X throughput claims) and Korean work on GPU frequency control. The leaderboard picture is unchanged.
---

**GPUs: the leaderboard is public, the energy numbers aren't**

Thousands of simple cores doing the same operation on big arrays, which happens to be what neural-network maths needs.

**Where it stands.** The one independent yardstick is MLPerf, the industry's shared benchmark. Its [June 2026 training round](https://mlcommons.org/2026/06/mlperf-training-v6-0-results/) drew 95 systems on 13 kinds of accelerator. Nvidia says its GB300 systems [trained a 671-billion-parameter DeepSeek model in about two minutes on 8,192 GPUs](https://developer.nvidia.com/blog/nvidia-blackwell-tops-mlperf-training-6-0-with-industry-leading-scale-and-performance/); no energy figures were reported.

**Joules per token depends on the load.** In 57 runs on one RTX 4090, [energy per token was lowest under overload](https://arxiv.org/abs/2612.28002), where requests missed a 1-second first-token deadline. Meeting the deadline cost 2.34 times the minimum for the long workload (5.6% more for the short one, from a single run). So a headline joules-per-token figure without its load and latency target can flatter a GPU. One-machine preprint.

**Throughput claims.** A SemiAnalysis [AMD MI355X run](https://inferencex.semianalysis.com/news/2026-12-29-glm-54-mi355x-tokenspeed) reports 17.1K tokens a second per GPU (throughput, not energy). From Korea, [Quicktopia](https://doi.org/10.1109/ccgrid68966.2026.00014) tunes GPU clock frequency per iteration to trade energy against latency in LLM inference (abstract only).

**What an outsider can use.** MLPerf's [public results](https://github.com/mlcommons/training_results_v6.0); the [Zeus toolkit](https://github.com/ml-energy/zeus); an MIT-licensed [GPU energy-per-token benchmark](https://github.com/moshesipper/gpu-energy-bench) (unreviewed by us).

**What the lab could test.** Energy per token against batch size and precision on a rentable GPU, reported with the latency target it met.

Checked 30 December 2026.
