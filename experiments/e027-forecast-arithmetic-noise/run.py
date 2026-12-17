# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e027: arithmetic noise in a Lorenz-96 forecast model inside an EnKF. See PLAN.md.
SEED in, result.json out, killed decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
N, F, DT, NM = int(os.environ.get("NVARS", "40")), float(os.environ.get("FORCING", "8.0")), 0.05, 20
INFL = float(os.environ.get("INFLATION", "1.05"))
EPS = [0.0, 1e-4, 1e-3, 1e-2, 3e-2, 1e-1]
STEPS_PER_CYCLE = 4  # 0.2 time units
LEADS = [4, 12, 40]  # 0.2, 0.6, 2.0 time units
OBS_SD = 1.0
LOC = 8

GAIN = None
def tend(x, eps, rng):
    f = (np.roll(x, -1, -1) - np.roll(x, 2, -1)) * np.roll(x, 1, -1) - x + F
    if eps and GAIN is not None:
        f = f * (1 + eps * GAIN)
    elif eps:
        f = f * (1 + eps * rng.standard_normal(f.shape))
    return f

def step(x, eps, rng):
    k1 = tend(x, eps, rng); k2 = tend(x + DT/2*k1, eps, rng)
    k3 = tend(x + DT/2*k2, eps, rng); k4 = tend(x + DT*k3, eps, rng)
    return x + DT/6*(k1 + 2*k2 + 2*k3 + k4)

idx = np.arange(N)
d = np.abs(idx[:, None] - idx[None, :]); d = np.minimum(d, N - d)
LW = np.exp(-0.5 * (d / (LOC / 2)) ** 2) * (d <= LOC * 2)

def run(eps, seed, fixed=False):
    global GAIN
    GAIN = np.random.default_rng(seed + 5000).standard_normal(N) if fixed else None
    rng = np.random.default_rng(seed)
    nrng = np.random.default_rng(seed + 1000)  # arithmetic noise stream
    x = F + rng.standard_normal(N); 
    for _ in range(500): x = step(x, 0.0, rng)
    ens = x + rng.standard_normal((NM, N))
    ens = ens  # (NM, N)
    ncyc, spin = 300, 100
    an_err, fc_err = [], {l: [] for l in LEADS}
    truth = x.copy()
    for c in range(ncyc):
        for _ in range(STEPS_PER_CYCLE):
            truth = step(truth, 0.0, rng)
            ens = step(ens, eps, nrng)
        # forecast verification from previous analysis mean handled below; analysis:
        y = truth + OBS_SD * rng.standard_normal(N)
        m = ens.mean(0); A = ens - m
        ens = m + INFL * A; A = ens - m
        P = (A.T @ A) / (NM - 1) * LW
        K = P @ np.linalg.inv(P + OBS_SD**2 * np.eye(N))
        yp = y + OBS_SD * rng.standard_normal((NM, N))
        ens = ens + (yp - ens) @ K.T
        if c >= spin:
            an_err.append(np.sqrt(np.mean((ens.mean(0) - truth) ** 2)))
            if c % 5 == 0:
                xf, tf = ens.mean(0).copy(), truth.copy()
                for s in range(1, max(LEADS) + 1):
                    xf = step(xf, eps, nrng); tf = step(tf, 0.0, rng)
                    if s in LEADS:
                        fc_err[s].append(np.sqrt(np.mean((xf - tf) ** 2)))
    return float(np.mean(an_err)), {l: float(np.mean(v)) for l, v in fc_err.items()}

def main():
    res, fres = {}, {}
    for mode, store in (("random", res), ("fixed", fres)):
      for eps in EPS:
        runs = [run(eps, SEED * 100 + s, mode == "fixed") for s in range(10)]
        store[str(eps)] = {"analysis_rmse": float(np.median([r[0] for r in runs])),
                         "diverged_fraction": float(np.mean([r[0] > 2 for r in runs])),
                         "analysis_rmse_runs": [round(r[0], 3) for r in runs],
                         **{f"forecast_rmse_lead{l}": float(np.median([r[1][l] for r in runs])) for l in LEADS}}
    fbase = fres["0.0"]["forecast_rmse_lead12"]
    frel = {k: v["forecast_rmse_lead12"] / fbase - 1 for k, v in fres.items()}
    base = res["0.0"]["forecast_rmse_lead12"]
    rel = {k: v["forecast_rmse_lead12"] / base - 1 for k, v in res.items()}
    killed = rel["0.01"] >= 0.05
    out = {"metric": "median-over-10 relative rise in lead-0.6 forecast RMSE at eps=1e-2 vs eps=0", "value": rel["0.01"],
           "seed": SEED, "killed": bool(killed), "relative_rise_lead12": rel, "by_eps": res, "fixed_relative_rise_lead12": frel, "fixed_by_eps": fres}
    json.dump(out, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps(out, indent=1))

main()
