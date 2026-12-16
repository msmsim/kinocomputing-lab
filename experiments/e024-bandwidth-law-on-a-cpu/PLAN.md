# e024: does "speed = memory bandwidth / bytes" hold for a matrix-vector product on a plain CPU?

## Hypothesis
Generating one token of a language model is, at batch size 1, a chain of matrix-vector products. A Raspberry Pi 5 study reported that speed fits memory bandwidth divided by model bytes. The same law should hold for one matrix-vector product on an ordinary x86 CPU once the matrix is too big for cache, whatever the number format.

## Method
- Measure streaming read bandwidth B once: time summing a 512 MB float32 array (median of 7).
- Time y = W @ x (numpy, BLAS) for square float32 and float64 matrices of 64, 128, 256 and 512 MB (median of 7), after a warm-up.
- Prediction: time = bytes(W) / B.

## Prediction
For the 8 out-of-cache configurations, predicted/actual time is within a factor of 1.25 (0.8 to 1.25) for at least 6 of 8. Small matrices (1 MB, inside cache) should beat the law, i.e. run faster than bytes/B.

## Kill condition
Killed (law fails) if fewer than 6 of 8 out-of-cache configurations fall in 0.8-1.25, or if the in-cache matrix does not beat the law.

## Data, budget
No data; random matrices from SEED. Under 1 minute. Shared GitHub runner: timings are noisy, which is part of what is tested. One seed; the replication re-measures.
