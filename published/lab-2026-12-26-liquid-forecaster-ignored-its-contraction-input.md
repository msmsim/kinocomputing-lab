---
kind: notebook
question: q-004
paradigm: liquid-networks
title_drafts: A liquid network's best feature was one it never used | Liquid networks: a hospital model that ignored half its input | Scrambling the contraction signal changed nothing | What a fetal-monitor liquid network actually learned
---

**A liquid network was given contractions and didn't need them**

A new fetal-monitoring model built on a liquid network, a small recurrent network with continuous-time dynamics, was fed two signals, the baby's heart rate and the mother's contractions. When its authors removed, swapped or time-shifted the contraction signal, the heart-rate forecast got worse but the model's ability to spot trouble did not. The forecast, they conclude, draws mainly on the heart rate itself.

That is a useful kind of honesty, and it is worth reading closely. The [paper](https://arxiv.org/abs/2612.29750v1) (CLiC-Net, a preprint, not yet peer-reviewed) forecasts each 20-second step of fetal heart rate and treats the miss, "surprise", as the alarm. On a public set of 552 recordings (56 babies with a low umbilical-artery pH, under 7.10, which signals oxygen shortage), repeated cross-validation gave an area under the curve (AUC; 0.5 is guessing, 1.0 is perfect) of 0.789, with a 95% interval of 0.724–0.849. A cross-attention network, a standard transformer-style rival, scored 0.766, and the authors report the gap as not significant. The clinical guideline category they reconstructed scored 0.594. At the guideline's own sensitivity the model flagged 106 babies where the guideline flagged 246.

What this says about the paradigm is narrower than the enthusiasm around liquid networks suggests. The liquid cell's selling point is handling irregular timing: here the state is held across signal gaps while elapsed time accumulates. But the paper's result is "matches a good baseline and beats a rule of thumb", and its own control shows the contraction input, the thing a clinician would most want a model to use, wasn't doing the work. We can't say from the abstract whether the continuous-time part matters either: a matched GRU, a plain recurrent network, is not among the comparisons we saw. The authors also say outright that external validation is needed before clinical use.

What a reader can take: the data are [public](https://archive.physionet.org/physiobank/database/ctu-uhb-ctgdb/) (non-commercial use), the library ([ncps](https://github.com/mlech26l/ncps)) is open, and the missing control, liquid cell against GRU on these recordings with the contraction signal scrambled in both, is an afternoon's work. It would separate three things the paper blends: the time update, the extra signal and the clinical features.

Figures here are from the abstract; we haven't read the full text.
