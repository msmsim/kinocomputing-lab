---
kind: paradigm
question: q-004
paradigm: ai-accelerators
pin: false
change_note: Added four December chip announcements (AWS Trainium3 SR, Axelera Titania, Google's eighth-generation TPUs, MemryX MX3+), all vendor claims without measured energy, and an FPGA decode design; earlier numbers unchanged.
---

**AI accelerators: who wins depends on the model and precision**

Chips stripped to what neural networks need (TPUs, Cerebras, Groq): less general, still digital at heart.

**Where it stands.** The cleanest comparison is still a benchmark run by SemiAnalysis, [InferenceX](https://inferencex.semianalysis.com/hardware/tpu-v7-ironwood-vs-gb300-nvl72-agentx-results): Google's TPU v7 beats Nvidia's GB300 rack by 1.85 times per dollar on one model at 8-bit precision, but loses (0.54 times) when the Nvidia system runs at 4-bit. Its per-megawatt figures use assumed power ratings. This month's trend is decoding without expensive high-bandwidth memory: AWS's [Trainium3 SR](https://www.microprocessorreport.com/p/aws-trainium3-sr-accelerates-inference) keeps weights in on-chip SRAM, fast memory on the chip, because HBM is scarce and dear. Axelera's [Titania](https://www.astutegroup.com/news/general/axelera-ai-unveils-two-chiplet-titania-design-for-data-centre-inference/) (two chiplets, digital in-memory computing) and MemryX's [MX3+](https://www.electronicsforu.com/special/ai-accelerator-scales-inference-beyond-1-pops) (claimed up to ten times its predecessor's peak compute) are the same bet from smaller firms. We read press excerpts; all are vendor claims with no independent energy figure. Google's [TPU 8tx and 8i Max](https://wisevoter.com/world/2026/12/08/google-tpu-8tx-8i-max-chips) were reported on 8 December, though that report's own dates disagree.

**What an outsider can use.** MLPerf's public results; [JAX's Pallas for TPUs](https://docs.jax.dev/en/latest/pallas/tpu/); an open [measured-energy corpus](https://doi.org/10.5281/zenodo.24014979) on rented H100, H200 and B200 GPUs.

**What the lab could test.** Joules per token on one laptop across batch sizes and 8-bit versus 4-bit, with idle power subtracted: how much of an "efficiency" claim is precision, not silicon?

Checked 17 December 2026.
