# e020 results (2026-12-13, SEED=1)

Headline: median wall-plug advantage of AQFP over 12 nm FinFET with a small (1.5 W at 4.2 K) Gifford-McMahon cryocooler = **0.77x** (5-95%: 0.4-1.6x). Not killed (kill was >= 100x). The prediction (< 10x) held.

| vs CMOS node | Carnot 70 W/W | LHC plant 230 W/W | paper's 400 W/W | small GM ~4,300 W/W |
|---|---|---|---|---|
| 12 nm FinFET | 48 (25-97) | 15 (8-30) | 8.6 (4.4-17) | 0.8 (0.4-1.6) |
| 28 nm | 131 (67-263) | 41 (21-81) | 23 (12-47) | 2.1 (1.1-4.2) |
| 40 nm | 252 (129-505) | 78 (40-156) | 45 (23-90) | 4.0 (2.0-8.2) |

Medians (5-95%) over 10,000 draws of per-junction energy (5-12 zJ), CMOS gain past 12 nm (1-3x, an assumption) and the small cooler's specific power (4,000-5,000 W/W).

- The paper's own arithmetic at 400 W/W gives 23x (12 nm), 63x (28 nm), 121x (40 nm): "around two orders of magnitude" holds only against 40 nm.
- Break-even specific power at the paper's values: 9,312 W/W (12 nm), 25,241 (28 nm), 48,465 (40 nm). A 1.5 W cooler sits at about 4,300 W/W, under all three, so on paper AQFP still wins at that point estimate; once per-junction energy and CMOS progress are allowed to move, it loses about as often as it wins against 12 nm.
- Not counted, all against AQFP: cable heat leak, room-temperature AC clock generation, I/O, memory, and the fact that a cooler draws its full power whatever the load. At 5 zJ x 5 GHz a junction dissipates 25 pW, so filling 1.5 W takes 6e10 switching junctions, far beyond any circuit built; a real small system's cooler is loaded by wiring, not logic, and per-operation energy is set by the cooler's fixed draw divided by throughput.
- Device spread (the other half of the question) was not tested.

## After adversarial review (2026-12-13)

At the paper's point values (5 zJ, no CMOS gain) the wall-plug advantage over 12 nm is 130x (Carnot), 40x (230 W/W), 23x (400 W/W) and 2.2x (~4,300 W/W). Both bands above cut only against AQFP, so the banded medians are a sensitivity case, not a correction; the kill threshold (100x) was far from either. Holds: on a small cooler the lead is single digits at best.
