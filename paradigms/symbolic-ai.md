# Symbolic AI (symbolic-ai)
## 2026-11-24 (first pass)
- Scan (exa-agent low): value is as verifier/search controller around neural models. Checked: ProofEvolve abstract (arXiv 2608.26334) only; the 57.8% / zero-false-positive figures come from the scan, not opened by me beyond abstract. seL4 OSDI'26 paper (77.6% vs 40.3% Sledgehammer) not opened: entry says "reported".
- Not verified, left out: DeepProofLog (AAAI-26), FormalGeo analogical retrieval figures.
- Orgs/tools: Lean/mathlib, LeanDojo, Z3, Apache Jena, Protege.
- Lead: neural vs symbolic-checker ablation on a small prover (needs a model; maybe runner-feasible with a small open prover).
- Founding stories for ledger: physical symbol system hypothesis (Newell & Simon 1976), Logic Theorist "shorter proof", MYCIN vs experts.
## 2026-12-05
- Scan (exa-agent low). Checked: VeriBench abstract (Stanford SDR): 884 tasks, typecheck ~all, theorem-gold equivalence <=0.156, AI-judge r=0.61. JP/KR/TW: SAPSE (Saigo, Coq lemma retrieval), Kim & Yun process-verified RL via Lean (abstracts only). Not verified: Merlin-Bench, LASSI-Verify. New open source: Lanes (Lean 4 web framework, from a share).
- Lead: how often a model's proved theorem is weaker than asked; check statements by hand on 20 tasks.
- Founding story for ledger: "a proof checker makes AI code safe" overstretched? typecheck != right theorem.
## 2026-12-18
Trail (openalex-cites ProofEvolve since 12-05): none. Regional (UK/EU OpenAlex): AWS-led neurosymbolic NL formalisation paper (Springer, July); nothing new. Scan (exa-agent low). Checked abstracts: VERST 2612.10679 (Nanjing group, NJUNLP; 75.2->86.5%), Lean prover 2612.08936 (36->62%, single runs). Not opened: Zenodo ATP energy data, CanonLeanBridge, SymStep. Leads: Zenodo raw energy/time data for ATP vs LLM proving (doi 10.5281/zenodo.24530338) could feed energy per checked theorem; one-person Lean prover repo (BertilBraun/LLM-Search-Lean-Proofs) for the checker-on/off test.

## 2026-12-18 (shift 2, owed searches)
- Money: UKRI studentships on neurosymbolic reasoners (gtr.ukri.org project refs 2925505, 2881185, both active); NSF search returned nothing on topic (an OPLSS 2027 summer-school travel award on "Types, Proofs, Verification, and Machine Learning").
- Outsider-usable code: GitHub has small Lean-4 RL prover repos (e.g. moinnuddinnn/logos, Apache-2.0, 1 star) — hobby scale, nothing measured.
- Semantic Scholar was busy; no further literature beyond OpenAlex/arXiv.
