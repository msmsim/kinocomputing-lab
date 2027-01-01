# e038 results (result.json is seed 1; seeds.json holds seeds 1 to 5)

**The prediction held on all five seeds; the kill never fired.** A ridge learner
given the wrong-physics forecast (teacher F=5 against a truth of F=8) and trained
on independent second readings scored 0.803 to 0.808 against the truth, 0.863 to
0.871 of the teacher's 0.924 to 0.936 (needed < 0.95). The teacher's gain was tuned on a fine
grid (0.25 each time).

```
RMSE vs truth, seed 1, N=2000 (raw readings 2.0)
                          F=7    F=5    F=3
teacher (nudging)         0.820  0.929  1.030
copy-teacher learner      0.820  0.929  1.030
obs-only, with forecast   0.782  0.808  0.833
obs-only, no forecast     1.165  1.165  1.165
fixed blend (2 weights)   0.817  0.917  1.013
oracle (trained on truth) 0.780  0.806  0.832
right-physics nudging     0.801  0.801  0.801
```
Five-seed range at F=5: obs-only 0.803 to 0.808; ablation 1.162 to 1.165; fixed blend 0.911 to 0.922; right-physics filter 0.791 to 0.802.

What this shows: (1) The forecast does the work: the same learner without it is at 1.165 (where e037's learners sat), with it at 0.81. (2) It is not just a better single gain: the best fixed forecast/reading blend reaches 0.917, only 1% below the teacher; the learner, which weights neighbouring sites of both, reaches 0.808. (3) The learner sits within 0.3% of an oracle trained on the truth at every teacher error, and at F=5 nearly matches a filter with the *right* physics (0.801). (4) Copying the teacher just reproduces the teacher, as expected, since its update is a blend of the same inputs.

Limits: one toy, linear-in-features learner; a second sensor set with independent noise, which real systems don't have in this form (what replaces it in practice is a later observation of the same thing, which this toy doesn't test); compared with a single-gain nudging filter, not a full Kalman filter or 4D-Var.
