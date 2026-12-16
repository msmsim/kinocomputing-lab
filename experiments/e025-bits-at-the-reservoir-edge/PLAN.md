# e025: How many bits can a reservoir's edge carry, and does it matter where the discretisation sits?

Date 2026-12-16. Serves the discrete-continuous seam: an analog or physical reservoir is continuous inside and must become discrete at its readout (converter), and a converter's cost at least doubles per bit.

**Hypothesis.** Quantising the reservoir's states to b bits only at the readout (the edge) costs little accuracy from about 4 bits up on NARMA-10; quantising inside the loop (every step feeds back a b-bit state) costs much more at the same b, because rounding errors recirculate.

**Setup.** 100 tanh neurons, spectral radius 0.9, NARMA-10, 3,000 train/1,000 test after 200 washout, ridge readout. States lie in (-1, 1); uniform b-bit quantiser on that range (b = 1 is the sign). Two variants: edge (quantise the states handed to the readout only) and loop (quantise each state before it feeds back, and use the quantised states in the readout). b in 1, 2, 3, 4, 6, 8. Three reservoir draws within a seed, averaged. Reference: continuous (float) NMSE; 1.0 is guessing the mean.

**Prediction.** Edge b=4 has NMSE within 25% of continuous; loop b=4 is worse than edge b=4 by a factor of at least 1.5.

**Kill condition (in code).** Killed if edge b=4 is more than 25% above continuous, OR loop b=4 is less than 1.5x edge b=4.

**Budget.** Seconds on CPU. Limits: one task, one size, a uniform quantiser with no converter noise; says nothing about real converters' energy.

## 2026-12-16 addendum (before the final run)
A first run with b up to 8 killed the prediction (edge 4-bit was 2.8x continuous, not within 1.25x) and did not reach continuous by 8 bits, so 10 and 12 bits were added to find where it converges. The kill condition is unchanged and stays as fired.

## 2026-12-16 second addendum (after review)
A reviewer noted the quantiser spans (-1, 1) while the states stay within about +-0.7 (median 0.12), wasting range. Added a third arm, `fit`: readout-only rounding with full scale set to the largest state magnitude. The pre-registered prediction and kill condition still refer to the full-range `edge` and `loop` arms and are unchanged.
