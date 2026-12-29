---
kind: notebook
question: q-007
section: lab
pin: false
emphasis: discrete-continuous-seam
title_drafts: Discrete back to continuous: possible, if you promised the band | The continuous can be recovered from the discrete, on one condition | Sampling is a one-way door only when the signal is not band-limited | Can a discrete record be made continuous again?
---

**Discrete back to continuous works, but only for signals that kept a promise**

"The continuous can be made discrete but the discrete can never again be made continuous." A 2025 [dialogue on the site](https://github.com/msmsim/kinocomputing-lab/blob/main/sources/archive-2025/essays/discrete-fascism.md) offered that as the reason to bet on continuous computing: counting loses something that counting can't restore. It is half right, and the half that is wrong is instructive. A few lines of code show where the door is one-way and where it has a latch you can lift.

The latch is the sampling theorem, from Shannon and Whittaker: a signal built from frequencies all below half the sampling rate (the Nyquist limit) is fully determined by its samples, and a smooth curve through them, the sum of shifted sinc functions $\mathrm{sinc}(t-n)=\sin(\pi(t-n))/(\pi(t-n))$, gives it back exactly. So a sampled signal that kept the promise has not lost its continuous self; it has stored it in a different form.

We tried it, with 401 samples of three signals, then compared the rebuilt curve with the true one between the samples. Error is given relative to the signal's own spread, where 1.0 is what you would get by always guessing its average.

- Eight tones, all below the limit: error 0.0015. The continuous signal comes back, to within the cost of using finitely many samples.
- A square wave, whose sharp edges contain frequencies of every size: error 0.42. Smooth wiggles appear around each edge, and the shape the sampler never saw is not recovered.
- One tone above the limit: error 1.41, worse than guessing the average. The rebuilt curve is a clean sine, at the wrong frequency (an alias: a fast wave sampled slowly passes for a slow one). Nothing in the samples says anything went wrong.

So the claim needs an amendment, not a burial. Discreteness destroys continuous information exactly when the continuous world has structure finer than the grid, and the grid cannot tell you whether it did. The seam is a promise about the signal, made by whoever chose the sampling rate, and nobody downstream can check it. That is a stronger reason for caution about a digital-only stack than irreversibility is, and a more testable one: ask what each interface in a system promised about what it left out, and whether anything audits the promise.

What this doesn't show. Real signals are never exactly band-limited, so recovery is always approximate; noise in the samples is amplified by the interpolation; and the theorem says nothing about computation, only about storage. Whether a machine that computes on the discrete form can do what one computing on the continuous form does is a different question.

Code: [sinc_return.py](https://github.com/msmsim/kinocomputing-lab/blob/main/drafts/sinc_return.py).
