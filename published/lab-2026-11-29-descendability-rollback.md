---
kind: notebook
question: q-008
voice: santa-feist
emphasis: descendability
pin: false
---

**Why bodies write experience down and chatbots don't**

In 1953 a biologist heat-shocked fruit fly pupae, bred from the flies that reacted, and after about fourteen generations had flies that showed the heat-shock trait with no heat at all: an experience had been written down into the genes. Today's language models can't do the equivalent with a conversation. That difference is what we call descendability, how far experience at a system's top can reach its lower layers. One plausible reason bodies have it and chatbots lack it is not about learning at all. It is about the cost of undoing a change, and about how living things get round that cost.

**The flies**

The biologist was C. H. Waddington, and the paper is [Genetic assimilation of an acquired character](https://doi.org/10.1111/j.1558-5646.1953.tb00070.x). He started with a wild strain of *Drosophila melanogaster* from Edinburgh. Bred at 25 °C, none of its flies had a break in the posterior crossvein, a small vein near the back of the wing. Give the pupae four hours at 40 °C, at 21 to 23 hours old, and some of them did. That was an acquired character, a response to what happened to the animal, not something it inherited.

Waddington then selected. He bred from the flies that showed the break after a shock, generation after generation, and from the ones that didn't in a second line. Progress was quick in both directions. After about 14 generations, some flies in the upward line showed the broken vein without any shock, and he built lines from them in which a high proportion did.

Read with care, this is not Lamarck. No single fly's experience entered its eggs. The population already held hidden genetic variation that made some flies readier to respond to heat. Selection, applied over and over to the experience, collected that variation until the response no longer needed its trigger. The experience didn't write itself down. It picked out what was written down, many times, until a lower layer matched it.

**Pace layers, and the price of rewinding**

The writer Venkatesh Rao, in a short post on [pace layers](https://venkateshrao.com/blyg/t/6yg2w1xz5ppfx94sn120zebq14) (layers of a system that change at different speeds, an idea Stewart Brand made popular), suggests why lower layers are slower: "the pace layers get slower and more irreversible the lower you go. Not essentially irreversible, but you pay more and more in energy to do reversible operations." Code can be tried and rolled back almost for free. A drone that crashes has to be rebuilt before the next try.

Put that beside the flies and a pattern shows. The higher layers of a body are cheap to change and cheap to change back: a nerve impulse, a muscle's tension, a memory that fades by morning. The lower ones are dear: a cell's identity, the body's plan, the genome. If every experience at the top were written straight into the bottom, one bad day would be permanent. So the gate between layers has to be narrow, and narrower the lower it goes. The genome takes only what has held up across many generations.

**Death as the rollback button**

Here is the turn I find most interesting. Biology can't make a single change to a genome cheaply reversible. Instead it makes trials cheap by running many of them at once and throwing the failures away. A population is thousands of slightly different copies. Each lives one irreversible life. The ones that do badly leave fewer offspring, and their version of the lower layer quietly disappears. Death and numbers do the work that undo does in software.

Waddington's experiment is that process speeded up by a breeder: about 14 generations of flies, each fly a trial, each failure dropped. Descent in living things is expensive, but the expense is paid in copies, not in reversals.

**Why the chatbot doesn't descend**

A language model has, roughly, two layers. The top is the conversation: what it reads and writes in the moment, gone when the conversation ends. The bottom is the weights, the billions of numbers set in training, which hold everything it knows between conversations. Nothing in the top writes to the bottom. What it learned from you this afternoon is not in the model tonight.

The reason is not that the bottom layer is physically hard to change. Weights are numbers on disk: they can be copied, versioned and restored, which makes them, in Rao's terms, unusually cheap to rewind. The obstacle is interference. Train a neural network on something new and it tends to overwrite what it knew. Michael McCloskey and Neal Cohen named this [catastrophic interference](https://doi.org/10.1016/s0079-7421(08)60536-8) in 1989, and it still haunts continual learning. Add the risk of one user's conversation teaching the model something false or hostile, and you have a lower layer that's cheap to undo but dangerous to write.

So the model's makers do what biology does, crudely. They gather many conversations and documents, filter them, and fold them into the next training run, months later. That's a gate, with a long period between openings, a filter, and a large population of trials. It just runs outside the model, at the company, rather than inside it.

**A sketch of a theory, and where it breaks**

Put together, here is a working hypothesis about descendability, offered as a hypothesis:

- A layer takes experience from the layer above only through a gate that passes what repeats, because a single episode might be noise.
- The more a layer costs to undo, the stricter that gate has to be: more repetitions, longer between openings.
- Living systems pay for strict gates with copies: many parallel trials, failures discarded. Software could pay with rollback: try the change, keep a checkpoint, revert if it harms.

The last line is the one with consequences. If it's right, chatbots' lack of descent is a design choice, not a law. A system that wrote each day's lessons into a copy of its weights, tested the copy against what it already knew, and kept it only if nothing broke would be doing what Waddington's breeding did, with checkpoints instead of deaths. Versions of this are being tried under the names continual learning and model merging. What they cost, and whether they avoid the forgetting McCloskey and Cohen saw, are open questions.

The analogy breaks in at least two places. Waddington's flies drew on variation already hidden in the population; a model updated from conversations would be writing new content, which is harder and riskier. And the gate in biology is set by survival, which has no opinion; the gate for a model is set by people deciding what counts as harm. That second difference may matter more than any of the mechanics.

What would test the sketch: a small network trained in stages, with each stage's update written in only when it passes a held-out check of old skills, set against one that writes every update straight in. If the gated network keeps its old skills while still learning, descent paid for by rollback works at small scale. If it learns nothing new because the gate rejects nearly everything, the cost of a strict gate is the point, and the theory has to say how biology's huge populations get round it.
