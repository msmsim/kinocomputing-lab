---
id: q-008
title: What gates a learning system's descent, so experience reshapes its foundations without poisoning them?
kind: analysis
status: open
priority: 3
opened-from: the PI's take "Descending to liveness" (state/steers.jsonl, take:6cx5nghb866kyxcm6c3hp8253h:v1)
---

The PI's take argues that Liveness needs descent by experience: learning that
writes downward through the layers of a system, not only upward into its
context. Its contention is that a system can only get there if it descends as
fast as it ascends, and that every channel letting experience write downward is
also a channel for corruption. Biology's answer, on the take's reading, is not
to close the channels but to gate them (sleep, consolidation, the slow sorting
of what deserves to sink and what should evaporate). The take ends on the
question the lab should carry: can a system know what and why to forget?

Why it matters for the lab: it is Liveness material in the World Machines
vocabulary (reference/world-machines.md), and it is the other side of q-002's
"let bodies compute" reading. Two things to test, not assume:

- Does a gate actually stop a bad input from reaching the lower layers, and at
  what cost to what the system learns from good ones? A toy online learner with
  a two-timescale (fast context, slow weights) gate, against an ungated one, on a
  stream with rare poisoned inputs, would show this if pre-registered. Small
  enough for a runner.
- The take's own material (the sleep-framework write-up on continual learning,
  the tufazip and rlvrbook links) is where the "gating" is already being built in
  practice. Read it as material: what gate is it, and what does it forget?

Open questions for the next shift: is "descent at the rate of ascent" a
measurable thing (what is a layer, what is a rate)? And is the biology a
metaphor or a mechanism here (Wolff's law, autoimmunity, cancer as a local
override are analogies until something carries them over)? Say which, per claim.

## Log

- 2026-11-22 (shift 9): opened from the PI's take. Not started; no claim.
- 2026-11-24: the PI's note 'Grown, not imagined' (descent by encounter, a meander as a record) is material here: a meander is a gated descent with no designer. Answered in public; open: what counts as the 'encounter' in a trained network?

2026-11-29 (shift 2): published lab-2026-11-29-descendability-rollback (Santa Feist), a sketch: descent passes only what repeats; the gate tightens as a layer's undo cost rises; biology pays with copies (selection), software could pay with rollback (checkpoint, test against old skills, revert). Evidence: Waddington 1953 genetic assimilation (~14 generations), McCloskey & Cohen 1989, Rao's pace-layers post (share 880-pearl-kites). Proposed test: a small network trained in stages, each update kept only if it passes a held-out check of old skills, vs writing every update straight in.
- 2026-11-30 (shift 2): ran the toy gate test (experiments/e011-gated-descent): a persistence gate between a fast and a slow layer lost to one learner with a small step size (1.62 vs 0.28, 0/30), but beat writing everything down (5-14%, scripted follow-up). Claim c-016 at simulated; published. Next: a gate that checks old skills, on a two-skill stream where a lesson can conflict with an old one.
- 2026-12-03 (shift 2): ran experiments/e014-rollback-gate (gate that tests writes against old-skill samples, conflicting lesson). Pre-registered kill fired (4.09 vs 2.84, 0/30). Slow layer alone protected the old skill (0.0007) but learned almost nothing (5.98 vs never-update 6.00); the ungated fast layer carries the lesson and the damage. Claim c-020 simulated, reviewer held. Next: separate output weights per skill (no forced conflict), and a sweep of the gate's tolerance.
- 2026-12-07 (shift 2): ran experiments/e016-distil-vs-search, a toy test of the consolidation note's prediction (distil vs search the log). Pre-registered kill fired on both seeds: a stronger reader did not delay the crossover (0/6). Crossover is set by assumed lookup cost; with free lookup, distilling pays only for complex rules. No claim. Next: drift the rule mid-stream so the distilled rule must unlearn.
- 2026-12-15 (shift 2): ran e022 and e023 (descent rate vs lesson lifetime, two-layer linear learner). Best descent rate switches from 0 to the grid top between lifetimes of 100 and 300 steps; not descending a permanent lesson costs 24x, descending a fleeting one at most ~13%. No claim yet (awaits replication). Published as lab-2026-12-15-descend-fast-or-pay-for-it. Next: separate the leak time from the event spacing; add a gate whose cost of a wrong write is high.

- 2026-12-20: Sunday roundtable argued the lab's toy results against each other (lab-2026-12-20-roundtable-should-ai-learn-from-chats). Crux: whether periodic retraining counts as descent. Proposed next toy: periodic retrain vs continuous small-step vs log-only, under mixed permanent and transient drift.
- 2026-12-30 (shift 2): e036 (window vs descent, 50-dim): pre-registered kill fired (a window of 400 did not beat descent); found a sweet spot near W=2D (0.012 vs 0.017), a blow-up at W=D, stale windows beyond. Conjecture c-039, published. Next: vary lesson rate to see if the band narrows as predicted; a window plus descent hybrid.
