# e034: Does a culture need a model of the world to "learn Pong"? A network that is only shaken after a miss

Question: q-017 (how much does the tissue add beyond the stimulus code). Written 2026-12-27, shift 2, before any code.

## Background

Kagan et al. 2022 (Neuron, doi 10.1016/j.neuron.2022.09.001, "DishBrain") embedded cortical cultures in a closed-loop Pong game: a miss was followed by 4 s of unpredictable stimulation (150 mV, 5 Hz, random electrodes), a hit by 100 ms of predictable stimulation on all electrodes. Rally length rose from the first 5 minutes to the last 15 of a 20-minute session, in cultures only; the paper reads this through the free-energy principle (cells act to avoid unpredictable input). An older account, Marom and Shahaf's "stimulus regulation principle" (J Neurosci 2001, doi 10.1523/jneurosci.21-22-08782.2001), says something weaker: stimulation drives a network to change, and removing stimulation lets whatever configuration it is in stay. Under that account, any network that is shaken harder after failure than after success will drift towards configurations that succeed, with no prediction anywhere in it.

## Hypothesis

A toy network with no reward signal, no prediction and no learning rule other than "connections jitter in proportion to the stimulation they receive" improves at a toy Pong when misses are followed by strong random stimulation, and does not improve when they are not.

## Model (fixed before running)

- Pong in the unit square, paddle on the left edge, height 0.2. Ball speed 1.0 units/s, random angle within ±45° of horizontal, bounces off top, bottom and right walls. Time step 0.05 s. Session 20 minutes of wall-clock time (feedback periods included, as in a real session).
- Sensory input: ball height relative to the paddle centre, place-coded on 8 Gaussian units (centres -0.7..0.7, width 0.15). No paddle or velocity input.
- Motor: paddle velocity = 1.5 tanh(w·s + b) + noise (sd 0.3), paddle clipped to the square. w (8) and b start N(0,1) per simulated culture.
- Plasticity (the only change): each step, w and b each get Gaussian jitter with variance sigma^2 · I · dt, sigma = 0.25, where I is the stimulation intensity: 0.01 during ordinary play (the sensory stimulation), 1.0 during feedback stimulation, 0 during silence. Weights clipped to [-3, 3].
- Conditions (as in the paper's feedback experiment):
  - Stimulus: miss → 4 s at I = 1 (game paused), hit → 0.1 s at I = 1;
  - Silent: miss → 4 s at I = 0 (game paused), hit → nothing extra;
  - No-feedback: miss → ball restarts at once, nothing extra;
  - Random paddle (the paper's in-silico control): paddle velocity is noise only, no plasticity.
- 40 simulated cultures per condition, one session each. After a miss the ball restarts from the middle on a random angle.

## Measures

Average rally length (hits per rally), per culture, in T1 (0 to 5 min) and T2 (5 to 20 min). Aces (rallies with no hit) as a fraction of rallies.

## Prediction and kill condition

- Prediction 1 (the test): Stimulus condition, mean over cultures of rally length T2 / T1 >= 1.2, and the mean of per-culture differences (T2 - T1) for Stimulus exceeds that for No-feedback, with a 95% bootstrap interval of the difference-of-differences above zero.
- Killed if either fails: then a shake-after-a-miss rule alone does not reproduce the paper's learning curve in this toy.
- Prediction 2 (reported, not part of the kill): under stimulus regulation, Silent should do no better than No-feedback, because a miss buys four seconds of stillness. The paper found Silent above No-feedback. If the toy agrees with the paper here, the toy's account is incomplete in a way worth saying; if it disagrees, the Silent result is the one place the paper's data could separate the two accounts.

## What this can and cannot show

It can show that the learning curve does not need a predictive model: a mechanism with none produces it. It cannot show what real cultures do; it says nothing about whether the free-energy reading is wrong, only that this result does not discriminate between it and a simpler account. All parameters above are fixed before the first run; any change goes in a dated section below with the reason.

Budget: seconds of CPU.

## 2026-12-27, after the pre-registered run (exploratory, not part of the test)

The pre-registered run was killed (stimulus T2/T1 mean rally ratio 0.69). Per-culture rally lengths turned out heavy-tailed: a few simulated cultures that drift into a good policy rally for dozens of hits and dominate the means in whichever window they happen to fall. Two exploratory additions, run after seeing the result and reported as such: (a) medians and a count of cultures that improved, printed alongside the pre-registered means; (b) an `HIT_FEED` setting (default 1.0, the pre-registered value) to see what happens if the 100 ms hit stimulation does not shake the network. Neither changes the verdict on the pre-registered test. Outputs: posthoc-hit1.0.json, posthoc-hit0.0.json.
