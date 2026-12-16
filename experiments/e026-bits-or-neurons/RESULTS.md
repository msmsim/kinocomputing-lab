# e026 results

Killed (seed 1 and a hand-run seed 2, same direction). At a fixed 400 bits read out per step, NMSE on NARMA-10 (1.0 = guessing the mean), mean of 3 reservoir draws:

    split              seed 1   seed 2   unrounded, same size (seed 1)
    400 neurons x 1b   0.631    0.634    0.094
    400 x 1b, dither   0.533    0.541    0.094
    200 x 2b           0.523    0.483    0.133
    100 x 4b           0.374    0.335    0.203
    50 x 8b            0.359    0.279    0.350

Prediction (400x1 bit dithered beats 50x8 bit) failed: it was 1.5x (seed 1) and 1.9x (seed 2) worse. Precision beat count down to 4 bits per neuron; 8 bits per neuron on 50 neurons lost nothing to rounding (0.359 vs 0.350 unrounded) but the network was small. A 1-bit readout of 400 neurons lost 0.09 -> 0.53 to rounding. Random per-neuron thresholds helped the 1-bit arm by about 0.1.
Limits: one task, three draws, no converter noise or energy model; bits counted equally though a comparator is far cheaper than a converter, so this is not an energy comparison.

## After review
Reviewer reran seeds 2 and 3: 100x4 about 0.30-0.37, 50x8 about 0.28-0.36 (order flips between seeds, so they are tied); 400x1 and 200x2 0.47-0.63. Confounds not removed: a fresh random network per size, one fixed ridge penalty (1e-4) for all sizes, one task. Wording narrowed accordingly.
