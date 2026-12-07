# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e016: distil a recurring pattern or search the log? See PLAN.md.

Contract: SEED in (default 1), result.json out with metric, value, seed, killed.
"""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
T, REPS, NOISE = 4000, 20, 0.10
REFITS = {2**i for i in range(3, 13)}


def fit_logreg(X, y, steps=200, lr=0.5):
    w = np.zeros(X.shape[1])
    for _ in range(steps):
        p = 1 / (1 + np.exp(-np.clip(X @ w, -30, 30)))
        w -= lr * X.T @ (p - y) / len(y)
    return w


def run_once(d, rng):
    w = rng.normal(size=d)
    X = rng.normal(size=(T, d))
    clean = (X @ w > 0).astype(float)
    flip = rng.random(T) < NOISE
    logged = np.where(flip, 1 - clean, clean)
    wh = np.zeros(d)
    out = {}
    for name in ["k5", "k40", "dist"]:
        out[name] = {"ok": np.zeros(T), "idx": np.zeros(T), "scan": np.zeros(T), "flat": np.zeros(T)}
    for n in range(T):
        if n in REFITS:
            wh = fit_logreg(X[:n], logged[:n])
        # truth is the clean label
        for name, k in (("k5", 5), ("k40", 40)):
            if n == 0:
                pred = 0.5
            else:
                dist = np.linalg.norm(X[:n] - X[n], axis=1)
                kk = min(k, n)
                nb = np.argpartition(dist, kk - 1)[:kk]
                pred = float(logged[nb].mean() > 0.5)
            out[name]["ok"][n] = float(pred == clean[n])
            out[name]["idx"][n] = np.log2(n + 1) + k * 0.5
            out[name]["scan"][n] = 0.01 * n + k * 0.5
            out[name]["flat"][n] = 1.0
        pred = float(X[n] @ wh > 0)
        out["dist"]["ok"][n] = float(pred == clean[n])
        refit = 0.02 * n if n in REFITS else 0.0
        out["dist"]["idx"][n] = 1.0 + refit
        out["dist"]["scan"][n] = 1.0 + refit
        out["dist"]["flat"][n] = 1.0 + refit
    return out


def cpc(o, model):
    return np.cumsum(o[model]) / np.maximum(np.cumsum(o["ok"]), 1e-9)


def cross(a, b):
    """first n after which a's cumulative cost-per-correct stays below b's (None if never)."""
    below = a < b
    if below[-1] is False or not below[-1]:
        return None
    bad = np.where(~below)[0]
    return int(bad[-1] + 1) if len(bad) else 0


def main():
    rng = np.random.default_rng(SEED)
    res = {}
    for d in (2, 5, 10):
        runs = [run_once(d, rng) for _ in range(REPS)]
        for cm in ("idx", "scan", "flat"):
            for s in ("k5", "k40"):
                acc_cost = {"dist": 0, s: 0}
                # average cumulative cost-per-correct curves over reps
                curve = {}
                for nm in ("dist", s):
                    curve[nm] = np.mean([np.cumsum(r[nm][cm]) / np.maximum(np.cumsum(r[nm]["ok"]), 1e-9) for r in runs], axis=0)
                res[f"d{d}_{cm}_{s}"] = {
                    "crossover": cross(curve["dist"], curve[s]),
                    "dist_cpc_end": float(curve["dist"][-1]),
                    "search_cpc_end": float(curve[s][-1]),
                }
        res[f"d{d}_accuracy_last1000"] = {
            nm: float(np.mean([r[nm]["ok"][-1000:].mean() for r in runs])) for nm in ("k5", "k40", "dist")}
    never = [k for k, v in res.items() if k.endswith("k40") and "flat" not in k and "crossover" in v and v["crossover"] is None]
    later = total = 0
    for d in (2, 5, 10):
        for cm in ("idx", "scan"):
            a, b = res[f"d{d}_{cm}_k5"]["crossover"], res[f"d{d}_{cm}_k40"]["crossover"]
            if a is None or b is None:
                continue
            total += 1; later += b > a
    killed = bool(never) or later * 2 <= total
    out = {"metric": "settings where strong-reader crossover is later than weak-reader's", "value": f"{later}/{total}",
           "seed": SEED, "killed": killed, "never_overtaken": never, "detail": res}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(out, indent=1))


main()
