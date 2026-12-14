---
kind: paradigm
question: q-004
paradigm: mortal-computation
pin: false
change_note: Added two results the entry missed (a replay of 2,457 measured devices and a tungsten-diselenide array) and stated plainly what remains untested; the GPU energy numbers are unchanged.
---

**Mortal computation: learning that lives and dies with its hardware**

Geoffrey Hinton's proposal: stop copying exact weights between identical digital machines; learn a model into one quirky analog device, cheap and low-power, and accept that it dies with it, passing knowledge on by teaching.

**Where it stands.** No mortal computer exists: nobody has learned a model into one device, taught a second, and measured energy against conventional training. The evidence is on the learning rule, and it favours analog hardware over GPUs. A [memristor experiment](https://arxiv.org/html/2601.09903) (up to 8,064 devices) reached 89.5% against 90.0% for backpropagation on a four-class task, stable for a month, though its multilayer step emulated multiplications in software. A [replay of measured trajectories](https://arxiv.org/abs/2610.27910) from 2,457 phase-change and memristor devices found a local rule matching backpropagation on one type (82.5% vs 82.2%, 59 times fewer write pulses) and beating it on the other (84.9% vs 31.5%): recorded devices, not closed-loop training. A [tungsten-diselenide array](https://scis.scichina.com/en/2026/229406.pdf) with modelled non-uniformity kept Forward-Forward near 78 to 81% on MNIST while backpropagation fell from 84% to 46%. On GPUs it reverses: a [near-1,000-run benchmark](https://arxiv.org/abs/2511.01061) found Forward-Forward used 4.1 to 6.3 times backpropagation's energy. Dropping backpropagation isn't cheaper by itself; the case rests on analog hardware tolerating its flaws. Figures are from abstracts, not full texts.

**What an outsider can use.** [PyTorch's Forward-Forward example](https://github.com/pytorch/examples/tree/main/mnist_forward_forward), the [device-replay code](https://github.com/INTEGNANO/LL-CwSG), Sandia's [CrossSim](https://github.com/sandialabs/cross-sim).

**What the lab could test.** Train on one noisy simulated crossbar, distil into a second with different flaws, compare with copying weights.

Checked 14 December 2026.
