# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e031: bit streams as numbers. See PLAN.md."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
PAIRS = 400
NS = [4**k for k in range(2, 10)]  # 16 .. 262144 (v1 stopped at 65536; see PLAN.md)
a = rng.random(PAIRS); b = rng.random(PAIRS); truth = a * b

def rmse(est): return float(np.sqrt(np.mean((est - truth) ** 2)))

ind, cor = {}, {}
BATCH = 50
for N in NS:
    ei, ec = np.empty(PAIRS), np.empty(PAIRS)
    for i in range(0, PAIRS, BATCH):
        sl = slice(i, i + BATCH)
        ua = rng.random((a[sl].size, N)); ub = rng.random((a[sl].size, N))
        ei[sl] = ((ua < a[sl, None]) & (ub < b[sl, None])).mean(1)
        ec[sl] = ((ua < a[sl, None]) & (ua < b[sl, None])).mean(1)  # same random numbers: min(a,b)
    ind[N] = float(np.sqrt(np.mean((ei - truth) ** 2)))
    cor[N] = float(np.sqrt(np.mean((ec - truth) ** 2)))

slope = float(np.polyfit(np.log(NS), np.log([ind[N] for N in NS]), 1)[0])
# predicted RMSE = sqrt(mean(p(1-p)/N)), p = a*b
v = float(np.mean(truth * (1 - truth)))
target = 1 / (256 * np.sqrt(12))
n_pred = v / target**2
n_meas = float(np.exp(np.interp(np.log(target), np.log([ind[N] for N in NS][::-1]), np.log(NS[::-1]))))
ratio = n_meas / n_pred
min_gap = float(np.sqrt(np.mean((np.minimum(a, b) - truth) ** 2)))
killed = bool(not (-0.55 <= slope <= -0.45) or not (1 / 1.5 <= ratio <= 1.5) or cor[NS[-1]] < 0.05)
res = {"metric": "log-log slope of AND-product RMS error vs stream length", "value": slope, "seed": SEED,
       "n_for_8bit_equivalent_predicted": n_pred, "n_for_8bit_equivalent_measured": n_meas, "ratio": ratio,
       "rmse_independent": ind, "rmse_correlated": cor, "min_vs_product_gap": min_gap, "killed": killed}
json.dump(res, open(RESULT_PATH, "w"), indent=1)
print(json.dumps(res, indent=1))
