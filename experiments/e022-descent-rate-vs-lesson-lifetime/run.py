# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e022: best descent rate vs lesson lifetime. See PLAN.md. SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, REPS, RATE, LIFE, ETA, LEAK = 5, 20000, 20, 1/300, 100, 0.05, 0.01
DS = [0, 0.001, 0.003, 0.01, 0.03, 0.1]

def run(world, d, rng):
    base = np.zeros(D); trans = np.zeros(D); ws = np.zeros(D); wf = np.zeros(D)
    expiry = []; err2 = 0.0
    for t in range(T):
        if rng.random() < RATE:
            s = rng.normal(size=D); s /= np.linalg.norm(s)
            if world == "permanent": base += s
            else: trans += s; expiry.append((t + LIFE, s))
        while expiry and expiry[0][0] <= t:
            trans -= expiry.pop(0)[1]
        x = rng.normal(size=D)
        e = (base + trans) @ x - (ws + wf) @ x
        err2 += e * e
        wf = wf * (1 - LEAK) + ETA * e * x
        mv = d * wf; ws = ws + mv; wf = wf - mv
    return err2 / T

def main():
    out = {}
    for world in ("permanent", "transient"):
        for d in DS:
            rng = np.random.default_rng(SEED * 1000 + 7)  # same stream draws per d
            out[f"{world}_d{d}"] = float(np.mean([run(world, d, rng) for _ in range(REPS)]))
    best = {w: min(DS, key=lambda d: out[f"{w}_d{d}"]) for w in ("permanent", "transient")}
    bp, bt = best["permanent"], best["transient"]
    killed = not ((bt > 0 and bp >= 3 * bt or bt == 0 and bp > 0) and bt <= 0.003)
    res = {"metric": "best descent rate, permanent world / transient world", "value": [bp, bt],
           "mse": out, "seed": SEED, "killed": bool(killed)}
    json.dump(res, open(RESULT_PATH, "w"), indent=1); print(json.dumps(res, indent=1))

main()
