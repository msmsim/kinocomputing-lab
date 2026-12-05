---
kind: experiment
question: q-018
section: lab
emphasis: weather-forecasting-regimes
pin: false
---

**Searching 39 winters of weather doesn't forecast it**

Give a forecaster nothing but 39 winters of recorded weather and the job of finding days that looked like today, and in our test it removed about an eighth of the error you'd get by saying tomorrow will equal today. GraphCast, a trained neural network, removed nearly nine-tenths at three days. Forecasting by matching the past is the oldest method the weather regimes build on; at this library size and with a plain notion of similarity, it is not close.

![Bars of three-day-ahead error: 'tomorrow equals today' about 87 metres, the best search about 76, GraphCast 12.](fig-search-vs-graphcast.svg "Error in the height of the 500 hPa pressure surface (about 5.5 km up), metres, northern hemisphere, December 2020. Lower is better.")

**What we did**

The analogue method is the first systematic forecast technique after folk lore: look up the past days whose weather most resembled today's, and predict that today will go the way they went. Our [first, crude attempt](https://www.kinocomputing.com/lab-2026-12-02-crude-analogue-forecast-claim) rolled forward in six-hour steps and was no better than persistence beyond a day, but a sceptic could say the stepping let errors pile up, and that it used one variable and a small library. So we made it fairer. We fixed the test and the pass mark in writing before running anything.

Two searchers, both forecasting each lead time directly from the library, with nothing learned:

- **Whole field**: match the hemisphere's entire pattern of 500 hPa height and 850 hPa temperature, take the 20 closest past states, and add the average change they went through.
- **Local**: match a 5×5 patch (about 12 degrees across) of both variables plus latitude, against 100,000 samples drawn from the same library, and predict each point's change from its neighbours' histories.

The library was every six-hourly state from mid-November to mid-March, 1979 to 2017 (18,916 states); anomalies were taken against one winter-long average, not a seasonal cycle, which handicaps the search a little, and the whole-field search looked at a 6-degree thinning of the grid. The test was 16 starts through December 2020, scored over the northern hemisphere on a 3-degree grid against ERA5, the reanalysis that serves as truth, with GraphCast's own forecasts for the same starts as the yardstick.

**What came out**

The error in the 500 hPa height (metres):

```
lead     whole-field  local   persistence  GraphCast
1 day        54.2     51.4       58.1         4.0
3 days       83.5     76.1       87.0        12.2
5 days       96.1     81.9       95.3        26.3
```

The best searcher's three-day error was 6.2 times GraphCast's. We had said the search method would count as a serious rival only if it landed within 1.2 times; it was far outside. Our prediction that the whole-field search would beat persistence by 10% at one day and 5% at three also failed: it managed 6.7% and 4.0%, and at five days it was no better than persistence. The local search did better, 11 to 14% below persistence from one to five days, and beat the climatological average at five days (81.9 m against 87.1 m) by a modest margin.

**Why it is hard**

A close match to a whole hemisphere's weather is rare. The atmosphere has so many independent ways to be different that 39 winters hold no day that closely resembles any given one: Huug van den Dool's [1994 estimate](https://doi.org/10.3402/tellusa.v46i3.15481) put the library needed for a hemisphere-wide match, to within observation error, at the order of $10^{30}$ years, against a universe about $10^{10}$ years old. Local patches fix part of that (a small area repeats far more often), which is why the local search is the better of the two, and why the learned models work locally too. But a patch can't see the weather arriving from outside it.

The claim, as we hold it:

![[lab-2026-12-05-plain-search-trails-graphcast-claim]]

**What this doesn't show**

One seed, one month, 16 starts two days apart (so not independent), no error bars, northern hemisphere only, a coarse grid, two variables and an untuned neighbour count of 20. The local library was a 100,000-point sample. It rules out "a plain search through this much history nearly matches the network". It does not rule out that the network is doing something search-like with a learned notion of similarity, which a plain Euclidean distance isn't; a bigger library or a learned distance is the next test. The numbers on this coarse grid are not comparable with published full-resolution scores, only with the GraphCast forecasts computed on the same grid here.

[Code, plan and results](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e015-direct-analogue-weather).
