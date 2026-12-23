# e030: How many molecules does a chemical switch need before it keeps its state?

Question: q-021. Written before any code runs.

## Hypothesis

A well-mixed chemical switch (two stable concentrations, one unstable between) is bistable in the continuous rate-equation description at any size. With discrete molecules it is not: random reaction events carry it over the barrier. The barrier in the quasi-potential grows in proportion to the system size $\Omega$ (molecules per unit concentration), so the mean lifetime of a state should grow as $\exp(\Omega\,\Delta\Phi)$, with $\Delta\Phi=\int \ln(d/b)\,dx$ between the stable and the unstable concentration. The continuum "memory" appears only above a size set by $\Delta\Phi$.

## Prediction

Switch: birth rate $b(x)=15x^2+45$, death rate $d(x)=x^3+59x$ (per unit $\Omega$), stable at x=1 and x=9, unstable at x=5; $\Delta\Phi$ from the low state is 0.403.
Headline: the slope of ln(mean first-passage time from x=1 to x=5) against $\Omega$, from exact birth-death recursion over $\Omega$=5..60, lies within 10% of 0.403.
Secondary: a Gillespie simulation at $\Omega$ = 2, 4, 6, 8, 10 (300 runs each) agrees with the exact mean within 15% at every size.

## Kill condition

Killed if the exact slope is outside 0.403 ± 10%, or if any simulated mean differs from the exact one by more than 15%.

## Data

None: synthetic, standing in for a generic autocatalytic chemical switch (Schlögl-type, in dimensionless units).

## Method

`run.py`: exact mean first-passage time for a 1-D birth-death chain by the standard sum formula in log space; Gillespie simulation (SEED) of the same chain; fits and checks; also the size $\Omega$ for lifetimes of 1e3, 1e6, 1e9 relaxation times (extrapolated from the exact formula).

## Budget

Under a minute on one CPU.

## Threats

The exact formula and the simulation share the same chain, so this tests the large-size scaling and the code, not the chemistry. The time unit is the relaxation time of the rate equation near the stable state (about 1/17 here by linearising: d(drift)/dx at x=1 is -(1·... ) computed in run.py), which sets the clock of "lifetime in relaxation times". Real switches are not well-mixed, and have more than one species.

## 2026-12-23 note (before first run)

The Threats paragraph says the relaxation time is "about 1/17"; that was a placeholder, not a computed figure. `run.py` computes the rate at x=1 (it comes out at 32 per unit time) and uses that.
