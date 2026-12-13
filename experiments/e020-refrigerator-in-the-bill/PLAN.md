# e020: Does adiabatic superconducting logic keep its energy lead over CMOS once the refrigerator is counted, at the scale of refrigerator a first product would use?

Question: q-020 (the refrigerator half; the device-spread half is not run here). Written 2026-12-13 before any code runs.

## Hypothesis

The published AQFP advantage (Chen et al., Sci. Rep. 9:10514, 2019: 9,313x, 25,242x and 48,466x energy per operation over synthesised TSMC 12 nm FinFET, 28 nm and 40 nm CMOS) survives cooling only at plant scale. The paper divides by a 400 W/W cooling overhead (citing Holmes et al. 2013) and says "around two orders of magnitude" remain. Refrigerator specific power is not one number: it falls with plant size, from about 4,300 W/W for a 1.5 W, 4.2 K Gifford-McMahon cooler (Sumitomo RDK-415D on a 6.5 kW compressor, per Schmidt-Wellenburg and Zimmer 2006) to 230 W/W for the LHC's 18 kW, 4.5 K plants (Claudet et al., CERN 2013). A first product cools on the small end.

## Prediction

Headline: median wall-plug advantage over 12 nm FinFET with a small (1.5 W class) 4 K cryocooler is below 10x. Secondary: the same at 400 W/W and at 230 W/W; the break-even specific power per node.

## Kill condition

Median wall-plug advantage over 12 nm FinFET with the small cryocooler is >= 100x (the paper's "two orders" holds even at small scale): `killed = true`.

## Data

Published numbers only, each sourced in run.py. Uncertainty bands, drawn with SEED: refrigerator specific power for the small cooler, 4,000 to 5,000 W/W (50/60 Hz compressor input 6.5 to 7.5 kW for 1.5 W); AQFP energy per junction per cycle 5 to 12 zJ at 5 GHz (the paper uses 5 zJ; its own gate table at 5 GHz runs to about 11.6 zJ per gate); a factor by which CMOS has improved past 12 nm, 1 to 3x (an assumption, not sourced: no measured synthesis at 3 nm in the paper).

## Method

10,000 log-uniform draws of each band; wall-plug advantage = paper ratio x (5 zJ / sampled zJ) / (CMOS improvement) / (1 + specific power). Report medians and 5-95% ranges for four refrigerator classes: Carnot (70.4 W/W at 4.2 K), LHC plant (230), the paper's 400, the small GM cooler.

Not counted, and against AQFP if counted: heat leak through cables, the room-temperature AC clock generators, I/O.

## Budget

Seconds of CPU; no downloads.
