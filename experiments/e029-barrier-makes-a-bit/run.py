# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e029: when is a barrier high enough to make a continuous variable a bit? See PLAN.md.
SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)
DU = 0.25
PREF = 2 * np.pi / np.sqrt(2)  # 1 / (sqrt(U''(a)|U''(b)|)/2pi)


def escape_time(ratio, n=3000, dt=0.01):
    D = DU / ratio
    kramers = PREF * np.exp(ratio)
    tmax = 6 * kramers
    x = np.ones(n)
    alive = np.ones(n, bool)
    total = 0.0
    t = 0.0
    s = np.sqrt(2 * D * dt)
    esc = 0
    while t < tmax and alive.any():
        xa = x[alive]
        xa = xa - (xa**3 - xa) * dt + s * rng.standard_normal(xa.size)
        x[alive] = xa
        t += dt
        gone = alive & (x < -0.5)
        k = int(gone.sum())
        if k:
            total += k * t
            esc += k
            alive &= ~gone
    total += alive.sum() * t  # censored
    return kramers, total / max(esc, 1), esc


def main():
    rows = []
    for ratio in [2, 4, 5, 6, 7]:
        n = 3000 if ratio <= 5 else 1500
        k, sim, esc = escape_time(ratio, n=n)
        rows.append({"barrier_over_noise": ratio, "kramers": round(float(k), 2),
                     "simulated": round(float(sim), 2), "escapes": esc,
                     "ratio_sim_over_kramers": round(float(sim / k), 3)})
    hi = [r for r in rows if r["barrier_over_noise"] >= 4]
    killed = any(abs(r["ratio_sim_over_kramers"] - 1) > 0.25 for r in hi)
    low = [r for r in rows if r["barrier_over_noise"] == 2][0]
    out = {"metric": "max |sim/kramers - 1| for barrier/noise in 4..7",
           "value": max(abs(r["ratio_sim_over_kramers"] - 1) for r in hi),
           "seed": SEED, "killed": bool(killed), "low_barrier_ratio": low["ratio_sim_over_kramers"],
           "rows": rows}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(out, indent=1))


main()
