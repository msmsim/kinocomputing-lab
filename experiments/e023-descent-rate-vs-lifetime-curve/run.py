# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e023: best descent rate vs lesson lifetime. See PLAN.md. SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, REPS, RATE, ETA, LEAK = 5, 10000, 10, 1/300, 0.05, 0.01
DS = [0, 0.001, 0.003, 0.01, 0.03, 0.1]
LIVES = [10, 30, 100, 300, 1000, 3000]

def run(life, d, rng):
    trans = np.zeros(D); ws = np.zeros(D); wf = np.zeros(D)
    expiry = []; err2 = 0.0
    for t in range(T):
        if rng.random() < RATE:
            s = rng.normal(size=D); s /= np.linalg.norm(s)
            trans += s; expiry.append((t + life, s))
        while expiry and expiry[0][0] <= t:
            trans -= expiry.pop(0)[1]
        x = rng.normal(size=D)
        e = trans @ x - (ws + wf) @ x
        err2 += e * e
        wf = wf * (1 - LEAK) + ETA * e * x
        mv = d * wf; ws = ws + mv; wf = wf - mv
    return err2 / T

def main():
    out = {}
    for L in LIVES:
        for d in DS:
            rng = np.random.default_rng(SEED * 1000 + 11)
            out[f"L{L}_d{d}"] = float(np.mean([run(L, d, rng) for _ in range(REPS)]))
    best = [min(DS, key=lambda d: out[f"L{L}_d{d}"]) for L in LIVES]
    killed = any(b2 < b1 for b1, b2 in zip(best, best[1:])) or best[-1] == 0
    res = {"metric": "best descent rate at each lifetime", "lifetimes": LIVES, "value": best,
           "mse": out, "seed": SEED, "killed": bool(killed)}
    json.dump(res, open(RESULT_PATH, "w"), indent=1); print(json.dumps(res, indent=1))

main()
