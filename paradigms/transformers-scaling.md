# Transformers and the scaling hypothesis (transformers-scaling)
## 2026-11-24 (first pass)
- Scan (exa-agent low; returned in Chinese, translated). Abstracts opened: Depth Delusion (2601.20994: D_crit, R^2 0.922, 30 archs 17M-7B), OpenEuroLLM (2608.28308: interaction forms fit better), Watt Counts (5000+ expts, 50 LLMs, 10 GPUs). The "up to 70%" figure is from the scan (server scenario), marked as the paper's estimate; not confirmed in abstract text I read.
- Not verified, left out: 150-run TinyLlama token-count ANOVA (2601.06649), Marin/Delphi collection.
- Lead: refit published scaling-law data with an energy term (data in OpenEuroLLM/Watt Counts).
- Founding stories: Kaplan 2020 power laws; Chinchilla 2022 compute-optimal.
## 2026-12-05
- Scan (exa-agent low). Checked: Wattribution arXiv 2611.40821 abstract (34M per-layer values, 11 models, 4.8%/13.1%/16.9% MAPE, prefill ~2/3). JP/KR/TW openalex: only Takemoto moral-machine scaling (Japan), weak. Not verified: PhysicsLM4 Canon layers, ArchScale, NextTransformer, "batching cuts energy two orders of magnitude".
- Lead: refit scaling data with per-layer energy; Hatchery agent-memory cost vs model strength is a cost-scaling data point.
## 2026-12-18
Trail (cites of Depth Delusion since 12-05): none. Regional (UK/EU OpenAlex): Cagnetta/Ganguli/Wyart natural-language scaling theory; a roofline fine-tuning energy model; nothing since 12-05. Scan (exa-agent low). Checked abstract: speech-only scaling 2612.24604 (N*~C^0.70, D*~C^0.34, 0.25% extrapolation error). CLEER-Text 2612.15475 abstract: method only. Not verified: universal-law 2611.35517 (R^2>0.997), A30 DVFS study, Qwen4 H100 study. Outsider tools: TokenPowerBench, LLenergyMeasure, energy-bench (all need a GPU). Lead: CPU analogue of energy per answer; still needs honesty check.

## 2026-12-18 (shift 2, owed searches)
- Semantic Scholar: found the speech-only scaling study (arXiv 2612.24604, 0 citations) and Aghajanyan et al. mixed-modal scaling laws (2023, 183 citations) as the nearest earlier work.
- Money: OpenAIRE search for scaling laws returned nothing. Code: no new open scaling-law code checked.
