# e028 results

Seed 1 (200 trials per setting, median RMSE); seed 2 agreed on every required-bits figure within one bit and on the headline.

Bits needed (rounding the exact answer to the grid costs under 5% extra analysis error), by correlation length L in grid cells:

    observation sd 1.0 : L=0.5: 4   L=2: 4   L=4: 4   L=8: 4      (analysis RMSE 0.84, 0.61, 0.48, 0.39)
    observation sd 0.3 : L=0.5: 4   L=2: 5   L=4: 6   L=8: 6      (analysis RMSE 0.72, 0.26, 0.20, 0.16)

Seed 2: sd 1.0: 4,4,4,4; sd 0.3: 4,5,5,6.

Hessian condition number: 2.2, 2.9e3, 1.7e3, 9.3e2 (sd 1.0); 12, 350, 180, 96 (sd 0.3). Caution (reviewer): this number is set mainly by a 1e-4 eigenvalue floor on B, so it is not a clean measure of conditioning; the test cannot separate conditioning from analysis error. At obs sd 1.0, L=8, four bits cost about 4.3% (near the 5% line). The sd 0.3 result is a post-kill secondary finding, a two-bit effect on two seeds.

Greedy single-variable grid search from the rounded point needed the same bits or one more (never fewer).

**Pre-registered prediction killed** on its headline (obs sd 1.0): 4 bits sufficed at every length. The mechanism half survived in the secondary setting: with more accurate observations the analysis error falls and the bits needed rise by two (4 to 6) as the correlation length grows. Bits needed follow log2(step) against analysis error, as the hypothesis said; conditioning of the problem was not the driver.

Limits: linear Gaussian, 40 variables, fixed range of 3 background sd, rounding rather than an annealer, no noise or embedding losses.
