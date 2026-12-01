# /// script
# requires-python = ">=3.11"
# dependencies = [
#   "numpy",
#   "torch",
# ]
# ///
"""e012: do closed-form continuous-time (liquid) cells hold up better than GRU/LSTM
when test-time observation gaps are wider than training gaps? See PLAN.md.

Contract: SEED in (default 1), result.json out (RESULT_PATH), `killed` decided in code.
"""
import json
import os

import numpy as np
import torch
import torch.nn as nn

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
STEPS = int(os.environ.get("STEPS", "600"))
torch.set_num_threads(2)
DROPS = [0.0, 0.3, 0.5, 0.7]
T = 160
L = 40  # observations per sequence fed to the model


def make(n, drop, rng):
    grid = np.arange(T) * 0.1
    A = rng.uniform(0.5, 1.5, (n, 1)); g = rng.uniform(0.05, 0.3, (n, 1))
    w = rng.uniform(1, 4, (n, 1)); p = rng.uniform(0, 2 * np.pi, (n, 1))
    y = A * np.exp(-g * grid) * np.cos(w * grid + p) + rng.normal(0, 0.02, (n, T))
    X = np.zeros((n, L, 2), np.float32); Y = np.zeros((n, L), np.float32); P = np.zeros((n, L), np.float32)
    for i in range(n):
        while True:
            keep = np.flatnonzero(rng.random(T) > drop)
            if len(keep) >= L + 1: break
            drop_ = 0.0 if drop == 0 else drop * 0.9
            keep = np.flatnonzero(rng.random(T) > drop_)
            if len(keep) >= L + 1: break
        keep = keep[:L + 1]
        t = grid[keep]; v = y[i, keep]
        X[i, :, 0] = v[:-1]; X[i, :, 1] = np.diff(t); Y[i] = v[1:]; P[i] = v[:-1]
    return torch.tensor(X), torch.tensor(Y), torch.tensor(P)


class CfC(nn.Module):
    def __init__(self, h):
        super().__init__()
        self.h = h
        self.f = nn.Linear(2 + h, h); self.g = nn.Linear(2 + h, h); self.hh = nn.Linear(2 + h, h)
        self.out = nn.Linear(h, 1)

    def forward(self, X):
        b, l, _ = X.shape
        s = torch.zeros(b, self.h); outs = []
        for k in range(l):
            x = X[:, k]; dt = x[:, 1:2]
            z = torch.cat([x, s], 1)
            gate = torch.sigmoid(-self.f(z) * dt)
            s = gate * torch.tanh(self.g(z)) + (1 - gate) * torch.tanh(self.hh(z))
            outs.append(self.out(s))
        return torch.cat(outs, 1)


class Rec(nn.Module):
    def __init__(self, kind, h):
        super().__init__()
        self.rnn = (nn.GRU if kind == "gru" else nn.LSTM)(2, h, batch_first=True)
        self.out = nn.Linear(h, 1)

    def forward(self, X):
        return self.out(self.rnn(X)[0]).squeeze(-1)


def npar(m):
    return sum(p.numel() for p in m.parameters())


def pick(build, target):
    best = min(range(4, 60), key=lambda h: abs(npar(build(h)) - target))
    return best


def evaluate(model, data):
    X, Y, P = data
    with torch.no_grad():
        pred = model(X)
        if pred.dim() == 3: pred = pred.squeeze(-1)
        mse = ((pred - Y) ** 2)[:, 5:].mean().item()  # skip warm-up steps
        base = ((P - Y) ** 2)[:, 5:].mean().item()
    return mse / base


def main():
    rng = np.random.default_rng(SEED)
    train = make(1500, 0.3, rng)
    tests = {d: make(500, d, rng) for d in DROPS}
    target = npar(CfC(24))
    builders = {"cfc": CfC, "gru": lambda h: Rec("gru", h), "lstm": lambda h: Rec("lstm", h)}
    sizes = {k: pick(b, target) for k, b in builders.items()}
    res = {k: {str(d): [] for d in DROPS} for k in builders}
    params = {}
    for k, b in builders.items():
        for s in range(3):
            torch.manual_seed(SEED * 100 + s)
            m = b(sizes[k]); params[k] = npar(m)
            opt = torch.optim.Adam(m.parameters(), 3e-3)
            X, Y, _ = train
            for step in range(STEPS):
                idx = torch.randint(0, X.shape[0], (64,))
                pred = m(X[idx]); pred = pred.squeeze(-1) if pred.dim() == 3 else pred
                loss = ((pred - Y[idx]) ** 2).mean()
                opt.zero_grad(); loss.backward(); nn.utils.clip_grad_norm_(m.parameters(), 1.0); opt.step()
            for d in DROPS:
                res[k][str(d)].append(evaluate(m, tests[d]))
    summ = {k: {d: [round(float(np.mean(v)), 4), round(float(np.std(v)), 4)] for d, v in r.items()} for k, r in res.items()}
    base = min(("gru", "lstm"), key=lambda k: summ[k]["0.7"][0])
    gap = summ[base]["0.7"][0] - summ["cfc"]["0.7"][0]
    killed = not (gap > summ[base]["0.7"][1])
    out = {"metric": "cfc_advantage_at_70pct_drop_rel_to_best_baseline", "value": round(gap, 4),
           "seed": SEED, "killed": bool(killed), "best_baseline": base, "params": params,
           "hidden": sizes, "mean_std_rel_mse": summ, "raw": res, "steps": STEPS}
    json.dump(out, open(RESULT_PATH, "w"), indent=2)
    print(json.dumps({k: out[k] for k in ("value", "killed", "best_baseline", "params", "mean_std_rel_mse")}, indent=1))


if __name__ == "__main__":
    main()
