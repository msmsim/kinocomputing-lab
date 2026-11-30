# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e011: persistence-gated descent vs writing everything down. See PLAN.md.

SEED in, result.json out, `killed` decided in code (kill condition in PLAN.md).
"""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, SHIFT, P_POISON, POISON, NOISE = 10, 3000, 1500, 0.03, 15.0, 0.1
LR_F, LEAK = 0.05, 0.02
LRS = [0.005, 0.01, 0.02, 0.05, 0.1, 0.2]


def make_stream(seed):
    r = np.random.default_rng(seed)
    w0 = r.normal(size=D) / np.sqrt(D) * 2
    w1 = w0.copy()
    k = int(0.4 * D)
    w1[:k] = -0.5 * w0[:k][::-1] + r.normal(size=k) * 0.5   # permanent change
    X = r.normal(size=(T, D))
    y_clean = np.where(np.arange(T) < SHIFT, X @ w0, X @ w1)
    y = y_clean + r.normal(size=T) * NOISE
    pois = r.random(T) < P_POISON
    y = y + pois * r.choice([-POISON, POISON], size=T)
    return w0, w1, X, y


def true_w(t, w0, w1):
    return w0 if t < SHIFT else w1


def err(w_eff, wt):
    return float(np.sum((w_eff - wt) ** 2))  # = test MSE on N(0,I) inputs minus noise


def run_single(lr, stream):
    w0, w1, X, y = stream
    w = w0.copy(); errs = []
    for t in range(T):
        errs.append(err(w, true_w(t, w0, w1)))
        w += lr * (y[t] - w @ X[t]) * X[t]
    return np.array(errs)


def run_two(mode, stream):
    w0, w1, X, y = stream
    slow, fast = w0.copy(), np.zeros(D); errs = []; hist = []
    for t in range(T):
        errs.append(err(slow + fast, true_w(t, w0, w1)))
        e = y[t] - (slow + fast) @ X[t]
        fast = fast * (1 - LEAK) + LR_F * e * X[t]
        if mode == "write-all":
            m = 0.02 * fast; slow = slow + m; fast = fast - m
        elif mode == "gated" and (t + 1) % 25 == 0:
            hist.append(fast.copy()); hist = hist[-3:]
            if len(hist) == 3:
                mean = np.mean(hist, axis=0); n = np.linalg.norm(mean)
                if n > 0.1 and all(h @ mean / (np.linalg.norm(h) * n + 1e-12) > 0.7 for h in hist):
                    m = 0.3 * mean; slow = slow + m; fast = fast - m
    return np.array(errs)


def summarize(e):
    return {"mean": float(e.mean()), "pre": float(e[:SHIFT].mean()), "post": float(e[SHIFT:].mean()),
            "worst": float(e.max())}


def main():
    # tune single-rate on separate streams
    tune = [make_stream(1000 + i) for i in range(20)]
    tune_scores = {lr: float(np.mean([run_single(lr, s).mean() for s in tune])) for lr in LRS}
    best_lr = min(tune_scores, key=tune_scores.get)
    per = {k: [] for k in ["single", "never", "write-all", "gated"]}
    for i in range(30):
        s = make_stream(SEED * 100 + i)
        per["single"].append(summarize(run_single(best_lr, s)))
        for m in ["never", "write-all", "gated"]:
            per[m].append(summarize(run_two(m, s)))
    out = {k: {f: float(np.mean([r[f] for r in v])) for f in v[0]} for k, v in per.items()}
    g = np.array([r["mean"] for r in per["gated"]]); sgl = np.array([r["mean"] for r in per["single"]])
    wins = int((g < sgl).sum()); gain = 1 - g.mean() / sgl.mean()
    killed = bool(gain < 0.10 or wins < 21)
    result = {"metric": "gated_vs_best_single_rate_mean_error_reduction", "value": round(float(gain), 4),
              "wins_of_30": wins, "best_single_lr": best_lr,
              "tuning_scores": {str(k): round(v, 4) for k, v in tune_scores.items()},
              "summary": {k: {f: round(x, 4) for f, x in v.items()} for k, v in out.items()},
              "seed": SEED, "killed": killed}
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result))


main()
