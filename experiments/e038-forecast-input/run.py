# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e038: learned assimilator given the wrong-physics background forecast.

Contract: SEED in, result.json out (RESULT_PATH), `killed` decided in code. See PLAN.md.
"""
import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
K, F_TRUE, DT, SUB, SD, LAGS, HALF = 40, 8.0, 0.01, 5, 2.0, 4, 3


def tend(x, F):
    return (np.roll(x, -1, -1) - np.roll(x, 2, -1)) * np.roll(x, 1, -1) - x + F


def step(x, F):
    for _ in range(SUB):
        k1 = tend(x, F); k2 = tend(x + DT / 2 * k1, F)
        k3 = tend(x + DT / 2 * k2, F); k4 = tend(x + DT * k3, F)
        x = x + DT / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
    return x


def nudge(Y, F, g):
    """returns analyses and the background forecasts that preceded them"""
    xa = np.empty_like(Y); xb_all = np.empty_like(Y); x = Y[0].copy()
    for t in range(len(Y)):
        xb = step(x, F) if t else x
        xb_all[t] = xb
        x = xb + g * (Y[t] - xb); xa[t] = x
    return xa, xb_all


def stencil(A, lags=1):
    cols = []
    for l in range(lags):
        Al = np.roll(A, l, 0)
        for s in range(-HALF, HALF + 1):
            cols.append(np.roll(Al, s, 1))
    return cols


def feats(Y, B):
    cols = stencil(Y, LAGS) + stencil(B, 1)
    sy = [np.roll(Y, s, 1) for s in (-2, -1, 0, 1, 2)]
    sb = [np.roll(B, s, 1) for s in (-2, -1, 0, 1, 2)]
    cols += [sy[i] * sy[j] for i in range(5) for j in range(i, 5)]
    cols += [sb[i] * sb[j] for i in range(5) for j in range(i, 5)]
    cols += [sy[2] * sb[2]]
    cols.append(np.ones_like(Y))
    X = np.stack(cols, -1)
    return X[LAGS:].reshape(-1, X.shape[-1])


def ridge(X, y, lam=1e-4):
    return np.linalg.solve(X.T @ X + lam * len(X) * np.eye(X.shape[1]), X.T @ y)


def rmse(a, b):
    return float(np.sqrt(np.mean((a - b) ** 2)))


def gen():
    x = rng.normal(0, 1, K) + 3.0
    for _ in range(300):
        x = step(x, F_TRUE)
    T = 8000 + 3000 + 600
    truth = np.empty((T, K))
    for t in range(T):
        x = step(x, F_TRUE); truth[t] = x
    Y1 = truth + rng.normal(0, SD, truth.shape)
    Y2 = truth + rng.normal(0, SD, truth.shape)
    return truth, Y1, Y2


def run(fw, truth, Y1, Y2, N=2000):
    tune = slice(8000, 8600); test = slice(8600, 11600)
    gains = tuple(np.round(np.arange(0.05, 0.95, 0.05), 2))
    g = min(gains, key=lambda g: rmse(nudge(Y1[tune], fw, g)[0], truth[tune]))
    A, B = nudge(Y1, fw, g)
    X = feats(Y1, B)
    def rows(a, b): return slice((a - LAGS) * K, (b - LAGS) * K)
    tr = rows(LAGS, LAGS + N); ev = rows(test.start, test.stop)
    yt = truth[LAGS:].reshape(-1)
    res = {}
    for name, tgt in (("copy_teacher", A), ("obs_only", Y2), ("oracle_truth", truth)):
        w = ridge(X[tr], tgt[LAGS:].reshape(-1)[tr])
        res[name] = rmse(X[ev] @ w, yt[ev])
    # ablation: same features without the forecast columns (stencil of Y1 over LAGS, products of Y1, bias)
    nb = (2 * HALF + 1) * LAGS
    keep = list(range(nb)) + list(range(nb + 2 * HALF + 1, nb + 2 * HALF + 1 + 15)) + [X.shape[1] - 1]
    w = ridge(X[tr][:, keep], Y2[LAGS:].reshape(-1)[tr])
    res["obs_only_no_forecast"] = rmse(X[ev][:, keep] @ w, yt[ev])
    # fixed optimal blend: two-weight regression of Y2 on [forecast, reading] at the same site
    Yc = Y1[LAGS:].reshape(-1); Bc = B[LAGS:].reshape(-1)
    Z = np.stack([Bc, Yc], 1)
    w2 = ridge(Z[tr], Y2[LAGS:].reshape(-1)[tr], 1e-8)
    res["fixed_blend_obs_trained"] = rmse(Z[ev] @ w2, yt[ev])
    res["teacher"] = rmse(A[test], truth[test])
    Ar, _ = nudge(Y1, F_TRUE, min(gains, key=lambda g: rmse(nudge(Y1[tune], F_TRUE, g)[0], truth[tune])))
    res["right_physics_nudging"] = rmse(Ar[test], truth[test])
    res["raw_readings"] = rmse(Y1[test], truth[test])
    res["gain"] = g
    return res


truth, Y1, Y2 = gen()
prim = run(5.0, truth, Y1, Y2)
sweep = {f"F_model={fw:g}": run(fw, truth, Y1, Y2) for fw in (7.0, 3.0)}
ratio = prim["obs_only"] / prim["teacher"]
out = {"metric": "obs-only RMSE / teacher RMSE at N=2000, teacher F=5 (vs truth)", "value": ratio,
       "seed": SEED, "killed": bool(ratio >= 0.95), "primary_F5": prim, "sweep": sweep,
       "copy_over_teacher": prim["copy_teacher"] / prim["teacher"]}
json.dump(out, open(RESULT_PATH, "w"), indent=1)
print(json.dumps(out, indent=1))
