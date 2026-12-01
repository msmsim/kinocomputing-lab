---
kind: claim
question: q-019
pin: false
emphasis: discrete-continuous-seam
---

**A liquid-style neural cell did not cope better with wider gaps in the data**

In one small simulated test, a liquid-style (continuous-time) neural cell was no better than a standard GRU or LSTM at predicting a damped oscillation as observations went missing, and was worse when 70% were dropped: its error was 0.67 of what you get by repeating the last value, against 0.36 for the GRU and 0.43 for the LSTM. The models had about 2,000 parameters each, one data set, three random starts, and the liquid cell was our own untuned, dense version. In simulation only; an adversarial check narrowed the wording to this test. Evidence: [the experiment](https://github.com/msmsim/kinocomputing-lab/blob/main/experiments/e012-liquid-irregular-sampling/RESULTS.md).
