# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e032: periodic retraining vs continuous descent with mixed permanent/fading lessons. See PLAN.md. SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, REPS, RATE, ETA, LEAK, LIFE = 5, 10000, 10, 1/300, 0.05, 0.01, 100
PS = [0.0, 0.25, 0.5, 0.75, 1.0]
LEARNERS = ["stay", "continuous", "retrain300", "retrain1000", "log"]

def run(kind, p, seed):
    rng = np.random.default_rng(seed)
    perm = np.zeros(D); trans = np.zeros(D); expiry = []
    ws = np.zeros(D); wf = np.zeros(D)
    P = int(kind[7:]) if kind.startswith("retrain") else 0
    Pm = np.eye(D) * 100.0; wr = np.zeros(D)  # RLS state
    X = []; Y = []; err2 = 0.0
    for t in range(T):
        if rng.random() < RATE:
            s = rng.normal(size=D); s /= np.linalg.norm(s)
            if rng.random() < p: perm += s
            else: trans += s; expiry.append((t + LIFE, s))
        while expiry and expiry[0][0] <= t:
            trans -= expiry.pop(0)[1]
        x = rng.normal(size=D); y = (perm + trans) @ x
        if kind == "log":
            e = y - wr @ x; err2 += e * e
            k = Pm @ x / (0.99 + x @ Pm @ x)
            wr = wr + k * e; Pm = (Pm - np.outer(k, x @ Pm)) / 0.99
            continue
        e = y - (ws + wf) @ x; err2 += e * e
        wf = wf * (1 - LEAK) + ETA * e * x
        if kind == "continuous":
            mv = 0.03 * wf; ws = ws + mv; wf = wf - mv
        elif P:
            X.append(x); Y.append(y)
            if (t + 1) % P == 0:
                ws = np.linalg.lstsq(np.array(X[-P:]), np.array(Y[-P:]), rcond=None)[0]
                wf = np.zeros(D); X = X[-P:]; Y = Y[-P:]
    return err2 / T

def main():
    out = {}
    for p in PS:
        for k in LEARNERS:
            out[f"p{p}_{k}"] = float(np.mean([run(k, p, SEED * 1000 + 17 * r + int(p * 100)) for r in range(REPS)]))
    # same world per replicate across learners (seed depends on r and p only)
    best = {str(p): min(LEARNERS, key=lambda k: out[f"p{p}_{k}"]) for p in PS}
    retrain_wins = sum(any(out[f"p{p}_{k}"] < out[f"p{p}_continuous"] for k in ("retrain300", "retrain1000")) for p in PS)
    killed = retrain_wins >= 2 or best["1.0"] != "continuous"
    res = {"metric": "mean squared error per learner and permanent share", "value": out, "best": best,
           "retrain_beats_continuous_at": retrain_wins, "seed": SEED, "killed": bool(killed)}
    json.dump(res, open(RESULT_PATH, "w"), indent=1); print(json.dumps(res, indent=1))

main()
