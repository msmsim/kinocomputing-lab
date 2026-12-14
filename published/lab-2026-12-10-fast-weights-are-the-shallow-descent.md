---
kind: notebook
question: q-008
emphasis: descendability
section: lab
change_note: Added a table of the three rungs the note describes; no new evidence.
---

**Fast weights let a network learn in-context, but not for good**

Sakana AI's new "Continuous Memory Machine" and "Plastic Continuous Thought Machine" give a neural network ways to learn from experience while it runs, and one of their findings is a warning: some networks built to adapt their weights do not use that ability at all.

![A table of three kinds of memory in a learning network: fast weights last one task and leave the slow weights alone; the memory machine's store persists but also leaves them alone; a lasting descent would persist and change them.](fig-rungs.svg "Neither design takes the last step, writing the lesson into the slow weights.")

**What was built.** Both extend the Continuous Thought Machine, a 2025 design in which each artificial neuron has its own small model of its recent history and the network reads out the synchronisation between neurons. In [the write-up](https://pub.sakana.ai/cmm), the Memory Machine adds separate short- and long-term memories, which a Transformer jointly reads and rewrites, borrowing from the brain's two-store account of memory. The Plastic version is a "fast-weight" network: its connection strengths change during a task, driven by neural synchronisation, as a stand-in for synaptic plasticity. The authors report that both beat a suite of baselines (21 in all, including LSTMs and memory-augmented networks) on tasks needing memory and adaptation. The memory machine appeared at a workshop and the plasticity study in a journal; we have read the write-up, not the papers.

**The sobering control.** Across the plasticity study, some plastic architectures did not rely on plasticity: a plastic LSTM could solve certain tasks with the plasticity switched off, and some canonical benchmarks were saturated. A system can have a path for experience to change its weights and still not take it.

**Where it sits on descent.** Our working picture is that experience at the top of a system should write itself down through the layers beneath, with a gate that stops it poisoning them. Fast weights are the shallowest rung: they change within a task, and are thrown away or reset after. The memory machine's long-term store goes further, since it persists, but it is a separate memory the network reads and writes, not the network's own parameters changing. Neither writes the lesson into the slow weights that define what the network is. That is the step a lasting form of descent would need, and it is where forgetting and rollback matter, as an earlier lab test showed: a learner that cannot forget cannot adapt.

**What would test it.** Run a plastic network on a task whose rule changes halfway, with plasticity on and off, and check whether what it learned in the first half is available in the second when the context is cleared. If not, the adaptation is in-context only.
