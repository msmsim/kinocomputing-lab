# Connectionism and deep learning (connectionism)
## 2026-11-24 (first pass)
- Scan (exa-agent low). Abstracts opened: Kareus (28.3% energy / 27.5% time claims confirmed in abstract), Puro-2B (<$6.9K, approaches Qwen2.5-1.5B). BUTTER-E DOI resolves (OSTI, national lab); figures not opened by me, entry says only "tens of thousands of runs" (scan: 41,129).
- Not verified, left out: TerraScope Zenodo int8 EfficientNet vs ResNet-50 (19x energy), TPU v5p vs 2xH100 Gemma fine-tune cost.
- Tools: PyTorch, ML.ENERGY, Kareus.
- Lead: CPU energy per correct answer vs size/quantisation (runner-feasible).
- Founding stories: backprop 1986 credit, AlexNet 2012 as breakthrough, "AI training energy doubling every 4-6 months".

## 2026-11-25
Entry rejected 24 Nov for "A100" (undefined jargon); republished as lab-2026-11-25-paradigm-connectionism with "data-centre GPUs". Tracker republished.

## 2026-12-07
Scan (exa-agent low) + abstract check: Wattribution (arXiv 2611.40821) confirmed in abstract: 20 ms NVML buffer, ~34M per-layer values, 11 models, prefill ~2/3 of energy on long prompts, 4.8%/13.1%/16.9% MAPE. Entry updated. Tools: Zeus, CodeCarbon, ML.ENERGY, MLPerf Training. Not searched in depth: regional lens (rest of world) — spent on the other two. Lead: Zeus on CPU for energy per correct answer.
## 2026-12-18
Trail (Wattribution cites since 12-07): none. Regional (UK/EU OpenAlex): del Rey et al. training-energy estimation from architecture (Spanish/Dutch, CSI, May); nothing new. Scan (exa-agent low). Checked abstract only: Gannet FPGA GCN training 2612.12701. Not verified: EcoCode per-process energy tool, matmul-free LM on Loihi 2 (Abreu et al., 2503.18002, older). Lead: Zeus/EcoCode on CPU for energy per correct answer.

## 2026-12-18 (shift 2, owed searches)
- Money and code: UKRI/NSF/OpenAIRE/GitHub checked for neurosymbolic work only; nothing for connectionism proper. Zenodo "theorem proving energy" gave no energy dataset (lead from shift 1, DOI 10.5281/zenodo.24530338, not re-checked).
