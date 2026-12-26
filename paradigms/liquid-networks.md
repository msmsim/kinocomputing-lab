# Liquid / continuous-time networks
First pass 2026-12-01. Entry: lab-2026-12-01-paradigm-liquid-networks.
Scan only (abstracts): CfC 3DGS deformation 2606.07670; MTLiquid 2609.33232; ContiLNN 2610.12337; GreenSense doi 10.1038/s41598-026-79835-x (scan's text for it was garbled; used only PR-AUC 0.8015 LTC-style vs 0.7654 NCP-CfC-style on FraudTrain, 25.1 uJ/transaction, training >99.9% lifecycle energy); CoDA (ICML 2026, ImpactLab ASU) 6.7x training speedup claims.
Orgs: Liquid AI (open-weight LFMs, free <$10M revenue), MIT CSAIL / Rus, Hasani and Lechner, ImpactLab ASU.
Code: mlech26l/ncps, raminmh/CfC, raminmh/liquid_time_constant_networks.
Regional (IN/SG/...): Indian applied papers (stock prediction with Boruta+LNN, memory-enhanced LNN, graph-augmented LNN for food hazards). No measured head-to-head.
Founding stories: "19 neurons drive a car" (Lechner 2020, NMI): really 19 control neurons plus a CNN, ~75k params; Liquid AI "10-1000x lower energy" (no benchmark found). Add both to foundations ledger.
Not yet done: citation trail, grants, s2/europepmc. Lead: ncps CfC/LTC/GRU/LSTM on irregular sampling with wiring shuffled.

## 2026-12-01 (shift 2): owed searches
- Citation trail (openalex-cites on Lechner et al. 2020, doi 10.1038/s42256-020-00237-3): citing works are mostly from the same group (Liquid Time-constant Networks, CfC, Liquid S4) plus broad AI surveys. The paper has no open full text (Unpaywall, OpenAlex: closed), so the "19 neurons" audit stays at abstract/scan level.
- Money: UKRI search for liquid neural networks returned only unrelated physics studentships; none found.
- Outsider: github and OpenAIRE searches returned nothing useful (ncps remains the known library); Zenodo noise. Semantic Scholar was busy.
- Lab test: e012 (dense CfC vs GRU/LSTM, widening gaps): CfC worse at 70% dropped. See the note.

## Owed searches, 2026-12-13 (shift 2)
- Literature beyond OpenAlex/arXiv: s2 "liquid time-constant networks": the AAAI 2020 original (604 citations) and applications (EEG seizure prediction, ICBSII 2025; aeromagnetic compensation, arXiv 2401.09631). Applications are small, single-dataset studies.
- Money: ukri "liquid time-constant networks" and openaire "liquid neural networks": nothing on the paradigm (UKRI hits were liquid physics). Public grant money for liquid networks is not visible; the money is private (Liquid AI).
- Outsider: github: raminmh/liquid_time_constant_networks (1,872 stars, Apache-2.0, last updated 2024-06), plus small PyTorch reimplementations.

## 2026-12-26 (shift 1)
Citation trail (CfC paper, 10.1038/s42256-022-00556-7, since 12-12): mostly Indian applied papers (BrainMD low-resource neurodiagnostics, no baselines seen). New: LiquidMPPI 2611.40124 (19% lower sine error than LSTM on hardware), CLiC-Net 2612.29750 (AUC 0.789 vs 0.766 n.s.; contraction signal ablation changed nothing). Public data CTU-UHB. Scan lead unchecked: MIT 220x-faster CfC claim and Loihi-2 91.3% CIFAR-10 / 213 uJ claim (founding stories to ledger). Missing control: GRU on CTU-UHB.
