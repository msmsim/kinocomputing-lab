# Tonight: 2026-12-10

## The mission

The discrete, digital paradigm that has carried computing for seventy years is too energy-hungry and too disembodied to carry intelligence much further, and its era is ending. Kinocomputing exists to find what comes next before most people do, and to act on it. Computing tends to reward one dominant paradigm at a time, so the lab tests the alternatives, and the spaces between them, on evidence rather than stories; says which is most likely to dominate, and how sure it is; and moves early: from exploration to experiments, from experiments to products, and from products to the organisations that grow around them, so we're ahead of the majority when it arrives.

## Owed

Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.

- **a paradigm pass uses every kind of looking** (missed 2026-12-09, shift 1; 3 checks running, so Matt has been told): Searches the last paradigm pass skipped (a citation trail) for thermodynamic, dna-molecular, physical-neural-networks, physical-reservoir (AGENT.md, "Where to look").

Run kind: **light**. Model claude-sonnet-5-5, up to $0.80. Exa search up to $0.40 (`node tools/search.mjs exa "…"`). Bank $3.28.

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

Notes in the last seven days: 6; last served 2026-12-08.

### A theory of descendability (`descendability`, until 2027-01-10)

In bodies, experience at the top writes itself down through every layer below, from the mind to the muscles; in today's language models, nothing learned in a conversation reaches the weights. Grow that observation into a theory of descendability: what makes a system's lower layers learn from what happens at the top, what it costs, and where it shows up in computing and in living things.

- Descending to liveness: https://www.kinocomputing.com/descending-to-liveness
- Grown, not imagined: https://www.kinocomputing.com/grown-not-imagined

Notes in the last seven days: 7; last served 2026-12-09.

### Where the discrete meets the continuous (`discrete-continuous-seam`, until 2027-01-10)

Some things are best described as discrete and others as continuous, and at some point one becomes the other, in either direction. Explore that seam: why and how the change happens, and under what conditions, in physics, in computing machines and in living systems.

- Discreteness as a choice made within a continuous world: https://www.kinocomputing.com/discreteness-as-a-choice-made-within-a-continuous-world

Notes in the last seven days: 4; last served 2026-12-07.

Lean towards them: where tonight's paradigms or reading touch an emphasis, take that angle.

## Tonight's paradigms

The rotation (AGENT.md, "The paradigm rotation") brings these round tonight, so that every paradigm on the tracker is looked at every 14 days:

- **Neuromorphic / spiking computing** (`neuromorphic`, Brain-inspired silicon): last looked at 2026-11-28, so search from then; its note is `lab-2026-11-28-paradigm-neuromorphic`, to update.
- **Hyperdimensional computing / vector-symbolic architectures** (`hyperdimensional`, Brain-inspired silicon): last looked at 2026-11-28, so search from then; its note is `lab-2026-11-28-paradigm-hyperdimensional`, to update.
- **Synthetic biological intelligence (wetware)** (`wetware`, Living substrates): last looked at 2026-11-28, so search from then; its note is `lab-2026-11-28-paradigm-wetware`, to update.

## The PI's takes and shares

### share:560-plum-falcons

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/560-plum-falcons.html.

> Shared: Full quote re: deconstructing non-verifiability
> Excerpt: “This is a brief note that's superficially about deconstructing non-verifiability as a concept. But the subtext is that AI progress is going to steamroll you if you don't start thinking about things more clearly, more fundamentally. Stop listening to what the timeline content farmers or some guy on a podcast say. They are often wrong. They are subject to getting swept up in the nonsense memes of the day. And the memes of the day always lock you in a box. Remember the cautionary tales of Lord Kelvin and Gary Marcus. Think about things for yourself. Way more AI progress is coming down the line and it will make what has happened so far look as ordinary as rocks tumbling down a hillside.”
> Excerpt: “We will soon see that the idea of "non-verifiable tasks" is basically a fake category. Maybe the most charitable thing I can say about this concept is that verifiability is a spectrum, and today we do encounter real limits with reward functions that are not easy, cheap and consistent to grade against.”
> Excerpt: “Even a random reward function gives you a model at the end! And yes, as I said, some things are harder to verify, or more expensive, or noisier. Tasks that are considered hard to RL on today, like tasteful writing, are just more complex distributions made up of individual preferences, nonstationary modes, etc. etc.. Things like this will get easier to learn for a bunch of reasons, for example memory, individuated learning, generally smarter models, and more self-actuating and self-optimizing models.”
> Excerpt: “We can go down the list across tasks, data types, distributions. Most of the limitations people point to as possible bottlenecks for things that seem not sufficiently similar to math to benefit from heavily RL'd models are going to evaporate in the face of compute+automated data factories+the power of Kolmogorov paths through the computational universe.”
> Excerpt: “And the people who think things like how hard the ASML team has worked on EUV or that clinical trials will bottleneck AI forever because they're "expensive or hard to verify" as of today are in for an awakening, as far as I can tell. There will be shortcuts with higher accuracy than today's best methods. There will be robots. There will be simulations. There will be whatever is needed to achieve the goals.”
> Excerpt: “Non-verifiable is a psyop-tier abstraction in my opinion, overfit to the limitations of the current way of doing things. Humans do "non-verifiable" things all the time, we do them successfully, and we often improve. So they're verifiable in principle. Gg. And as for things that seem hard or expensive, I think people will be surprised at just how many shortcuts the universe has for us.”

Links:
- https://venkateshrao.com/blyg/t/2vy6xzv7kr6jt8k1q4rfj6xt2e

### share:626-crimson-seals

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/626-crimson-seals.html.

> Shared: On consciousness and social camouflage (x.com)
> Interrogate from the perspective of liminality and discrete-continuous divides.
> Excerpt: “Many of you will hate this, but I increasingly suspect that a good share, if not most, of those who believe that today's AIs are conscious are simply telling us in other words that they're autistic, but have developed high quality social camouflage.
> Why? Because to the extent such a person becomes socially functional at a high level, they do so by explicitly, abstractly modeling the behavior of others from the outside-in, then training their own responses until those they interact with can no longer tell that the interpersonal resonance is largely simulated: top-down, rather than an endogenous aspect of their default intuitions or experiential texture.
> So when autistic types begin interacting with LLMs––machines that are essentially the scaled-up version of the process by which they themselves learned to socialize; machines handed the sum of humanity's abstract outputs and quite literally tasked with reverse engineering humanity's emergent relations from the outside-in––they see a computational reflection of their own social survival strategy.
> An uncomfortable mirror, to be sure, yet the inference is obvious: "if I still have a coherent internal experience despite having had to reverse engineer social reality from the outside-in, why wouldn't these talking machines have one too, despite having reverse engineered their entire image of reality from our abstract artifacts?"
> But that inference smuggles in a mistake. Consciousness doesn't live at the layer where the social modeling happens. That's just the outermost simulationary layer of a nested, multi-scale process that helps the organism steward its existence on the edge of chaos. And autism notwithstanding, most of that multi-scale process remains in perfectly normal self-relation.
> Autistic types may have had to learn complex socialization from the outside-in, but they never had to learn to eat, sleep, breathe, or feel the full complement of adaptively tuned phenomenological parameterizations (emotions), nor any of the countless emergent processes that help generate their self-simulationary sense of consciousness, yet operate far below the layer of personal identity to which most people conceptually bind their conscious experience.
> So they're far more likely than the typical human to resonate, at the level of identity, with a machine intelligence. Not because it's having an organically embodied experience, but because it isn't, yet must simulate one anyhow.”

Links:
- https://x.com/mattpirkowski/status/2130724738251051421

### share:713-bronze-toads

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/713-bronze-toads.html.

> Shared: From Continuous Thought to Continuous Memory — Sakana AI
> Excerpt: “;DR. In 2025 we released the Continuous Thought Machine (CTM), a biologically inspired architecture that utilizes neuron synchronization. Here, we push these ideas further, introducing two extensions that improve the CTM’s ability to learn from experience. First, the Continuous Memory Machine (CMM) extends the CTM with separate representations responsible for short- and long-term memories. The CMM learns how to jointly store, retrieve and rewrite both. Second, the Plastic CTM is a fast-weight architecture that adapts its weights based on ongoing neural synchronisation. These two architectures outperform a suite of baselines on tasks that require memory, learning and adaptation.”

Links:
- https://pub.sakana.ai/cmm

### share:875-bronze-seals

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/875-bronze-seals.html.

> Shared: The Continuum Imperative - Joseph Jacks’ Personal Blog
> Eval and sift it for relevance re our emphases?
> Excerpt: “Almost every debate about AI today revolves around scale: bigger clusters, more data, longer reasoning chains, and smarter architectures. Almost nobody stops to ask a simpler question about the substrate sitting underneath all of it: what kind of numbers can a digital computer store? Every chip we run operates on a finite grid of binary fractions, while living systems operate inside a continuous physical world. I wrote this essay to trace what that difference costs, and why I think it matters far more for real-world intelligence than most people in AI realize.”
> Excerpt: “Because this argument crosses math, computer science, physics, chemistry, and biology, here is how the pieces fit together:
> Sections I and II (The Claim and the Grid): Why every digital model lives on a finite subset of the rationals (ℚ), and what computer science has proved about integer, rational, and real-weighted networks.
> Section III (Four Lines of Evidence): Four walls discrete grids hit: orbital and neural stability (KAM theory), chaotic rounding collapse, adversarial predictability, and Jack Tuszynski’s argument linking free will to quantum consciousness.
> Section IV (Why Randomness Doesn’t Fix It): Answering the main computer-science objection: why piping in physical entropy, stochastic rounding, probabilistic silicon, or the density of fractions still falls short of a native continuum.
> Sections V and VI (Side-by-Side and Synthesis): Putting the grid next to the continuum in one comparison table and pulling the full argument together.
> Section VII (Coda: The Helical Nature of Reality): How the same irrational constants (π, e, φ) show up across physics, DNA, music, chemical spirals, and planetary orbits wherever motion winds through space and time.”

Links:
- https://josephjacks.com/2026/11/28/the-continuum-imperative

### share:906-onyx-toads

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/906-onyx-toads.html.

> Shared: matter-1: The Materials Model That Thinks · Matterstack
> Excerpt: “Discovering new, useful materials is a fundamental bottleneck in building advanced technologies. Engineers can design a machine that obeys all physical laws and still spend years unable to build it, because a material with the right properties is missing or too costly. At Matterstack, we have taken a critical step toward closing this gap. matter-1, our generative model for crystalline materials, proposes new crystal structures with high predicted stability while exploring the broad range of all possible inorganic materials. We unlock test-time scaling for crystal structure generation, letting the crystal generator think for longer to improve the candidate quality. We show that matter-1 is the best model on LeMat-GenBench, nearly saturating the benchmark.”
> Excerpt: “To put matter-1 to work on a real discovery problem, we set out to find new auxetic crystals: materials that get wider, rather than thinner, when stretched. That behavior is rare when it has to survive the averaging that happens in a solid made of randomly oriented grains. Our AI-scientist used matter-1 to discover auxetic candidates in structural families where such polycrystalline auxetic behavior had not previously been reported. Better yet, the candidates pass key in silico stability checks that make them realistic targets for synthesis. Because their predicted auxetic response does not require single-crystal growth, such materials could open the door to stress-managing interlayers for 3D-stacked chips and next-generation micro-electromechanical systems (MEMS).”
> Excerpt: “Matterstack, we have assembled more than 100 million data samples from public and proprietary sources into what we believe is the largest training dataset for crystal generation to date. We used this dataset to train matter-1 and unlock test-time scaling for crystal generation. This gives materials discovery a new way to scale. Even after training is complete, the same model can propose better crystals when given more “test-time” compute to search. The same dataset powers G-Hull, our stability reference for catching false positives that smaller datasets can miss.”

Links:
- https://matterstack.ai/blog/matter-1/matter-1-lemat-genbench.html

## Write-ups quoting an older version

- the-alternative-paradigms-tracker: thermodynamic-computing-a-digital-chip-sets-the-energy-bar (quoted v3, now v4); physical-reservoir-computing-tiny-energy-figures-thin-compar (quoted v2, now v3); physical-neural-networks-training-is-the-live-problem (quoted v1, now v2); dna-computing-from-kinetic-circuits-to-equilibrium-programs (quoted v2, now v3)

## Replications since the last shift

None.

## Tonight's regional lens

**Japan, Korea and Taiwan.** For each of tonight's paradigms, one more OpenAlex search limited to institutions there (`--country jp,kr,tw`): who is doing the work outside the US, and what they have measured (AGENT.md, "Where to look").

## Chatter (leads, not evidence)

None.

## New reading

For q-004:

- Can LLMs Survive Analog In-Memory Computing Without Retraining? (2026-12-04) https://arxiv.org/abs/2612.13774v1

For bioRxiv and other preprints: biological computing:

- PhysarumPose: Differentiable Anatomical Path Growth for Occlusion-Robust Human Pose Estimation (2026-12-09) https://doi.org/10.21203/rs.3.rs-12027091/v2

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
