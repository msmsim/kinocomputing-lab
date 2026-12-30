---
kind: claim
question: q-008
pin: false
emphasis: descendability
title_drafts: A context window has a sweet spot near twice the dimension | Too short forgets, too long goes stale | Descent matches the best window without tuning it
---

**A memory window has a sweet spot; descent needs none**

In a simulated 50-dimensional toy where lessons keep arriving, a learner that only re-reads its last W examples does well only for W near twice the dimension (error 0.012, against 0.017 for a learner that writes lessons into its weights), and badly for shorter windows (0.49 at 25) and for longer ones (0.032 at 400). Two seeds agree. The sweet spot was found after a pre-registered prediction failed, so this is a conjecture, in simulation only, until a fresh seed repeats it. Evidence: [results](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e036-window-vs-descent/RESULTS.md).
