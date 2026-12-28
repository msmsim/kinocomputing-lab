# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e035: two-layer vs three-layer descent when lesson lifetimes are spread over scales. See PLAN.md. SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
D, T, REPS, RATE, ETA, LEAK = 5, 10000, 10, 1/300, 0.05, 0.01
A1 = [0.003, 0.03, 0.1, 0.3, 1.0]
A2 = [0.0003, 0.001, 0.003, 0.01, 0.1]
LM = [0.0003, 0.001, 0.003, 0.01, 0.03]

def run(a1, a2, seed, spread, lm=0.0):
    rng = np.random.default_rng(seed)
    tgt = np.zeros(D); expiry = []
    wf = np.zeros(D); wm = np.zeros(D); ws = np.zeros(D); err2 = 0.0
    for t in range(T):
        if rng.random() < RATE:
            s = rng.normal(size=D); s /= np.linalg.norm(s)
            tgt += s
            if spread:
                if rng.random() < 0.8:
                    life = int(np.exp(rng.uniform(np.log(30), np.log(3000))))
                    expiry.append((t + life, s))
            else:
                expiry.append((t + 100, s))
            expiry.sort(key=lambda z: z[0])
        while expiry and expiry[0][0] <= t:
            tgt -= expiry.pop(0)[1]
        x = rng.normal(size=D); y = tgt @ x
        e = y - (wf + wm + ws) @ x; err2 += e * e
        wf = wf * (1 - LEAK) + ETA * e * x
        if a2 is None:   # two layers: fast -> slow
            mv = a1 * wf; ws = ws + mv; wf = wf - mv
        else:            # three layers: fast -> mid -> slow
            wm = wm * (1 - lm)
            m1 = a1 * wf; wm = wm + m1; wf = wf - m1
            m2 = a2 * wm; ws = ws + m2; wm = wm - m2
    return err2 / T

def cell(a1, a2, spread, lm=0.0):
    return float(np.mean([run(a1, a2, SEED * 1000 + 17 * r, spread, lm) for r in range(REPS)]))

def main():
    out = {}
    for spread in (True, False):
        tag = "spread" if spread else "short"
        two = {a1: cell(a1, None, spread) for a1 in A1}
        three = {(a1, a2, lm): cell(a1, a2, spread, lm) for a1 in A1 for a2 in A2 for lm in LM}
        # never descend (fast only): a1 = 0
        never = cell(0.0, None, spread)
        b2 = min(two, key=two.get); b3 = min(three, key=three.get)
        out[tag] = {"never": never, "best_two": [b2, two[b2]], "best_three": [list(b3), three[b3]],
                    "two_all": {str(k): v for k, v in two.items()},
                    "three_all": {f"{k[0]}/{k[1]}/{k[2]}": v for k, v in three.items()}}
    gain = 1 - out["spread"]["best_three"][1] / out["spread"]["best_two"][1]
    gain_short = 1 - out["short"]["best_three"][1] / out["short"]["best_two"][1]
    killed = gain < 0.05
    res = {"metric": "mean squared error; best two-layer vs best three-layer", "value": out,
           "three_layer_gain_spread": gain, "three_layer_gain_short_control": gain_short,
           "seed": SEED, "killed": bool(killed)}
    json.dump(res, open(RESULT_PATH, "w"), indent=1); print(json.dumps({k: v for k, v in res.items() if k != "value"}, indent=1))
    for tag in out: print(tag, "never", round(out[tag]["never"],4), "two", out[tag]["best_two"], "three", out[tag]["best_three"])

main()
