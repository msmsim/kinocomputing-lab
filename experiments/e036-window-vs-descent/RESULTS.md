# e036 results

Pre-registered kill FIRED: prediction 2 (a window of 400, eight times the dimension, beats descent when all lessons last) failed on both seeds tried (0.032 vs 0.017; seed 2: 0.033 vs 0.018). Prediction 1 held (window 25: 0.49 vs 0.017).

Not predicted: the window has a sweet spot. Window 50 (= dimension D) blows up (error 244 and 288, the minimum-norm fit at the interpolation threshold). Window 100 (2 x D) narrowly beats descent when every lesson lasts (0.012 vs 0.017; seed 2 0.013 vs 0.018) and ties it when half fade (0.038 vs 0.038; seed 2 0.039 vs 0.038). Windows of 200 and 400 are worse, because the world changes every ~20 steps and long windows hold stale examples. The sweet spot was found after the kill, so it is a conjecture until replicated on a new seed.

Context only (no descent) 0.29. Table: table.csv. Seed 1: result.seed1.json; seed 2 run by hand, same code.
Cuts: noise-free, linear, one lesson rate, 8 draws.
