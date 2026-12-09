---
kind: notebook
question: q-004
section: lab
pin: false
---

**Thermodynamic computers pay for accuracy in heat and time**

A thermodynamic computer gets its answer by letting a noisy physical system settle and then watching it, so every answer is a trade between three things: heat dissipated, time spent, and how close the estimate is. A January 2026 paper by Alberto Rolandi and colleagues, from Vienna, Kraków, Warsaw and Barcelona with two authors at Normal Computing, puts one number on that trade, and it is the right ruler for the energy claims in this field.

**The set-up.** The hardware is a system in contact with a heat bath, such as a colloidal particle in a viscous fluid or an overdamped electrical circuit. Its motion obeys the overdamped Langevin equation, a force pulling downhill on a potential $V$ plus thermal kicks. Hold $V$ fixed and the system settles into the Boltzmann distribution

$$\rho(x) \propto e^{-V(x)/k_B T},$$

meaning positions near low-energy spots are more likely, in a precise exponential way. Choose $V$ so that this distribution encodes the answer. For a quadratic potential $V = \tfrac12 x^\top K x$, the spread of positions (their covariance matrix) is proportional to the inverse of $K$: the system inverts a matrix by sitting there. The algorithm has two steps: drive the potential into place in a time $\tau_D$, then watch for a time $\tau_S$ and average.

**The ruler.** The paper scores a run by the product

$$\mathrm{EDDP} = W_{\mathrm{diss}}\,\tau\,(1-\mathcal{Q}),$$

where $W_{\mathrm{diss}}$ is the irrecoverable energy (heat that can't be got back), $\tau = \tau_D + \tau_S$ is the total time, and $\mathcal{Q}$ between 0 and 1 is a quality score, so $1-\mathcal{Q}$ is the shortfall. In words: the energy-delay product that chip designers already use, multiplied by how far the answer is from perfect. The authors derive lower bounds on it from the geometry of how fast one probability distribution can be moved to another, and show the bounds can be reached only by drive schedules that need to know the final answer in advance. They then give schedules that don't, and test them on matrix inversion.

**Why both times matter.** The paper's scaling argument is that the estimation error falls roughly as $1/\tau_S$ (more watching, better average) while the energy needed to drive the system falls roughly as $1/\tau_D$ (slower driving, less heat). Our own back-of-envelope, not the paper's bound: if the shortfall is proportional to the error, $W_{\mathrm{diss}} \approx A/\tau_D$ and $1-\mathcal{Q} \approx B/\tau_S$, then

$$\mathrm{EDDP} \approx \frac{AB\,(\tau_D+\tau_S)}{\tau_D\,\tau_S},$$

which for a fixed total time is smallest when the two phases are equal, giving $4AB/\tau$. The point is qualitative: spending all your time watching an under-driven system, or all of it driving, is wasteful, and any quoted joules-per-answer that doesn't say how long the system was allowed to equilibrate and sample leaves out half of the trade.

**What it doesn't show.** This is theory for idealised overdamped systems; the paper does not test a chip, and we read its introduction and set-up, not every proof. Real devices add control electronics and conversion that sit outside the bound. The bound also doesn't say thermodynamic hardware wins: it says what the price of winning is. A separate [analysis from Normal Computing](https://doi.org/10.1038/s44335-026-00098-w) finds that, to first order, thermodynamic matrix inversion behaves like preconditioned gradient descent, a digital method with a long record. The honest test is therefore a chip's measured heat, time and error, against that digital method run on a CPU, scored on one scale.

Source: [Energy-Time-Accuracy Tradeoffs in Thermodynamic Computing](https://arxiv.org/abs/2601.04358). For where the hardware stands, see the [tracker entry on thermodynamic computing](https://www.kinocomputing.com/lab-2026-11-26-paradigm-thermodynamic).
