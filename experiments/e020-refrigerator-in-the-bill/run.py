# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
# ]
# ///
"""e020: AQFP energy advantage over CMOS once the refrigerator is counted. See PLAN.md.

SEED in, result.json out, killed decided in code.
"""

import json
import os

import numpy as np

SEED = int(os.environ.get("SEED", "1"))
N = 10_000
rng = np.random.default_rng(SEED)

# Chen et al., Sci. Rep. 9:10514 (2019), abstract: energy-per-operation advantage
# of AQFP (5 zJ per junction) over synthesised CMOS libraries.
PAPER_RATIO = {"12nm_finfet": 9313.0, "28nm": 25242.0, "40nm": 48466.0}
PAPER_ZJ = 5.0

# Refrigerator specific power, W of electricity per W removed at ~4 K.
CARNOT = (300.0 - 4.2) / 4.2  # 70.4, ideal
LHC = 230.0  # Claudet et al., CERN-ATS-2013 (cds 1507611): 18 kW @ 4.5 K plants, COP 230 W/W
PAPER = 400.0  # Chen et al. 2019, citing Holmes, Ripple, Manheimer 2013


def logu(lo, hi, n):
    return np.exp(rng.uniform(np.log(lo), np.log(hi), n))


# Small 4 K Gifford-McMahon cooler: 1.5 W at 4.2 K on a 6.5 kW compressor
# (Schmidt-Wellenburg & Zimmer 2006, RDK-415D + CSW-71D); 7.5 kW at 60 Hz assumed upper.
small = logu(6500 / 1.5 * 0.92, 7500 / 1.5, N)  # ~4,000 to 5,000 W/W
zj = logu(5.0, 12.0, N)  # per-junction energy at 5 GHz
cmos_gain = logu(1.0, 3.0, N)  # assumption: CMOS improvement beyond 12 nm

fridges = {"carnot": np.full(N, CARNOT), "lhc_plant": np.full(N, LHC),
           "paper_400": np.full(N, PAPER), "small_gm_1p5W": small}

out = {}
for node, r in PAPER_RATIO.items():
    for fname, sp in fridges.items():
        adv = r * (PAPER_ZJ / zj) / cmos_gain / (1.0 + sp)
        out[f"{node}|{fname}"] = {
            "median": float(np.median(adv)),
            "p05": float(np.percentile(adv, 5)),
            "p95": float(np.percentile(adv, 95)),
        }
    # break-even specific power at paper values (5 zJ, no CMOS gain)
    out[f"{node}|breakeven_W_per_W"] = r - 1.0
    # paper's own arithmetic: ratio / 400
    out[f"{node}|paper_arithmetic_at_400"] = r / (1 + PAPER)

headline = out["12nm_finfet|small_gm_1p5W"]["median"]
result = {
    "metric": "median wall-plug AQFP advantage over 12 nm FinFET, small 4 K cryocooler",
    "value": headline,
    "seed": SEED,
    "killed": bool(headline >= 100.0),
    "detail": out,
}
with open(os.environ.get("RESULT_PATH", "result.json"), "w") as f:
    json.dump(result, f, indent=1)
print(json.dumps(result, indent=1))
