# e026: With a fixed budget of readout bits, is it better to have many coarse neurons or few precise ones?

Date 2026-12-16. Follows e025 (a reservoir needs about 10 bits per state at the readout). A converter's cost at least doubles per bit, but a comparator (1 bit) is cheap and a larger reservoir has more of them. So: at equal total bits, how should they be split?

**Hypothesis.** At a fixed total of 400 bits read out per time step, many 1-bit neurons beat few high-precision neurons: 400 neurons at 1 bit gives lower NARMA-10 error than 50 neurons at 8 bits.

**Why it could fail.** A sign threshold at zero throws away the amplitude of states that are mostly small; 400 neurons from one input stream may be too correlated for extra neurons to add information.

**Setup.** Echo-state reservoir (tanh, spectral radius 0.9, NARMA-10, 3,000 train/1,000 test after 200 washout, ridge readout), size N in 400, 200, 100, 50, read out at b = 400/N bits: (400,1), (200,2), (100,4), (50,8). Each neuron's range is fitted to its own largest state; the 1-bit arm uses a threshold at zero ("sign") or a random threshold per neuron drawn within the neuron's range ("dither"). Reference: each N unrounded. Three reservoir draws averaged.

**Prediction.** error(400 neurons, 1 bit, dither) < error(50 neurons, 8 bits).

**Kill condition (in code).** Killed if error(400, 1-bit dither) >= error(50, 8-bit).

**Budget.** Seconds to a minute on CPU. Limits: one task, no converter noise, no energy model, bits counted equal regardless of circuit cost.
