# e041: how few coupling levels can an Ising solver have, if it rounds at random?

Question: q-004 (paradigm watch); the seam between discrete and continuous.
Written before the first run.

## Hypothesis

A December preprint (arXiv 2612.47238, abstract read) trains binary-weight
classifiers on an Ising chip whose couplings take 29 integer levels, using
stochastic rounding and a vote among many models. In a software toy of the
same recipe, random rounding keeps the answer right on average, so a vote among
models should recover most of the accuracy lost to coarse levels, down to
very few levels, while rounding to the nearest level should lose it as
the levels fall.

## Prediction

On 100 random binary-weight problems (12 weights, correlated features),
with 5 coupling levels: (a) a vote of 33 stochastically rounded models is
within 2 percentage points of the unquantised solution's held-out accuracy;
(b) nearest rounding is at least 3 points worse than the vote.

## Kill condition

`killed: true` if, at 5 levels, the vote beats nearest rounding by less
than 3 percentage points (mean over problems).

## Data

Synthetic. Features x = z A, z standard normal (12 dims), A a random mixing
matrix so features are correlated; labels sign(x . w*) with random w* in
{-1,+1}^12 and 10% flipped. 200 training and 2,000 test examples per
problem. The least-squares objective over w in {-1,+1}^12 is an Ising energy
with couplings from x^T x and fields from x^T y; it is solved exactly by
enumerating all 4,096 states. Couplings and fields are scaled so the largest
magnitude maps to the top level, then rounded to L symmetric integer levels
(L = 3, 5, 9, 29), by nearest or by stochastic rounding. The vote: K = 1, 9 or
33 stochastically rounded problems, each solved, and their predictions voted.

## Budget

Under two minutes, one CPU.

## Dated change (2027-01-02, after the first run)

The first run's unquantised solver scored only 0.58 held-out accuracy: the
data's scale made weights of plus or minus one the wrong size for the
least-squares objective, so the toy was broken, not the method. The mixing
matrix is now scaled so that the features' projection on the true weights
has unit variance. Prediction and kill condition are unchanged; the first
run's numbers are discarded, and this correction is the only one.
