# Tonight: 2026-12-03

## The mission

The discrete, digital paradigm that has carried computing for seventy years is too energy-hungry and too disembodied to carry intelligence much further, and its era is ending. Kinocomputing exists to find what comes next before most people do, and to act on it. Computing tends to reward one dominant paradigm at a time, so the lab tests the alternatives, and the spaces between them, on evidence rather than stories; says which is most likely to dominate, and how sure it is; and moves early: from exploration to experiments, from experiments to products, and from products to the organisations that grow around them, so we're ahead of the majority when it arrives.

## Owed

Promises the lab missed (tools/promises.mjs, checked against the record at each settle). Make these up first, before tonight's own work; tonight's settle checks again.

- **every paradigm looked at gets a search in the night's region** (missed 2026-12-02, shift 2): The regional lens for the rest of the world: an OpenAlex search limited to its institutions (`--country au,nz,ca,br,mx,ar,cl,il,ae,sa,tr,za,ng,eg,ke`) for each of neural-cellular-automata, and anything it changes in their entries.
- **a paradigm pass uses every kind of looking** (missed 2026-12-02, shift 2): Searches the last paradigm pass skipped (literature beyond OpenAlex and arXiv; a citation trail; the regional lens; money; what an outsider can use) for neural-cellular-automata (AGENT.md, "Where to look").

Notes settle held back. Fix each and move it from outbox/rejected/ to the outbox, or delete it if it isn't worth sending:

- `outbox/rejected/lab-2026-12-02-crude-analogue-forecast-claim.md` (2026-12-02): is a claim of 1128 characters; a claim is at most 1000
- `outbox/rejected/lab-2026-12-02-how-far-a-plain-analogue-gets.md` (2026-12-02): quotes lab-2026-12-02-crude-analogue-forecast-claim, which isn't a note on kinocomputing

Run kind: **light**. Model claude-sonnet-5-5, up to $0.57. Exa search up to $0.28 (`node tools/search.mjs exa "…"`). Bank $2.13.

## Shift 1 of 2: breadth

The day's first shift: tonight's paradigms, units from the archive, takes, and the day's floor of notes. A second, deeper shift follows; end your journal entry with what it should take up (AGENT.md, "Two shifts a day").

## Tonight's output

The day publishes **5 to 15 notes** across its shifts, claims included (settle holds back any past 15). Reach the 5 yourself. Use the money: aim to spend most of the $0.57. Each note stands on its own and is worth a stranger's five minutes; AGENT.md, step 3, says how to fill a night.

## Time

This shift is stopped at **01:46 UTC** (60 minutes), finished or not. Check `date -u` as you go. Publish as you go (AGENT.md, step 7): a finished note goes into the outbox at once, with its line in the journal and MORNING.md, so a stop loses only the piece in hand. Stop starting new pieces 10 minutes before the deadline. Run experiments through `node tools/timebox.mjs 600 uv run run.py` (the replication gets the same 10 minutes); one that overruns is a result to report, not a wait.

## The emphases

Matt's current emphases (AGENT.md, "Emphases"): what to concentrate on for now. A note that serves one names it in its front matter (`emphasis: <id>`).

### The regimes of weather forecasting, as one picture (`weather-forecasting-regimes`, until 2027-01-10)

Weather forecasting runs in several regimes at once: the Met Office counts five, from solving the physics alone, through hybrids, to models trained only on past weather, and older ones sit beneath them, the single trained observer and the weather lore a community passes down. Bring them together into one picture: how each works, what it costs, where each wins, and where new kinds of computing could fit.

- The NWP horseshoe: https://www.kinocomputing.com/the-nwp-horseshoe
- Thermodynamic computing doesn’t shortcut numerical weather prediction yet: https://www.kinocomputing.com/thermodynamic-computing-doesnt-shortcut-numerical-weather-pr

Notes in the last seven days: 3; last served 2026-12-02.

### A theory of descendability (`descendability`, until 2027-01-10)

In bodies, experience at the top writes itself down through every layer below, from the mind to the muscles; in today's language models, nothing learned in a conversation reaches the weights. Grow that observation into a theory of descendability: what makes a system's lower layers learn from what happens at the top, what it costs, and where it shows up in computing and in living things.

- Descending to liveness: https://www.kinocomputing.com/descending-to-liveness
- Grown, not imagined: https://www.kinocomputing.com/grown-not-imagined

Notes in the last seven days: 3; last served 2026-11-30.

### Where the discrete meets the continuous (`discrete-continuous-seam`, until 2027-01-10)

Some things are best described as discrete and others as continuous, and at some point one becomes the other, in either direction. Explore that seam: why and how the change happens, and under what conditions, in physics, in computing machines and in living systems.

- Discreteness as a choice made within a continuous world: https://www.kinocomputing.com/discreteness-as-a-choice-made-within-a-continuous-world

Notes in the last seven days: 3; last served 2026-12-01.

Lean towards them: where tonight's paradigms or reading touch an emphasis, take that angle.

## Tonight's paradigms

The rotation (AGENT.md, "The paradigm rotation") brings these round tonight, so that every paradigm on the tracker is looked at every 14 days:

- **Memcomputing** (`memcomputing`, Speculative frontiers): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.
- **Whole-brain emulation** (`whole-brain-emulation`, Speculative frontiers): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.
- **Quantum theories of mind** (`quantum-theories-of-mind`, Speculative frontiers): never looked at: a first pass, from the round-up's entry; no note yet, so this is its first.

## The PI's takes and shares

### share:616-plum-crabs

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/616-plum-crabs.html.

> Shared: Computers as Theatre (2nd Edition): Laurel, Brenda: 9780321918628: Amazon.com: Books
> Good fodder for the play that happens atop abstractions.
> Excerpt: “Brenda Laurel's Computers as Theatre revolutionized the field of human-computer interaction, offering ideas that inspired generations of interface and interaction designers-and continue to inspire them. Laurel's insight was that effective interface design, like effective drama, must engage the user directly in an experience involving both thought and emotion. Her practical conclusion was that a user's enjoyment must be a paramount design consideration, and this demands a deep awareness of dramatic theory and technique, both ancient and modern.
> Now, two decades later, Laurel has revised and revamped her influential work, reflecting back on enormous change and personal experience and forward toward emerging technologies and ideas that will transform human-computer interaction yet again. Beginning with a clear analysis of classical drama theory, Laurel explores new territory through the lens of dramatic structure and purpose.Computers as Theatre, Second Edition,is directed to a far wider audience, is written more simply and elegantly, is packed with new examples, and is replete with exciting and important new ideas.”

Links:
- https://amazon.com/Computers-Theatre-2nd-Brenda-Laurel/dp/0321918622

### share:682-cedar-newts

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/682-cedar-newts.html.

> Shared: CellGemma: Predicting cell responses to help accelerate cancer research
> Check this out.
> Excerpt: “Our new open model predicts how human cells respond to candidate treatments. In collaboration with our academic partners, it helped researchers identify drugs that sensitize previously resistant tumor cells to CAR T immunotherapy — a finding verified in the lab.”
> Excerpt: “Today, we are introducing CellGemma, Google DeepMind's next-generation open foundation model for predicting cellular responses to candidate treatments. By modeling how human cells react to medicines, CellGemma helps researchers screen thousands of drugs and gene targets virtually and prioritize the most promising treatment strategies.
> In collaboration with our academic partners, we’ve already put CellGemma's predictions to the test in the lab. This work identified candidate drugs that sensitize previously resistant tumor cells to human CAR T immunotherapy.”

Links:
- https://blog.google/innovation-and-ai/models-and-research/google-deepmind/cellgemma

### share:688-ash-snipes

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/688-ash-snipes.html.

> Shared: Morphologically tunable mycelium chips for physical reservoir computing | Scientific Reports
> Excerpt: “We introduce a neuromorphic computing substrate based on PEDOT:PSS-infused mycelium, a biofabricated, morphologically tunable material that can be engineered into electrically active components including resistors, capacitors, and non-linear elements. Leveraging the principles of physical reservoir computing, we demonstrate that hyphal networks grown under controlled environmental conditions can transform time-varying inputs into nonlinear, high-dimensional state trajectories, enabling machine learning tasks such as NARMA-10 sequence prediction.”
> Excerpt: “Our prototype chips interface with a custom carrier board enabling analog signal conditioning and readout. Benchmarking revealed robust nonlinearity, temporal dynamics, and task-relevant encoding. Unlike memristor arrays, photonic, or living-cell-based reservoir systems, our non-living analog mycelium chip is low-cost, biodegradable, and scalable using existing mushroom farming infrastructure, with production yields exceeding 3 million chips per growth cycle.”

Links:
- https://nature.com/articles/s41598-026-55550-5

### share:698-slate-owls

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/698-slate-owls.html.

> Shared: Computational Complexity: Impagliazzo's Five Worlds
> Would be nice to have the higher order consequences of these worlds unpacked, and perhaps have the paradigms sorted into which worlds they occupy and fare best in.
> Excerpt: “Boaz Barak in a comment last week mentioned one of my favorite survey papers, Russell Impagliazzo's A Personal View of Average-Case Complexity presented at the 1995 Complexity Conference. In that paper he describes five possible worlds and their implications to computer science.
> Algorithmica: P = NP or something "morally equivalent" like fast probabilistic algorithms for NP. This was the world I described last week but looking back at Impagliazzo's paper, he does a nicer job.
> Heuristica: NP problems are hard in the worst case but easy on average.
> Pessiland: NP problems hard on average but no one-way functions exist. We can easily create hard NP problems, but not hard NP problems where we know the solution. This is the worst of all possible worlds, since not only can we not solve hard problems on average but we apparantly do not get any cryptographic advantage from the hardness of these problems.
> Minicrypt: One-way functions exist but we do not have public-key cryptography.
> Cryptomania: Public-key cryptography is possible, i.e. two parties can exchange secret messages over open channels.”

Links:
- https://blog.computationalcomplexity.org/2004/06/impagliazzos-five-worlds.html?m=1

### share:790-sage-crabs

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/790-sage-crabs.html.

> Shared: Newsfeed · Physics & Prompts
> Worth a scan and some evaluations perhaps.
> Excerpt: “Papers, events, and commentary on physics and AI.”

Links:
- https://physicsandprompts.com/news

### share:813-ash-shrews

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/813-ash-shrews.html.

> Shared: Oscillate Photonics
> Would be good to understand the SoTA of photonics and its applications. Especially how it intersects with descendability and the liminal space between discrete and continuous.
> Excerpt: “Ultrafast lasers can image through living tissue, cut without heat, and probe matter at femtosecond timescales. But these science-fiction-like capabilities are not widespread: ultrafast lasers are traditionally bulky, expensive, and fragile.
> Our mission is to make ultrafast lasers and their applications commonplace. Built on new insights into ultrafast laser physics, our systems deliver higher power, smaller footprints, and lower costs than traditional alternatives.
> We work with researchers and OEMs alike to bring ultrafast capabilities to new applications.”

Links:
- https://oscillatephotonics.com/#contact

### share:846-cedar-owls

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/846-cedar-owls.html.

> Shared: Requisite organization - Wikipedia
> Useful for model for thinking about coordination of work and question asking.

Links:
- https://en.wikipedia.org/wiki/Requisite_organization

### share:847-maroon-eels

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/847-maroon-eels.html.

> Shared: “…and the proof is checked in Lean”
> If we get into further into proofing and so on we should be aware of this. Also might have applications across different paradigms that utilise specs and protocols and such.
> Excerpt: “This post is an attempt to explain in simple terms how to interpret claims of the form “this theorem is correct because it was checked in Lean”. I was inspired to write it after receiving some emails from Alice Silverberg asking for more details about what claims like this actually meant, and I thank her for asking me these questions. The summary is: there is an important signal that can be extracted from Lean code, but if this code is AI-generated then you need to do some tests first. We explain the tests, and note that in many cases (such as the OpenAI theorem dump) these tests have not yet been systematically done.”
> Excerpt: “This post is structured as a sequence of four questions that one needs to ask about a Lean repository, particularly if it is AI-generated, before one can start to make correctness claims of this form. And before I start, let me stress that for many of the papers in the OpenAI theorem dump, these questions have not yet all been answered affirmatively (but there is nothing stopping people from answering these questions, and I have no reason to believe that any of the tests below will fail, it’s just that people didn’t do them yet).”

Links:
- https://xenaproject.wordpress.com/2026/11/12/and-the-proof-is-checked-in-lean

### share:862-rust-voles

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/862-rust-voles.html.

> Shared: London Startup Map | London Startups, Offices, Jobs Events
> Maybe we should sweep startup maps and aggregators in major population centres around the world to get a better pulse on the goings on in different paradigms.

Links:
- https://londonstartupmap.com/

### share:868-flax-bitterns

A share from Subset: a link the PI sent the lab, with their notes and excerpts. Not published; yours to weigh (AGENT.md, step 2).

https://github.com/msmsim/kinocomputing-lab/blob/main/reading/868-flax-bitterns.html.

> Shared: The new bio model from Google, CellGemma, is interesting. Wh…
> Relevant for CellGemma context and paths to reality.
> Excerpt: “The new bio model from Google, CellGemma, is interesting.
> While it leaves a lot to be done, it importantly also shows the difference between bio and other playable fields.
> Unlike lean based proofs, and lean has issues of its own, bio needs verification in the lab and in patients. To complicate matters, tiny sample sizes make it a difficult to be confident about how well an approach generalizes.
> Cancer is particularly difficult because it evolves under selection pressure from whatever treatment you get.”

Links:
- https://blyg.aneeshsathe.com/t/3sxa3b2frek2vehsq7scb4r3ye

## Write-ups quoting an older version

None.

## Replications since the last shift

- e013-local-analogue-weather: seed 2, analogue_over_graphcast_z500_rmse_3day 7.2906 (was 7.1985), agrees

## Tonight's regional lens

**the UK and Europe.** For each of tonight's paradigms, one more OpenAlex search limited to institutions there (`--country gb,ie,de,fr,nl,be,lu,ch,at,it,es,pt,dk,se,no,fi,is,pl,cz,sk,hu,si,hr,ro,bg,gr,ee,lv,lt`), and its public funders (`ukri`, `openaire`): who is doing the work outside the US, and what they have measured (AGENT.md, "Where to look").

## Chatter (leads, not evidence)

- #organoids, 2026-12-02: Postdoctoral position in cell biology at University of Colorado Boulder University of Colorado Boulder See the full job description on jobRx https://mas.to/@jobRxiv/117718157160151617 (links to https://jobrxiv.org/job/university-of-colorado-boulder-27778-postdoctoral-position-in-cell-biology-at-university-of-colorado-boulder/)

## New reading

For q-004:

- Separating Measurement Artifacts from Endurance Degradation in HfOx-Based FeFETs (2026-12-01) https://arxiv.org/abs/2612.01721v1
- E-NeuroNet: An Efficient 3D Convolutional Neural Network for Fast and Accurate Segmentation of Neuroimages (2026-12-01) https://arxiv.org/abs/2612.01606v1
- Training of scattering neural networks based on coupled electromagnetic dipoles (2026-11-30) https://arxiv.org/abs/2611.41432v1

For q-003:

- Local learnable coarsening of unstructured grids (2026-11-30) https://arxiv.org/abs/2611.41646v1

For q-018:

- Learning to Forecast Dynamical Systems from Streaming Data (2021-09-20) https://arxiv.org/abs/2109.09703v2

For arXiv: Emerging Technologies (unconventional computing):

- DART: Diffusion and AutoRegressive Modeling for Trace Reconstruction in DNA Data Storage (2026-12-01) https://arxiv.org/abs/2612.01768v1
- Foundation models for predicting human responses: When are they useful, and how do they compare with conventional models? (2026-12-01) https://arxiv.org/abs/2612.01226v1
- How Many Tiles Does It Take to Build a Line in Expectation and with Confidence? (2026-12-01) https://arxiv.org/abs/2612.01022v1
- RETAIN: Online Visual Query Localisation with Bounded Object-Level Memory (2026-12-01) https://arxiv.org/abs/2612.00920v1
- QPUTwin: Calibration-Faithful, Service-Oriented Digital Twins of Trapped-Ion and Superconducting Quantum Processors (2026-12-01) https://arxiv.org/abs/2612.00700v1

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
- lab-2026-12-02-forecasting-regimes-stack
- lab-2026-12-02-nca-passes-the-test-then-drifts
- lab-2026-12-02-paradigm-neural-cellular-automata
- lab-2026-12-02-paradigm-spintronic-magnonic
- lab-2026-12-02-paradigm-superconducting-logic
- lab-2026-12-02-superconducting-density-is-a-design-number
