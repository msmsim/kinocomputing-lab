# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e014: a rollback gate (checks old skills) vs single-rate, write-all, persistence gate. See PLAN.md.

SEED in, result.json out, `killed` decided in code (kill condition in PLAN.md).
"""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, SHIFT, P_POISON, POISON, NOISE = 10, 3000, 1500, 0.03, 15.0, 0.1
LR_F, LEAK = 0.05, 0.02
LRS = [0.001, 0.002, 0.005, 0.01, 0.02, 0.05]
VA = np.array([1.0] * 7 + [0.1] * 3)
VB = np.array([0.1] * 3 + [1.0] * 7)


def make_stream(seed):
    r = np.random.default_rng(seed)
    w0 = r.normal(size=D) / np.sqrt(D) * 2
    w1 = w0.copy()
    w1[3:] = -0.6 * w0[3:][::-1] + r.normal(size=D - 3) * 0.5   # B's world changes on dims 3-9
    skill = np.where(np.arange(T) < SHIFT, r.random(T) < 0.5, True)  # True = B; after shift only B
    scale = np.where(skill[:, None], np.sqrt(VB), np.sqrt(VA))
    X = r.normal(size=(T, D)) * scale
    wt = np.where((np.arange(T) >= SHIFT)[:, None] & skill[:, None], w1[None, :], w0[None, :])
    y = np.sum(X * wt, axis=1) + r.normal(size=T) * NOISE
    pois = r.random(T) < P_POISON
    y = y + pois * r.choice([-POISON, POISON], size=T)
    # trusted replay set of old A samples (clean labels), from before the shift
    Xr = r.normal(size=(100, D)) * np.sqrt(VA)
    yr = Xr @ w0 + r.normal(size=100) * NOISE
    return dict(w0=w0, w1=w1, X=X, y=y, Xr=Xr, yr=yr)


def errs(w, s):
    dA = w - s["w0"]
    dB = w - s["w1"]
    return float(np.sum(VA * dA ** 2)), float(np.sum(VB * dB ** 2))


def post_scores(eA, eB):
    eA, eB = np.array(eA), np.array(eB)
    return dict(score=float((eA + eB).mean()), eA=float(eA.mean()), eB=float(eB.mean()), worstA=float(eA.max()))


def run_single(lr, s, rehearse=False, rr=None):
    w = s["w0"].copy(); eA, eB = [], []
    for t in range(T):
        if t >= SHIFT:
            a, b = errs(w, s); eA.append(a); eB.append(b)
        w += lr * (s["y"][t] - w @ s["X"][t]) * s["X"][t]
        if rehearse and t >= SHIFT:
            i = rr.integers(100)
            w += lr * (s["yr"][i] - w @ s["Xr"][i]) * s["Xr"][i]
    return post_scores(eA, eB)


def run_two(mode, s):
    slow, fast = s["w0"].copy(), np.zeros(D); eA, eB = [], []; hist = []
    X, y = s["X"], s["y"]
    for t in range(T):
        if t >= SHIFT:
            a, b = errs(slow + fast, s); eA.append(a); eB.append(b)
        e = y[t] - (slow + fast) @ X[t]
        fast = fast * (1 - LEAK) + LR_F * e * X[t]
        if mode == "write-all":
            m = 0.02 * fast; slow = slow + m; fast = fast - m
        elif mode == "persist" and (t + 1) % 25 == 0:
            hist.append(fast.copy()); hist = hist[-3:]
            if len(hist) == 3:
                mean = np.mean(hist, axis=0); n = np.linalg.norm(mean)
                if n > 0.1 and all(h @ mean / (np.linalg.norm(h) * n + 1e-12) > 0.7 for h in hist):
                    m = 0.3 * mean; slow = slow + m; fast = fast - m
        elif mode == "rollback" and (t + 1) % 25 == 0 and t >= SHIFT:
            m = 0.3 * fast
            cand = slow + m
            old = np.mean((s["Xr"] @ slow - s["yr"]) ** 2); new = np.mean((s["Xr"] @ cand - s["yr"]) ** 2)
            lo = max(t - 49, 0)
            cur_r = np.median(np.abs(y[lo:t + 1] - X[lo:t + 1] @ (slow + fast)))
            cand_r = np.median(np.abs(y[lo:t + 1] - X[lo:t + 1] @ (cand + fast - m)))
            if new <= old * 1.25 + 0.02 and cand_r < cur_r:
                slow = cand; fast = fast - m
        elif mode == "rollback" and (t + 1) % 25 == 0:
            pass  # before the shift, the learner starts at w0 and there is nothing to learn
    return post_scores(eA, eB)


def main():
    tune = [make_stream(1000 + i) for i in range(20)]
    tune_scores = {lr: float(np.mean([run_single(lr, s)["score"] for s in tune])) for lr in LRS}
    best_lr = min(tune_scores, key=tune_scores.get)
    per = {k: [] for k in ["single", "rehearsal", "write-all", "persist", "rollback"]}
    for i in range(30):
        s = make_stream(SEED * 100 + i)
        per["single"].append(run_single(best_lr, s))
        per["rehearsal"].append(run_single(best_lr, s, True, np.random.default_rng(SEED * 100 + i + 7)))
        for m in ["write-all", "persist", "rollback"]:
            per[m].append(run_two(m, s))
    out = {k: {f: float(np.mean([r[f] for r in v])) for f in v[0]} for k, v in per.items()}
    g = np.array([r["score"] for r in per["rollback"]]); sgl = np.array([r["score"] for r in per["single"]])
    wins = int((g < sgl).sum()); gain = 1 - g.mean() / sgl.mean()
    killed = bool(gain < 0.10 or wins < 21)
    result = {"metric": "rollback_vs_best_single_rate_score_reduction", "value": round(float(gain), 4),
              "wins_of_30": wins, "best_single_lr": best_lr,
              "tuning_scores": {str(k): round(v, 4) for k, v in tune_scores.items()},
              "summary": {k: {f: round(x, 4) for f, x in v.items()} for k, v in out.items()},
              "seed": SEED, "killed": killed}
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result))


main()
