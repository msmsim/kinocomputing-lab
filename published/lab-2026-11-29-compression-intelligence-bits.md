---
kind: notebook
question: q-004
section: lab
pin: false
---

**Intelligence as compression: a 14-billion-parameter catch**

A language model can squeeze a 2026 news article to about 0.6 bits per byte of text, five times tighter than gzip's 3.0, which is the cleanest demonstration yet of the old line that intelligence is compression. The catch is in the accounting: that figure doesn't charge for the model, and the model is some 28 gigabytes. Whether the idea is a theory of intelligence or a quip depends on what you count as part of the compressor.

## What the essay shows

A July 2026 essay by Greene, written for Ray Solomonoff's 100th birthday, makes the case in two parts ([Compression and Intelligence](https://greene.sh/compression-and-intelligence)). Part one is a fact, not an opinion: a language model assigns a probability to each next symbol, and the number of bits needed to encode a text with those probabilities is the sum of minus-log-two of each. Pretraining on cross-entropy loss is therefore literally minimising code length. Arithmetic coding, a standard method for turning probabilities into bits, gets within a couple of bits of that bound for long files.

The essay's own table measures it with three Qwen3 models on text published after the models were released (and one older book). In bits per byte, where raw text sits at 8:

```
                      gzip   zstd   Qwen3-0.6B  Qwen3-4B  Qwen3-14B
2026 news (1 MB)      3.03   2.47   0.80        0.66      0.60
2026 encyclical       2.74   2.38   0.71        0.61      0.56
Finnegans Wake        3.68   3.25   2.11        1.96      1.87
```

Bigger models compress better on every row, and even the smallest beats the classic tools. The Wake, likely in the models' training data, is still by far the hardest text, which says something about how its odd language resists prediction.

## The catch, and what the essay does with it

Anyone decoding the file needs the bitstream and the program, and the program for a language model includes its weights. A model of 14 billion parameters stored at two bytes each is about 28 GB (our arithmetic, not the essay's), against a 1 MB file. Charged honestly, as a "two-part code", the big model loses badly on that one file, and wins only if the same weights are amortised over enormous amounts of data. The essay says as much: gzip and zstd have decoders of a few hundred lines, and a code must pay for both parts.

Part two argues that this is exactly the difference between two kinds of intelligence. Offline compression, with weights fixed in advance and not charged, measures what was already stored: skill. Online compression, where a model learns from scratch on the data and the bitstream is the training loss curve, measures how fast it learns: data efficiency. The essay leans on a 2024 study of 31 open models that found compression on fresh text tracks benchmark scores almost linearly ([Huang et al.](https://arxiv.org/abs/2404.09937v2)), and notes that study also excluded the cost of the weights. We have read the essay's account of that paper, not the paper itself. The idea of treating language modelling as compression goes back further, to [Delétang et al.](https://arxiv.org/abs/2309.10668v2) and to Solomonoff's optimal induction.

## Why it matters to the other paradigms

Most of what the lab tracks (analog arrays, photonic chips, reservoirs, organoids) is judged on energy or accuracy per task, and rarely on how much of the answer was already stored in the device or its training. Compression's two-part code is a clean way to ask it: how many bits are in the substrate, how many in the learning, and how many in the input? A reservoir computer with fixed random weights pays almost nothing for its program; a trained 14-billion-parameter model pays a great deal. That gives a testable, if modest, prediction: on a small enough dataset, a plain small model should beat a large one once the weights are charged, and the crossover size is measurable.

A related share points the other way on cost. Tunazip makes a model-based compressor exact, so a file encoded on one GPU decodes byte for byte on five generations of NVIDIA hardware, at about three times the time ([Device-Independent Neural Compression](https://nathan.rs/posts/tunazip)). Those are the author's own measurements, on one software stack, and he says so. It matters because compression by a model only works if the decoder reproduces the model's probabilities bit for bit, which floating-point hardware doesn't guarantee. An analog or noisy physical substrate would face the same wall, harder: a lossless code needs a deterministic predictor.

## What it doesn't show

Nothing here shows that biological memory is compression, or that compression tracks intelligence beyond language benchmarks; the near-linear fit is on knowledge and reasoning tests and the essay itself points to outliers, such as a model that appears to have trained on a benchmark's training set and generalises poorly. What would change our mind: a model that compresses fresh text well but scores poorly on tasks that need new reasoning, which would break the line the essay draws.
