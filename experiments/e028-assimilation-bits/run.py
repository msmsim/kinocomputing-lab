# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e028: bits per variable for a binary-encoded linear assimilation step. See PLAN.md.
SEED in, result.json out, killed decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
N = 40
TRIALS = int(os.environ.get("TRIALS", "200"))
OBS_SDS = [1.0, 0.3]
LENS = [0.5, 2.0, 4.0, 8.0]
BITS = list(range(1, 11))
HALF = 3.0

idx = np.arange(N)
d = np.abs(idx[:, None] - idx[None, :]); d = np.minimum(d, N - d)
obs_idx = np.arange(0, N, 2)
H = np.zeros((len(obs_idx), N)); H[np.arange(len(obs_idx)), obs_idx] = 1.0

def local_search(x, xb, Ainv_B, A, g_fn, step, lo, hi, max_sweeps=200):
    # greedy single-variable moves of one grid step while the quadratic cost falls
    for _ in range(max_sweeps):
        moved = False
        for i in range(N):
            for s in (step, -step):
                nx = x[i] + s
                if nx < lo or nx > hi:
                    continue
                # cost change for delta e_i s on quadratic 0.5 z^T A z - b^T z, z = x - xb
                z = x - xb
                dc = s * (A[i] @ z - g_fn[i]) + 0.5 * A[i, i] * s * s
                if dc < -1e-12:
                    x = x.copy(); x[i] = nx; moved = True
        if not moved:
            break
    return x

def setting(L, osd, rng):
    B0 = np.exp(-0.5 * (d / L) ** 2)
    w, V = np.linalg.eigh(B0)
    w = np.clip(w, 1e-4 * w.max(), None)   # keep it positive definite (wrapped Gaussian kernels need it)
    B = (V * w) @ V.T; B = B / B[0, 0]
    Lc = (V * np.sqrt(w)) @ V.T / np.sqrt((V * w @ V.T)[0, 0])
    R = osd ** 2 * np.eye(len(obs_idx))
    Binv = np.linalg.inv(B)
    A = Binv + H.T @ H / osd ** 2
    cond = float(np.linalg.cond(A))
    K = B @ H.T @ np.linalg.inv(H @ B @ H.T + R)
    out = {k: {"round": [], "search": []} for k in BITS}
    cont, bg = [], []
    for _ in range(TRIALS):
        xt = Lc @ rng.standard_normal(N)       # truth minus background (background = 0)
        y = H @ xt + osd * rng.standard_normal(len(obs_idx))
        xa = K @ y
        g = H.T @ y / osd ** 2                 # linear term, so cost = 0.5 z'Az - g'z
        cont.append(np.sqrt(np.mean((xa - xt) ** 2))); bg.append(np.sqrt(np.mean(xt ** 2)))
        for k in BITS:
            step = 2 * HALF / (2 ** k - 1)
            grid = lambda v: np.clip(np.round((v + HALF) / step) * step - HALF, -HALF, HALF)
            xr = grid(xa)
            out[k]["round"].append(np.sqrt(np.mean((xr - xt) ** 2)))
            if k <= 8:
                xs = local_search(xr, np.zeros(N), None, A, g, step, -HALF, HALF)
                out[k]["search"].append(np.sqrt(np.mean((xs - xt) ** 2)))
    c = float(np.median(cont))
    res = {"cond": cond, "analysis_rmse": c, "background_rmse": float(np.median(bg)), "bits": {}}
    for k in BITS:
        r = float(np.median(out[k]["round"]))
        s = float(np.median(out[k]["search"])) if out[k]["search"] else None
        res["bits"][k] = {"round_rmse": r, "round_excess": r / c - 1, "search_rmse": s,
                          "search_excess": None if s is None else s / c - 1}
    def need(key):
        for k in BITS:
            e = res["bits"][k][key]
            if e is not None and e <= 0.05:
                return k
        return None
    res["bits_needed_round"] = need("round_excess"); res["bits_needed_search"] = need("search_excess")
    return res

rng = np.random.default_rng(SEED)
results = {}
for osd in OBS_SDS:
    for L in LENS:
        results[f"obs{osd}_L{L}"] = setting(L, osd, rng)

h = results["obs1.0_L0.5"]["bits_needed_round"]; l = results["obs1.0_L8.0"]["bits_needed_round"]
all4 = all((v["bits"][4]["round_excess"] <= 0.05) for v in results.values())
killed = bool(h is None or l is None or (l - h) < 2 or all4)
json.dump({"seed": SEED, "trials": TRIALS, "killed": killed, "results": results,
           "headline": {"bits_L0.5": h, "bits_L8": l}}, open(RESULT_PATH, "w"), indent=1)
print(json.dumps({"killed": killed, "headline": {"bits_L0.5": h, "bits_L8": l}}))
for key, v in results.items():
    print(key, "cond %.3g" % v["cond"], "ana %.3f" % v["analysis_rmse"], "need round", v["bits_needed_round"], "search", v["bits_needed_search"])
