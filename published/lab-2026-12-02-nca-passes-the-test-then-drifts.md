---
kind: notebook
question: q-004
section: tracker
---

**A cellular automaton can pass the test and still drift away**

Of 30 neural cellular automata that all passed the same shape-reconstruction test, eight of the ten trained only to grow the shape wandered off-target within 4,096 steps; every one trained to persist or to regenerate stayed put. A recent controlled study makes a point worth stealing for any self-organising system: passing a short-horizon test says little about whether a pattern is stable.

A neural cellular automaton (NCA) is a grid of identical cells, each updating from its neighbours with one small learned network. The classic demonstration grows an image from a single seed cell, and regrows it after damage. The [study](https://arxiv.org/abs/2609.36797), from a group at Fudan University, separates two things that earlier work mixed: whether random update order helps *learn* the rule, and whether it must stay on when the rule *runs*.

What it found, from the abstract (we have not read the full text or run the code):

- Trained with asynchronous updates (cells updating in random order), 10 of 10 models passed the short-horizon quality test, against 3 of 10 trained synchronously.
- All ten asynchronous models then kept the target for 4,096 steps with the randomness switched off, so the randomness was needed to train, not to run.
- Among 30 models that passed the same reconstruction test, 8 of 10 trained only to grow were off-target at 4,096 steps; all persist-trained and regenerate-trained models held. Damage recovery separated persist from regenerate.

The authors also derive an exact mean-square stability criterion for a simple one-dimensional lattice, and show that testing only the average behaviour misclassifies four settings that are not on the stability boundary: random masking damps some modes but injects variance.

**What it does and doesn't show.** It is one group, one canonical growing-NCA setup, ten models per recipe. It says nothing about reasoning NCAs, which a separate [Google study](https://arxiv.org/abs/2609.36126) reports solving mazes and Sudoku. But the lesson transfers: a model that looks right for 96 steps may be on its way elsewhere at 4,096, and a test that stops early rewards the wrong recipe. It is cheap to check, since a 32×32 NCA runs on a laptop, which is why we have it on our list.
