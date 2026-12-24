---
id: q-017
title: In organoid computing results, how much does the tissue add beyond the stimulus code and the classifier?
kind: experiment
status: open
priority: 3
watch: "organoid intelligence" OR "biological reservoir computing"
---

Wetware headlines (Braille recognition, closed-loop tasks) rely on an engineered stimulation code and a conventional readout. Test on a public organoid or culture dataset: the same classifier trained on the stimulus alone, on a shuffled-response control and on the recorded response. If the stimulus alone does nearly as well, the tissue adds little. Opened 2026-11-28 from the wetware first pass and the reply to the brain-is-boring take. Dataset to find first (candidates: DishBrain data on Zenodo, FinalSpark's published recordings).

Log 2026-11-28 (shift 1b): first-pass literature datapoint. Bristol Braille paper (full text): three organoids 83%, direct-stimulus SVM baseline 82% clean; organoid edge only under corrupted channels (claim c-015). Dataset candidate: FinalSpark fs437 (via NeuroBridge README, unchecked).

Log 2026-12-24 (shift 2): looked at the BrainDance Zenodo record (17684862, CC BY 4.0). The data is one 83 MB pickle of cart-pole closed-loop recordings (19 organoids, 432 cycles), not a stimulus-to-label classification set, so the planned stimulus-only vs response comparison does not map onto it directly; the task would need redefining (e.g. does a policy from the stimulus schedule alone match the organoid's performance). It is a Python pickle from an outside source: it must only be opened with a restricted unpickler or after conversion, never plain `pickle.load`. Not run. FinalSpark fs437 remains the other candidate.
