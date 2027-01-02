# e042 results

Seed 1, 200 runs of 20,000 steps per point. Output per step (obey / override
in windows / ignore always), by the chance a window opens each step:

- 0.0005: 0.348 / 0.368 / 0.209
- 0.001: 0.362 / 0.401 / 0.218
- 0.002: 0.388 / 0.459 / 0.233
- 0.005: 0.462 / 0.606 / 0.278
- 0.01: 0.577 / 0.754 / 0.348
- 0.02: 0.776 / 0.900 / 0.467
- 0.05: 1.192 / 1.013 / 0.719

Not killed: override beat obeying at the lowest rate (+6%) and lost at the
highest (-15%); ignoring the alarm always lost (to 60% of obeying's
output at the lowest rate, and to 60% at the highest). The override's gain peaks at 0.005 to 0.01 (+31%) and it
first loses at 0.05; the crossover lies between 0.02 and 0.05, and the grid is
coarse there.

What is weak: every constant (costs, thresholds, a fixed breakdown penalty, a
fivefold boost, a 20-step window) was chosen by hand and the crossover moves
with them; the alarm is a perfect gauge, the agent knows a window is on, and a
breakdown is deterministic at zero reserve. A toy of an idea from an essay,
not a model of any real system. Seed 1; the lab re-runs it on seed 2. Not
reviewed adversarially. `curve.csv` has the numbers.
