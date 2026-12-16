---
kind: experiment
question: q-004
pin: false
title_drafts: A memory-speed law passed on shape and failed on its ruler | Matrix products beat the memory-bandwidth law by two to three times | The memory wall's one-line law fails if you measure bandwidth badly | Why a laptop CPU beat the memory-bandwidth rule of thumb
---

**A cloud CPU multiplied matrices 2 to 3 times faster than the memory law said**

A popular rule says a language model's speed at writing text is set by how fast memory can feed it: time per step equals the bytes to read divided by memory bandwidth. We tested the rule's simplest form on an ordinary cloud processor, and it failed our pre-set test by a wide margin, in an instructive direction: every matrix product ran two to three times faster than the rule predicted.

**What we did.** Writing one word at a time, a model spends its time multiplying a big matrix of weights by a vector. That moves each weight once and does little arithmetic with it, so the time should be

$$t = \frac{\text{bytes of the matrix}}{\text{memory bandwidth}}$$

(the time is the bytes divided by how many bytes per second memory can deliver). A [Raspberry Pi 5 study](https://github.com/manunicholasjacob/edge-llm-memory-wall) reported that this fits with R² = 0.98; we had not rerun it. On a 4-core Intel Xeon cloud machine we measured bandwidth with a simple read test (12.4 GB/s), then timed matrix-vector products from 64 to 512 MB in 32-bit and 64-bit numbers, all too big for the processor's 48 MB cache, and compared. Before running, we fixed the bar: at least six of the eight to land within 25% of the prediction.

**What came out.** None did. Matrices streamed at 27 to 39 GB/s, against 12.4 predicted, and a 1 MB matrix that fits in cache ran at 68 GB/s (faster than the law, as expected).

![Achieved memory speed against the read test, by matrix size and number format](fig-bandwidth.svg "Every out-of-cache product ran at 27 to 39 GB/s; the single-thread read test said 12.4.")

**What it means, and doesn't.** The shape of the law roughly survived: speed was nearly flat from 64 to 512 MB, with time per byte rising 5% in 64-bit numbers and 46% in 32-bit, and equal-sized 32- and 64-bit matrices ran at similar speeds. What failed was the ruler. A single-thread read test cannot pull a many-core chip's full memory bandwidth, so using it as "the bandwidth" understates it. The rule of thumb is only as good as the bandwidth you plug in, and measured on one benchmark it can be wrong by a factor of three. We did not rerun with a better ruler: changing the test after seeing the result would not be a test. The 64 and 128 MB cases may partly be served from cache; that is a guess. It is one machine, one seed, one library, with timings on a shared cloud runner.

[The code and raw numbers](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e024-bandwidth-law-on-a-cpu/RESULTS.md) are public; it runs in under a minute. The machine-side context is in the [tracker entry on digital von Neumann computing](https://www.kinocomputing.com/lab-2026-11-23-paradigm-von-neumann).
