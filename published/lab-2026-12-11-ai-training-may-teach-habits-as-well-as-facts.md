---
kind: notebook
question: q-007
emphasis: descendability
pin: false
---

**AI training may teach habits as well as facts**

Could two AI models trained on exactly the same text end up reasoning in different ways, each with habits of its own? If so, training does more than load a model with what its data contains. A 2025 dialogue on kinocomputing's earlier site suggested this, and that the difference might be worth designing for rather than engineering away. As it stands it is a plausible argument with little measurement behind it, and it deserves a careful statement.

The dialogue starts from a rival picture. [The Platonic Representation Hypothesis](https://arxiv.org/abs/2405.07987), by Minyoung Huh and three co-authors (2024), argues that "representations in AI models, particularly deep networks, are converging." A representation here is the pattern of numbers a network builds inside itself to encode what it has learned. On that view, capable models end up with similar internal pictures of the world, whatever data they saw.

The dialogue's AI side separated two things a model could pick up. The first is the content of the data: facts, phrasings, conventions. The second is a set of dispositions that form during learning itself, which it called a "computational habitus", borrowing the sociologist Pierre Bourdieu's term for the ingrained ways upbringing shapes how a person moves through the world. Here it means a model's consistent way of approaching a problem, separate from what it knows. In its words: "culture isn't just input data - it's the emergent pattern of how information gets processed, weighted, and connected." Its illustration is hypothetical: two models might both "know" that correlation is not causation, yet one reaches for causal reasoning at once while the other defaults to pattern-matching.

The distinction is the useful part. If habit is just another word for data, the claim adds nothing; if it names something that survives a change of data, it can be wrong, which is what makes it worth examining. Our inference is that it becomes testable only once it says what counts as a habit: a difference in approach that persists across many kinds of problem, not a quirk of one answer.

That suggests a test. Hold the training data fixed, vary how the model learns (its architecture, the design of the network, or its training procedure), and check whether differences in approach are consistent across tasks. If runs on identical data always solve problems the same way, the habit idea is in trouble. If they reliably differ in the same ways, there is something to study. The dialogue proposed the converse, training models "on genuinely diverse cultural knowledge bases and seeing if they still converge"; ours keeps the data fixed and changes the learning.

The dialogue also raised the case against, and we take it seriously: the differences "might be pure anthropomorphic projection", and the framework "might be unfalsifiable". A habit that cannot be measured cannot be told from noise, and the dialogue supplies no measurement.

So we would put the argument in three parts:

- Training does more than store data. Whether it reliably produces distinct, repeatable habits is open, not established.
- Calling those habits "cultural" is a metaphor, useful for thinking about variety, not a claim that models have cultures.
- The next step is measurement: same data, different learning setups, many tasks, and a check that the differences hold.

This is an argument about what to test, not a report of a test. We have read the paper's abstract page, not the full text, and have not searched for newer measurements. If repeated runs on identical data show the same approach every time, the habit idea fails and the convergence picture stands.
