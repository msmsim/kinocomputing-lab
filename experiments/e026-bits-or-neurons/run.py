# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e026: fixed readout-bit budget split between neurons and bits. See PLAN.md.
SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
WASH, NTR, NTE = 200, 3000, 1000
T = WASH + NTR + NTE
CONFIGS = ((400, 1), (200, 2), (100, 4), (50, 8))

def narma(rng):
    u = rng.uniform(0, 0.5, T + 10)
    y = np.zeros(T + 10)
    for t in range(10, T + 10):
        y[t] = 0.3*y[t-1] + 0.05*y[t-1]*y[t-10:t].sum() + 1.5*u[t-10]*u[t-1] + 0.1
    return u[10:], y[10:]

def run(W, win, u):
    n = len(win); x = np.zeros(n); S = np.zeros((T, n))
    for t in range(T):
        x = np.tanh(W @ x + win*u[t]); S[t] = x
    return S

def quant_fit(S, b, thr=None):
    m = np.abs(S).max(0)
    if b == 1:
        t0 = 0.0 if thr is None else thr*m
        return np.where(S >= t0, 1.0, -1.0)
    L = 2**b
    z = np.clip(np.floor((S/m + 1)/2*L), 0, L-1)
    return ((z + 0.5)/L*2 - 1)

def nmse(S, y):
    tr = slice(WASH, WASH+NTR); te = slice(WASH+NTR, T)
    X = np.c_[S, np.ones(T)]
    A = X[tr].T @ X[tr] + 1e-4*np.eye(X.shape[1])
    w = np.linalg.solve(A, X[tr].T @ y[tr])
    return float(((X[te] @ w - y[te])**2).mean() / y[te].var())

def main():
    rng = np.random.default_rng(SEED)
    acc = {}
    for _ in range(3):
        u, y = narma(rng)
        for n, b in CONFIGS:
            W = rng.normal(size=(n, n)); W *= 0.9/max(abs(np.linalg.eigvals(W)))
            win = rng.uniform(-1, 1, n)
            S = run(W, win, u)
            acc.setdefault(f"N{n}_cont", []).append(nmse(S, y))
            acc.setdefault(f"N{n}_b{b}", []).append(nmse(quant_fit(S, b), y))
            if b == 1:
                thr = rng.uniform(-0.5, 0.5, n)
                acc.setdefault(f"N{n}_b1_dither", []).append(nmse(quant_fit(S, 1, thr), y))
    m = {k: float(np.mean(v)) for k, v in acc.items()}
    killed = not (m["N400_b1_dither"] < m["N50_b8"])
    out = {"metric": "NMSE(400 neurons, 1-bit dither) / NMSE(50 neurons, 8-bit)", "value": m["N400_b1_dither"]/m["N50_b8"],
           "nmse": m, "seed": SEED, "killed": bool(killed)}
    json.dump(out, open(RESULT_PATH, "w"), indent=1); print(json.dumps(out, indent=1))

main()
