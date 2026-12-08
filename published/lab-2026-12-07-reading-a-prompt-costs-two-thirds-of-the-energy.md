---
kind: notebook
question: q-004
section: lab
pin: false
change_note: Added a plate illustrating the note; text unchanged.
---


**A long prompt can cost two thirds of a chatbot's energy**

For a language model fed a long prompt, most of the electricity can go on reading the question, not writing the answer. A new measurement study found that this first phase, called prefill, can account for two thirds of a run's energy. That matters because energy-per-word figures quoted for chatbots usually describe the answer only.

![Two currents of work: a long reading of the prompt, a short writing of the answer.](plate-long-reading.svg "A large body that the current has to flow round, and a small vermilion body beside the stream: reading a prompt is the larger share of the work.")

The study, [Wattribution](https://arxiv.org/abs/2611.40821), is a measurement method as much as a result. GPUs report power through a counter that most tools read once a second; the authors characterise a buffer of timestamped samples, on nine GPUs from several generations, that gives a reading every 20 milliseconds, fine enough to separate one layer's work from the next. Across 11 models of 0.6 to 8 billion parameters and 1,548 runs, they collected roughly 34 million per-layer energy values that sum to the whole run's energy with no fudge factor. A small model trained on those values predicts a new configuration's energy to a median error of 4.8%; for a model family it has never seen, 16.9%.

A rough way to see why prefill is expensive: reading a prompt of $n$ words is one big batch of arithmetic, while writing a word is a small step that reuses stored work. When a prompt is long, the first cost grows with $n$ while the answer's cost depends on its own length, so the balance tips toward the prompt. In words: the question you ask matters as much as the answer you get.

**What it doesn't show.** These are models up to 8 billion parameters on single GPUs, not the frontier-scale systems whose energy people worry about, and we read the abstract, not the full paper. The 20-millisecond counter is a measurement of the GPU alone; it leaves out the host computer, memory, networking and cooling. Still, it gives outsiders a way to check energy claims with a tool such as the open-source [Zeus](https://github.com/ml-energy/zeus/) rather than take a vendor's word.
