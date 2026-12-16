# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e025: bits at the reservoir edge vs inside the loop on NARMA-10. See PLAN.md.
SEED in, result.json out, `killed` decided in code."""
import json, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
N, WASH, NTR, NTE = 100, 200, 3000, 1000
T = WASH + NTR + NTE
BITS = (1, 2, 3, 4, 6, 8, 10, 12)

def narma(rng):
    u = rng.uniform(0, 0.5, T + 10)
    y = np.zeros(T + 10)
    for t in range(10, T + 10):
        y[t] = 0.3*y[t-1] + 0.05*y[t-1]*y[t-10:t].sum() + 1.5*u[t-10]*u[t-1] + 0.1
    return u[10:], y[10:]

def quant(x, b):
    if b is None: return x
    if b == 1: return np.where(x >= 0, 1.0, -1.0)
    L = 2**b
    return (np.clip(np.floor((x + 1) / 2 * L), 0, L - 1) + 0.5) / L * 2 - 1

def run(W, win, u, b_loop):
    x = np.zeros(N); S = np.zeros((T, N))
    for t in range(T):
        x = quant(np.tanh(W @ x + win*u[t]), b_loop)
        S[t] = x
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
    acc = {k: [] for k in ["cont"] + [f"edge{b}" for b in BITS] + [f"loop{b}" for b in BITS] + [f"fit{b}" for b in BITS]}
    for _ in range(3):
        W = rng.normal(size=(N, N)); W *= 0.9/max(abs(np.linalg.eigvals(W)))
        win = rng.uniform(-0.5, 0.5, N)*2
        u, y = narma(rng)
        S = run(W, win, u, None)
        acc["cont"].append(nmse(S, y))
        for b in BITS:
            acc[f"edge{b}"].append(nmse(quant(S, b), y))
            m_ = np.abs(S).max()  # range-fitted converter: full scale = the largest state seen
            acc[f"fit{b}"].append(nmse(quant(S / m_, b) * m_, y))
            acc[f"loop{b}"].append(nmse(run(W, win, u, b), y))
    m = {k: float(np.mean(v)) for k, v in acc.items()}
    edge_ok = m["edge4"] <= 1.25*m["cont"]
    loop_worse = m["loop4"] >= 1.5*m["edge4"]
    out = {"metric": "edge-4-bit NMSE / continuous NMSE", "value": m["edge4"]/m["cont"],
           "loop4_over_edge4": m["loop4"]/m["edge4"], "nmse": m, "seed": SEED,
           "killed": bool(not (edge_ok and loop_worse))}
    json.dump(out, open(RESULT_PATH, "w"), indent=1); print(json.dumps(out, indent=1))

main()
