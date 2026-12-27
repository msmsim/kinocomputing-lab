# e034 results: a network that is only shaken after a miss, at toy Pong

Seed 1, 40 simulated cultures per condition, one 20-minute session each. Pre-registered test in PLAN.md.

## The pre-registered test: killed

Stimulus condition, mean rally length (hits per rally): 4.13 in the first 5 minutes, 2.86 in the last 15 (ratio 0.69; needed >= 1.2). Difference-of-differences against No-feedback, 95% bootstrap interval -34.8 to +2.5 (needed above zero). So, on the measure we fixed in advance, shaking the network after a miss did not reproduce a learning curve.

## Why, and what the exploratory look shows

The means are dominated by a few simulated cultures that drift into a working policy and rally for dozens of hits. One such culture in the first five minutes of the Stimulus group, and one late in the No-feedback group, decide both means; the No-feedback T2 mean of 10.4 comes with a bootstrap interval from -0.05 to 30. A mean was the wrong statistic for a heavy-tailed score, and we should have seen that before running.

Exploratory (chosen after seeing the result, so weaker evidence):

```
                 median rally T1 -> T2   cultures improved (of 40)   aces T1 -> T2
hit stimulation on (as pre-registered)
  Stimulus        0.43 -> 1.20              29                        0.74 -> 0.74
  Silent          0.34 -> 0.31              19                        0.74 -> 0.77
  No-feedback     0.26 -> 0.31              24                        0.81 -> 0.79
  Random paddle   0.28 -> 0.25              13                        0.78 -> 0.80
hit stimulation off
  Stimulus        0.36 -> 1.15              28                        0.78 -> 0.71
  Silent          0.29 -> 0.28              17                        0.78 -> 0.81
  No-feedback     0.35 -> 0.42              24                        0.78 -> 0.77
```

On medians and counts, the shake-after-a-miss network does improve within a session (median rally roughly tripled, 29 of 40 cultures up), and the Silent condition does not beat No-feedback, which is what the stimulus-regulation account predicts and the opposite of what Kagan et al. 2022 report. With the hit stimulation switched off, the pre-registered mean test also passes (ratio 10.0, interval 3.2 to 31.9), but that setting was chosen after the fact.

## What this does and does not show

- It does not show that a predictive model is unnecessary: the pre-registered test failed.
- It suggests, at the level of an untested idea, that a rule with no prediction or reward signal in it can produce the shape of the reported learning curve, and that the Silent condition is where the two accounts part ways.
- Real cultures were not modelled: no spikes, no synapses, a linear-tanh controller, one seed so far. The paper's rally lengths are not matched in scale.
- Next: rerun on seed 2 (the lab's replication), and pre-register a median-based test before any further claim.
