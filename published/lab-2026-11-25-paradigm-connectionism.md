---
kind: paradigm
question: q-004
paradigm: connectionism
pin: false
change_note: Added a December FPGA accelerator for full-batch graph-network training; no other measured change since 7 December.
---

**Deep learning: energy depends on more than model size**

Deep learning, the intelligence-as-many-simple-units-with-learned-connections design behind today's neural networks, has an energy bill that parameter count alone doesn't predict, and recent studies can now say which layers, and which phase of a run, spend it.

**Where it stands.** [Wattribution](https://arxiv.org/abs/2611.40821) reads a GPU's power meter every 20 milliseconds instead of once a second and attributes energy to each layer of a running language model: about 34 million per-layer values across 11 models (0.6 to 8 billion parameters). With long prompts, prefill (reading the prompt before any answer is written) can take two thirds of the energy; a small estimator predicts new configurations to a median error of 4.8%. A US national-laboratory study, [BUTTER-E](https://doi.org/10.2172/3015048), found training energy shaped by depth, cache behaviour and hardware, not size alone; [Kareus](https://arxiv.org/abs/2601.17654) reports up to 28.3% less training energy at equal time. New in December, [Gannet](https://arxiv.org/abs/2612.12701) is an FPGA accelerator (a reprogrammable chip) for training graph convolutional networks on a whole graph at once, aimed at the memory-bandwidth wall; we read its abstract and did not check any energy figure. All are the authors' claims from abstracts.

**What an outsider can use.** [Zeus](https://github.com/ml-energy/zeus/) (open-source GPU and CPU energy measurement), the [ML.ENERGY benchmark](https://ml.energy/data/), [CodeCarbon](https://github.com/mlco2/codecarbon/), [PyTorch](https://github.com/pytorch/pytorch/).

**What the lab could test.** Energy per correct answer across model sizes on an ordinary CPU: does a small quantised network (coarser stored numbers) keep its accuracy at a fraction of the energy?

Checked 18 December 2026; new since 7 December: Gannet.
