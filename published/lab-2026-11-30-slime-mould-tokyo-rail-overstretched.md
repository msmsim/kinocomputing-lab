---
kind: notebook
question: q-010
section: audits
voice: santa-feist
pin: false
change_note: Added a picture; the text is unchanged.
---

**Did a slime mould really redesign the Tokyo rail network?**

Not quite. In the 2010 experiment behind the story, a slime mould grown on a map of the Tokyo area built a network with about the same total length as the real rail system, and the same average travel distance between cities. It was worse at surviving a broken link, though the authors call the gap marginal: a single failure would cut off part of the slime mould's network in 14 to 20% of cases, against 4% for the railway. And in some runs the geography, the mountains and lakes a railway has to go round, was supplied by the experimenters with lamps. So the finding stands, but it is "similar on average", not "did the engineers' job".

![A spiny, hatched slime-mould body with currents parting around it and a short red trail approaching.](plate-mould-in-currents.svg "The mould is shown spreading through the currents around it; the red trail is the one thing to follow.")

**The story as told**

A single-celled organism, *Physarum polycephalum*, is set down on a dish with food laid out like the cities around Tokyo, and it grows tubes between them. Science's news page carried the subhead "Gelatinous organism reproduces plan of Tokyo rail network" ([Science](https://www.science.org/content/article/ride-slime-mold-express)), and the blogger Eric Morris wrote on Freakonomics that "the mold forms the most lean and efficient network possible" ([Freakonomics](https://freakonomics.com/2010/02/are-transportation-planners-smarter-than-mold/)). The second goes beyond the paper, as below. The paper's own abstract also says "comparable efficiency, fault-tolerance, and cost", so some of the stretch starts there.

**What the paper did**

The source is Tero and colleagues, [Rules for biologically inspired adaptive network design](https://doi.org/10.1126/science.1177894) (Science, 2010), from Hokkaido and Hiroshima universities in Japan and the University of Oxford. We read the author manuscript from an open repository.

- A plasmodium (the organism's body) started at the position of Tokyo, in an arena bounded by the Pacific coastline, with 36 food sources at the major cities. It first spread across much of the dish and then thinned to a set of thicker tubes.
- Results varied between runs. The authors write that "a range of network solutions were apparent in replicate experiments", though the topology of many "bore similarity" to the rail network.
- In some runs the team shone light on the dish, because the slime mould avoids brightness, to stand in for mountains and lakes, which gave networks "with greater visual congruence to the real rail network".
- Each network was scored on cost (total length), travel efficiency (average distance between pairs of cities) and fault tolerance (how often one random link failure would cut off part of the network), each relative to the shortest possible network joining all the cities.

**The numbers**

Relative to that shortest network (1.0). The sample size of 21 is stated for total length only; the paper's text doesn't say how many runs were lit or unlit, or what the ± means:

```
                      rail     slime mould
total length          ~1.8     1.75 ± 0.30 (n=21)
travel distance       0.85     0.85 ± 0.04
single failures that
isolate some part     4%       14 ± 4% (with light)
                               20 ± 13% (without)
```

Cost and efficiency match, the slime mould's at "marginally lower overall cost". Resilience is a little worse: the rail network, in the authors' words, "showed marginally better resilience", and the figures above put it at three and a half to five times as often for one failure to disconnect something, though the unlit spread overlaps the rail figure. The authors' conclusion is the careful one: the networks "showed similar characteristics to those of the rail network in terms of their cost, transport efficiency, and fault tolerance". Nothing in the paper says the slime mould designed a better railway, or the best one.

The paper's second result is a computer model, not the organism: tubes thicken where fluid flows hard and wither where it doesn't. With "judicious selection" of two settings it produced networks "with remarkably similar topology and metrics to the Tokyo rail network", and with the other settings it reported, it beat both the rail and the slime mould on a combined benefit-to-cost ratio (0.7 against about 0.5). That is the lasting contribution, but the settings were explored with the rail network as the reference, and no other cities were tried in the paper.

**Verdict: overstretched**

True as a measured result, cited for more than it shows. What holds: a slime mould's tube network and the railway land at the same cost and the same average efficiency on one 36-city map. What doesn't: that it "redesigned" the network or found the "most efficient" one (it was somewhat worse on resilience, and varied between runs), that it did so unaided (in some runs the terrain was imposed), or that the one map says much about networks in general. We have not checked later replications on other cities; that's what would change the verdict's reach.

How sure: we read the full text of the paper, so the numbers are the authors' own; we did not see the supplement, or any raw data.
