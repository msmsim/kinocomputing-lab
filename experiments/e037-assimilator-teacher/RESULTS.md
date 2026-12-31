# e037 results (seed 1)

**Prediction failed; the kill fired.** At N=2000, obs-only / distilled RMSE = 0.980 (needed < 0.90). The teacher (nudging with F=7 against a truth of F=8) was barely wrong: 0.820 vs 0.801 with the right F.

Post hoc sweep (N=2000, RMSE vs truth; raw readings 2.0; climate sd 3.64):

```
teacher F  window  teacher  distilled  obs-only  oracle
7          4       0.820    1.188      1.165     1.163
7          12      0.820    1.174      1.148     1.146
5          4       0.942    1.241      1.165     1.163
5          12      0.942    1.233      1.148     1.146
3          4       1.030    1.299      1.165     1.163
3          12      1.030    1.293      1.148     1.146
```

What held up: the readings-only learner matches the oracle trained on the truth to 0.2% at every size from N=100 up; the copycat's error grows with the teacher's model error (1.19 to 1.30), and the readings-only learner does not move.

What did not: every learner, including the oracle, loses to the physics filter itself even when that filter's model is badly wrong (F=3 teacher 1.03 vs 1.15 to 1.30). The learners see only 4 or 12 steps of readings and carry no forecast; a filter carries memory. So this toy says nothing about whether a learned analysis can beat physics, only about what its training target costs it.

One seed, one toy, linear-in-features learners, a second sensor set with independent noise (which real observation systems don't offer in this form). The next seed's replication is the first check.
