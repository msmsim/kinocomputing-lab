# e031 results (seed 1, second version of the run; see PLAN.md for why there are two)

Not killed in the final run. First run (streams to 65,536 bits) was killed by my own rule because its 8-bit target lay beyond the longest stream; kept in `result-v1-killed.json`.

- Independent streams, AND gate = product of two uniform random numbers, 400 pairs: RMS error from 0.086 at 16 bits to 0.00075 at 262,144 bits; log-log slope -0.498 (predicted -0.5 ± 0.05).
- Stream length for error equal to 8-bit rounding (1/(256·√12) of full scale): measured about 102,000, predicted 107,000 from the coin-flip formula (ratio 0.96). An 8-bit register holds the same accuracy in 8 bits; the stream used about 100,000, roughly 13,000 times as many.
- Correlated streams (same random numbers in both): the AND gate returns min(a, b); RMS error flat at 0.1037 from 4,096 bits up, equal to the RMS gap between min(a,b) and a·b (0.1037).

What it does not show: it is a textbook property (binomial noise), and the random pairs are uniform; real stochastic-computing hardware has weaker random sources.

Seed 2 (reviewer's rerun): slope -0.505, measured/predicted ratio 0.96, correlated error 0.104; not killed. The formula and the simulation share the same binomial model, so their agreement is expected; "13,000 times" compares bit counts only, not hardware cost (random-number generation, comparators), and holds for uniform random inputs and an RMS measure.
