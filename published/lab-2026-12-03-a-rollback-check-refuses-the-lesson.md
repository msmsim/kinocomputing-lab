---
kind: experiment
question: q-008
emphasis: descendability
voice: concrete
pin: false
---

**A check against old skills kept them safe by learning nothing**

If experience at the top of a system is to rewrite what sits below it, something has to stop a bad lesson from getting through. We tested the most natural stopper: before any new learning is written into long-term memory, test it against samples of what the system already knew, and refuse it if the old skill gets worse. In a simulation the stopper worked exactly as built. The old skill came through untouched, and almost nothing new got in.

The claim, stated on its own: [a check against old skills protected them by refusing to learn](https://www.kinocomputing.com/lab-2026-12-03-rollback-gate-claim).

**The setup.** One linear learner, ten weights, two skills that share some of their inputs. For the first half of the run it sees both skills, and the world is consistent. Then the world changes for the second skill only (a genuine, permanent change), and the first skill stops appearing. Because the two skills share weights, the cleanest way to learn the change would drag the weights the first skill needs. A few labels in each run are corrupted by a large amount, as in an earlier test of ours on [a gate that lost to a small step size](https://www.kinocomputing.com/lab-2026-11-30-gated-descent-loses-to-slow-learning). Before running we fixed what would count as a failure: the gate had to score at least 10% better than the best single learning rate, and win on 21 of 30 random streams. It won on none.

![Each learner placed by its error on the old skill (left to right) and on the new lesson (bottom to top); the learner with one small step size sits nearest the corner, the two gated variants are far from it.](fig-tradeoff.svg "Lower left is best. A learner with one small step size beat every gate; the gate on its long-term layer alone sits where a learner that never updates does, on the old-skill axis.")

```
total error after the change (old skill + new lesson, lower is better)
never update                          6.00   (old 0.00, new 6.00)
one small step size, tuned            2.84   (old 0.94, new 1.90)
old-skill check ("rollback") gate     4.09   (old 2.47, new 1.62)
persistence gate                      4.95
write everything down                 5.39   (old 4.18, new 1.20)
```

**Why it lost.** We ran a follow-up on fresh streams, not part of the pass/fail test and with the gate not retuned. Scored on its long-term layer alone, the gate's error on the old skill was 0.0007: protected. But its error on the new lesson, 5.98, is the value for a learner that never updates (6.00). With one shared set of weights, nearly any step towards the new world hurts the old skill, so the check says no, nearly every time. The learner is also a fast layer plus the slow one, and the fast layer takes the lesson with no gate in front of it, which is why the as-run gate lets the old skill's error reach 2.47. A gate guards what descends, not what the system acts on.

**What this does and doesn't show.** It is a toy: a linear model, one kind of conflict, a hand-set gate, a store of old samples handed to it for free, and a score that counts the old and new skills equally. The best single step size sat at the edge of the grid we tried (checked one step smaller, and it was worse). Replaying old samples into the single learner (rehearsal) kept the old skill better (0.49 against 0.94) but learned the lesson worse, so it is a trade, not a win. A looser gate would sit somewhere along the trade-off between the two skills; we did not trace that curve. What the result does say is that when a lesson really does conflict with something known, "refuse what hurts the old" and "learn the new" are the same fight, and a gate can't settle it unless the system has somewhere else to put the lesson, such as separate weights for each skill.

That is the next test: give each skill its own output weights, so the conflict is no longer forced, and see whether a gate has anything left to do. Code and the full record: [the experiment folder](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e014-rollback-gate).
