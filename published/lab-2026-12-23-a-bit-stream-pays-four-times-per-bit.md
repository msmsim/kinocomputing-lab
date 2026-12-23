---
kind: experiment
question: q-021
section: lab
emphasis: discrete-continuous-seam
pin: false
title_drafts: A bit stream pays four times the length for each bit | Turning random bits into a number is slow and fragile | Stochastic computing: the price of a number made of coin flips | Going from bits to a number costs a thousandfold
---

**Each extra bit of a number costs four times the stream**

A number can be written as a long run of coin flips: set the coin so that it lands heads with probability 0.37, flip it often enough, and the fraction of heads is 0.37 to within a small error. Computing with such streams is neat (one AND gate multiplies two of them) but the price of precision is steep. In a simulation, matching the rounding error of an ordinary 8-bit number took about 102,000 flips. And when the two streams were made from the same random numbers, no stream length helped: the gate silently computed a different function.

This is the second half of a seam. The [previous note](https://www.kinocomputing.com/lab-2026-12-23-a-chemical-switch-needs-tens-of-molecules) (and a [still earlier one](https://www.kinocomputing.com/lab-2026-12-19-how-high-a-barrier-makes-a-bit)) went from the continuous to the discrete: a smooth quantity becomes a stable bit when the noise is small enough against a barrier. Here we go the other way: a pile of discrete events becomes a continuous quantity by averaging, and the question is what the averaging costs.

**The price.** The fraction of heads in $N$ flips of a coin with heads-probability $p$ has a typical error of $\sqrt{p(1-p)/N}$. Halve the error and you need four times as many flips; each extra bit of precision halves the rounding error, so each costs four times the length.

![[lab-2026-12-23-bit-stream-precision-claim]]

![Log-log chart of the error of the stream product against stream length. For independent streams the error falls in a straight line from 0.09 at 16 bits to 0.00075 at 262,144 bits, crossing the 8-bit rounding error near 100,000 bits; for streams sharing random numbers the error flattens at 0.10 from about 100 bits on.](fig-streams.svg "Independent streams (black) sharpen by one bit per fourfold length; streams made from the same random numbers (blue) stall at 0.10, the gap between the minimum and the product.")

**The trap.** An AND gate multiplies two streams only if their coin flips are independent. When both streams are made by comparing one shared run of random numbers with the two values, a flip is heads in both exactly when the random number is below the smaller of the two, so the gate returns the smaller value, not the product. The error then settles at 0.104 and stays: it equals the gap between the minimum and the product of the random pairs, however many flips we add. The number carried in the stream is only a number if the randomness behind it is not shared.

**What this does not show.** This is a textbook property (the noise of an average of coin flips) and we simulated, rather than discovered, it; the formula and the simulation share the same noise model, so their agreement is expected. The 13,000-fold figure (102,000 stream bits against 8 stored bits) compares bit counts only: it leaves out the hardware that makes the random bits, and the stream's advantages (a multiplier is a single gate). It assumes uniform random inputs and the typical-error measure. A first run of the experiment stopped at a stream length shorter than the one it was trying to measure and failed its own pre-registered test; extending the range fixed that, with the test unchanged.

**The seam, both ways.** Continuous to discrete costs a barrier tens of times the noise (or tens of molecules). Discrete to continuous costs a fourfold length per bit, and a randomness that has to stay independent. Neither crossing is free, and the two prices are in different currencies: energy to hold a barrier, time or length to average.

[Code and results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e031-bit-streams-as-numbers/RESULTS.md).
