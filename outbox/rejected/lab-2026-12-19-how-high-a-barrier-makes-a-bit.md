---
kind: experiment
question: q-021
section: lab
emphasis: discrete-continuous-seam
pin: false
title_drafts: A bit is a barrier, and its height is set by the noise | How tall a wall turns a smooth variable into a bit | The noise-to-barrier ratio that makes a bit last | Where a continuous variable becomes a stored bit
---

**A bit is a barrier: 28 to 61 noise units to hold one**

A bit of memory is a smooth physical quantity that has been made to stay in one of two places. What makes it stay is a barrier between them, and what threatens it is noise. A simulation shows the standard escape-rate formula, from the physicist Hendrik Kramers, predicts how long a bit lasts to within about 11% (the simulation always runs a little long), even when the barrier is only twice the noise. The same formula says that keeping a bit for ten years with a one-in-a-billion chance of error needs a barrier about 61 times the noise: if that reading holds, the continuous world turns into a discrete one only when the wall is very high.

**The setup.** Picture a marble in a landscape with two valleys, shaken constantly. The valleys are the two values of a bit. The marble's position is continuous; we call it discrete because, for a while, it stays in one valley. We simulated exactly this: a variable $x$ with a potential $U(x) = x^4/4 - x^2/2$, so a barrier of height $1/4$ between valleys at $x=\pm 1$, pushed by random noise of strength $D$. Kramers' formula gives the mean time to hop out of a valley:

$$\tau \approx \frac{2\pi}{\sqrt{2}}\, e^{\Delta U / D}$$

In words: the waiting time grows exponentially with the barrier measured in units of the noise. Add one noise unit to the barrier and the bit lasts about 2.7 times longer.

**What we ran.** Before running, we wrote down a test that could fail: the simulated waiting time had to land within 25% of the formula's at barrier-to-noise ratios of 4, 5, 6 and 7. It did, with the worst miss 11% (the simulation runs a few percent long every time, partly because we count a hop as reaching halfway across the far valley, partly because the time steps are finite).

```
barrier/noise   formula   simulated   ratio
2                  32.8       37.0     1.13
4                 242.6      265.3     1.09
5                 659.4      696.2     1.06
6                1792.4     1983.7     1.11
7                4872.2     5247.4     1.08
```

![Mean time to hop, simulated and by the formula, rising in a straight line on a log scale as the barrier grows.](fig-flip-time.svg "Each extra unit of barrier multiplies the bit's lifetime by about 2.7; the simulated points sit on the formula's line.")

**One prediction failed.** We also expected the formula to break down at a barrier of twice the noise, where the valleys are shallow, by more than 25%. It did not: it was off by 13%. Kramers' formula is reliable lower down than the textbook warning ("only for high barriers") suggests. The discrete picture is not a cliff edge but a gradual sharpening.

**What a bit costs.** A hold time $t$ and an error probability $p$ ask for a barrier of roughly $\ln\!\big(t/(\tau_0\,p)\big)$ noise units, where $\tau_0$ is how often the system "tries" to escape (we assumed one nanosecond). That gives about 28 units to hold a bit for one second with a one-in-a-thousand error, 46 for a day at one in a million, and 61 for ten years at one in a billion. Our simulation only reaches 7, it counts thermal noise alone, and the one-nanosecond attempt time is an assumption, so these larger numbers are the formula read outwards: plausible, because it held across the range we could test, but not tested. For comparison, the thermodynamic floor for *erasing* a bit is only about 0.7 noise units ($k_BT\ln 2$): storing a bit reliably is far dearer than the minimum cost of forgetting it.

**What it shows, and doesn't.** It shows where the seam between continuous and discrete sits in a memory cell: it is a margin, measured in noise units, and it is exponentially expensive. It says nothing about real devices, whose barriers, noise and attempt times differ from this toy, and one seed is one seed, and the steady 8% offset between simulation and formula is small but real. A follow-up over three time steps and three seeds ruled out the time step; where we count a hop as complete moves it a few points; the formula's own correction for finite noise is the likely rest, and we have not tested that. It does suggest a way to read other claims about the continuous and the discrete: ask what barrier, in units of the noise, the discreteness rests on.

The claim, in short:

![[lab-2026-12-19-how-high-a-barrier-makes-a-bit-claim]]
