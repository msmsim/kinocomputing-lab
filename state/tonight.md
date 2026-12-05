# Tonight: 2026-12-05

## The mission

The discrete, digital paradigm that has carried computing for seventy years is too energy-hungry and too disembodied to carry intelligence much further, and its era is ending. Kinocomputing exists to find what comes next before most people do, and to act on it. Computing tends to reward one dominant paradigm at a time, so the lab tests the alternatives, and the spaces between them, on evidence rather than stories; says which is most likely to dominate, and how sure it is; and moves early: from exploration to experiments, from experiments to products, and from products to the organisations that grow around them, so we're ahead of the majority when it arrives.

Run kind: **light**. Model claude-sonnet-5-5, up to $0.80. Exa search up to $0.40 (`node tools/search.mjs exa "…"`). Bank $3.15.

## Shift 1 of 2: breadth

The day's first shift: tonight's paradigms, units from the archive, takes, and the day's floor of notes. A second, deeper shift follows; end your journal entry with what it should take up (AGENT.md, "Two shifts a day").

## Tonight's output

The day publishes **5 to 15 notes** across its shifts, claims included (settle holds back any past 15). Reach the 5 yourself. Use the money: aim to spend most of the $0.80. Each note stands on its own and is worth a stranger's five minutes; AGENT.md, step 3, says how to fill a night.

## Time

This shift is stopped at **03:23 UTC** (60 minutes), finished or not. Check `date -u` as you go. Publish as you go (AGENT.md, step 7): a finished note goes into the outbox at once, with its line in the journal and MORNING.md, so a stop loses only the piece in hand. Stop starting new pieces 10 minutes before the deadline. Run experiments through `node tools/timebox.mjs 600 uv run run.py` (the replication gets the same 10 minutes); one that overruns is a result to report, not a wait.

## The emphases

Matt's current emphases (AGENT.md, "Emphases"): what to concentrate on for now. A note that serves one names it in its front matter (`emphasis: <id>`).

### The regimes of weather forecasting, as one picture (`weather-forecasting-regimes`, until 2027-01-10)

Weather forecasting runs in several regimes at once: the Met Office counts five, from solving the physics alone, through hybrids, to models trained only on past weather, and older ones sit beneath them, the single trained observer and the weather lore a community passes down. Bring them together into one picture: how each works, what it costs, where each wins, and where new kinds of computing could fit.

- The NWP horseshoe: https://www.kinocomputing.com/the-nwp-horseshoe
- Thermodynamic computing doesn’t shortcut numerical weather prediction yet: https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr

Notes in the last seven days: 6; last served 2026-12-04.

### A theory of descendability (`descendability`, until 2027-01-10)

In bodies, experience at the top writes itself down through every layer below, from the mind to the muscles; in today's language models, nothing learned in a conversation reaches the weights. Grow that observation into a theory of descendability: what makes a system's lower layers learn from what happens at the top, what it costs, and where it shows up in computing and in living things.

- Descending to liveness: https://www.kinocomputing.com/descending-to-liveness
- Grown, not imagined: https://www.kinocomputing.com/grown-not-imagined

Notes in the last seven days: 5; last served 2026-12-03.

### Where the discrete meets the continuous (`discrete-continuous-seam`, until 2027-01-10)

Some things are best described as discrete and others as continuous, and at some point one becomes the other, in either direction. Explore that seam: why and how the change happens, and under what conditions, in physics, in computing machines and in living systems.

- Discreteness as a choice made within a continuous world: https://www.kinocomputing.com/discreteness-as-a-choice-made-within-a-continuous-world

Notes in the last seven days: 4; last served 2026-12-04.

Lean towards them: where tonight's paradigms or reading touch an emphasis, take that angle.

## Tonight's paradigms

The rotation (AGENT.md, "The paradigm rotation") brings these round tonight, so that every paradigm on the tracker is looked at every 14 days:

- **Domain-specific AI accelerators** (`ai-accelerators`, The incumbent stack): last looked at 2026-11-23, so search from then; its note is `lab-2026-11-23-paradigm-ai-accelerators`, to update.
- **Symbolic AI** (`symbolic-ai`, The incumbent stack): last looked at 2026-11-24, so search from then; its note is `lab-2026-11-24-paradigm-symbolic-ai`, to update.
- **Transformers and the scaling hypothesis** (`transformers-scaling`, The incumbent stack): last looked at 2026-11-24, so search from then; its note is `lab-2026-11-24-paradigm-transformers-scaling`, to update.

## The PI's takes and shares

### share:631-amber-eels

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/631-amber-eels.html.

> Shared: The bitter lesson for agent memory - Hatchery
> Do a deep dive on this article please. Especially how consolidation in non computational systems leads to descendability.
> Excerpt: “In Christopher Nolan's Memento, Leonard Shelby is set upon a seemingly impossible task. To find the man who killed his wife, despite the anterograde amnesia caused by a blow to his head. To maintain context with a memory that resets every so often, he uses polaroids, notes and tattoos.”
> Excerpt: “This reminds me of how we do agent memory. Models have anterograde amnesia. They can't form long term memories, and their state of the world is frozen to a training cutoff. To maintain context across sessions, we engineer memory systems that encode and retrieve information from the past.
> But how much engineering does a memory system need? Richard Sutton famously stated in The Bitter Lesson that general methods such as search and learning outperform systems built with human domain knowledge.
> We found this to be the case with agent memory.”
> Excerpt: “Allowing an agent to run SQL queries and search over its own event log beats or matches specialised memory systems in all major memory benchmarks and scales with model intelligence.”
> Excerpt: “Anthropic recently described memory as knowledge an agent gains from experience and retains between sessions. Information theory offers us a sharper lens: memory is information from the past that reduces uncertainty in the future. A memory system is what encodes, consolidates, and retrieves that information.”
> Excerpt: “The goal of encoding is to extract information from experience into a representation that reduces uncertainty during an unknown future task. The following diagram shows this in the context of a typical agent loop.”
> Excerpt: “In contrast, closed-loop systems use the agent to update information in the memory store through tool calls. It comes with variable costs and latency since it adds inference compute within a turn.”
> Excerpt: “The goal of consolidation is to improve an existing encoded memory representation to optimise retrieval during an unknown future task. Notice the contrast with encoding which was focused on extracting information.”
> Excerpt: “Letting an agent run SQL queries and FTS5 search over raw event logs sets the Pareto frontier on cost and accuracy, beating or matching both bare in-context learning (ICL) and specialised memory systems.”

Links:
- https://hatchery.build/blog/the-bitter-lesson-for-agent-memory

### share:700-onyx-frogs

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/700-onyx-frogs.html.

> Shared: GitHub - tacitresearch/lanes: Lanes: an extended standard library and concurrent runtime for Lean 4 · GitHub
> Do a writeup of this. This sorta thing is descendability of a sorts.
> Excerpt: “Lanes is a web framework, database layer, and verified runtime for Lean 4. You write your application's tables, SERIALIZABLE transactions, typed HTML views, and routes as pure Lean code, and Lanes runs them on a native per-core event-loop server backed by PostgreSQL or SQLite — with outbox jobs, live-updating routes, auth, WebSockets, S3, and Redis built in.
> Because your logic is pure and deterministic, the exact code you deploy is checked by a counterexample finder (FindDb), explored by a model checker (Check.Search), and proved correct with Lean's kernel (txn_wp) — no separate spec language, no runtime ORM magic, and no TypeScript build step.
> It is built for software that agents write and people must be able to trust: an agent can write code faster than anyone can review it, so business invariants, authorization rules, and schema migrations are machine-checked alongside the code that runs.”
> Excerpt: “A Lanes application is a stateless native binary backed by a database (PostgreSQL in production, SQLite for single-node apps, or --memory for instant tests):”
> Excerpt: “Type checker: Refuses IO inside Txn/Query, catches broken route links and mismatched HTTP methods in Hx.request, and enforces exhaustive matches at protocol seams.
> Pure loopback tests (Http.RouterLoopback, Http.Loopback): Drive full HTTP/HTML/DB flows in memory with zero sockets and deterministic clocks.
> Counterexample finder (FindDb) & model checker (Check.Search): Exhaustively test transactions, migrations, and outbox worker interleavings (with lost commits, retries, and restarts) and print concrete failing traces.
> Machine-checked proofs (txn_wp, Lanes.Proofs): Prove invariants for all inputs, all database sizes, and all concurrent SERIALIZABLE runs — checked by Lean's kernel with axiom gates (Tests/Axioms/) allowing only Lean's three standard axioms.”

Links:
- https://github.com/tacitresearch/lanes

### share:882-coral-voles

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/882-coral-voles.html.

> Shared: Devotion Labs | Specific intelligence. Better outcomes.
> Want to eval the different model types emerging? Event models, conditioning models, decision models and so on.
> Excerpt: “Devotion is building Artificial Specific Intelligence.”
> Excerpt: “We are building an entirely new class of model. One that steers your frontier intelligence more accurately and more precisely than ever before. We call them Conditioning Models.
> The outcomes are significantly more accurate because they are specific to you, your organisation and how you like to work.
> Our models work with any frontier intelligence; rented or open-weight.
> Devotion’s models reside entirely within your organisational perimeter. They are sovereign by design.
> They learn your organisation’s explicit and tacit knowledge and distil your expertise, recursively.
> And condition every single prompt, accurately and dynamically.
> Our models continue to learn and adapt to your organisation’s ways of working, regardless of changes to your frontier models.”

Links:
- https://devotionlabs.ai/#approach

### share:989-amber-moles

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/989-amber-moles.html.

> Shared: Stronger, a decade longer — Euler Biologics
> Excerpt: “EB-001 achieves in vivo proof-of-concept. In a validated translational model of postmenopausal osteoporosis, EB-001 leveraged a novel bone formation mechanism to rebuild lost bone.
> Bernoulli catalyzes our progress towards pipeline-in-a-person. Bernoulli led a blinded analysis of >1TB of raw µCT data in a weekend.
> Euler's pipeline extends the emerging Longevity Stack. Bernoulli gives us the leverage to pursue a pipeline of novel products to preserve and enhance function.
> Euler's mission is to help older adults stay stronger, a decade longer. We believe that just as extended periods of atrophy compound, the benefits of preserving strength and activity compound too. If we help older adults remain independent, societies won't have to choose between growth and care.”
> Excerpt: “To accelerate our work, we've begun building Bernoulli, our frontier AI-powered co-pilot platform. As we've progressed, we've found frontier AI upskilling our team such that now we get more done with a single scientist than a team of three. AI progress across multiple domains, each exciting yet not enabling, compounds to enable better first-in-class drugs. The Pipeline-in-a-Person dream - as Cody Tranbarger outlined: a single person advancing a pipeline of first-in-class programs - is within reach.”
> Excerpt: “For many families, a loved one isn't lost abruptly. Often grandma is doing fine. But, one day she falls. An ER visit. She's okay. And then, another fall. This time, it's a broken hip. An extended stay in a hospital bed. Eventually she comes home. But, life isn't the same. Soon she needs full-time assistance. And then, it's a nursing home. Or, a final fall.”

Links:
- https://euler.bio/blog/stronger-a-decade-longer

## Write-ups quoting an older version

- the-alternative-paradigms-tracker: digital-von-neumann-computing-the-memory-wall-measured-on-to (quoted v1, now v3); gpus-the-leaderboard-is-public-the-energy-numbers-arent (quoted v1, now v2)

## Replications since the last shift

None.

## Tonight's regional lens

**Japan, Korea and Taiwan.** For each of tonight's paradigms, one more OpenAlex search limited to institutions there (`--country jp,kr,tw`): who is doing the work outside the US, and what they have measured (AGENT.md, "Where to look").

## Chatter (leads, not evidence)

None.

## New reading

For arXiv: Emerging Technologies (unconventional computing):

- QUBO Optimization Method for Fault Location in Distribution Networks and Application to Coherent Ising Machine (2026-12-03) https://arxiv.org/abs/2612.05067v1
- SuperSIM+: Benchmarking Stochastic-Computing Neural Networks Based on Superconducting Josephson Devices (2026-12-03) https://arxiv.org/abs/2612.04988v1
- Multiphoton classical shadow tomography in noisy linear-optical networks: Adjoint-tower inversion and coherent crosstalk (2026-12-02) https://arxiv.org/abs/2612.03989v2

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
