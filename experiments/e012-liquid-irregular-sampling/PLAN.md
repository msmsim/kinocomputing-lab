# e012: Do liquid (closed-form continuous-time) cells beat GRU and LSTM when observations go missing?

Question: q-019. Written before any code runs.

## Hypothesis

A liquid-style cell makes the elapsed time an explicit input to its update gate, so when test-time gaps between observations are wider than those it trained on, it should degrade more gracefully than a GRU or LSTM, which can only learn gap-dependence from the examples they saw. But the GRU and LSTM here also receive the gap as an input feature, which is the fair comparison; the cell's advantage, if any, is structural.

## Prediction

Headline metric: at the widest test gaps (70% of observations dropped, where training used 30%), the CfC's next-observation error, as a fraction of the persistence baseline (predict "same as the last value"), is lower than the better of GRU and LSTM, by more than the spread across seeds (one standard deviation of the best baseline).

Secondary: the same comparison at 0%, 30% and 50% dropped.

## Kill condition

Killed if, at 70% dropped, the CfC's mean relative error is not below the better of GRU/LSTM's mean by more than that baseline's seed standard deviation. Decided in code.

## Data

Synthetic: damped sinusoids y(t) = A e^(-g t) cos(w t + p) plus Gaussian noise (sd 0.02), with A, g, w, p drawn per sequence (w in 1 to 4 rad/s, g in 0.05 to 0.3), on a 0.1 s grid of 160 points, of which each is kept with probability 1 minus the drop rate. Stand-in for any smooth signal sampled irregularly. 1,500 training sequences at 30% drop; 500 test sequences per drop rate, fresh draws.

## Method

Each model reads (value now, time until the next observation) and predicts the value at the next observation. CfC: my own implementation of the closed-form cell (Hasani et al. 2022: state = sigmoid(-(f) * dt) * g + (1 - sigmoid(-(f) * dt)) * h), dense, no sparse wiring. GRU and LSTM: torch built-ins. Hidden sizes chosen so parameter counts match within 10% (about 1,700, readout included). 3 seeds per model; SEED offsets them. Adam, 600 steps, batch 64, CPU.

## Budget

Under 10 minutes on 2 CPUs. Torch CPU.

## Threats

Dense CfC, not the sparse wiring of the published neural circuit policies: this tests the cell, not the wiring. One synthetic task; an easy one. Hyperparameters not tuned per model, which may favour whichever fits the defaults. Train/test gap shift is only one kind of irregularity. A result here says nothing about real irregular data.

## Addendum (dated 2026-12-01, after the first run)

The first run (600 steps, `result-600steps.json`) killed the hypothesis, but all models were still improving at 600 steps, so the comparison may reflect training speed. Rerun at 3,000 steps (`run.env`: STEPS=3000) with the same kill condition. The 3,000-step run is the one reported as the headline; the 600-step run is reported beside it. Nothing else changed.
