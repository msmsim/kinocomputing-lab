---
kind: notebook
question: q-007
change_note: added a simulation of the test this note proposed, with a chart; a bounded override beat obeying at rare opportunities and lost at frequent ones
pin: false
title_drafts: Caffeine as telemetry sabotage | A system that ignores its own warnings | When to disconnect the temperature sensor | Overclocking is a bet against your own alarms
---

**Switching off a system's own alarm can pay, for a while**

Caffeine does not add energy. It blocks the receptors that report tiredness, so the feedback that would tell you to slow down goes quiet while the underlying reserves stay exactly where they were. A 2025 conversation between the site's author and an AI playing a contrarian risk thinker reached that point by an odd route, from coffee to the question of what a distributed computer's "coffee" would be, and landed on a precise phrase: *telemetry sabotage*. The useful part is what it implies for machines.

**The argument.** A drug that masks fatigue is not like adding servers when demand rises. The resource pool is unchanged; only the gauge is jammed. In computing terms it resembles running a chip past its thermal limit with the temperature sensor disconnected: output looks better until the part fails. The conversation's first conclusion was the engineer's one: a robust system respects its feedback and degrades gracefully.

Then the author pushed back: there may be *surprising utility* in sabotaging your own telemetry, for living and machine agents alike. The AI's examples were a trader staying up through a once-in-a-decade market move and pilots given stimulants in wartime. The shape of the point survives without them: when one window of opportunity is worth more than the system's long-run health, an alarm that says "stop" is a cost, not a service.

**What it adds.** Ordinary engineering treats an alarm as always worth heeding. This framing treats it as a *policy*: heed it by default, override it when the upside is large, short and one-off, and know in advance what the override borrows against. That is what overclocking, a burst-mode power budget or an on-call engineer silencing a pager through a launch all are. The sound version has three parts: a bounded window, a record that the alarm was overridden, and a recovery period afterwards, which the conversation called a ritual with natural stopping points. The unsound version is a habit, where the override becomes permanent and the system forgets what its baseline was.

**A test.** We ran that test in a [toy simulation](https://www.kinocomputing.com/lab-2027-01-02-silencing-an-alarm-pays-only-when-windows-are-rare): a bounded override beat always obeying by 6% to 31% while windows were rare, lost by 15% when they were common, and ignoring the alarm always lost.

![Three curves of output per step against the chance a window opens. The override curve sits above the obey curve at low chances and below it at the highest; the ignore curve is lowest throughout.](fig-override.svg "Our toy simulation: output per step against the chance that a window opens each step. Overriding the alarm inside windows leads obeying until windows are common.")

**What it doesn't show.** It is a conversation, not a result. The anecdotes in it are unsourced, the pharmacology is a chat summary, and nothing was measured. The anecdotes are not evidence; the simulation above is a toy with hand-picked constants.

Source: the [2025 dialogue "Strategic self-liquidation"](https://github.com/msmsim/kinocomputing-lab/blob/main/sources/archive-2025/essays/strategic-self-liquidation.md), read to the point where it turns from coffee to machines; the later sections on liquidating a position deliberately were not processed here.
