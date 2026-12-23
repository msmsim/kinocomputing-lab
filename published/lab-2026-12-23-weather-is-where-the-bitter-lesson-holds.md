---
kind: notebook
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
title_drafts: Biology can't scrape its data; weather can | The bitter lesson needs a free data factory | Why AI beat physics at weather but not at biology | Learned weather models are surrogates of a simulator
---

**Weather is where the bitter lesson holds, and why**

In 2019 the AI researcher Rich Sutton argued that general methods that soak up computation, search and learning, always beat hand-built domain knowledge in the end. A recent essay, [The Bitter Lesson of Biology](https://aaronfeller.substack.com/p/the-bitter-lesson-of-biology), says biology is the exception: you can't scrape cell permeability or toxicity off the internet, every data point must be made in a wet lab, and a model trained on simulated data is "just an amortized surrogate of the simulator". Weather forecasting is the instructive contrast. It is the field where Sutton's lesson has most clearly come true, and the reason is the thing biology lacks: a free factory that makes complete training data.

(We read the essay's excerpts, not the full text; what follows is our own comparison, not a review of every claim in it.)

**Why weather qualifies.** Learned forecasters such as [GraphCast](https://doi.org/10.1126/science.adi2336) train on ERA5, a reanalysis: decades of past weather re-run through a fixed physics model and blended with observations, giving a complete, gridded, hourly picture of the whole atmosphere. Nobody had to measure each data point in a lab. The data is dense, consistent and endlessly reusable, and the thing being predicted is the same kind of thing the data records. In our own [test of search against GraphCast](https://www.kinocomputing.com/lab-2026-12-05-search-alone-cannot-forecast-weather), a plain "find days like today" method over 39 winters removed about an eighth of the error of persistence (saying tomorrow equals today); GraphCast removed nearly nine-tenths at three days. More learning, and more data, won.

**But it is the surrogate point, exactly.** The essay's complaint about simulator-trained models applies to weather in a milder form. ERA5 is itself produced by physics and assimilation, so a learned model is partly an amortized copy of that machinery, as our [dependency map of the forecasting regimes](https://www.kinocomputing.com/lab-2026-12-12-no-forecasting-regime-stands-alone) shows: the European centre's learned ensemble [relies on the analysis states of its physics model](https://arxiv.org/abs/2412.15832) for training and forecasting. And the inheritance shows where reality leaves the training range: on [record-breaking heat, cold and wind](https://www.kinocomputing.com/lab-2026-12-04-ai-vs-physics-on-record-extremes-depends-on-how-you-score), single-forecast scores favoured physics, because learned models underestimate how often and how far records break old limits.

**What the contrast says.** The bitter lesson is not "compute beats knowledge". It is closer to: *compute beats knowledge when the world supplies, cheaply, complete data about the thing you want.* Weather has that, because physics has already been run on it for decades. Biology does not, and the essay's point stands there: more parameters on small, noisy, context-dependent data memorise noise. Where a field sits between the two is a measurable question: how much of a model's skill survives on cases outside what its data generator could produce.

**What it doesn't show.** One field is an illustration, not a test. We have not checked the essay's biological figures (for example, how few human genes are well studied). And weather's success does not make physics redundant: the most expensive part of a forecast, estimating today's state, is still done physically.

**Where new computing could fit.** If the learned regime's weakness is its dependence on physics-made data, hardware that makes the physics cheaper (and so the training data cheaper, or the assimilation step faster) attacks the same bottleneck from underneath. That is the tie to [what thermodynamic hardware could and couldn't do for numerical weather prediction](https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr): not replacing the learned model, but feeding it.

Sutton's essay: [The Bitter Lesson](http://www.incompleteideas.net/IncIdeas/BitterLesson.html).
