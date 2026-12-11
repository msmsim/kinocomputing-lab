# Organoid intelligence

First pass 2026-11-28. Entry: lab-2026-11-28-paradigm-organoids.

Checked: Bristol Braille paper (Frontiers in AI 2026, 10.3389/frai.2026.1800219, PMC13719542) read in full text via Europe PMC XML: 61% single organoid, 83% three, direct-stimulus SVM baseline 82% clean; under 4/8 channels corrupted baseline 55/67/59/65 vs three organoids 83/82/72/68 (Gaussian/uniform/missing/outliers). Platform: FinalSpark NeuroPlatform, 8-electrode MEA, SVM on 1,300 response vectors. Single organoids on the same MEA: 59/62/67%.
Benchmarking framework (Bioactive Materials, 10.1016/j.bioactmat.2026.10.027) abstract read; scan says Indiana-led, 12/24/10 preparations: NOT verified.
OpenAlex (UK/EU filter): little organoid-intelligence work; mostly organoid imaging/drug screening. Bristol is the main European computing group found. UKRI: no organoid-intelligence grant found (hits were disease models).
Tools: FinalSpark Neuroplatform (remote, price on request), NeuroBridge (MIT, github.com/Luckyguybiz/neurobridge, MEA analysis; claims FinalSpark fs437 dataset), veermshah/organoid-reservoir (MIT, simulated; github).
Scan leads NOT verified: Brainopheno preprint (10.64898/2026.09.09.750433); Cortical Cloud.
Founding stories: Smirnova 2023 OI roadmap (Front. Sci. 10.3389/fsci.2023.1017235), brain 20 W vs exascale 21 MW "million-fold"; DishBrain Pong (2D cultures, not organoids); Brainoware reservoir.
Lead: q-017 now has a dataset candidate (FinalSpark fs437) and a first literature data point (c-015).

Pass 2026-12-11: benchmarking framework (Bioactive Materials 70:121-133, Indiana, Feng Guo group) read in full: framework only, no performance numbers; Indiana verified. Brainobot (bioRxiv 10.64898/2026.09.09.750426, same group; abstract only, full text blocked by Cloudflare): organoid reservoir in humanoid robot, grasping and laser chasing, energy claim unquantified. Scan leads not checked: Comms Biology 7 Dec near-critical organoids (10.1038/s42003-026-11439-7), Zenodo benchmark scoring code (10.5281/zenodo.23001541), Cortical Labs CL1 (~US$38k reported). India/SE Asia: nothing computing.

Citation trail 2026-12-11 (owed): openalex-cites on Kagan 2022 DishBrain (10.1016/j.neuron.2022.09.001): citers are mostly reviews and ethics (Birch, Edge of Sentience; Seth), plus Cai et al. 2023 Nature Electronics brain-organoid reservoir computing (10.1038/s41928-023-01069-w, cited 414) and Smirnova 2023 OI roadmap. The measured-result citers are few; reviews dominate.
