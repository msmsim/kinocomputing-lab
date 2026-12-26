# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e033: hybrid forecasting regimes on Lorenz-96 with wrong forcing. See PLAN.md.

Contract: SEED in, result.json out (RESULT_PATH), `killed` decided in code.
"""
import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
K, J, F_TRUE, F_MODEL, DT, SUB = 40, 8, 10.0, 10.0, 0.01, 5
C, B, H, DTT = 10.0, 10.0, 1.0, 0.005


def tend(x, F):
    return (np.roll(x, -1, -1) - np.roll(x, 2, -1)) * np.roll(x, 1, -1) - x + F


def rk4(x, F):
    k1 = tend(x, F); k2 = tend(x + DT / 2 * k1, F)
    k3 = tend(x + DT / 2 * k2, F); k4 = tend(x + DT * k3, F)
    return x + DT / 6 * (k1 + 2 * k2 + 2 * k3 + k4)


def tend2(x, y):
    dx = tend(x, F_TRUE) - (H * C / B) * y.reshape(K, J).sum(-1)
    yy = y
    dy = -C * B * np.roll(yy, -1) * (np.roll(yy, -2) - np.roll(yy, 1)) - C * yy + (H * C / B) * np.repeat(x, J)
    return dx, dy


def step_true(x, y):
    for _ in range(10):
        k1 = tend2(x, y); k2 = tend2(x + DTT / 2 * k1[0], y + DTT / 2 * k1[1])
        k3 = tend2(x + DTT / 2 * k2[0], y + DTT / 2 * k2[1]); k4 = tend2(x + DTT * k3[0], y + DTT * k3[1])
        x = x + DTT / 6 * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0])
        y = y + DTT / 6 * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1])
    return x, y


def step(x, F):  # one forecast interval (0.05 time units)
    for _ in range(SUB):
        x = rk4(x, F)
    return x


def feats_rich(x, extra=None):
    # all pairwise products of the 5-point stencil, plus the stencil and a bias
    st = [np.roll(x, s, -1) for s in (2, 1, 0, -1, -2)]
    cols = st + [st[i] * st[j] for i in range(5) for j in range(i, 5)]
    if extra is not None:
        cols.append(extra.reshape(x.shape))
    cols.append(np.ones_like(x))
    return np.stack(cols, -1).reshape(-1, len(cols))


def feats(x, extra=None):
    # local stencil, same weights at every site: x[i-2..i+2] and a few products
    cols = [np.roll(x, s, -1) for s in (2, 1, 0, -1, -2)]
    cols += [np.roll(x, 1, -1) * np.roll(x, -1, -1), np.roll(x, 1, -1) * np.roll(x, 2, -1),
             np.roll(x, -1, -1) * np.roll(x, 2, -1)]
    if extra is not None:
        cols.append(extra.reshape(x.shape))
    cols.append(np.ones_like(x))
    return np.stack(cols, -1).reshape(-1, len(cols))


def ridge(X, y, lam=1e-3):
    A = X.T @ X + lam * len(X) * np.eye(X.shape[1])
    return np.linalg.solve(A, X.T @ y)


def main():
    x = rng.normal(0, 1, K) + 3.0
    y = rng.normal(0, 0.1, K * J)
    for _ in range(200):
        x, y = step_true(x, y)
    traj = [x]
    for _ in range(5000 + 800):
        x, y = step_true(x, y); traj.append(x)
    traj = np.array(traj)
    clim = traj.std()
    test_idx = np.arange(5100, 5700, 3)[:200]
    leads = {10: 0.5, 20: 1.0}
    out = {}
    for N in (50, 200, 1000, 5000):
        tr = traj[:N + 1]
        xs, ys = tr[:-1], tr[1:]
        phys = np.array([step(a, F_MODEL) for a in xs])
        w_learn = ridge(feats(xs), (ys - xs).reshape(-1, 1))
        w_rich = ridge(feats_rich(xs), (ys - xs).reshape(-1, 1), 1e-6)
        w_hyb = ridge(feats(xs, phys - xs), (ys - phys).reshape(-1, 1))

        def f_phys(a): return step(a, F_MODEL)
        def f_learn(a): return a + (feats(a) @ w_learn).reshape(K)
        def f_rich(a): return a + (feats_rich(a) @ w_rich).reshape(K)
        def f_hyb(a):
            p = step(a, F_MODEL)
            return p + (feats(a, p - a) @ w_hyb).reshape(K)

        res = {}
        for name, f in (("physics", f_phys), ("learned_only", f_learn), ("learned_rich", f_rich), ("hybrid", f_hyb)):
            err = {l: [] for l in leads}
            for t in test_idx:
                a = traj[t].copy()
                for s in range(1, 21):
                    a = f(a)
                    if not np.all(np.isfinite(a)) or np.abs(a).max() > 1e3:
                        a = np.full(K, 1e3)
                    if s in leads:
                        err[s].append(np.mean((a - traj[t + s]) ** 2))
            res[name] = {str(leads[l]): float(np.sqrt(np.mean(err[l])) / clim) for l in leads}
        out[str(N)] = res
    p, h, l = out["1000"]["physics"]["0.5"], out["1000"]["hybrid"]["0.5"], out["1000"]["learned_only"]["0.5"]
    learned_best50 = min(out["50"]["learned_only"]["0.5"], out["50"]["learned_rich"]["0.5"])
    killed = bool((p - h) < 0.10 * p or learned_best50 < out["50"]["hybrid"]["0.5"])
    result = {"metric": "hybrid RMSE / physics RMSE at lead 0.5, N=1000", "value": h / p,
              "seed": SEED, "killed": killed, "clim_sd": float(clim), "rmse_over_clim_sd": out}
    json.dump(result, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(result, indent=1))


main()
