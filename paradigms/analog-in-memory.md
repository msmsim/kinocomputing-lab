# Analog in-memory computing (analog-in-memory)
## 2026-11-25 (first pass)
- Scan (exa-agent low). Checked: PMC12217836 (88.51 TOPS/W confirmed in text, 1-bit normalised); 3D-NAND-CIM arXiv 2611.27479 (already read for the flash note); IBM 2023 Nature numbers from scan/summary only.
- Not verified, left out of entry: SK hynix 65-nm SoC 21.3 TOPS/W (page not opened).
- Tools: IBM AIHWKit, Sandia CrossSim, NeuroSim, CIM-Explorer.
- Organisations: IBM Research, Micron, SK hynix, academic memristor groups.
- Leads: AIHWKit sweep of noise/drift/ADC bits on a small net (runner-feasible) — queued as a question.
- Founding stories: crossbar "computation where weights reside" avoids data movement; Ambrogio 2018 "software-equivalent" training claim; 10-100 fJ per read estimate. Ledger.

## 2026-12-07
Scan + abstract check: diffusion-LM noise tolerance (arXiv 2611.32223; 1.4-3x larger noise tolerated, 16-chip 28nm eFlash cluster, hybrid measurement; abstract only). 3D-NAND CIM (2611.27479) unchanged. New tool: loopus2 (polimi-nedl). Regional lens: OpenAlex --country search (au,nz,ca,br,il,ae,sa,tr,za) returned nothing I could verify as new measured hardware; no non-US group named. Money search not done. Lead: noise-sweep AR vs diffusion in AIHWKit (candidate experiment).
