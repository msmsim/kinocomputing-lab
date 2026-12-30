---
kind: experiment
question: q-008
section: lab
pin: false
emphasis: descendability
title_drafts: Why a longer context window does not replace learning | A bigger memory is not the same as learning | Remembering recent examples works only in a narrow band | Context is a log; descent is a lesson
---

**A longer context window is not a substitute for learning**

Give a learner a longer memory and it gets worse, not better, once the world keeps changing. In a toy where a hidden target shifts every twenty steps or so, the best way to "remember" was a window of about 100 recent examples; windows of 400 did nearly twice as badly, and windows below the number of unknowns were useless. Writing each lesson into the learner's weights matched the best window without having to pick one.

The question comes from how today's language models work: what a conversation teaches lives only in the context window, and nothing reaches the weights. Is a long enough window as good as learning? We built the smallest version we could. A hidden vector of 50 numbers is the "world"; every twenty steps or so a lesson arrives that changes it. The learner sees random inputs and must predict the world's response, and is scored on error relative to always guessing zero (1.0), in the second half of 6,000 steps, averaged over eight draws.

Three kinds of learner. *Context only*: it adapts quickly but leaks what it learned. *Window*: it fits exactly to its last W examples, the best a pure reader of a log can do. *Descent*: the quick layer also hands a few percent of itself to a slow layer that never leaks, the way experience sinks into a body.

![Error of each learner when every lesson lasts and when half of them fade.](fig-window-vs-descent.svg "Windows below 50 examples cannot hold what was taught; 100 is best; longer ones hold stale examples. Descent matches the best window.")

What we expected: short windows lose to descent, long ones win, since a long enough log holds everything. The first half held (window of 25: error 0.49, against 0.017 for descent). The second failed, which we had said in advance would end the idea: a window of 400 scored 0.032, nearly twice descent's error, because the world had changed many times inside it. And at a window of exactly 50, the number of unknowns, the fit blew up (error above 200), a known edge of fitting with as many examples as unknowns.

The result is a band: a window must be long enough to determine everything taught (about the number of unknowns) and short enough to stay fresh, and the band narrows as lessons come faster. When half the lessons fade, window and descent tie at 0.038.

![[lab-2026-12-30-window-sweet-spot-claim]]

What this doesn't show. It is a noise-free linear toy, one lesson rate, eight draws and two seeds; the sweet spot was found after the prediction failed, so a fresh seed has to repeat it. Real models face noise, nonlinearity and a context that is cheap to extend. It says nothing against long contexts, only that a longer log is not the same as a lesson: the log must be re-read each time, and it has to be sized to how fast the world moves. Code and results: [the experiment](https://github.com/msmsim/kinocomputing-lab/tree/main/experiments/e036-window-vs-descent).
