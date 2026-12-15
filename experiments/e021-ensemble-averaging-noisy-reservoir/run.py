# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e021: does averaging K noisy reservoir copies restore the noise-free NARMA-10 score? See PLAN.md.
SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
N, WASH, NTR, NTE = 100, 200, 3000, 1000
T = WASH + NTR + NTE

def narma(rng):
    u = rng.uniform(0, 0.5, T + 10)
    y = np.zeros(T + 10)
    for t in range(10, T + 10):
        y[t] = 0.3*y[t-1] + 0.05*y[t-1]*y[t-10:t].sum() + 1.5*u[t-10]*u[t-1] + 0.1
    return u[10:], y[10:]

def run(W, win, u, sigma, K, rng):
    x = np.zeros((K, N)); S = np.zeros((T, N))
    for t in range(T):
        x = np.tanh(x @ W.T + win*u[t]) + sigma*rng.normal(size=(K, N))
        S[t] = x.mean(0)
    return S

def nmse(S, y):
    tr = slice(WASH, WASH+NTR); te = slice(WASH+NTR, T)
    X = np.c_[S, np.ones(T)]
    A = X[tr].T @ X[tr] + 1e-4*np.eye(N+1)
    w = np.linalg.solve(A, X[tr].T @ y[tr])
    p = X[te] @ w
    return float(((p-y[te])**2).mean() / y[te].var())

def main():
    rng = np.random.default_rng(SEED)
    W = rng.normal(size=(N, N)); W *= 0.9/max(abs(np.linalg.eigvals(W)))
    win = rng.uniform(-0.5, 0.5, N)*2
    u, y = narma(rng)
    clean = nmse(run(W, win, u, 0.0, 1, rng), y)
    res = {}
    for sigma in (0.05, 0.1, 0.2):
        for K in (1, 4, 16, 64):
            res[f"sigma{sigma}_K{K}"] = float(np.mean([nmse(run(W, win, u, sigma, K, rng), y) for _ in range(3)]))
    gap = res["sigma0.1_K1"] - clean
    closed = (res["sigma0.1_K1"] - res["sigma0.1_K64"]) / gap if gap > 0 else float("nan")
    killed = not (closed >= 0.5)
    out = {"metric": "fraction of the noise gap closed by K=64 at sigma=0.1", "value": closed,
           "noise_free_nmse": clean, "nmse": res, "seed": SEED, "killed": bool(killed)}
    json.dump(out, open(RESULT_PATH, "w"), indent=1); print(json.dumps(out, indent=1))

main()
