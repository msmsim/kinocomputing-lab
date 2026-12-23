# e030 results (seed 1)

Not killed. Switch with stable concentrations 1 and 9, unstable 5; rate-equation barrier from the low state $\Delta\Phi$ = 0.4034 per unit $\Omega$.

- Exact mean first-passage time (log-space birth-death formula), fitted over $\Omega$ = 20..60: slope of ln(lifetime) = 0.4045, within 0.3% of $\Delta\Phi$ (kill threshold: 10%).
- Gillespie simulation, 300 runs per size, divided by the exact mean: 0.94 ($\Omega$=2), 0.97 (4), 0.995 (6), 1.03 (8), 0.99 (10); all within the 15% bound.
- Relaxation rate near the low state: 32 per unit time. Smallest $\Omega$ whose mean lifetime reaches 1e3, 1e6, 1e9 relaxation times (exact formula): 12, 29, 46 (so the low state holds 12, 29, 46 molecules on average, the high state nine times as many).

What this does not show: the simulation and the exact formula describe the same one-species well-mixed chain, so agreement validates the code and the scaling, not any real chemistry. The "mean lifetime" is the time to reach the unstable concentration, not to be committed to the other state; the second-passage and the high-state lifetimes differ. Lifetimes of 1e9 relaxation times are exact-formula values, never simulated.

Seed 2 (reviewer's rerun): same slope (0.4045) and counts (12, 29, 46); simulation ratios 0.99, 1.01, 1.10, 0.98, 1.02 (a 9.6% miss at size 6; with 300 runs the standard error of each is about 6%). The fit window 20..60 was chosen in code, not in the plan.
