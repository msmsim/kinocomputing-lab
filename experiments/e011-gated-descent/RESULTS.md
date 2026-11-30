# e011 results

Run: 2026-11-30, seed 1, `uv run run.py`. Raw output: `result.json`.
Replication: `replication.json` (written by the lab after the run).

## What came out

The pre-registered gate did not earn its keep: it was killed. Mean squared error against the true weights, averaged over the stream (30 streams; 0 = perfect):

```
single slow rate (lr 0.005, tuned)   0.281
gated descent                        1.621
never descend (slow frozen)          1.761
write everything down                1.775
```

Gated beat the tuned single-rate learner on 0 of 30 streams (required: 21, and a 10% lower error). Post-shift errors (steps 1500-3000): single 0.40, gated 1.63, never 1.92, write-all 1.78.

## Against the kill condition

Killed by a wide margin. Among the two-layer variants the gate was the best (1.62 against 1.78 for writing everything down), but the margin is small next to the gap to a single slow learner.

## What didn't work

The fast layer. At lr 0.05 the fast layer itself swallows each poisoned label (label off by 15, step size 0.05 in 10 dimensions), so the two-layer learner is poisoned before any gate sees it; the gate only protects the slow layer, and the fast one is where the damage is done.

Follow-up, post hoc and not part of the kill test (`run_post.py`, output `post.json`, fresh streams seeds 5000-5029, gate not retuned). Mean error, gated / write-all / never, and the gated learner's per-stream wins over write-all and over the tuned single rate (0.271):

```
fast lr 0.05: 1.578 / 1.723 / 1.706   wins over write-all 30/30, over single 0/30
fast lr 0.02: 0.454 / 0.526 / 0.795   wins over write-all 30/30, over single 0/30
fast lr 0.01: 0.284 / 0.299 / 0.857   wins over write-all 23/30, over single 10/30
single rates: 0.001 -> 0.531, 0.002 -> 0.325, 0.005 -> 0.271
```

So the gate beats straight writing, by 5% to 14%, but matches the plain learner at best (a fast rate of 0.01 is a tie, 10 of 30 streams) and never beats it. A small step size is itself a kind of gate. The single-rate edge worry is closed: 0.001 and 0.002 are worse than 0.005. Corruption is random (each step has a 3% chance), so adjacent poisoned steps can occur. Earlier numbers quoted from tuning streams in an ad hoc run were replaced by these scripted ones.

## Claim

c-016, stage `simulated` (a linear toy, one kind of poison, hand-set gate): pre-registered kill fired: a persistence gate between a fast and a slow layer made 1.62 error against 0.28 for one slowly learning layer (0 of 30 streams); it beat writing everything down by 5-14% in a scripted follow-up. It says nothing about networks.

## Next

Test a gate that checks old skills (the rollback idea), on a stream with two skills where a new lesson can break an old one; a single learning rate cannot protect a skill from a lesson that is genuine but conflicting, so that is where a gate should be able to win.
