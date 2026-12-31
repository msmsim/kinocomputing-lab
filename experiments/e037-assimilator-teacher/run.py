# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e037: learned assimilator, trained on a wrong physics teacher vs on observations only.

Contract: SEED in, result.json out (RESULT_PATH), `killed` decided in code. See PLAN.md.
"""
import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
K, F_TRUE, DT, SUB, SD = 40, 8.0, 0.01, 5, 2.0
HALF = 3
F_WRONG, LAGS = 7.0, 4


def tend(x, F):
    return (np.roll(x, -1, -1) - np.roll(x, 2, -1)) * np.roll(x, 1, -1) - x + F


def step(x, F):  # one analysis interval, 0.05 time units
    for _ in range(SUB):
        k1 = tend(x, F); k2 = tend(x + DT / 2 * k1, F)
        k3 = tend(x + DT / 2 * k2, F); k4 = tend(x + DT * k3, F)
        x = x + DT / 6 * (k1 + 2 * k2 + 2 * k3 + k4)
    return x


def nudge(Y, F, g):
    xa = np.empty_like(Y); x = Y[0].copy()
    for t in range(len(Y)):
        xb = step(x, F) if t else x
        x = xb + g * (Y[t] - xb); xa[t] = x
    return xa


def feats(Y):
    T = len(Y)
    cols = []
    for l in range(LAGS):
        Yl = np.roll(Y, l, 0)
        for s in range(-HALF, HALF + 1):
            cols.append(np.roll(Yl, s, 1))
    st = [np.roll(Y, s, 1) for s in (-2, -1, 0, 1, 2)]
    cols += [st[i] * st[j] for i in range(5) for j in range(i, 5)]
    cols.append(np.ones_like(Y))
    X = np.stack(cols, -1)  # T, K, nf
    return X[LAGS:].reshape(-1, X.shape[-1])  # drop wrapped rows


def ridge(X, y, lam=1e-4):
    return np.linalg.solve(X.T @ X + lam * len(X) * np.eye(X.shape[1]), X.T @ y)


def rmse(a, b):
    return float(np.sqrt(np.mean((a - b) ** 2)))


def main(fw, lags, truth, Y1, Y2, clim):
    global F_WRONG, LAGS
    F_WRONG, LAGS = fw, lags
    tune = slice(8000, 8600)
    test = slice(8600, 11600)
    gains = (0.1, 0.2, 0.3, 0.5, 0.7)
    best_g = min(gains, key=lambda g: rmse(nudge(Y1[tune], F_WRONG, g), truth[tune]))
    best_g_right = min(gains, key=lambda g: rmse(nudge(Y1[tune], F_TRUE, g), truth[tune]))
    teacher = nudge(Y1, F_WRONG, best_g)
    teacher_right = nudge(Y1, F_TRUE, best_g_right)
    Xall = feats(Y1)  # row r <-> time r+LAGS
    def at(arr, sl):
        return arr[LAGS:].reshape(-1)[0:0] if False else arr[LAGS:]
    def rows(sl):
        a = max(sl.start, LAGS) - LAGS; b = sl.stop - LAGS
        return slice(a * K, b * K)
    ev = rows(test)
    ytrue = truth[LAGS:].reshape(-1)
    out = {}
    for N in (100, 500, 2000, 8000):
        tr = slice(LAGS, LAGS + N); r = rows(slice(LAGS, LAGS + N))
        res = {}
        for name, tgt in (("distilled_from_wrong_physics", teacher), ("obs_only", Y2), ("oracle_truth", truth)):
            w = ridge(Xall[r], tgt[LAGS:].reshape(-1)[r])
            res[name] = rmse(Xall[ev] @ w, ytrue[ev])
        out[str(N)] = res
    ref = {"obs_noise_sd": SD, "raw_obs": rmse(Y1[test], truth[test]),
           "nudging_wrong_F": rmse(teacher[test], truth[test]), "gain_wrong": best_g,
           "nudging_right_F": rmse(teacher_right[test], truth[test]), "gain_right": best_g_right}
    d, o = out["2000"]["distilled_from_wrong_physics"], out["2000"]["obs_only"]
    killed = bool(o >= 0.9 * d)
    return {"metric": "obs-only RMSE / distilled RMSE at N=2000 (vs truth)", "value": o / d,
              "seed": SEED, "killed": killed, "clim_sd": clim, "reference": ref, "rmse_vs_truth": out}



def gen():
    x = rng.normal(0, 1, K) + 3.0
    for _ in range(300):
        x = step(x, F_TRUE)
    T = 8000 + 3000 + 600
    truth = np.empty((T, K))
    for t in range(T):
        x = step(x, F_TRUE); truth[t] = x
    clim = float(truth.std())
    Y1 = truth + rng.normal(0, SD, truth.shape)
    Y2 = truth + rng.normal(0, SD, truth.shape)
    return truth, Y1, Y2, clim


truth, Y1, Y2, clim = gen()
primary = main(7.0, 4, truth, Y1, Y2, clim)
sweep = {}
for fw in (7.0, 5.0, 3.0):
    for lags in (4, 12):
        r = main(fw, lags, truth, Y1, Y2, clim)
        sweep[f"F_model={fw:g},window={lags}"] = {"reference": r["reference"], "rmse_vs_truth": r["rmse_vs_truth"]["2000"]}
primary["sweep_N2000"] = sweep
json.dump(primary, open(RESULT_PATH, "w"), indent=1)
print(json.dumps(primary, indent=1))
