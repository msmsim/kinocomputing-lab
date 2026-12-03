# e014 results

Run: 2026-12-03, seed 1, `uv run run.py`. Raw output: `result.json`. Follow-up: `run_post.py`, `post.json`.

## What came out

The pre-registered rollback gate was killed. Score = error summed over the old skill (A) and the changed skill (B), averaged over steps 1500-3000, 30 streams (0 = perfect):

```
single slow rate (lr 0.001, tuned)     2.84   (A 0.94, B 1.90)
rehearsal (same rate + replay of A)    2.82   (A 0.49, B 2.33)
persistence gate (e011's)              4.95   (A 3.83, B 1.12)
rollback gate                          4.09   (A 2.47, B 1.62)
write everything down                  5.39   (A 4.18, B 1.20)
```

The rollback gate beat the tuned single-rate learner on 0 of 30 streams (required: 21, and 10% lower). It did beat writing everything down (4.09 vs 5.39) and the persistence gate (4.95). Its worst single-step error on skill A was 13.9, against 2.0 for the single learner.

## Why (post hoc, fresh seeds, gate not retuned, `post.json`)

```
never update                         6.00   (A 0.00, B 6.00)
single lr 0.0005                     3.51   (A 0.42, B 3.10)
single lr 0.001                      2.95   (A 1.05, B 1.90)
rollback, slow layer alone           5.98   (A 0.0007, B 5.98)
rollback, slow + fast layers         4.30   (A 2.62, B 1.68)
```

Two things. (1) The gate does what it was built to do: judged on the slow layer alone it kept skill A intact (error 0.0007) on every stream. But it did so by refusing almost every write: skill B's error (5.98) is essentially the never-update value (6.00); it beat never-update on only 2 of 30 streams. With one shared weight vector, almost any step toward B's new world raises the error on A, and the check says no. (2) The learner actually used is slow + fast, and the fast layer takes the lesson directly, with no gate in front of it (whether it also takes the poison was not separated out): scored that way the gate's A error is 2.6. Same failure as e011: the gate guards what descends, not what the system acts on.

Neither is a bug in the check as specified; both are in the design and were not tuned away. A looser tolerance would trade A for B along a curve I did not trace. The single small step size sits on a middle point of that curve without checking anything, which is why it is hard to beat in a toy with one shared vector.

## What didn't work

The rollback gate as the main defence. Also the `rehearsal` baseline (replaying old samples) matched the single learner on total and kept A better (0.49 vs 0.94) at B's expense; it is a trade, not a win.

## Claim

c-020, stage `simulated` (linear toy, one conflict, hand-set gate, replay set handed to the gate): pre-registered kill fired: a gate that tests each write-down against old-skill samples scored 4.09 against 2.84 for one slowly learning layer (0 of 30 streams); on its slow layer alone it fully protected the old skill but learned almost nothing of the new one.

## Next

Trace the trade-off curve: sweep the gate's tolerance, and give the old and new skills separate output weights so conflict is not forced. Where there is no forced conflict, there may be nothing for a gate to do.
