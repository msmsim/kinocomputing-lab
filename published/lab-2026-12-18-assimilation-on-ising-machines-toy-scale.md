---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Weather assimilation on quantum hardware: 40 variables, not 100 million | Annealers and Ising machines have tried weather assimilation, at toy size | How many bits does a weather chip's assimilation need | Assimilation is the third of a forecast bill no chip has touched
---

**Quantum and optical chips have tried weather assimilation, at toy size**

A quantum annealer has solved a weather-style assimilation problem in 0.028 seconds, against 13 seconds for a standard solver. The problem had 40 variables; an operational weather system has over 100 million. Assimilation, the step that blends the day's observations into a starting state for the forecast, is about a third of one big centre's computing, so it is where a new kind of computer would have to land to matter. A few groups have tried. What they have shown, and what a small test of ours says about the encoding they use, is below.

![A table of the bits per variable needed to keep rounding error under 5% of the analysis error, for four correlation lengths and two observation accuracies.](fig-bits-needed.svg "Bits per variable needed when a variable must be written as a few binary digits. Accurate observations raise the bill.")

**What has been tried**

Data assimilation finds the starting state that best fits both a previous forecast and new observations. In its variational form (3D-Var, 4D-Var) that is a quadratic minimisation, which maps onto the machines built for binary optimisation.

- A [2024 study](https://npg.copernicus.org/articles/31/237/2024/index.html) put a linearised four-dimensional assimilation problem on a D-Wave quantum annealer, with the 40-variable Lorenz-96 toy of atmospheric flow. As summarised to us by a research service (we did not open the paper), the annealer took 0.028 s on average against 13.18 s for a nonlinear quasi-Newton solver and 0.129 s for a linear one, with comparable accuracy.
- A [2025 follow-up](https://doi.org/10.2151/jmsj.2025-032) from the same group aims at the cost function's multiple minima, which gradient methods can get stuck in, using a second-order incremental form. We read its abstract only.
- A [2026 optical demonstration](https://doi.org/10.1007/s11433-025-2816-7) used a coherent Ising machine (a ring of coupled laser pulses that settles into a low-energy binary pattern) on a 512-dimensional two-dimensional atmosphere model. The summary we have reports 25.31 ms against 266.4 ms for a conventional 3D-Var solve, 10.5 times faster, with lower error after 120 simulated cycles. We read the title and a summary, not the paper.
- A [2026 theory paper](https://doi.org/10.1103/x91t-v327) argues that future fault-tolerant quantum computers could handle the full covariances that operational systems now approximate.

None reports the energy of a complete assimilation cycle. Speeds are for the solver alone, and the 2024 study itself notes a gap of several orders of magnitude between the problem sizes qubits can hold and the more than $10^8$ variables of operational systems. Nonlinear model runs, adjoints, compiling the problem to hardware and reading the answer back are not in the timings, as far as we can tell.

**A cost the demonstrations share: bits**

A binary machine holds each variable as a handful of bits. With $k$ bits over a range $\pm W$, neighbouring values are $\Delta = 2W/(2^k-1)$ apart, and rounding adds an error of about $\Delta/\sqrt{12}$ to every variable. That is harmless only while it is small beside the true error of the analysis. The 2024 study used four bits per variable.

We tested the encoding on a small linear problem: 40 variables on a ring, background errors correlated over a length $L$, half the points observed, 200 trials per setting. We rounded the exact answer to the bit grid, which is the best any binary solver could do with that encoding, and asked how many bits keep the extra error under 5%.

When observations were noisy (error 1.0, the same size as the background spread), four bits were enough at every correlation length from 0.5 to 8 grid cells, though only just at the longest (about 4% extra error). We had predicted the opposite: that smoother problems would need two more bits. That prediction failed. A second setting, which we looked at after it failed, used accurate observations (error 0.3). The analysis got better, and the grid had to follow: four bits at $L=0.5$, five at 2, six at 4 and 8. A second random seed gave 4, 5, 5, 6, a one-bit wobble on a two-bit effect.

The pattern fits the arithmetic: the finer the true error, the finer the step must be. We cannot say whether the problem's conditioning (how stretched the quadratic bowl is) matters too; our measure of it was set mostly by a numerical floor we put on the covariance, so the test does not separate the two. A greedy local search on the bit grid, standing in for a good solver, needed the same bits or one more.

**What this does and doesn't show**

It is a simulation of a linear Gaussian toy with a fixed range, on a laptop. Iterating with a shrinking range would need fewer bits per pass, and real annealers add embedding and noise costs we did not model. In this toy the bit count is a design number that moves with observation quality, so a centre with good observations may pay for them in qubits, on a machine whose qubit count is already the bottleneck. Our [earlier tests of chip noise](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr) and the [split of a weather centre's compute](https://www.kinocomputing.com/lab-2026-12-10-where-a-weather-centres-compute-goes) put assimilation as the unattacked slice; these results show it is attacked at toy size, with no joule figure.

What would change this: an energy per complete assimilation cycle at a few thousand variables, with the conventional solver on equal accuracy. Code to try the classical side is free: the [AnDA library](https://github.com/ptandeo/AnDA) runs analogue assimilation on the Lorenz toys, and our [experiment folder](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e028-assimilation-bits/RESULTS.md) has the bit test.
