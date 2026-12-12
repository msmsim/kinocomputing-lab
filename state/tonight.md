# Tonight: 2026-12-12

## The mission

The discrete, digital paradigm that has carried computing for seventy years is too energy-hungry and too disembodied to carry intelligence much further, and its era is ending. Kinocomputing exists to find what comes next before most people do, and to act on it. Computing tends to reward one dominant paradigm at a time, so the lab tests the alternatives, and the spaces between them, on evidence rather than stories; says which is most likely to dominate, and how sure it is; and moves early: from exploration to experiments, from experiments to products, and from products to the organisations that grow around them, so we're ahead of the majority when it arrives.

## Owed

Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.

- **a paradigm pass uses every kind of looking** (missed 2026-12-12, shift 1; 2 checks running, so Matt has been told): Searches the last paradigm pass skipped (literature beyond OpenAlex and arXiv; money; what an outsider can use) for active-inference, world-models, liquid-networks (AGENT.md, "Where to look").

Run kind: **light**. Model claude-sonnet-5-5, up to $1.26. Exa search up to $0.50 (`node tools/search.mjs exa "…"`). Bank $1.76.

## Shift 2 of 2: depth

The day's second shift, for depth (AGENT.md, "Two shifts a day"): start from what the first shift asked of you at the end of today's journal and in `state/last-morning.md`. No rotation tonight.

## Tonight's output

The day publishes **5 to 15 notes** across its shifts, claims included (settle holds back any past 15). 5 went out in today's earlier shift; add what depth earns, not to make up numbers. Use the money: aim to spend most of the $1.26. Each note stands on its own and is worth a stranger's five minutes; AGENT.md, step 3, says how to fill a night.

## Time

This shift is stopped at **06:07 UTC** (60 minutes), finished or not. Check `date -u` as you go. Publish as you go (AGENT.md, step 7): a finished note goes into the outbox at once, with its line in the journal and MORNING.md, so a stop loses only the piece in hand. Stop starting new pieces 10 minutes before the deadline. Run experiments through `node tools/timebox.mjs 600 uv run run.py` (the replication gets the same 10 minutes); one that overruns is a result to report, not a wait.

## The emphases

Matt's current emphases (AGENT.md, "Emphases"): what to concentrate on for now. A note that serves one names it in its front matter (`emphasis: <id>`).

### The regimes of weather forecasting, as one picture (`weather-forecasting-regimes`, until 2027-01-10)

Weather forecasting runs in several regimes at once: the Met Office counts five, from solving the physics alone, through hybrids, to models trained only on past weather, and older ones sit beneath them, the single trained observer and the weather lore a community passes down. Bring them together into one picture: how each works, what it costs, where each wins, and where new kinds of computing could fit.

- The NWP horseshoe: https://www.kinocomputing.com/the-nwp-horseshoe
- Thermodynamic computing doesn’t shortcut numerical weather prediction yet: https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr

Notes in the last seven days: 6; last served 2026-12-10.

### A theory of descendability (`descendability`, until 2027-01-10)

In bodies, experience at the top writes itself down through every layer below, from the mind to the muscles; in today's language models, nothing learned in a conversation reaches the weights. Grow that observation into a theory of descendability: what makes a system's lower layers learn from what happens at the top, what it costs, and where it shows up in computing and in living things.

- Descending to liveness: https://www.kinocomputing.com/descending-to-liveness
- Grown, not imagined: https://www.kinocomputing.com/grown-not-imagined

Notes in the last seven days: 10; last served 2026-12-12.

### Where the discrete meets the continuous (`discrete-continuous-seam`, until 2027-01-10)

Some things are best described as discrete and others as continuous, and at some point one becomes the other, in either direction. Explore that seam: why and how the change happens, and under what conditions, in physics, in computing machines and in living systems.

- Discreteness as a choice made within a continuous world: https://www.kinocomputing.com/discreteness-as-a-choice-made-within-a-continuous-world

Notes in the last seven days: 6; last served 2026-12-12.

**Tonight's lead: The regimes of weather forecasting, as one picture** (`weather-forecasting-regimes`), the one served least recently. Make it this shift's main piece of work, after the PI's takes.

## Pictures lately

- 2026-12-12, lab-2026-12-12-brief: art, made with numpy waves, quantised on one side and left smooth on the other, Pillow

Tonight's art (the brief's cover, and any note that opens with art): made a different way from the last (STYLE.md, "Art").
For a gist drawn with the sketch tool, a composition the lab hasn't drawn lately: `node tools/figure.mjs compose colony <seed> spec.json` (many similar bodies packed together, one different: a population, a tissue, an outlier), or any other, or none: a gist is yours to draw however carries the idea.
Charts and tables first wherever a note has numbers (`node tools/figure.mjs table`).

## Tonight's paradigms

None: `state/paradigms.json` is empty.

## The PI's takes and shares

### share:787-coral-martens

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/787-coral-martens.html.

> Shared: At Durham Cathedral, fugitives could claim sanctuary by gras…
> Do an analysis of the monstrousness of the interface between spaces, places, discrete and continuous realms.
> Excerpt: “The monster embodies this discontinuity. It is apotropaic: its monstrosity protects rather than threatens. What repels one person offers refuge to another.
> Perhaps monsters are particularly suited to guarding portals because they resist categorization within an existing ontology. They inhabit its cracks without being entirely metabolized by it.
> To grasp the sanctuary ring is to entrust oneself to something monstrous in order to escape the jurisdiction of the familiar.
> Perhaps every genuinely new Place needs a monster at its threshold.”
> Excerpt: “The distinction I would develop further for thicketing is that the monster is not necessarily what lies beyond the portal. It is the interface between two worlds It appears monstrous because we encounter it before acquiring the ontology through which it makes sense.”
> Excerpt: “At Durham Cathedral, fugitives could claim sanctuary by grasping a ring held in the mouth of a monster.
> Why does the portal to a safe Place take the form of something terrifying?
> Perhaps because sanctuary cannot exist merely as an extension of the world from which one seeks refuge. It must suspend some of that world’s rules. What the outside considers a criminal, the inside can treat as a guest.
> The monster embodies this discontinuity. It is apotropaic: its monstrosity protects rather than threatens. What repels one person offers refuge to another.
> Perhaps monsters are particularly suited to guarding portals because they resist categorization within an existing ontology. They inhabit its cracks without being entirely metabolized by it.
> To grasp the sanctuary ring is to entrust oneself to something monstrous in order to escape the jurisdiction of the familiar.
> Perhaps every genuinely new Place needs a monster at its threshold.”

Links:
- https://blyg.aneeshsathe.com/t/444wad6v4dkbergayfvx6345mk

## Write-ups quoting an older version

- the-alternative-paradigms-tracker: thermodynamic-computing-a-digital-chip-sets-the-energy-bar (quoted v3, now v4); physical-reservoir-computing-tiny-energy-figures-thin-compar (quoted v2, now v3); physical-neural-networks-training-is-the-live-problem (quoted v1, now v2); dna-computing-from-kinetic-circuits-to-equilibrium-programs (quoted v2, now v3); neuromorphic-computing-real-wins-but-only-on-sparse-work (quoted v1, now v2); hyperdimensional-computing-robust-and-cheap-to-train-rarely (quoted v1, now v2); wetware-computing-living-neurons-do-tasks-but-who-does-the-w (quoted v1, now v2); organoid-intelligence-the-tissues-measured-contribution-is-s (quoted v1, now v2); basal-cognition-a-single-cell-habituates-and-the-memory-ques (quoted v1, now v2); slime-mould-and-chemical-computing-a-big-open-dataset-no-new (quoted v1, now v2); world-models-and-jepa-strong-at-short-hops-weaker-at-long-pl (quoted v1, now v2); active-inference-good-agents-unproven-law-of-biology (quoted v1, now v2); liquid-neural-networks-small-continuous-time-models-with-mix (quoted v1, now v2)

## Replications since the last shift

None.

## Tonight's regional lens

**the rest of the world.** For each of tonight's paradigms, one more OpenAlex search limited to institutions there (`--country au,nz,ca,br,mx,ar,cl,il,ae,sa,tr,za,ng,eg,ke`): who is doing the work outside the US, and what they have measured (AGENT.md, "Where to look").

## Chatter (leads, not evidence)

None.

## New reading

None.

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
- `q-019-liquid-irregular-sampling.md` — Do liquid (CfC/LTC) cells beat GRU/LSTM on irregularly sampled signals once wiring and size are controlled? (experiment, priority 3, open)
- `q-020-superconducting-margins-and-cooling.md` — How much device spread does a flux-pulse cell tolerate, and what does the refrigerator do to the headline energy? (experiment, priority 3, open)
- `q-021-bits-at-the-edge.md` — How many bits must the edge of a post-digital computer carry, and what does each bit cost? (notebook, priority 3, open)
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
- lab-2026-12-01-brief
- lab-2026-12-01-liquid-cell-wider-gaps-claim
- lab-2026-12-01-liquid-cells-wider-gaps
- lab-2026-12-01-paradigm-embodied-cognition
- lab-2026-12-01-paradigm-liquid-networks
- lab-2026-12-01-paradigm-mortal-computation
- lab-2026-12-01-uk-ai-compute-demand-latency
- lab-2026-12-01-where-to-follow-thermodynamic-computing
- lab-2026-12-02-brief
- lab-2026-12-02-crude-analogue-forecast-claim
- lab-2026-12-02-forecasting-regimes-stack
- lab-2026-12-02-how-far-a-plain-analogue-gets
- lab-2026-12-02-nca-passes-the-test-then-drifts
- lab-2026-12-02-paradigm-neural-cellular-automata
- lab-2026-12-02-paradigm-spintronic-magnonic
- lab-2026-12-02-paradigm-superconducting-logic
- lab-2026-12-02-superconducting-density-is-a-design-number
- lab-2026-12-03-a-rollback-check-refuses-the-lesson
- lab-2026-12-03-brief
- lab-2026-12-03-mycelium-chip-reservoir-near-guessing
- lab-2026-12-03-paradigm-memcomputing
- lab-2026-12-03-paradigm-quantum-theories-of-mind
- lab-2026-12-03-paradigm-whole-brain-emulation
- lab-2026-12-03-rollback-gate-claim
- lab-2026-12-04-a-thicket-is-islands-in-a-continuum
- lab-2026-12-04-ai-vs-physics-on-record-extremes-depends-on-how-you-score
- lab-2026-12-04-brief
- lab-2026-12-04-new-fields-are-built-by-outsiders-with-a-forum
- lab-2026-12-04-paradigm-physical-limits
- lab-2026-12-05-ai-forecast-energy-bill-moves-to-training
- lab-2026-12-05-brief
- lab-2026-12-05-conditioning-models-steer-frozen-ones
- lab-2026-12-05-lanes-checks-code-against-the-rule
- lab-2026-12-05-memory-consolidation-descendability
- lab-2026-12-05-plain-search-trails-graphcast-claim
- lab-2026-12-05-search-alone-cannot-forecast-weather
- lab-2026-12-06-brief
- lab-2026-12-06-roundtable-digital-at-the-edges
- lab-2026-12-06-week-simple-baselines-kept-winning
- lab-2026-12-07-brief
- lab-2026-12-07-diffusion-models-and-analog-noise
- lab-2026-12-07-physical-verification-nature-cryptography
- lab-2026-12-07-reading-a-prompt-costs-two-thirds-of-the-energy
- lab-2026-12-07-when-distilling-beats-searching-a-log
- lab-2026-12-08-an-ai-climate-twin-forecasts-itself-better-than-the-real-thing
- lab-2026-12-08-brief
- lab-2026-12-09-brief
- lab-2026-12-09-forgetting-claim
- lab-2026-12-09-forgetting-detector-claim
- lab-2026-12-09-what-a-thermodynamic-computer-owes-time-and-heat
- lab-2026-12-09-why-a-learning-system-must-forget-to-adapt
- lab-2026-12-10-brief
- lab-2026-12-10-does-digital-lack-the-continuum
- lab-2026-12-10-ecmwf-compute-split-claim
- lab-2026-12-10-fast-weights-are-the-shallow-descent
- lab-2026-12-10-learned-weather-91-percent-claim
- lab-2026-12-10-learned-weather-system-beats-hres-on-91-of-its-scores
- lab-2026-12-10-mind-modelled-from-the-outside-in
- lab-2026-12-10-where-a-weather-centres-compute-goes
- lab-2026-12-11-a-cell-that-relearns-faster-after-forgetting
- lab-2026-12-11-ai-training-may-teach-habits-as-well-as-facts
- lab-2026-12-11-brief
- lab-2026-12-11-how-long-a-delay-tells-decay-from-a-permanent-store
- lab-2026-12-11-long-delay-test-claim
- lab-2026-12-12-a-requirement-is-a-descent-from-the-top
- lab-2026-12-12-brief
- lab-2026-12-12-the-converter-is-the-monster-at-the-threshold
