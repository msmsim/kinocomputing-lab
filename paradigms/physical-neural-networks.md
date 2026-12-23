# Physical neural networks

First pass 2026-11-27. Entry: lab-2026-11-27-paradigm-physical-neural-networks.

Checked: Momeni et al. Nature 2025 review (doi 10.1038/s41586-025-09384-2); Xu et al. Nat Commun 2026 sharpness-aware training (doi 10.1038/s41467-026-68470-9); Zhang et al. Nat Comput Sci 2026-11-05 state-skipping DFA (doi 10.1038/s43588-026-01075-w), abstracts only. Regional lens: Ben-Haim et al. multistable mechanical PNN (Israel, doi 10.1002/aisy.202400694); Arroyo Ortiz et al. analog PNN (Mexico, 2025).
Scan leads, NOT verified: Physical Information Bottleneck (arXiv 2602.09569), B-ONN (Light Sci Appl 2026), Dillavou et al. PNAS double descent in resistor network.
Tools: pytorch-onn, neurophox, AnalogVNN, FFzero-local-learning, photontorch.
Founding stories: "light-speed, low energy" vs. no complete energy audit in 2026 papers.
Lead: mismatch-robust training test with a wrong digital twin (cheap, CPU).

Second pass 2026-12-09: China lens (OpenAlex cn,hk,mo): Physical Information Bottleneck (arXiv 2602.09569), analog resonant RNN metacircuits (arXiv 2604.17277), CIM-trained energy-based nets (Sci China Phys 10.1007/s11433-026-3105-4), 2T0C DRAM in-memory training (not read). All abstracts only. Michigan phononic metastructure press release 2026-12-08 (paper unseen). Open: no new tools.

## 2026-12-09 (shift 2): citation trail
Owed pass. Trail run from the entry's best paper (s2-cites / openalex-cites): nothing new that changes the entry. Thermodynamic: the Ising ASIC paper (arXiv 2609.07907) is cited by one paper, a distributed digital Ising machine (arXiv 2611.23883, already in the entry's list). Reservoir: s2 trail on the metacircuit paper returned an off-topic origami paper. PNN: OpenAlex citers of the Nature paper are language-model papers plus a reservoir tutorial (Stepney 2024). DNA: citers of the Nature 2026 paper are the equilibrium-programs paper (in the entry) and a far-from-equilibrium multimer-templating preprint (bioRxiv, UK; lead, not read).

## 2026-12-23 pass
Searched from last check: openalex-cites (trail), regional (EU) openalex, openaire, ukri (410 error), github, zenodo, europepmc; s2 busy. Leads in the published update. Money: nothing found for PNN/DNA; openaire only unrelated projects. Neuromorphic: no new measured chip result; SpikeAD (Sorbonne) sim only.

## 2026-12-23 (shift 2): full texts read
- Dillavou et al. (arXiv 2505.22887v2, read in full): the experimental network cycles (limit cycles) rather than converging, which erases earlier tasks; "overclamping" reaches 0% error on an eight-point two-class task; energy benefit asserted, not measured.
- Ermolaev et al. (arXiv 2606.31588v2, read in full): Hotelling trace criterion vs error, r = -0.988 MNIST, -0.972 Fashion-MNIST; Fashion-MNIST has simulation points only.
