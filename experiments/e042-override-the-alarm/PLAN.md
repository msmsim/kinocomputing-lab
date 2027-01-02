# e042: when does switching off a system's alarm beat obeying it?

Question: q-007 (the 2025 archive, a note on "telemetry sabotage"), which
left a test: in a simulated system whose sensor can be switched off, does a
one-off bounded override beat always obeying the alarm, and at what rate of
opportunities does the habit lose? Written before the first run.

## Hypothesis

An alarm that says "stop" protects a reserve that recovers slowly. If rare,
short windows pay many times the normal output, overriding the alarm inside
a window should beat obeying it, because the cost (a reserve pushed low, a
possible breakdown) is paid rarely. If windows are frequent the overrides
pile up and the breakdowns cost more than they earn.

## Prediction

Three policies over 20,000 steps, 200 seeds each, for opportunity rates
from 0.0005 to 0.05 per step: always obey the alarm; override only inside an
opportunity window; always ignore the alarm. (a) Override beats obey at the
lowest rate (0.0005) and loses to it at the highest (0.05). (b) Always
ignoring the alarm loses to obeying it at every rate.

## Kill condition

`killed: true` if the override policy is not ahead of obeying at the lowest
rate, or not behind at the highest, or if ignoring beats obeying at any rate.

## Data

Synthetic. Reserve r starts at 1. Working costs 0.02 a step, resting
recovers 0.01. The alarm sounds below 0.3 and clears above 0.6; an obeying
agent rests while it sounds. At r <= 0 the system breaks: zero output for 100
steps, then r = 0.5. Output is 1 a working step, times 5 inside an
opportunity window (20 steps; a new one starts with probability equal to
the rate, renewing the window).

## Budget

Seconds, one CPU.
