# Superconducting / cryogenic logic

First pass 2026-12-02.

## Found
- imec press release (ASC, 2026-09-07), read: three-metal-level NbTiN Josephson-junction circuit, "design density" 3.8 million junctions/cm², 30 nm superconducting wires. The same release says the technology "has the potential" for 100x energy efficiency, 1,000x compute density versus CMOS: a projection. Design density is not a measured working-circuit count.
- SIMIT (Chinese Academy of Sciences), Supercond. Sci. Technol., doi 10.1088/1361-6668/aeaeb2, title read: double-active-layer Nb process for superconducting digital ICs. Figures (6.15/6.26 kA/cm², >100 GHz divider, 8-bit shift register) from the scan, not checked in full text.
- AQFP design automation (arXiv 2608.13780 RIVERPlace; 2607.23761) — scan figures, unverified.
- Money: S-Transistors (VTT spin-out, Finland) raised €2.6m pre-seed, 2026-08-31 (VTT press release via Cision) — a superconducting transistor for quantum control, not logic for HPC. openaire/NSF searches returned nothing useful.
- Regional: OpenAlex rest-of-world search surfaced mostly quantum-control papers (Canada, Australia) and SCE-NTT; no logic-specific non-US work beyond SIMIT (China, from the scan).
- Citation trail: openalex-cites for the SIMIT DOI returned nothing (too new).
- Outsider: JoSIM (MIT, Josephson circuit simulator), josim-tools, FluxEDA beta; foundries SEEQC, MIT Lincoln Lab.
## Leads
- Cheap experiment: JoSIM sweep of a Josephson transmission line / toggle flip-flop for margins against parameter spread.
- Ledger: "100x energy" claim must include cooling overhead; AQFP "1.4e-21 J per switch" excludes refrigerator.

## 2026-12-28 (shift 2): regional lens, money, outsiders
Europe/UK OpenAlex since 2025 returned mostly qubit-readout work (Naples, Di Marino et al., SFQ-driven readout) plus Fridman et al. (Sep 2026, Nat Commun) on a single superconducting vortex memory bit nearing Landauer's limit (experiment, with a stochastic-resonance regime; Landauer erasure only in numerics), Wang et al. (Delft/Twente) attojoule superconducting thermal logic switch (Nano Lett 2025), and a charge-configuration memristor cryo-memory proposal (Slovenia, 2026, numerical). Zenodo: nothing usable for SFQ simulation; UKRI search returned 410, OpenAIRE only an unrelated project. GitHub unreachable. No money lead.
