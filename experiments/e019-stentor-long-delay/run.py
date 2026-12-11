# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "scipy"]
# ///
"""e019: delay and sample size needed to separate a decaying cascade from a permanent store. See PLAN.md.
SEED in, result.json out, killed decided in code."""
import json, os
import numpy as np
from scipy.optimize import least_squares

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
SD = 0.3
DELAYS_H = np.array([0.25, 0.5, 1, 2, 4, 8, 24.0])
NCELL = 30
LONG_D = {"2d": 48.0, "7d": 168.0, "14d": 336.0, "30d": 720.0}
REPS = 100

def cascade(D, tau_max_h, A=1.0, k=4):
    taus = np.geomspace(1.0, tau_max_h, k)
    return A * np.mean(np.exp(-np.asarray(D)[..., None] / taus), axis=-1)

def store(D, A, c, tau):
    return A * (c + (1 - c) * np.exp(-np.asarray(D) / tau))

def noisy_curve(f):
    # mean of NCELL noisy cells at each delay
    return f(DELAYS_H) + rng.normal(0, SD / np.sqrt(NCELL), DELAYS_H.shape)

def fit_store(y):
    best = None
    for tau0 in (1, 5, 20):
        for c0 in (0.0, 0.3):
            r = least_squares(lambda p: store(DELAYS_H, *p) - y, [0.8, c0, tau0],
                              bounds=([0, 0, 0.1], [1, 1, 500]))
            if best is None or r.cost < best.cost:
                best = r
    return best.x

def store2(D, A, c, t1, t2):
    D = np.asarray(D)
    return A * (c + (1 - c) * 0.5 * (np.exp(-D / t1) + np.exp(-D / t2)))

def fit_store2(y):
    best = None
    for t1, t2 in ((1, 10), (2, 40), (0.5, 5)):
        for c0 in (0.0, 0.3):
            r = least_squares(lambda p: store2(DELAYS_H, *p) - y, [0.8, c0, t1, t2],
                              bounds=([0, 0, 0.1, 0.1], [1, 1, 500, 500]))
            if best is None or r.cost < best.cost:
                best = r
    return best.x

def fit_cascade(y):
    best = None
    for t0 in (100, 1000, 5000):
        r = least_squares(lambda p: cascade(DELAYS_H, p[0], p[1]) - y, [t0, 0.8],
                          bounds=([2, 0], [20000, 1]))
        if best is None or r.cost < best.cost:
            best = r
    return best.x

def n_per_arm(gap):
    gap = max(abs(gap), 1e-9)
    return 2 * (1.96 + 0.84) ** 2 * SD ** 2 / gap ** 2

out = {}
for tm_d in (3, 10, 30, 100):
    tm = tm_d * 24.0
    truth = lambda D: cascade(D, tm)
    gaps = {k: [] for k in LONG_D}
    for _ in range(REPS):
        p = fit_store(noisy_curve(truth))
        for k, D in LONG_D.items():
            gaps[k].append(float(truth(D) - store(D, *p)))
    out[f"cascade_truth_tau{tm_d}d"] = {k: float(np.median(n_per_arm(np.median(np.abs(v))))) for k, v in gaps.items()}
# reverse: truth = permanent store c=0.3
truth2 = lambda D: store(D, 0.9, 0.3, 4.0)
gaps = {k: [] for k in LONG_D}
for _ in range(REPS):
    p = fit_cascade(noisy_curve(truth2))
    for k, D in LONG_D.items():
        gaps[k].append(float(truth2(D) - cascade(D, p[0], p[1])))
out["store_truth_c0.3"] = {k: float(n_per_arm(np.median(np.abs(v)))) for k, v in gaps.items()}
# sensitivity: a more flexible permanent store (two fast timescales), cascade truth
sens = {}
for tm_d in (30, 100):
    tm = tm_d * 24.0
    truth = lambda D: cascade(D, tm)
    gaps = {k: [] for k in LONG_D}
    for _ in range(REPS):
        p = fit_store2(noisy_curve(truth))
        for k, D in LONG_D.items():
            gaps[k].append(float(truth(D) - store2(D, *p)))
    sens[f"cascade_truth_tau{tm_d}d_vs_two_timescale_store"] = {k: float(n_per_arm(np.median(np.abs(v)))) for k, v in gaps.items()}
out["sensitivity"] = sens
# short-delay gap for context: mean abs difference over the fitted delays for tau30
p = fit_store(noisy_curve(lambda D: cascade(D, 720.0)))
short_gap = float(np.max(np.abs(cascade(DELAYS_H, 720.0) - store(DELAYS_H, *p))))

n30_7_fwd = out["cascade_truth_tau30d"]["7d"]
n30_7_rev = out["store_truth_c0.3"]["7d"]
n100_7 = out["cascade_truth_tau100d"]["7d"]
killed = bool(n30_7_fwd > 50 or n30_7_rev > 50)
res = {"metric": "cells_per_arm_to_separate_at_7d_tau30d", "value": float(max(n30_7_fwd, n30_7_rev)),
       "seed": SEED, "killed": killed, "n_per_arm": out, "fit_gap_max_short_delays": short_gap,
       "tau100_7d_above_50": bool(n100_7 > 50)}
json.dump(res, open(RESULT_PATH, "w"), indent=1)
print(json.dumps(res, indent=1))
