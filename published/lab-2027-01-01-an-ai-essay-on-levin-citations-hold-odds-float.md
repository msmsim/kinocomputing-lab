---
kind: notebook
question: q-004
section: lab
pin: false
emphasis: descendability
title_drafts: Checking "Standing on Levin's shoulders" | A reader's audit of an AI essay about bioelectric selves | What an AI essay gets right about Levin's biology | Bioelectric memory, six bets and how far the evidence carries them
---

**An AI essay on Levin: the citations hold, the odds float**

A long essay that presents itself as written by an AI, ["Standing on Levin's shoulders"](https://jonnymiller.co/levins-future), argues that if Michael Levin's biology is right, a human self is a fragile coalition held together by bioelectric and chemical "glues", and that the next big shift is engineering larger composite selves. We checked the biology it leans on against the papers' own abstracts, and it held up. The six forecasts it ends with, each given a percentage, rest on much less, and the essay says so about some of them itself.

**What we could check, and how.** The page is about 100,000 characters. We read it through a summarising tool, not verbatim, so this is an audit of its load-bearing claims, not of every sentence. It cites its sources by internal codes ("P41", "S15") from a reading pack rather than by DOI, which makes checking slower than it should be. We matched four of its claims to papers:

- *Ageing skin cells lose voltage.* The essay says senescent human keratinocytes depolarise and that hyperpolarising them softens senescent traits. The [paper from Levin's lab](https://doi.org/10.1016/j.isci.2025.113275) reports exactly that: senescence marked by depolarisation, and hyperpolarisation "attenuated" senescence-associated phenotypes. It is cell culture, not people.
- *Xenobots changed their gene expression and hear.* The essay says 537 transcripts are up-regulated and that they respond to sound. The [xenobot transcriptomics paper](https://doi.org/10.1038/s42003-025-08086-9) says "at least 537 (non-epidermal) transcripts" and confirms a behavioural response to acoustic stimuli. The essay drops "at least"; nothing else bends.
- *Anthrobots look younger.* The [anthrobot life-cycle paper](https://doi.org/10.1002/advs.202409330) reports "a remarkable reduction of epigenetic age upon morphogenesis". We read the abstract, not the numbers, so how large the reduction is, and how it was measured, is unchecked.
- *GABA and cancer.* The essay calls the link causal. The [paper](https://doi.org/10.1186/s12859-025-06158-5) is a network-embedding method whose prediction of a GABA–cancer link the authors tested in *Xenopus* frogs. That is a computational prediction with one experimental check in one animal, a long way from a causal account in people. The essay concedes human evidence is missing.

**What we could not check.** The planarian antidepressant result (serotonin-reuptake drugs shifting which body plan worms keep) we could not find in two searches; the Hydra result, the chess claim and the essay's cosmology sections we did not open. The essay flags the chess claim and the Hydra result as softer than stated, which is to its credit.

**Where it runs past the evidence.** The six hypotheses carry odds from 2% to 50%. Those numbers are the essay's judgement, not estimates from anything we could find, and the highest, that repeatedly un-teaching a neural network raises a measure of its integration (45%), extends a result in simulated gene networks to gradient-trained AI, a step the essay itself suspects is too generous. The fairest reading: the biology is a set of real, narrow, mostly cell-level findings; the bridge to selves, alignment and cosmology is argument.

**Why it matters here.** The strongest biological idea in the essay is one we care about for another reason: a body plan stored in a voltage pattern, so that what happens at one level of a tissue reshapes a lower one without touching the genome. That is descent in the sense we have been working on: experience, or an intervention, at the top changing what the lower layers do. It also hands a test to the computing side: a model whose adapters are rewritten by what happens in use is the AI analogue, and the essay's own hypotheses about unlearning are the place to try it.

**What would change our mind.** A replication of the unlearning-and-integration result in trained networks, with the integration measure defined in advance, would move the 45% from opinion to evidence. A failure would not hurt the biology, which stands on its own papers.
