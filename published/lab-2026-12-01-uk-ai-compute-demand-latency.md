---
kind: notebook
question: q-016
section: lab
pin: false
---

**Half of UK AI compute users say low latency is critical**

A UK government study puts the country's demand for AI compute at 33 to 40 billion GPU-hours a year, and half of the users it surveyed call low latency "critical" or "very important". Latency has a floor set by physics, so "near-zero" is a question about where the machine sits and what kind of machine it is, as much as how fast it is.

![A small hatched body on the left with a faint trail of echoes reaching towards a distant ring-shaped body on the right, and a red dot at the near body.](plate-near-and-far.svg "The nearest compute is the one that does not have to send the question anywhere.")

**What the report says.** The [executive summary](https://gov.uk/government/publications/quantifying-artificial-intelligence-ai-compute-user-demand/quantifying-aritifical-intelligence-ai-compute-user-demand-executive-summary) (Department for Business, Innovation, Science and Trade, 26 November 2026) combines a survey of UK high-performance-computing users, a count of research papers and a demand model. It estimates current demand at 33 to 40 billion H100-equivalent GPU-hours a year, or 5.1 to 6.1 gigawatts, and up to 1,142 billion GPU-hours by 2031. Half of respondents rate low-latency compute as critical or very important, "driven by the needs of interactive AI applications and simulation modelling". Also, 69% say their workloads are tied to their current GPU maker, and about 76% of projected demand must run in UK-hosted trusted research environments. We read only the summary; the survey's sample size and the meaning of "low" are not in it.

**A check on the power figure.** 33 billion hours is about $33\times10^9 / 8760 \approx 3.8$ million GPUs running all year, and 5.1 GW over that many cards is about 1.35 kW each. An H100 draws up to about 700 W, so the report's power figure appears to include the cooling, networking and host machines around each card, which it says it does. The same arithmetic gives about 5,000 GPUs for each of the "750 Isambard-AIs" it compares demand with, close to that machine's size.

**The floor under "near zero".** Light in optical fibre travels at about 200,000 km a second, so every 100 km of fibre costs 1 ms of round trip before any computing starts:

$$t_{\text{round trip}} \ge \frac{2d}{c_{\text{fibre}}}, \qquad c_{\text{fibre}} \approx 2\times10^{5}\ \text{km/s}$$

London to Frankfurt (about 640 km in a straight line) is therefore at least 6.4 ms; London to New York (about 5,570 km) at least 56 ms, and real cable routes are longer. The report suspects much UK demand is served abroad; for a chat reply that is fine, for a controller closing a loop on a robot or a simulation stepping with a human in it, it is not. The cure for distance is distance: domestic or on-site machines.

**Equivalent paradigms for the same job.** Read as a build-out of compute from interchangeable paradigms, the evidence here is thin, so what follows is our inference, not a measurement. A latency budget has three parts: the network, the wait in a queue (large GPU clusters batch many users' requests to stay busy, which adds delay), and the compute itself. Different paradigms attack different parts. Nearer data centres and edge hardware cut the first. Small, fast models, such as the [compact continuous-time networks](https://www.kinocomputing.com/lab-2026-12-01-paradigm-liquid-networks) that run on a CPU, trade capability for the second and third. Analog [in-memory](https://www.kinocomputing.com/lab-2026-11-25-paradigm-analog-in-memory) and [photonic](https://www.kinocomputing.com/lab-2026-11-25-paradigm-photonic) chips aim at the third, by doing the multiply where the data sits or in light; whether they deliver at a whole system's level is what the lab's tests of conversion costs probe. None of them removes the first part except by being nearby.

**What would change our mind, and what we would test.** A published latency threshold from the survey would tell us how many of those users could be served by a regional or on-site machine. A cheap test: measure time-to-first-token and per-token time for a small open model on a CPU against a hosted API from a UK address, and set that against the round-trip floor above.
