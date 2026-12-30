---
kind: notebook
question: q-004
pin: false
title_drafts: A joules-per-token figure hides the load and the meter | The cheapest GPU tokens are the ones that arrive late | Two preprints, one warning about AI energy numbers | How a GPU's energy per token moves with the way you measure it
---

**Cheapest GPU tokens come from runs that miss their deadline**

On a single consumer GPU, the load that spends the fewest joules per generated token is one that overloads the card, so that requests wait too long to count. Ask for answers within a second and the bill rises by a factor of 2.3 on the longer workload. Two preprints from the last week of December, each from one machine, show why a bare "joules per token" figure, the number accelerator makers and papers like to quote, tells a reader less than it seems to.

Energy per token is just power divided by speed:

$$\frac{E}{N}=\frac{P}{\text{tokens per second}}$$

Watts divided by tokens a second gives joules a token. A GPU's power draw rises more slowly than its throughput as you pile requests on, so the ratio keeps falling long after users have stopped being served in good time. One [study of 57 runs on an RTX 4090](https://arxiv.org/abs/2612.28002) found exactly that: the minimum was about 0.277 joules per token under overload, where the 1-second first-token and 10-second total deadlines failed. Among the loads tested, meeting the deadlines cost 2.34 times that minimum for the long workload, and 5.6% more for the short one (from a single run near the feasibility edge). None of 20 deadline settings made the cheapest load acceptable. The same paper found one serving program 2.35 times faster than another with connections reused, and nearly tied when each request opened a new connection; whether that recurs is open.

The numerator is soft too. A second study put [five meters on one RTX 5080](https://arxiv.org/abs/2612.41490): the card's own software counter, sampled power, a shunt meter on the power cables, the CPU counter and a wall plug. A program that reads the counter only at the start and end of its run loses energy when another program polls it in between: under a synthetic load the loss was 5% with a reader at 7 Hz and 54% at 100 Hz. Under a real language-model server a 10 Hz reader lowered the figure by 5 to 9%. Locking the clock cut energy per token by 16.4% on the counter, 17.0% at the card's cables and 11.7% at the wall, because the wall also pays for the rest of the machine. The authors coded 84 papers that report their own measured inference energy, using language models rather than a person (so treat it as exploratory): 75% used the software counter, and two compared it with a physical meter.

**What this does and doesn't show.** Each result is one machine, one workload family and one preprint; neither has been replicated. Neither says accelerators are less efficient than claimed. They say a comparison across chips needs the load, the latency target and the meter stated, and that a quoted figure without them can differ from another by tens of percent for reasons that have nothing to do with the silicon. That is why our accelerator and GPU entries on the [paradigm tracker](https://www.kinocomputing.com/lab-2026-11-21-paradigm-tracker) keep vendor figures apart from measured ones.

A cheap test an outsider could run: serve one small model at several loads, log time to first token, and report joules per token only for loads that meet a stated deadline.

![Four ways one GPU's energy per token moves](fig-load-and-meter.svg "What moved the number in two single-machine studies.")
