# e021: Does averaging many noisy reservoir copies restore the noise-free score?

Date 2026-12-15. Prompted by a Japanese preprint (ensemble reservoir computing, arXiv 2601.21807) that proves averaging removes noise "under certain conditions" and reports it on spin-torque oscillators.

**Hypothesis.** An echo-state reservoir whose neurons receive independent noise inside the dynamics loses accuracy on NARMA-10; averaging the states of K identical copies (independent noise each) before the linear readout recovers most of the loss.

**Why it could fail.** Noise enters the recurrence and passes through tanh, so the average of noisy states is not the noise-free state: averaging may leave a bias.

**Setup.** 100 tanh neurons, spectral radius 0.9, input scale 0.5, NARMA-10 (3,000 train/1,000 test steps after 200 washout), ridge readout fitted on the averaged states. Noise sigma 0.1 per step (primary), also 0.05 and 0.2. K in 1, 4, 16, 64. One reservoir draw per seed; three noise draws.

**Prediction.** At sigma=0.1, K=64 closes at least half the gap between K=1 and the noise-free NMSE.

**Kill condition (in code).** Killed if K=64 closes less than half that gap at sigma=0.1.

**Budget.** Seconds on CPU. Limits: one task, one reservoir size, simulated noise not device physics; says nothing about spin-torque oscillators.
