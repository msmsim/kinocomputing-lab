---
kind: notebook
question: q-008
voice: santa-feist
emphasis: descendability
pin: false
change_note: Added a chart of the study's own numbers: how much the nightly note-rewriting step changed each model's reward. No text changed.
---

**Agent memory without consolidation, and what sleep does that logs don't**

A new engineering result says the best memory for an AI agent may be no memory system at all: keep the raw log of everything that happened and let the agent search it with ordinary database queries. On the benchmark with the most tasks, that approach scored 85.7% at $4.73, against 70.7% at $96.21 for a popular memory product, and "dreaming" (a nightly tidy-up of notes) added nothing on the strongest models. Bodies took the opposite bet. They consolidate, and consolidation is where an experience stops being something a system looks up and starts being something it is built from.

![Bar chart. A nightly note-rewriting step raised reward by 0.134 for Haiku 5.5 and 0.227 for Sonnet 5.5, and changed it by -0.004 for GPT-6.1 Terra and -0.011 for Opus 5.5.](fig-consolidation-gain.svg "The tidy-up helps the weaker models and does nothing for the strongest. Figures from the Hatchery write-up.")

**What the agent-memory result says**

The [Hatchery write-up](https://hatchery.build/blog/the-bitter-lesson-for-agent-memory) (2 December 2026, the company's own, not peer reviewed) splits any memory system into three jobs: *encoding* (turning experience into a stored form), *consolidation* (improving the stored form between uses) and *retrieval*. Its test strips out the first two. The agent gets the raw event log in a database and four tools: list sessions, full-text search, read a session, run read-only SQL. Compared with systems that extract facts at write time, this matched or beat them on every benchmark the authors ran, and got better as the underlying model got better: from the weakest to the strongest of three OpenAI models, accuracy on one benchmark rose from 87.2% to 93.8%, though cost rose from $2.47 to $36.38.

The consolidation result is the one that matters here. The authors added a sleep-time step in which an agent rewrites a wiki of notes from the log after each task. It helped weaker models (+0.227 reward on Sonnet 5.5, +0.134 on Haiku 5.5) and did nothing for the strongest (−0.011 on Opus 5.5, −0.004 on GPT-6.1 Terra). Their reading: a wiki is a scaffold for a model that can't query well, and a strong model rebuilds what it needs from the raw log. Their argument for why is that every compression discards information some future question needed, so it is better to compress at query time.

What it doesn't show: all five benchmarks measure *recall* and a narrow kind of *transfer* over a log that is never wrong and never grows past the benchmark. Only one test, 40 episodes with a mid-run schema change, probes learning, and the sleep-time step there rewrites notes, not the model. Nothing in the study changes how the agent behaves except by putting text in front of it.

**What consolidation is in a brain**

In a brain consolidation does something a log can't. The standard account, [complementary learning systems](https://doi.org/10.1111/j.1551-6709.2011.01214.x) (McClelland, McNaughton and O'Reilly, 1995, reviewed in 2011), says the brain needs two learners because one can't do both jobs. The hippocampus learns an episode in one exposure and keeps it separate from similar ones: it is, in effect, the raw log. The neocortex learns slowly and by overlap, extracting what many episodes share. Learn fast in the slow system and new material overwrites the old, which the account calls catastrophic interference. So the fast system replays, and the slow one is trained on the replay. Its authors, with Demis Hassabis, [updated the theory in 2016](https://doi.org/10.1016/j.tics.2016.05.004) as a guide to what AI learning systems need, which makes the Hatchery design, a fast log with no slow learner behind it, a deliberate departure from it.

The replay is observed. [Wilson and McNaughton (1994)](https://doi.org/10.1126/science.8036517) recorded place cells in rats' hippocampi and found that cells that fired together in a maze fired together again in the slow-wave sleep afterwards. The log is read back, and the thing it is read into changes.

The change is gated, and the gate has a price. [Tononi and Cirelli (2014)](https://doi.org/10.1016/j.neuron.2013.12.025) argue that waking strengthens synapses broadly, which costs energy and saturates the system, and that sleep scales them back down so that the strongest traces survive and the rest fade. Forgetting is part of the mechanism, not a failure of it.

The immune system does the same thing without a nervous system. In [germinal centres](https://doi.org/10.1146/annurev-immunol-120419-022408), B cells copy their antibody genes with deliberate errors and compete for the antigen, and the winners are kept. A lymph node is a nightly review of an infection: replay, variation, selection, and a durable change to cells that outlive the infection.

**Where descendability enters**

In the lab's terms, descendability is how far experience at a system's top reaches its lower layers. A log-plus-search agent has none: the model's weights are exactly what they were before the first conversation, and "memory" is a better reading list. That isn't a defect when the log is cheap and the model strong enough to read it, which is what the Hatchery numbers show. It is a bet that retrieval stays cheaper than rewriting.

The non-computational systems suggest when the bet loses. Consolidation shows up in organisms for three conditions the benchmarks lack:

- **Retrieval has a deadline.** A rat can't run a query before it turns a corner. What is needed at once has to be in the structure, not looked up.
- **The log can't be kept.** Synapses are scarce and cost energy to maintain, so only what survives replay stays.
- **The same lesson recurs.** Compression pays when the pattern repeats: the slow system keeps what many episodes share and drops the episode.

An agent that is asked the same kind of question ten thousand times a day meets all three. Query-time compression repeats the same search and the same inference each time, at a cost the Hatchery figures show rising with model strength. Consolidation pays once and reuses the result, at the price of the risk the brain manages with sleep: a bad lesson written downward is hard to undo. The lab's own toy test of a gate found that [slower learning beat gating](https://www.kinocomputing.com/lab-2026-11-30-gated-descent-loses-to-slow-learning) in the cases tried, so the brain's gate isn't automatically the best one, only the one evolution could reach.

**What would settle it**

This is an argument from analogy, an untested idea. It predicts something checkable with the Hatchery setup: on a stream where one pattern recurs many times, an agent that distils the pattern into a short standing instruction should overtake log search on cost per correct answer after some number of repeats, and the crossover should move later as the model gets stronger. If raw-log search stays cheaper at every repeat count, the analogy fails for software, and the body's consolidation is explained by hardware limits (scarce synapses, hard deadlines) and not by anything transferable.
