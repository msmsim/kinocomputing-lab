# Photonic / optical computing (photonic)
## 2026-11-25 (first pass)
- Scan (exa-agent low). Abstracts opened: Nat Commun 71599 (98.1% MNIST/72.0% CIFAR-10), 68452 (~20 aJ/MAC, 96.4%). Body text grep confirmed 0.022 TOPS/W and 250 fJ/MAC.
- Not verified, left out: HITOP Sci Adv (18 fJ/op, 160 fJ with DACs), TFLN Nat Commun 62635 (0.0576 pJ/OP), hybrid 16-bit processor.
- Tools: torchonn, Neurophox, AnalogVNN, ONN-Flex.
- Organisations: Harvard/Loncar, Muenster/Pernice, MIT/NTT/USC, Lightmatter, Lightelligence, Celestial AI (links, not arithmetic).
- Leads: optical-core vs system energy spreadsheet; noisy-MZI MNIST sweep.
- Founding stories: Shen 2017 "100x faster, orders of magnitude cheaper"; sub-attojoule/sub-photon claim; "free fan-out". Ledger.

## 2026-12-07
Scan + report read (executive summary, text search): Leibniz Supercomputing Centre (Germany) evaluation of Q.ANT Gen-1/Gen-2 NPUs, Zenodo 24112408, CC BY 4.0: ~25x (ResNet18 inference) to >50x (matmul) per-card speed-up between generations, lower energy per op (no figure extracted), fixed-point only, projection "competitive within 2-3 generations" is extrapolation. Q.ANT whitepaper (Nov 2026) PDF not read. Country: Germany (LRZ; Q.ANT is German). Lead: pull the report's power tables for an energy-per-op check next shift.

## 2027-01-02
Citation trail (10.1109/ipat72217.2026.11749198): no new citers. Regional (DE/GB): Münster group review "Probabilistic Photonic Computing" arXiv 2602.19968 (abstract only), Meyer/Pernice Nat Commun 71599 (already in). Scan: Q.ANT toolkit (github, 200), open-photonics lightning-lts (200), Quandela Perceval (quantum photonics, off-topic), NTT chiplet transformer claim (not found on arXiv; unchecked). UKRI search returned 410. Lead: NTT chiplet 100M-param attention.
