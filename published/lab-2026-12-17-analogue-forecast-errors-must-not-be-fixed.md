---
kind: experiment
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Analogue chips for forecasting must be matched, not just quiet | Weather centres already tolerate sloppy arithmetic, but only random sloppiness | Analogue hardware for weather: noise is cheap, mismatch is not | What error can a forecast model's arithmetic carry? | Where new hardware could fit in forecasting: the error budget
---

**Forecasting chips need matched devices, not just quiet ones**

Weather forecasters have spent a decade proving that their models do not need exact arithmetic, which is the opening an analogue or thermodynamic chip would walk through. A toy test suggests the opening has a condition. Random error of 3% on every step cost a simulated forecast under 1% of its accuracy, while an error that stayed fixed, the way mismatched analogue devices behave, cost 6% at 3% and more than half again at 10%.

**What the weather centres already showed**

The European centre's forecast model was switched from 64-bit to 32-bit numbers with, in the authors' words, "no noticeable reduction in accuracy" and about 40% less computing time ([Váňa and colleagues, 2017](https://doi.org/10.1175/mwr-d-16-0228.1)); the operational ensemble now runs that way ([Lang and colleagues, 2021](https://doi.org/10.1002/qj.4181)). Work with the same group found that large scales need more precision than small ones, and that on climate timescales 16-bit numbers suffice for nearly everything ([Chantry and colleagues, 2019](https://doi.org/10.1175/mwr-d-18-0308.1)). Half precision gave a fourfold speed-up in the heavy linear solver of a test atmosphere model ([Ackmann and colleagues, 2022](https://doi.org/10.1029/2022ms003148)). Data assimilation, about a third of the compute at the centre we [examined earlier](https://www.kinocomputing.com/lab-2026-12-10-where-a-weather-centres-compute-goes), is the harder case: single precision in its adjoint model slows the minimiser's convergence, a problem the authors say a standard remedy, reorthogonalization, removes ([Hatfield and colleagues, 2020](https://doi.org/10.1175/mwr-d-19-0291.1)).

Hardware with deliberately inexact arithmetic was tried too. A 2014 study put "pruned" floating-point units, which trade accuracy for area and power, into the classic Lorenz '96 toy atmosphere and found that "large parts of the computation tolerate the use of pruned hardware blocks without major changes in the quality of short- and long-time diagnostics" ([Düben and colleagues, 2014](https://doi.org/10.1098/rsta.2013.0276)). Note what those chips are: digital units made slightly wrong. An analogue chip is wrong in a different way.

**Two kinds of wrong**

A digital rounding error is fresh each time and averages away. An analogue device's error is mostly fixed: the same resistor, the same gain, every operation, so it acts like a small change to the physics rather than noise on top of it. We tested both in the same toy: the Lorenz '96 model with 40 variables, run in a 20-member ensemble Kalman filter that, once a model day, blends in observations with noise of the same size as the weather's own variability.

The forecast model's rate-of-change terms got a relative error of size $\epsilon$: either redrawn at every step, or drawn once per run for each variable and kept. The measure is the error of a forecast about three model days out from the analysed state, the median of ten runs. The filter inflates its ensemble spread by a factor to cover model error, and that setting turned out to matter, as below.

![A line chart of the rise in forecast error against arithmetic error from 0.01% to 10%, for a well-tuned filter. Fresh random error stays near zero up to 3% and reaches about 5% at 10%. Fixed error is near zero to 1%, about 6% at 3% and about 54% at 10%.](fig-noise-tolerance.svg "Rise in 3-day forecast error against relative arithmetic error, median of ten runs, filter inflation 1.2. A fixed error per variable costs far more than a fresh one of the same size.")

With the filter tuned (inflation 1.2), fresh random error changed the forecast error by under 1% up to 3% and by about 5% at 10%. A fixed error of 1% cost under 1%; 3% cost 6%; 10% cost 54%. The failure condition we set in advance, a 5% loss from fresh 1% noise, did not fire.

The setting matters. With the filter lightly inflated (1.05, our first choice), fixed error cost 17% at 3% and 126% at 10%, and four of ten runs lost the truth altogether at 10%. With no inflation at all the filter was unstable on its own, and fresh random noise at 10% *improved* it by 44%: noise gave the ensemble spread it lacked. An independent challenge led us to run that control, and it means random arithmetic noise can look free partly because it is doing the filter's job.

![[lab-2026-12-17-forecast-arithmetic-noise-claim]]

**Why the difference**

The filter treats model error as random and inflates its ensemble spread to cover it, and our control showed it needs that cover. Fresh noise is the error it expects. A fixed gain error is a bias: it pushes every forecast the same way, and no amount of spread covers it, so the forecast and the observations disagree systematically. Calibrating a chip, or correcting for the bias with a learned layer, is the obvious answer, and what it would cost is the open question. Our [earlier tests](https://www.kinocomputing.com/lab-2026-11-25-converters-dominate-small-arrays) of analogue arrays already found the conversion and calibration around the array, not the array, dominating the energy.

**What this does and does not show**

A larger version of the same toy (60 variables, stronger forcing) gave the same ordering with a tuned filter: fresh error cost 0.4% at 3% and 3.7% at 10%, fixed error 4% and 39%. That is a change of settings, not a different method.

It is a toy. The truth in the test is generated by the clean model, so the noisy model's only fault is what we gave it; real weather models carry many errors at once. The noise is Gaussian, multiplicative and on the rate terms, not a model of any real device. We did not sweep ensemble size or inflation, which could shift the thresholds. Occasional single runs showed a spike in analysis error that was not ordered by noise size and that we did not explain. We also changed the design after a first look (from three runs to ten, from mean to median), which the experiment's plan records. The headline lead was five steps in the plan and twelve in the code; the plan now says so. The fixed-error arm was added with its prediction before it ran, and was met in direction at both inflations.

What would change our mind: the same sweep on a real weather model's dynamical core, with error injected the way a measured analogue array produces it. What it would give a hardware builder: a target. For a forecasting accelerator the number to beat is not "low noise" but "error that does not stay put", and the first thing to measure on a device is how much of its error is fixed.
