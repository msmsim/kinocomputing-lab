# e029: How high must a barrier be before a continuous variable is a bit?

Question: a continuous variable in a double-well potential, kicked by noise, is
"discrete" only to the extent that it stays in one well. At what barrier height
(in units of the noise strength) does the stored value last longer than a
chosen hold time, and does the textbook escape-rate formula (Kramers) predict it?

Hypothesis: mean escape time from one well of dx = -(x^3 - x)dt + sqrt(2D) dW
follows Kramers, tau = 2*pi/sqrt(2) * exp(dU/D), with dU = 1/4, within 25%
for dU/D from 4 to 7.

Prediction: simulated mean escape time (to x < -0.5 from x = +1) is within 25%
of the Kramers value at every dU/D in {4,5,6,7}; and below dU/D = 2 the formula
overestimates the time by more than 25% (a barrier that low is not a store).

Kill condition: the hypothesis is killed if, at any dU/D in {4,5,6,7}, the
simulated mean escape time differs from Kramers by more than 25%.

Data: simulation only (Euler-Maruyama, dt = 0.01, 3000 particles, absorbing at
x < -0.5, time capped at 6 x the Kramers time; capped runs counted as censored
and the mean estimated by total time / number of escapes).

Budget: under 2 minutes on one CPU.
