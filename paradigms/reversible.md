# Reversible / adiabatic computing (reversible)
## 2026-11-26 (first pass)
- Scan (exa-agent low, answered partly in Chinese). Abstract opened: arXiv 2609.19999 (PFAL 16 nm, simulation). Vaire Ice River: EE Times opened via search snippet only (factor ~1.77 for capacitor array per Vaire; a secondary source says EE Times corrected the 1.41 shift-register description); not verified. Superconducting shift register (TASC 2026) not opened.
- Share: WSPC series (Morita reversible cellular automata volume).
- Organisations: Vaire, MIT/Stony Brook superconducting group, Todri-Sanial group.
- Tools: MQT SyReC, Adiabatic Analysis (revcomp.org), theseus.
- Founding stories to ledger: Landauer 1961; Bennett 1973 uncompute; adiabatic RC/T scaling; "below Landauer" superconducting claim.
- Leads: q-014 ramp-time sweep.

## 2027-01-02
Citation trail: no new citers. New: Yamae/Yoshikawa/Takeuchi arXiv 2612.32163 (abstract read; AQFP quasi-reversible 8-bit adder, 1-bit processor; 12% at 1 GHz is simulation). Thumann/Soloveichik arXiv 2610.24435 (abstract). Scan tools: Renesis (mitch-thornton), Bennett.jl, landauer py — listed, not opened. Lead: read Yamae full text for measured speed/energy; founding story "quasi-reversible saves hardware" for ledger.

## 2027-01-02 (shift 2, full text)
Read Yamae et al. arXiv 2612.32163 in full: chips measured at 100 kHz in liquid helium (4.2 K), margins 4.4 to 6.9 dB; the 8-bit adder's energy is JSIM simulation at 0 K plus a formula for erasure (alpha f + kT ln2 per bit, alpha assumed same at 4.2 K): 9.21e-20 J/cycle at 1 GHz (26% of irreversible), 4.41e-20 J (12%) with a hypothetical junction process (beta_c 890; 15 kA/cm2 Nb junctions from a radio-astronomy paper). Per junction about 1.8 kT (today) or 0.85 kT. Processor: 1722 junctions, register file and ALU tested; instruction memory emulated at room temperature. No mention of refrigeration. Founding story for ledger: "quasi-reversible saves hardware and energy" (simulation-only energy).
