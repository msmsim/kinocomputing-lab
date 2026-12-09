---
kind: experiment
question: q-008
emphasis: descendability
pin: false
---

**Why a learning system that keeps everything cannot adapt**

Write what you learn into the lowest layer of a system and you get speed: the lesson is just there, with no lookup. A small simulation shows the bill. When the world changed, a rule fitted to everything it had ever seen was still wrong 1,500 queries later, while the same method allowed to forget recovered in about 300. This is a toy, but it puts a number on a trade that living things appear to manage with sleep, selection and turnover, and that a chatbot's frozen weights avoid by never writing anything down.

![Recovery time after the rule reverses: about 300 queries for a rule fit to the last 300 queries, and no recovery within 1,500 queries for a rule fit to all history or a search of the whole log.](fig-recovery.svg "After the hidden rule reverses, the forgetting learner is back in about 300 queries at every size; the one that kept everything never gets there within the run. Source: the lab's experiment, code and data [linked](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e017-drift-unlearning/RESULTS.md).")

**The set-up**

A stream of 3,000 yes/no questions, each a point in a space of 2, 5 or 10 dimensions, answered by a hidden linear rule with 10% of the logged labels wrong. Halfway through, the rule changes: either it reverses outright, or it is replaced by an unrelated one. Four learners see the same noisy log. Two *distil* it into a compact rule (a logistic regression refitted every 50 queries): one on all history, one on only the latest 300 queries. Two *search* it (the five nearest past questions), again on all history or the latest 300. We recorded how many queries after the change each took to get back above 85% accuracy against the true answers. We fixed in advance that the experiment would count as failed unless the forgetting distiller was faster than the keep-everything one in at least five of six settings; it was faster in all six, on both random seeds.

**What happened**

A rule fitted to all history is, roughly, a vote between the old evidence and the new. After a full reversal there are $n_{\text{old}}$ stale examples and $n_{\text{new}}$ fresh ones, and the fitted rule can only point the new way once $n_{\text{new}} > n_{\text{old}}$. Here that is 1,500 queries after the change, which is the whole rest of the run: none of the 10 repeats had recovered, at any of the three sizes. After a replacement by an unrelated rule it did better, recovering within about 1,000 to 1,500 queries on average (counting a run that never recovered as 1,500, so these are lower bounds), because an unrelated rule leaves some of the old evidence harmless. The version fitted to the last 300 queries was back at about 230 to 310 queries in every setting, essentially the length of its memory plus a refit delay.

Searching the whole log did no better: it ties at the cap on reversals and is slightly slower on replacements, and it was also the least accurate learner before the change in the larger spaces, since a nearest-neighbour vote in ten dimensions is a thin one.

Forgetting is not free. Before the change the forgetting distiller was less accurate than the keep-everything one by 0.2 points in two dimensions up to about 3.5 points in ten, because 300 examples fit a ten-dimensional rule worse than 1,500 do.

![[lab-2026-12-09-forgetting-claim]]

**What it does and doesn't show**

This is a toy: the hidden rule is linear and the learner's model class matches it exactly, there is one abrupt change, costs are not modelled, and nothing here involves a language model or a body. The window of 300 was chosen once (the second experiment below varies it), and recovery time is mostly the window length, so this first result says that forgetting has to be built in, not how much of it. A gradual drift, or a window shorter than the data needs, would change the picture.

What it does add is a clean contrast with the lab's two earlier toy results on the same question of what lets experience write downward without damage. An earlier test found that gating what reaches a slow layer protects old skills but also stops learning; this one finds that the opposite design, a layer that accepts everything and never lets go, cannot follow a changing world. Between them sits what bodies seem to do: pass things down slowly, and keep the lower layers turning over.


**A second experiment: how to forget**

We then asked whether the memory length has to cost accuracy. We swept the window (100, 300 and 1,000 queries), tried a version that keeps all history but weights each example by age (halving every 300 queries), and tried a detector: keep everything, but throw the history away when the latest 50 predictions are right less than 65% of the time. We fixed the detector's settings, and the test that would count as failure, before running.

The window trades directly: 100 queries recovered in 170 to 200, but lost up to 10 points of accuracy in ten dimensions; 1,000 queries lost under 1 point but took 600 to 750 to recover. Age-weighting sat between them (about 420 to 500 queries). The detector got both: it recovered in 120 to 170 queries, and its accuracy before the change matched the keep-everything rule's. In an instrumented rerun it raised no false alarm in the 1,500 queries before the change, and exactly one after it, in every one of 60 runs. An independent check found a flattering detail: the change fell exactly on one of the detector's checks (every 50 queries), so it restarted its history at the right instant. With the change 20 queries off that grid, recovery rose to about 190.

![[lab-2026-12-09-forgetting-detector-claim]]

The catch is the same one the first section ends on, sharper. This detector is tuned to the easy case: the change was abrupt and total, the noise level known and steady, and the threshold set once. A small or gradual shift would not trip it, and a noisier world would trip it by accident. So the lesson is about where the forgetting decision lives. A fixed window forgets on a timetable; the detector forgets on evidence, which is what biology's gates seem to do, and it works only as well as its notion of surprise.
