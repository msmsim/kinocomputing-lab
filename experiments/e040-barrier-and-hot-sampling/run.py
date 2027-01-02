# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e040: does sampling hotter and reweighting pay more when a barrier makes the coordinate a bit? See PLAN.md.

The contract (tools/replicate.mjs relies on it):
- Run with `uv run run.py`. Everything random draws from SEED (default 1).
- Result to RESULT_PATH (default result.json): metric, value, seed, killed.
- Also writes curve.csv (RMSE by barrier and temperature ratio) for the figure.
"""

import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)

BARRIERS = [2, 4, 6, 8]
RATIOS = [1.0, 1.5, 2.0, 3.0, 4.0, 6.0, 8.0, 12.0, 16.0]
CHAINS = 300
STEPS = 20000
STEP = 0.25


def U(x, B):
    return B * (x**2 - 1.0) ** 2 + 0.25 * x  # wells near -1 and +1, barrier about B, small tilt


def exact_right(B):
    x = np.linspace(-3, 3, 60001)
    w = np.exp(-(U(x, B) - U(x, B).min()))
    return float(w[x > 0].sum() / w.sum())


def run(B, r):
    x = np.full(CHAINS, -1.0)
    u = U(x, B)
    num = np.zeros(CHAINS)
    den = np.zeros(CHAINS)
    for _ in range(STEPS):
        xn = x + STEP * rng.standard_normal(CHAINS)
        un = U(xn, B)
        acc = np.log(rng.random(CHAINS)) < -(un - u) / r
        x = np.where(acc, xn, x)
        u = np.where(acc, un, u)
        w = np.exp(-u * (1.0 - 1.0 / r))
        num += w * (x > 0)
        den += w
    est = num / den
    return float(np.sqrt(np.mean((est - exact_right(B)) ** 2)))


def main():
    table = {B: [run(B, r) for r in RATIOS] for B in BARRIERS}
    with open("curve.csv", "w") as f:
        f.write("barrier," + ",".join(f"r{r}" for r in RATIOS) + "\n")
        for B in BARRIERS:
            f.write(f"{B}," + ",".join(f"{v:.4f}" for v in table[B]) + "\n")
    best = {B: RATIOS[int(np.argmin(table[B]))] for B in BARRIERS}
    gain = {B: table[B][0] / min(table[B]) for B in BARRIERS}
    killed = not (best[8] > 1.5 and min(table[8]) <= table[8][0] / 3.0)
    result = {
        "metric": "error ratio target/best at barrier 8 (higher = hot sampling helps more)",
        "value": round(gain[8], 3),
        "seed": SEED,
        "killed": bool(killed),
        "best_ratio_by_barrier": {str(B): best[B] for B in BARRIERS},
        "gain_by_barrier": {str(B): round(gain[B], 3) for B in BARRIERS},
        "rmse_at_target_by_barrier": {str(B): round(table[B][0], 4) for B in BARRIERS},
        "exact_right_well_probability": {str(B): round(exact_right(B), 4) for B in BARRIERS},
    }
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result, indent=2))


main()
