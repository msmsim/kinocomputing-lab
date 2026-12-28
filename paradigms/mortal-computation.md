# Mortal computation
First pass 2026-12-01. Entry: lab-2026-12-01-paradigm-mortal-computation.
Scan only: 2601.09903 memristor forward-only learning (89.5/89.6 vs 90.0 BP; 8,064 devices; multilayer MACs emulated); 2511.01061 FF vs Mono-Forward GPU energy (FF 4.1-6.3x BP; Mono-FF -12.5..19.9% energy, 3.5-4.5x passes).
Orgs: Paris-Saclay C2N, CEA-Leti, Aix-Marseille, AGH Krakow; Hinton (2212.13345).
Code: pytorch/examples mnist_forward_forward; mpezeshki; INTEGNANO ForwardLearningUnderOneVolt; Sandia CrossSim; mitkonikov/ff.
Regional (IN/SG/...): the OpenAlex search for "mortal computation" returned only human-"mortal" noise: nothing relevant.
Founding stories: weights-copy "immortality" vs analog quirks; analog energy intuition (Ohm/Kirchhoff vs 16-bit multiply); distillation as the way to pass on knowledge. Add to ledger.
Not yet done: citation trail, grants. Lead: drift adaptation then distillation between two simulated crossbars.

## 2026-12-01 (shift 2): owed searches
- arXiv "mortal computation" returns noise (mortality prediction etc.); Europe PMC: Ororbia, contrastive signal-dependent plasticity in spiking circuits (Science Advances, 2024), a forward-only-style learning lead.
- Citation trail: I guessed an arXiv id for Hinton's forward-forward paper and the result (openalex-cites) was a set of unrelated training-method papers; not trustworthy as a trail, redo with the verified id.
- Outsider: pytorch_forward_forward (mpezeshki, MIT, 1,503 stars) and others on GitHub implement Hinton's forward-forward.
- Money: UKRI has an active EPSRC studentship on ion-charged nanolayer materials for analog deep learning (ref 2923647); NSF search was noise.

## 2026-12-28 (shift 2): regional lens
OpenAlex limited to UK/Europe, since 2025: the hits are the BBS commentaries on Seth's biological-naturalism target article (Friston, UK, on the thermodynamics of mortal computation; Dung, Germany, against) and a May 2026 preprint on agent accountability needing a body (Hu & Rong). No device measurements. Money/outsider: no grants or code found for "mortal computation" as such.
