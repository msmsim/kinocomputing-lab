# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e017: unlearning after a rule change. See PLAN.md.

Contract: SEED in (default 1), result.json out with metric, value, seed, killed.
"""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
T, DRIFT, REPS, NOISE, WIN, EVERY, THRESH = 3000, 1500, 10, 0.10, 300, 50, 0.85


def fit(X, y, steps=150, lr=0.5):
    w = np.zeros(X.shape[1])
    for _ in range(steps):
        p = 1 / (1 + np.exp(-np.clip(X @ w, -30, 30)))
        w -= lr * X.T @ (p - y) / len(y)
    return w


def knn(Xh, yh, x, k=5):
    if len(yh) == 0:
        return 0.5
    d = np.linalg.norm(Xh - x, axis=1)
    kk = min(k, len(yh))
    return float(yh[np.argpartition(d, kk - 1)[:kk]].mean() > 0.5)


def run_once(d, kind, rng):
    w1 = rng.normal(size=d)
    w2 = -w1 if kind == "flip" else rng.normal(size=d)
    X = rng.normal(size=(T, d))
    rule = np.where(np.arange(T)[:, None] < DRIFT, w1, w2)
    clean = ((X * rule).sum(1) > 0).astype(float)
    logged = np.where(rng.random(T) < NOISE, 1 - clean, clean)
    ok = {k: np.zeros(T) for k in ("dist_all", "dist_win", "knn_all", "knn_win")}
    wa = np.zeros(d); ww = np.zeros(d)
    for n in range(T):
        if n > 0 and n % EVERY == 0:
            wa = fit(X[:n], logged[:n]); lo = max(0, n - WIN); ww = fit(X[lo:n], logged[lo:n])
        lo = max(0, n - WIN)
        preds = {"dist_all": float(X[n] @ wa > 0), "dist_win": float(X[n] @ ww > 0),
                 "knn_all": knn(X[:n], logged[:n], X[n]), "knn_win": knn(X[lo:n], logged[lo:n], X[n])}
        for k, p in preds.items():
            ok[k][n] = float(p == clean[n])
    out = {}
    for k, a in ok.items():
        roll = np.convolve(a, np.ones(100) / 100, mode="valid")  # roll[i] = acc over a[i:i+100]
        after = roll[DRIFT - 100 + 100:]  # windows ending after the change: start index DRIFT
        hit = np.where(roll[DRIFT:] >= THRESH)[0]
        out[k] = {"recovery": int(hit[0]) + 100 if len(hit) else T - DRIFT,
                  "pre": float(a[DRIFT - 500:DRIFT].mean())}
    return out


def main():
    rng = np.random.default_rng(SEED)
    res = {}
    for d in (2, 5, 10):
        for kind in ("flip", "rotate"):
            runs = [run_once(d, kind, rng) for _ in range(REPS)]
            res[f"d{d}_{kind}"] = {k: {"recovery": float(np.mean([r[k]["recovery"] for r in runs])),
                                       "pre_acc": float(np.mean([r[k]["pre"] for r in runs]))} for k in runs[0]}
    faster = sum(v["dist_win"]["recovery"] < v["dist_all"]["recovery"] for v in res.values())
    dist_beats_knn = sum(v["dist_all"]["recovery"] < v["knn_all"]["recovery"] for v in res.values())
    killed = faster < 5
    out = {"metric": "settings (of 6) where windowed distiller recovers faster than all-history distiller",
           "value": faster, "dist_all_faster_than_knn_all": dist_beats_knn, "seed": SEED, "killed": bool(killed), "detail": res}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(out, indent=1))


main()
