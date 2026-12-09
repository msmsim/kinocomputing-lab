# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e018: forgetting designs after a rule change. See PLAN.md.

Contract: SEED in (default 1), result.json out with metric, value, seed, killed.
"""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
T, DRIFT, REPS, NOISE, EVERY, THRESH = 3000, 1500, 10, 0.10, 50, 0.85
HALF, DET_N, DET_ACC = 300, 50, 0.65
NAMES = ("win100", "win300", "win1000", "decay", "detect", "all")


def fit(X, y, sw=None, steps=150, lr=0.5):
    w = np.zeros(X.shape[1])
    sw = np.ones(len(y)) if sw is None else sw
    for _ in range(steps):
        p = 1 / (1 + np.exp(-np.clip(X @ w, -30, 30)))
        w -= lr * X.T @ (sw * (p - y)) / sw.sum()
    return w


def run_once(d, kind, rng):
    w1 = rng.normal(size=d)
    w2 = -w1 if kind == "flip" else rng.normal(size=d)
    X = rng.normal(size=(T, d))
    rule = np.where(np.arange(T)[:, None] < DRIFT, w1, w2)
    clean = ((X * rule).sum(1) > 0).astype(float)
    logged = np.where(rng.random(T) < NOISE, 1 - clean, clean)
    ok = {k: np.zeros(T) for k in NAMES}
    ws = {k: np.zeros(d) for k in NAMES}
    start = 0  # detector's history start
    for n in range(T):
        if n > 0 and n % EVERY == 0:
            for k, win in (("win100", 100), ("win300", 300), ("win1000", 1000)):
                lo = max(0, n - win); ws[k] = fit(X[lo:n], logged[lo:n])
            age = n - np.arange(n)
            ws["decay"] = fit(X[:n], logged[:n], sw=0.5 ** (age / HALF))
            ws["all"] = fit(X[:n], logged[:n])
            # detector: recent agreement of current detect rule with the log
            if n - start > DET_N + 100:
                recent = ((X[n - DET_N:n] @ ws["detect"] > 0) == logged[n - DET_N:n]).mean()
                if recent < DET_ACC:
                    start = n - DET_N
            ws["detect"] = fit(X[start:n], logged[start:n])
        for k in NAMES:
            ok[k][n] = float((X[n] @ ws[k] > 0) == clean[n])
    out = {}
    for k, a in ok.items():
        roll = np.convolve(a, np.ones(100) / 100, mode="valid")
        hit = np.where(roll[DRIFT:] >= THRESH)[0]
        out[k] = {"recovery": int(hit[0]) + 100 if len(hit) else T - DRIFT, "pre": float(a[DRIFT - 500:DRIFT].mean())}
    return out


def main():
    rng = np.random.default_rng(SEED)
    res = {}
    for d in (2, 5, 10):
        for kind in ("flip", "rotate"):
            runs = [run_once(d, kind, rng) for _ in range(REPS)]
            res[f"d{d}_{kind}"] = {k: {"recovery": float(np.mean([r[k]["recovery"] for r in runs])),
                                       "pre_acc": float(np.mean([r[k]["pre"] for r in runs]))} for k in NAMES}
    fails = sum((v["all"]["pre_acc"] - v["detect"]["pre_acc"] > 0.005) or (v["detect"]["recovery"] > v["win300"]["recovery"] + 150) for v in res.values())
    decay_faster = sum(v["decay"]["recovery"] < v["win1000"]["recovery"] for v in res.values())
    out = {"metric": "settings (of 6) where the detector fails the steady-state or the recovery part of the prediction",
           "value": int(fails), "decay_faster_than_win1000": int(decay_faster), "seed": SEED, "killed": bool(fails >= 2), "detail": res}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(out["value"]), out["killed"], decay_faster)
    for k, v in res.items():
        print(k, {a: (round(b["recovery"]), round(b["pre_acc"], 3)) for a, b in v.items()})


main()
