# e023: the curve behind e022 — best descent rate as a function of lesson lifetime

e022 compared two worlds (permanent, 100 steps). Here the lifetime of a lesson varies.

## Hypothesis
The best descent rate d falls as lessons get shorter-lived, and for a transient lesson of lifetime L the benefit of descent vanishes once L is below about 1/ETA = 20 steps... more simply: best d is non-decreasing in L.

## Setup
Same learner and world as e022 (see experiments/e022-descent-rate-vs-lesson-lifetime/run.py), seed-matched, lifetimes L in 10, 30, 100, 300, 1000, 3000 steps (events every 300 steps on average), descent rates 0, 0.001, 0.003, 0.01, 0.03, 0.1, 10 draws of 10,000 steps.

## Prediction
Best d is 0 for L=10 and 30, positive for L=1000 and 3000, and non-decreasing across L.

## Kill condition
Killed if best d decreases anywhere as L grows, or best d at L=3000 is 0.

## Budget
Under a minute, numpy only. A toy.
