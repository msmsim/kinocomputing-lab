---
kind: notebook
change_note: Added a table comparing the speech exponents with the text rule; no change to the findings.
question: q-004
title_drafts: Speech models want more size and less data than text models | The compute-optimal split is not universal | Scaling laws for talking machines | Spoken language models are capacity-hungry
---

**Speech models want size over data, unlike text models**

For a fixed training budget, the best speech-only language model is much bigger and sees much less data than the usual rule for text suggests: model size should grow roughly as the 0.70 power of compute, data only as the 0.34 power. A December study reports this from over 50 models trained on a 7-million-hour speech corpus.

![A table comparing how fast model size and training data should grow with compute: text 0.50 and 0.50, speech 0.70 and 0.34.](fig-exponents.svg "Speech shifts the budget towards parameters and away from data.")

The usual rule, from the 2022 Chinchilla work, says that for text the best use of compute $C$ spends it about evenly on parameters $N$ and training tokens $D$, so both scale as roughly $C^{0.5}$. The [speech-only study](https://arxiv.org/abs/2612.24604) fits instead

$$N^* \propto C^{0.70}, \qquad D^* \propto C^{0.34},$$

so each tenfold increase in compute should buy about five times the parameters but only about 2.2 times the data. It checked the fit by training compute-optimal models up to 7 billion parameters, and predicted their loss within 0.25%. It also reports that speech models need orders of magnitude more compute than text models to reach comparable linguistic accuracy.

What this shows: "scale it all up together" is a measured recipe for one kind of data, not a law of transformers. The right split depends on what a token carries, and speech tokens carry sound as well as meaning. What it doesn't show: whether the exponents survive other tokenisers, languages or training recipes. The authors say validation loss tracks linguistic and acoustic properties, but we read only the abstract, and the exponents come from a single study.

For anyone costing a speech model, the takeaway is practical. A budget that follows the text rule would under-spend on model size, and the energy bill follows where the compute goes.
