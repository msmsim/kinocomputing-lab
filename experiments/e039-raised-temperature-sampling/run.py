# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e039: does sampling at a raised temperature and reweighting beat sampling at the target temperature, and where is the best temperature? See PLAN.md.

The contract (tools/replicate.mjs relies on it):
- Run with `uv run run.py`. Everything random draws from SEED (default 1).
- Result to RESULT_PATH (default result.json): metric, value, seed, killed.
- Also writes curve.csv (median mean-KL by temperature ratio) for the figure.
"""

import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)

N_STATES = 8
N_LANDSCAPES = 100
N_SAMPLES = 5000
REPS = 200
RATIOS = np.round(np.arange(1.0, 6.01, 0.25), 2)  # sampling temperature / target temperature


def boltz(E, T):
    w = np.exp(-(E - E.min()) / T)
    return w / w.sum()


def mean_kl(E, ratio):
    p = boltz(E, 1.0)
    q = boltz(E, ratio)
    counts = rng.multinomial(N_SAMPLES, q, size=REPS)
    est = counts * (p / q)
    est = est / est.sum(axis=1, keepdims=True)
    est = np.maximum(est, 1e-12)
    return float(np.mean(np.sum(p * np.log(p / est), axis=1)))


def main():
    curves = np.zeros((N_LANDSCAPES, len(RATIOS)))
    for i in range(N_LANDSCAPES):
        E = rng.uniform(0.0, 4.0, N_STATES)  # energies in units of the target k_B T
        for j, r in enumerate(RATIOS):
            curves[i, j] = mean_kl(E, r)
    best = RATIOS[np.argmin(curves, axis=1)]
    med_best = float(np.median(best))
    frac_above_1 = float(np.mean(best > 1.0))
    frac_above_2 = float(np.mean(best > 2.0))
    gain = float(np.median(curves[:, 0] / curves.min(axis=1)))
    med_curve = np.median(curves / curves[:, [0]], axis=0)
    with open("curve.csv", "w") as f:
        f.write("ratio,median_kl_relative_to_target\n")
        for r, v in zip(RATIOS, med_curve):
            f.write(f"{r},{v:.4f}\n")
    killed = not (med_best > 2.0)  # PLAN.md: killed if the median best ratio is not above 2
    result = {
        "metric": "median best sampling-temperature ratio (1 = target)",
        "value": med_best,
        "seed": SEED,
        "killed": bool(killed),
        "fraction_of_landscapes_best_above_1": frac_above_1,
        "fraction_of_landscapes_best_above_2": frac_above_2,
        "median_error_gain_best_vs_target": gain,
        "n_landscapes": N_LANDSCAPES,
    }
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result, indent=2))


main()
