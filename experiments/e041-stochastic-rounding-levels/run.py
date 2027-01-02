# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e041: stochastic rounding and voting against nearest rounding, on a coarse-coupling Ising solver. See PLAN.md.

The contract (tools/replicate.mjs relies on it):
- Run with `uv run run.py`. Everything random draws from SEED (default 1).
- Result to RESULT_PATH (default result.json): metric, value, seed, killed.
- Also writes curve.csv (mean held-out accuracy by levels and method) for the figure.
"""

import itertools
import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)

D = 12
PROBLEMS = 100
NTRAIN, NTEST = 200, 2000
LEVELS = [3, 5, 9, 29]
VOTES = [1, 9, 33]
STATES = np.array(list(itertools.product([-1.0, 1.0], repeat=D)))  # 4096 x 12


def solve(Q, h):
    # minimise w.Q.w - 2 h.w over w in {-1,1}^D (exact, by enumeration)
    e = np.einsum("si,ij,sj->s", STATES, Q, STATES) - 2 * STATES @ h
    return STATES[np.argmin(e)]


def quantise(M, L, stochastic):
    half = (L - 1) / 2  # top integer level; levels are -half..half in steps of 1
    s = half / np.abs(M).max()
    v = M * s
    if stochastic:
        lo = np.floor(v)
        v = lo + (rng.random(v.shape) < (v - lo))
    else:
        v = np.round(v)
    return np.clip(v, -half, half) / s


def main():
    acc = {("float", 0): [], **{(m, L, K): [] for m in ("nearest", "vote") for L in LEVELS for K in (VOTES if m == "vote" else [1])}}
    for _ in range(PROBLEMS):
        A = rng.standard_normal((D, D))
        wstar = rng.choice([-1.0, 1.0], D)
        A = A / np.linalg.norm(A @ wstar)  # so x.w* has unit variance and +-1 weights are the right scale
        def make(n):
            x = rng.standard_normal((n, D)) @ A
            y = np.sign(x @ wstar)
            flip = rng.random(n) < 0.1
            return x, np.where(flip, -y, y)
        x, y = make(NTRAIN)
        xt, yt = make(NTEST)
        Q, h = x.T @ x / NTRAIN, x.T @ y / NTRAIN
        score = lambda w: float(np.mean(np.sign(xt @ w) == yt))
        acc[("float", 0)].append(score(solve(Q, h)))
        for L in LEVELS:
            # one shared scale for Q and h so the same integer grid serves both
            J = np.block([[Q, h[:, None]], [h[None, :], np.zeros((1, 1))]])
            def qsolve(stochastic):
                Jq = quantise(J, L, stochastic)
                Jq = np.triu(Jq) + np.triu(Jq, 1).T  # symmetric
                return solve(Jq[:D, :D], Jq[:D, D])
            acc[("nearest", L, 1)].append(score(qsolve(False)))
            ws = [qsolve(True) for _ in range(max(VOTES))]
            for K in VOTES:
                vote_pred = np.sign(sum(np.sign(xt @ w) for w in ws[:K]) + 1e-9)
                acc[("vote", L, K)].append(float(np.mean(vote_pred == yt)))
    mean = {k: float(np.mean(v)) for k, v in acc.items()}
    with open("curve.csv", "w") as f:
        f.write("levels,nearest,vote1,vote9,vote33,unquantised\n")
        for L in LEVELS:
            f.write(f"{L},{mean[('nearest', L, 1)]:.4f},{mean[('vote', L, 1)]:.4f},{mean[('vote', L, 9)]:.4f},{mean[('vote', L, 33)]:.4f},{mean[('float', 0)]:.4f}\n")
    gap5 = mean[("vote", 5, 33)] - mean[("nearest", 5, 1)]
    killed = not (gap5 >= 0.03)
    result = {
        "metric": "held-out accuracy of a 33-model vote minus nearest rounding, at 5 levels",
        "value": round(gap5, 4),
        "seed": SEED,
        "killed": bool(killed),
        "vote33_gap_to_unquantised_at_5_levels": round(mean[("float", 0)] - mean[("vote", 5, 33)], 4),
        "unquantised_accuracy": round(mean[("float", 0)], 4),
        "mean_accuracy": {f"{k[0]}-{k[1]}-{k[2]}" if len(k) == 3 else "float": round(v, 4) for k, v in mean.items()},
    }
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result, indent=2))


main()
