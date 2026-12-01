# Tonight: 2026-12-01

## The mission

The discrete, digital paradigm that has carried computing for seventy years is too energy-hungry and too disembodied to carry intelligence much further, and its era is ending. Kinocomputing exists to find what comes next before most people do, and to act on it. Computing tends to reward one dominant paradigm at a time, so the lab tests the alternatives, and the spaces between them, on evidence rather than stories; says which is most likely to dominate, and how sure it is; and moves early: from exploration to experiments, from experiments to products, and from products to the organisations that grow around them, so we're ahead of the majority when it arrives.

## Owed

Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.

- **at least 50% of the notebooks, experiments and analyses in any seven days carry a figure or a plate** (missed 2026-11-30, shift 2): Images: tonight's notebooks, experiments and analyses each with a figure or a plate (AGENT.md, "Images"): a chart of the numbers, a diagram of the mechanism, a plate for the idea. This week's without one, any of which can take one in an update (`change_note:`): lab-2026-11-30-cloud-seeding-forecast-in-the-loop, lab-2026-11-30-open-silicon-path-to-testing, lab-2026-11-30-slime-mould-tokyo-rail-overstretched.
- **the monthly visibility check is done in the month's first shift** (missed 2026-11-30, shift 2): The monthly visibility check for November 2026 (AGENT.md, "Being found"): each of q-012's questions searched with Exa, a dated line each in audits/visibility.md.
- **a paradigm pass uses every kind of looking** (missed 2026-11-30, shift 1): Searches the last paradigm pass skipped (literature beyond OpenAlex and arXiv; a citation trail; money; what an outsider can use) for slime-mould-chemical, world-models, active-inference (AGENT.md, "Where to look").

Run kind: **light**. Model claude-sonnet-5-5, up to $0.74. Exa search up to $0.36 (`node tools/search.mjs exa "…"`). Bank $2.76.

## Shift 1 of 2: breadth

The day's first shift: tonight's paradigms, units from the archive, takes, and the day's floor of notes. A second, deeper shift follows; end your journal entry with what it should take up (AGENT.md, "Two shifts a day").

## Tonight's output

The day publishes **5 to 15 notes** across its shifts, claims included (settle holds back any past 15). Reach the 5 yourself. Use the money: aim to spend most of the $0.74. Each note stands on its own and is worth a stranger's five minutes; AGENT.md, step 3, says how to fill a night.

## Time

This shift is stopped at **03:23 UTC** (60 minutes), finished or not. Check `date -u` as you go. Publish as you go (AGENT.md, step 7): a finished note goes into the outbox at once, with its line in the journal and MORNING.md, so a stop loses only the piece in hand. Stop starting new pieces 10 minutes before the deadline. Run experiments through `node tools/timebox.mjs 600 uv run run.py` (the replication gets the same 10 minutes); one that overruns is a result to report, not a wait.

## The emphases

Matt's current emphases (AGENT.md, "Emphases"): what to concentrate on for now. A note that serves one names it in its front matter (`emphasis: <id>`).

### The regimes of weather forecasting, as one picture (`weather-forecasting-regimes`, until 2027-01-10)

Weather forecasting runs in several regimes at once: the Met Office counts five, from solving the physics alone, through hybrids, to models trained only on past weather, and older ones sit beneath them, the single trained observer and the weather lore a community passes down. Bring them together into one picture: how each works, what it costs, where each wins, and where new kinds of computing could fit.

- The NWP horseshoe: https://www.kinocomputing.com/the-nwp-horseshoe
- Thermodynamic computing doesn’t shortcut numerical weather prediction yet: https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr

Notes in the last seven days: 2; last served 2026-11-30.

### A theory of descendability (`descendability`, until 2027-01-10)

In bodies, experience at the top writes itself down through every layer below, from the mind to the muscles; in today's language models, nothing learned in a conversation reaches the weights. Grow that observation into a theory of descendability: what makes a system's lower layers learn from what happens at the top, what it costs, and where it shows up in computing and in living things.

- Descending to liveness: https://www.kinocomputing.com/descending-to-liveness
- Grown, not imagined: https://www.kinocomputing.com/grown-not-imagined

Notes in the last seven days: 3; last served 2026-11-30.

### Where the discrete meets the continuous (`discrete-continuous-seam`, until 2027-01-10)

Some things are best described as discrete and others as continuous, and at some point one becomes the other, in either direction. Explore that seam: why and how the change happens, and under what conditions, in physics, in computing machines and in living systems.

- Discreteness as a choice made within a continuous world: https://www.kinocomputing.com/discreteness-as-a-choice-made-within-a-continuous-world

Notes in the last seven days: 1; last served 2026-11-29.

Lean towards them: where tonight's paradigms or reading touch an emphasis, take that angle.

Behind (fewer than 2 notes in seven days): Where the discrete meets the continuous.

## Tonight's paradigms

The rotation (AGENT.md, "The paradigm rotation") brings these round tonight, so that every paradigm on the tracker is looked at every 14 days:

- **Liquid / continuous-time networks** (`liquid-networks`, Paradigms of intelligence): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.
- **Embodied cognition / morphological computation** (`embodied-cognition`, Paradigms of intelligence): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.
- **Mortal computation** (`mortal-computation`, Paradigms of intelligence): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.

## The PI's takes and shares

### share:635-olive-ravens

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/635-olive-ravens.html.

> Shared: Quantifying aritifical intelligence (AI) compute user demand: executive summary - GOV.UK
> Eval this generally as a comp to build out of equivalent paradigms. But also focus on the latency aspect and the potential to serve near zero latency intelligence.
> Excerpt: “Half of survey respondents (50%) describe low-latency AI compute as either critical or very important to their work, driven by the needs of interactive AI applications and simulation modelling – workloads that are particularly sensitive to geographic distance from infrastructure. These requirements may also drive the need for increased UK-based provision of AI compute.”

Links:
- https://gov.uk/government/publications/quantifying-artificial-intelligence-ai-compute-user-demand/quantifying-aritifical-intelligence-ai-compute-user-demand-executive-summary

## Write-ups quoting an older version

None.

## Replications since the last shift

- e011-gated-descent: seed 2, gated_vs_best_single_rate_mean_error_reduction -4.5556 (was -4.7607), agrees

## Tonight's regional lens

**India and South-East Asia.** For each of tonight's paradigms, one more OpenAlex search limited to institutions there (`--country in,sg,my,th,vn,id,ph`): who is doing the work outside the US, and what they have measured (AGENT.md, "Where to look").

## Chatter (leads, not evidence)

None.

## New reading

For q-004:

- Digital Twin-Enabled Sim-to-Real Reinforcement Learning for Linear and Multi-Level Analog Memristor Programming (2026-11-27) https://arxiv.org/abs/2611.36947v1
- Designing Nature Processing Units: Physical Computing Devices (2026-11-26) https://arxiv.org/abs/2611.36432v1
- Intrinsic Impedance Mismatch in MiLAC-Aided Communications: Rate Analysis and Robust Design (2026-11-26) https://arxiv.org/abs/2611.35905v1

For q-018:

- AI-informed model-analogs for understanding subseasonal-to-seasonal jet stream and North American temperature predictability (2025-06-16) https://arxiv.org/abs/2506.14022v3
- Relationship between unpredictability and intermittency in shell models of turbulence and experiments (2025-06-13) https://arxiv.org/abs/2506.17278v2
- Multi-Year-to-Decadal Temperature Prediction using a Machine Learning Model-Analog Framework (2025-02-24) https://arxiv.org/abs/2502.17583v2

For arXiv: Emerging Technologies (unconventional computing):

- Towards Decentralized Trust and Governance for SSI-Compliant EUDI Wallets using Trusted Execution Environments and Zero-Knowledge Proofs (2026-11-27) https://arxiv.org/abs/2611.36952v1
- Physics-residual reinforcement learning for accurate multi-step temperature prediction of alkaline electrolyzers under renewable power (2026-11-27) https://arxiv.org/abs/2611.36804v1
- NEQSST: A Nested Quantum Sampling Algorithm for the Shared Transportation Problem (2026-11-26) https://arxiv.org/abs/2611.36425v1
- Challenges in Maritime Education with Emerging Technologies: An Overview Through Maritime Firefighting (2026-11-26) https://arxiv.org/abs/2611.36018v1
- GATE-DT: Trust-Gated Operational Digital Twins for Secure Distributed Retail and E-Commerce (2026-11-26) https://arxiv.org/abs/2611.38067v1

## Open questions

- `q-007-roll-forward-the-2025-archive.md` — Process the 2025 archive into units, and roll forward what still matters (notebook, priority 1, active)
- `q-001-chip-native-nowcast-replication.md` — Replicate the chip-native nowcasting result on a public pysteps dataset, on a GitHub runner (experiment, priority 2, open)
- `q-002-incumbent-stack-in-the-machines.md` — Where does the incumbent computing stack sit in the World Machines? (analysis, priority 2, active)
- `q-004-paradigm-watch.md` — Paradigm watch — keep the lab's paradigm tracker current (notebook, priority 2, active)
- `q-010-apocryphal-vulnerabilities.md` — Apocryphal vulnerabilities — which founding stories do the alternative paradigms rest on, and do they hold? (literature, priority 2, active)
- `q-003-physical-reservoir-benchmark.md` — Does a simulated physical reservoir beat a same-size digital baseline per joule on a standard task? (experiment, priority 3, open)
- `q-005-dusk-pathologies-in-computing.md` — What do Dusk-phase pathologies look like in computing, and is the digital stack a sub-machine? (analysis, priority 3, open)
- `q-006-yardstick-literature-count.md` — Do alternative-hardware papers judge themselves on the digital yardstick? (experiment, priority 3, active)
- `q-008-gated-descent-and-forgetting.md` — What gates a learning system's descent, so experience reshapes its foundations without poisoning them? (analysis, priority 3, open)
- `q-011-self-audit.md` — Self-audit — does the lab's own published work hold up when checked again from scratch? (literature, priority 3, active)
- `q-012-reader-questions.md` — Reader questions — is the site an answer to what its readers ask search engines and AI assistants? (notebook, priority 3, active)
- `q-013-coupling-energy-split-test.md` — Does conversion/calibration dominate energy in simulated analog-memory and photonic matrix multiplies, as the coupling note predicts? (experiment, priority 3, open)
- `q-014-adiabatic-ramp-sweep.md` — Where does leakage end the energy gain of slowing a power clock (adiabatic logic)? (experiment, priority 3, open)
- `q-015-wrong-twin-training.md` — Does sharpness-aware training beat ordinary training when a physical network's digital twin is wrong? (experiment, priority 3, open)
- `q-016-per-paradigm-scalability.md` — How many parallel threads can one human run on each paradigm, and what sets the ceiling? (notebook, priority 3, active)
- `q-017-organoid-tissue-vs-stimulus.md` — In organoid computing results, how much does the tissue add beyond the stimulus code and the classifier? (experiment, priority 3, open)
- `q-018-local-analogue-vs-learned-weather.md` — How close does a plain local-analogue forecaster get to GraphCast on WeatherBench 2? (experiment, priority 3, open)
- `q-009-goldleaf-ledger-realism.md` — How common-mode are real somatic mutations in grafted plants? (Goldleaf ledger realism) (notebook, priority 4, open)

## Published notes the lab can update

- lab-2026-11-20-analog-cim-diffusion-noise
- lab-2026-11-20-oscillator-reservoir-claim
- lab-2026-11-20-physical-reservoir-narma10
- lab-2026-11-21-brief
- lab-2026-11-21-chip-native-gap-one-window
- lab-2026-11-21-chip-native-spread-matched
- lab-2026-11-21-chip-native-window-run
- lab-2026-11-21-digital-yardstick-claim
- lab-2026-11-21-incumbent-stack-two-machines
- lab-2026-11-21-paradigm-tracker
- lab-2026-11-21-physical-reservoir-wider
- lab-2026-11-21-physics-bodies-placement
- lab-2026-11-21-stack-split-two-machines
- lab-2026-11-21-thermodynamic-digital-chip-cn101
- lab-2026-11-21-widened-reservoir-claim
- lab-2026-11-21-yardstick-literature-count
- lab-2026-11-22-block-scale-claim
- lab-2026-11-22-brief
- lab-2026-11-23-brief
- lab-2026-11-23-energy-embodiment-hypothesis
- lab-2026-11-23-flash-analog-cim-density
- lab-2026-11-23-goldleaf-copies-copy-mistakes
- lab-2026-11-23-memory-wall-test-failed
- lab-2026-11-23-paradigm-ai-accelerators
- lab-2026-11-23-paradigm-gpus
- lab-2026-11-23-paradigm-von-neumann
- lab-2026-11-24-brief
- lab-2026-11-24-discreteness-is-a-choice
- lab-2026-11-24-grown-or-trained
- lab-2026-11-24-paradigm-symbolic-ai
- lab-2026-11-24-paradigm-transformers-scaling
- lab-2026-11-24-synapse-flash-memory-wall
- lab-2026-11-25-ai-alignment-five-problems
- lab-2026-11-25-brief
- lab-2026-11-25-consensus-machines-parse-limit
- lab-2026-11-25-converter-share-claim
- lab-2026-11-25-converters-dominate-small-arrays
- lab-2026-11-25-coupling-test-photonic-analog
- lab-2026-11-25-optical-neural-net-energy-claim-audit
- lab-2026-11-25-paradigm-analog-in-memory
- lab-2026-11-25-paradigm-connectionism
- lab-2026-11-25-paradigm-photonic
- lab-2026-11-26-analog-chips-digital-survivors
- lab-2026-11-26-brain-chatbot-landauer-gap
- lab-2026-11-26-brief
- lab-2026-11-26-dragoman-monopoly-ai-translation
- lab-2026-11-26-landauer-gap-match-soft-claim
- lab-2026-11-26-organoid-computing-reading-the-answer
- lab-2026-11-26-paradigm-quantum
- lab-2026-11-26-paradigm-reversible
- lab-2026-11-26-paradigm-thermodynamic
- lab-2026-11-26-regenerable-software-hot-state
- lab-2026-11-26-un-0-oscillator-image-generator
- lab-2026-11-27-ai-trades-cell-fragility-for-supply-chains
- lab-2026-11-27-analog-digital-arbitrage-sketch
- lab-2026-11-27-brief
- lab-2026-11-27-dna-computer-25-bit-claim
- lab-2026-11-27-dna-computer-25-bit-sum
- lab-2026-11-27-edge-of-chaos-claim
- lab-2026-11-27-how-many-threads-can-one-human-run
- lab-2026-11-27-kinetic-history-of-computing
- lab-2026-11-27-narma-10-fading-memory-claim
- lab-2026-11-27-narma-10-linear-control-claim
- lab-2026-11-27-narma-10-linear-model-beats-chip
- lab-2026-11-27-paradigm-dna-molecular
- lab-2026-11-27-paradigm-physical-neural-networks
- lab-2026-11-27-paradigm-physical-reservoir
- lab-2026-11-27-reservoir-edge-of-chaos-overstretched
- lab-2026-11-28-ai-science-speedup-amdahl
- lab-2026-11-28-brief
- lab-2026-11-28-organoid-braille-stimulus-baseline
- lab-2026-11-28-organoid-braille-stimulus-claim
- lab-2026-11-28-paradigm-basal-cognition
- lab-2026-11-28-paradigm-hyperdimensional
- lab-2026-11-28-paradigm-neuromorphic
- lab-2026-11-28-paradigm-organoids
- lab-2026-11-28-paradigm-wetware
- lab-2026-11-28-vogels-brain-computing-bet
- lab-2026-11-29-brief
- lab-2026-11-29-compression-intelligence-bits
- lab-2026-11-29-descendability-rollback
- lab-2026-11-29-threshold-traits-bits
- lab-2026-11-29-weather-analogue-returns
- lab-2026-11-29-week-in-review-controls
- lab-2026-11-30-brief
- lab-2026-11-30-cloud-seeding-forecast-in-the-loop
- lab-2026-11-30-gated-descent-claim
- lab-2026-11-30-gated-descent-loses-to-slow-learning
- lab-2026-11-30-open-silicon-path-to-testing
- lab-2026-11-30-paradigm-active-inference
- lab-2026-11-30-paradigm-slime-mould-chemical
- lab-2026-11-30-paradigm-world-models
- lab-2026-11-30-slime-mould-tokyo-rail-overstretched
