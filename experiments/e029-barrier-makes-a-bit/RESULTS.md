# e029 results (seed 1)

Hypothesis held; not killed. Simulated mean escape time vs Kramers, barrier/noise 4 to 7:
ratios 1.094, 1.056, 1.107, 1.077 (worst +10.7%, limit 25%). Simulation runs about 8% long
throughout: escape is counted at x < -0.5, not at the far well bottom, and Euler steps are
finite; both push the same way.

Secondary prediction FAILED: I expected the formula to overestimate the time by more than 25%
at barrier/noise = 2. It was within 13% (ratio 1.126). Kramers is good further down than the
hand-waving "needs a high barrier" suggests; the barrier doesn't stop being a barrier at 2.

Extrapolation (arithmetic, not simulated; assumes a 1 ns attempt time): a hold time t with error
probability p needs barrier ~ ln(t / (1 ns * p)) noise units: 1 s at 1e-3: 27.6; 1 day at 1e-6: 45.9;
10 years at 1e-9: 61.0. The formula was only tested to 7.

## Follow-up sweep (barrier/noise 4, seeds 1-3, sweep.py; the last seed of the finest step was cut by the timebox)
Time step 0.01, 0.005, 0.0025: sim/Kramers 1.05-1.09, 1.06-1.09, 1.07-1.08 (escape at x<-0.5), so the
step size is NOT the cause of the offset. Moving the escape threshold to x<-1.0 raises it to 1.10-1.14;
at x<0 (the saddle, only half way) it is 0.58-0.61, as expected for a time to the top of the barrier.
Seed-to-seed spread is about 0.03. So the offset is real, small, independent of dt, and depends on where
a hop is counted; the likely remainder is the formula's own finite-noise correction, untested here.
