---
kind: paradigm
question: q-004
paradigm: mortal-computation
pin: false
change_note: Added who is working on the learning rule in China and Europe since the last pass, and the open code; no new hardware measurement since 14 December, and the figures are unchanged.
---

**Mortal computation: learning that dies with its hardware**

Geoffrey Hinton's proposal: stop copying exact weights between identical digital machines; learn a model into one quirky, low-power analog device, accept that it dies with it, and pass knowledge on by teaching.

**Where it stands.** No mortal computer exists: nobody has learned a model into one device, taught a second, and measured energy against conventional training. The evidence is on the learning rule, and it favours analog hardware. A [memristor experiment](https://arxiv.org/html/2601.09903) (up to 8,064 devices) reached 89.5% against 90.0% for backpropagation on a four-class task, though its multilayer step emulated multiplications in software. A [replay of measured trajectories](https://arxiv.org/abs/2610.27910) from 2,457 devices found a local rule matching or beating backpropagation on both device types. A [tungsten-diselenide array](https://scis.scichina.com/en/2026/229406.pdf) with modelled non-uniformity kept Forward-Forward near 78 to 81% on MNIST while backpropagation fell from 84% to 46%. On GPUs it reverses: a [near-1,000-run benchmark](https://arxiv.org/abs/2511.01061) found Forward-Forward used 4.1 to 6.3 times backpropagation's energy. Figures from abstracts.

**Who is working on it.** Mostly software so far: China ([Neural Networks](https://doi.org/10.1016/j.neunet.2026.108765), [NeurIPS](https://doi.org/10.52202/085713-0006)) and Spain ([spiking networks](https://doi.org/10.1016/j.asoc.2026.116991)), on making Forward-Forward competitive; titles and summaries read only.

**What an outsider can use.** [PyTorch's Forward-Forward example](https://github.com/pytorch/examples/tree/main/mnist_forward_forward) and Sandia's [CrossSim](https://github.com/sandialabs/cross-sim).

**What the lab could test.** Train on one noisy simulated crossbar, distil into a second with different flaws, compare with copying weights.

Checked 15 December 2026.
