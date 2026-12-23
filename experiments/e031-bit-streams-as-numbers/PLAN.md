# e031: How long a bit stream must be to carry a number, and what breaks it

Question: q-021. Written before any code runs.

## Hypothesis

A number $p$ in [0,1] can be carried by a stream of $N$ random bits that are 1 with probability $p$ (stochastic computing); an AND gate on two independent streams multiplies them. The estimate's error is that of a coin-flip average, so the root-mean-square error shrinks as $1/\sqrt{N}$: each extra bit of precision costs four times the stream. If the two streams are drawn from the same random numbers (correlated), the AND gate computes min(a, b) instead, and the error does not shrink with $N$.

## Prediction

Headline: for 400 random pairs (a, b) uniform on [0,1], the log-log slope of the RMS error of the AND product against $N$ ($N$ = 16 to 65536, powers of 4) is $-0.5 \pm 0.05$. Secondary: the stream length at which the RMS error equals the rounding error of an 8-bit number (1/(256·sqrt(12)) of full scale) is within a factor of 1.5 of the formula $N=\overline{p(1-p)}$-based prediction made in `run.py` from the mean of $ab(1-ab)$; and the correlated AND's RMS error at $N$=65536 stays above 0.05 (the min-versus-product gap).

## Kill condition

Killed if the independent slope is outside [-0.55, -0.45], or the 8-bit stream length is off by more than a factor of 1.5, or the correlated error at the longest stream is below 0.05.

## Data

None: synthetic, random pairs.

## Method

`run.py`: draw (a, b); for each $N$ build streams from SEED, AND them, average, compare to $ab$; repeat with shared random numbers.

## Budget

Seconds on one CPU.

## Threats

A textbook result: this tests that our reading of it is right and puts a number on the price, not a discovery. Real stochastic-computing hardware has imperfect random sources and the correlation failure is its main practical problem.

## 2026-12-23 change, after the first run

The first run (streams up to 65,536 bits) was killed by my own rule, for a reason that is a flaw in the design, not in the physics: the stream length for 8-bit-equivalent error (about 106,000 by the formula) was longer than the longest stream tested, so the measurement could only be clamped at 65,536 (ratio 0.62). The slope (-0.492) and the correlated-stream floor (0.104) passed. Change: extend the lengths to 4^9 = 262,144, processing pairs in batches of 50 to fit memory, and rerun with the same kill condition. The first run's result is kept as `result-v1-killed.json`.
(The Prediction section's "N = 16 to 65536" therefore became 16 to 262,144 in the final run.)
