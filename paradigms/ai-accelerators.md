# Domain-specific AI accelerators (ai-accelerators)
Round-up: TPU 8t/8i April 2026, claimed 2x perf/W.
## 2026-11-23 (first pass)
- Checked: InferenceX unofficial mirror page (TPU v7 vs GB300 NVL72: 1.85x/0.54x/0.97x per $; per-MW uses planning power, 4 chips vs up to 32). Official SemiAnalysis page not fetched, so the entry says so by naming the source only. MLPerf Inference v6.1 verified: 30 submitters, 120 systems; summary names Nvidia/AMD/Intel, no TPU/Cerebras/Groq, no power results.
- Not verified: Groq 3 LPX / Artificial Analysis token rates (vendor press release).
- Organisations: Google TPU, Cerebras, Groq/Nvidia, Tenstorrent, SemiAnalysis, MLCommons.
- Lead: laptop joules-per-token vs precision.
## 2026-12-05
- Scan (exa-agent low). Checked: Cerebras blog (5x tokens/MW, vendor, no method). Zenodo review of 92 energy-measurement studies (abstract). EMLUT arXiv 2612.04439 (Korea, abstract). JP/KR/TW openalex: PREBA (KAIST, MIG servers), EMLUT. Not verified: Groq up-to-10x, Google Ironwood CCI 3.7x (chip/fleet metrics, not joules/token), 3090 benchmarks repo.
- Lead: whole-system joules/token protocol; same-model laptop 8 vs 4 bit.

## 2026-12-17
Trail on EMLUT 2612.04439: no new citers. Regional: openalex hits trivial (Al-Azhar student project). Exa news: Trainium3 SR (SRAM decode), Axelera Titania, MemryX MX3+, Google TPU 8tx/8i Max (source dates inconsistent). All vendor claims. Chimera FPGA 2611.21677 not used.
