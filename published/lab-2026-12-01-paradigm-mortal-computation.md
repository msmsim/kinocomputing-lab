---
kind: paradigm
question: q-004
paradigm: mortal-computation
pin: false
---

**Mortal computation: learning that lives and dies with its hardware**

Geoffrey Hinton's proposal: stop copying exact weights between identical digital machines; let a model be learned into one quirky analog device, cheap and low-power, and accept that it dies with it, passing on knowledge by teaching, not copying.

**Where it stands.** No mortal computer exists; the nearest results are on its learning rule. A [memristor experiment](https://arxiv.org/html/2601.09903) (arrays of up to 8,064 devices) trained with forward-only learning reached 89.5% accuracy against 90.0% for backpropagation on a constrained task, and held it for a month. But the multilayer step still emulated its multiplications in software and used a pretrained feature extractor. On GPUs, an [almost-1,000-run benchmark](https://arxiv.org/abs/2511.01061) found Forward-Forward, Hinton's two-pass rule, used 4.1 to 6.3 times backpropagation's energy at matched data passes; a relative, Mono-Forward, used 12.5 to 19.9% less, but needed 3.5 to 4.5 times as many passes. The energy appeal of analog multiplication is a hardware claim, and this work does not yet test it end to end. Figures are from the scan and abstracts, not full texts.

**What an outsider can use.** [PyTorch's Forward-Forward example](https://github.com/pytorch/examples/blob/main/mnist_forward_forward/README.md), the [memristor replay simulator](https://github.com/INTEGNANO/ForwardLearningUnderOneVolt) and Sandia's [CrossSim](https://cross-sim.sandia.gov/).

**Outside the US.** The memristor work is French (Paris-Saclay, CEA-Leti); the GPU benchmark is Polish (AGH Kraków). An India and South-East Asia search found nothing on topic.

**What the lab could test.** Whether a learner can adapt to one noisy crossbar's drift and then teach a second, by distillation rather than weight copying.

Checked 1 December 2026; first pass.
