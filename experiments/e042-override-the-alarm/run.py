# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e042: obey the alarm, override it inside opportunity windows, or ignore it. See PLAN.md.

The contract (tools/replicate.mjs relies on it):
- Run with `uv run run.py`. Everything random draws from SEED (default 1).
- Result to RESULT_PATH (default result.json): metric, value, seed, killed.
- Also writes curve.csv (mean output per step by opportunity rate and policy).
"""

import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)

RATES = [0.0005, 0.001, 0.002, 0.005, 0.01, 0.02, 0.05]
POLICIES = ["obey", "override", "ignore"]
STEPS, SEEDS = 20000, 200
COST, REST, LOW, HIGH = 0.02, 0.01, 0.3, 0.6
BREAK_STEPS, WINDOW, BOOST = 100, 20, 5.0


def simulate(policy, rate):
    r = np.ones(SEEDS)
    alarm = np.zeros(SEEDS, bool)
    broken = np.zeros(SEEDS, int)
    window = np.zeros(SEEDS, int)
    total = np.zeros(SEEDS)
    for _ in range(STEPS):
        window = np.where(rng.random(SEEDS) < rate, WINDOW, np.maximum(window - 1, 0))
        alarm = np.where(r < LOW, True, np.where(r > HIGH, False, alarm))
        down = broken > 0
        heed = alarm if policy == "obey" else (alarm & (window == 0) if policy == "override" else np.zeros(SEEDS, bool))
        work = ~down & ~heed
        total += np.where(work, np.where(window > 0, BOOST, 1.0), 0.0)
        r = np.where(work, r - COST, np.where(down, r, np.minimum(r + REST, 1.0)))
        broke = work & (r <= 0)
        broken = np.where(broke, BREAK_STEPS, np.maximum(broken - 1, 0))
        r = np.where(broke, 0.5, r)
    return float(total.mean() / STEPS)


def main():
    out = {p: [simulate(p, rt) for rt in RATES] for p in POLICIES}
    with open("curve.csv", "w") as f:
        f.write("rate," + ",".join(POLICIES) + "\n")
        for i, rt in enumerate(RATES):
            f.write(f"{rt}," + ",".join(f"{out[p][i]:.4f}" for p in POLICIES) + "\n")
    lowest_ok = out["override"][0] > out["obey"][0]
    highest_ok = out["override"][-1] < out["obey"][-1]
    ignore_ok = all(out["ignore"][i] < out["obey"][i] for i in range(len(RATES)))
    cross = [rt for i, rt in enumerate(RATES) if out["override"][i] < out["obey"][i]]
    result = {
        "metric": "output per step, override minus obey, at the lowest opportunity rate",
        "value": round(out["override"][0] - out["obey"][0], 4),
        "seed": SEED,
        "killed": bool(not (lowest_ok and highest_ok and ignore_ok)),
        "override_beats_obey_at_lowest": bool(lowest_ok),
        "override_loses_at_highest": bool(highest_ok),
        "ignore_loses_everywhere": bool(ignore_ok),
        "first_rate_where_override_loses": cross[0] if cross else None,
        "output_per_step": {p: [round(v, 4) for v in out[p]] for p in POLICIES},
    }
    with open(RESULT_PATH, "w") as f:
        json.dump(result, f, indent=2)
    print(json.dumps(result))


main()
