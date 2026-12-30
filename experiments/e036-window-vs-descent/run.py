# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e036: a long context window against descent, when the knowledge outgrows the window. See PLAN.md. SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, REPS, RATE, ETA, LEAK, LIFE, DESC = 50, 6000, 8, 1/20, 0.01, 0.01, 100, 0.03
WINDOWS = [10, 25, 50, 100, 200, 400]
LEARNERS = ["stay", "continuous"] + [f"window{w}" for w in WINDOWS]

def run(kind, p, seed):
    rng = np.random.default_rng(seed)
    perm = np.zeros(D); trans = np.zeros(D); expiry = []
    ws = np.zeros(D); wf = np.zeros(D); wr = np.zeros(D)
    W = int(kind[6:]) if kind.startswith("window") else 0
    X = []; Y = []; err2 = 0.0; ref = 0.0; n = 0
    for t in range(T):
        if rng.random() < RATE:
            s = rng.normal(size=D); s /= np.linalg.norm(s)
            if rng.random() < p: perm += s
            else: trans += s; expiry.append((t + LIFE, s))
        while expiry and expiry[0][0] <= t:
            trans -= expiry.pop(0)[1]
        x = rng.normal(size=D); tgt = perm + trans; y = tgt @ x
        if W:
            e = y - wr @ x
            X.append(x); Y.append(y)
            if (t + 1) % 10 == 0:
                wr = np.linalg.lstsq(np.array(X[-W:]), np.array(Y[-W:]), rcond=None)[0]
        else:
            e = y - (ws + wf) @ x
            wf = wf * (1 - LEAK) + ETA * e * x
            if kind == "continuous":
                mv = DESC * wf; ws = ws + mv; wf = wf - mv
        if t >= T // 2:
            err2 += e * e; ref += y * y; n += 1
    return err2 / ref

def main():
    out = {}
    for p in (1.0, 0.5):
        for k in LEARNERS:
            out[f"p{p}_{k}"] = float(np.mean([run(k, p, SEED * 1000 + 17 * r + int(p * 10)) for r in range(REPS)]))
    c = out["p1.0_continuous"]
    f1 = out["p1.0_window25"] > c
    f2 = out["p1.0_window400"] < c
    killed = not (f1 and f2)
    res = {"metric": "squared error in the last half, relative to predicting zero (1.0)", "value": out,
           "pred1_small_window_loses": bool(f1), "pred2_long_window_wins": bool(f2), "seed": SEED, "killed": bool(killed)}
    json.dump(res, open(RESULT_PATH, "w"), indent=1); print(json.dumps(res, indent=1))

main()
