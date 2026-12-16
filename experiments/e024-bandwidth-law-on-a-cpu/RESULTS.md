# Results (seed 1, GitHub runner: Intel Xeon 8370C, 48 MB L3, 4 vCPUs)

**Killed, as pre-registered.** 0 of 8 out-of-cache configurations had predicted/actual time in 0.8-1.25 (the bar was 6 of 8).

- Streaming-sum bandwidth B: 12.4 GB/s (single thread).
- Matrix-vector product, achieved bytes per second: float32 64/128/256/512 MB: 39.4, 33.0, 30.5, 27.0 GB/s; float64: 37.3, 35.0, 32.9, 35.7 GB/s. Prediction was too slow by a factor of 2.2 to 3.2 throughout.
- In-cache (1 MB): 68 GB/s, beating the law as predicted.

The form of the law (time proportional to bytes) survived roughly: float32 time per byte rose 46% from 64 to 512 MB, float64 only 5%, and float32 and float64 of equal byte size ran at similar speeds. What failed is the calibration: the clean single-thread read test measured a bandwidth a third of what the BLAS routine achieved with several threads. The 64 and 128 MB cases may partly be served from the 48 MB shared L3 (a runner-specific, not tested, explanation). Exploratory, not pre-registered: a calibration with all threads would likely have passed; we did not rerun with it, since changing the test after the result would not be a test.
