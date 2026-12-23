# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""e030: molecules needed for a chemical switch to hold its state. See PLAN.md."""
import json, math, os
import numpy as np

SEED = int(os.environ.get("SEED", "1"))
RESULT_PATH = os.environ.get("RESULT_PATH", "result.json")
rng = np.random.default_rng(SEED)

b = lambda x: 15 * x**2 + 45
d = lambda x: x**3 + 59 * x
DPHI = 0.40341259457426587  # int_1^5 ln(d/b) dx, computed once with scipy.quad; rechecked below
X0, XT = 1.0, 5.0

def dphi_check(n=200001):
    xs = np.linspace(X0, XT, n)
    f = np.log(d(xs) / b(xs))
    return float(np.sum((f[1:] + f[:-1]) / 2 * np.diff(xs)))

def exact_mfpt(omega):
    """mean first-passage time n0=omega*1 -> m=omega*5, reflecting at 0, rates omega*b(n/omega)."""
    n0, m = int(round(omega * X0)), int(round(omega * XT))
    n = np.arange(0, m + 1)
    B = omega * b(n / omega); D = omega * d(n / omega)
    logpi = np.zeros(m + 1)
    for j in range(1, m + 1):
        logpi[j] = logpi[j - 1] + math.log(B[j - 1]) - math.log(D[j])
    # T = sum_{k=n0}^{m-1} 1/(B_k pi_k) * sum_{j<=k} pi_j
    cum = np.logaddexp.accumulate(logpi)
    terms = cum[n0:m] - logpi[n0:m] - np.log(B[n0:m])
    mx = terms.max()
    return float(mx + np.log(np.exp(terms - mx).sum()))  # ln T

def gillespie(omega, runs):
    n0, m = int(round(omega * X0)), int(round(omega * XT))
    ts = []
    for _ in range(runs):
        n, t = n0, 0.0
        while n < m:
            bb = omega * b(n / omega); dd = omega * d(n / omega)
            tot = bb + dd
            t += rng.exponential(1 / tot)
            n += 1 if rng.random() < bb / tot else -1
        ts.append(t)
    return float(np.mean(ts))

def main():
    dphi = dphi_check()
    omegas = list(range(5, 61, 5))
    lnT = {o: exact_mfpt(o) for o in omegas}
    slope = float(np.polyfit(omegas[3:], [lnT[o] for o in omegas[3:]], 1)[0])  # fit the larger sizes
    sims = {}
    for o in [2, 4, 6, 8, 10]:
        ex = math.exp(exact_mfpt(o)) if o >= 2 else None
        sm = gillespie(o, 300)
        sims[o] = {"exact": ex, "sim": sm, "ratio": sm / ex}
    # lifetime needs: smallest omega with ln T >= target (in time units of the rate equation; relaxation
    # time at x=1: rate = -d(drift)/dx)
    h = 1e-5
    drift = lambda x: b(x) - d(x)
    k = -(drift(X0 + h) - drift(X0 - h)) / (2 * h)
    need = {}
    for name, target in [("1e3", 1e3), ("1e6", 1e6), ("1e9", 1e9)]:
        # T in units of 1/k: ln T_exact + ln k >= ln target
        for o in range(5, 400):
            if exact_mfpt(o) + math.log(k) >= math.log(target):
                need[name] = o; break
    killed = bool(abs(slope - dphi) / dphi > 0.10 or any(abs(v["ratio"] - 1) > 0.15 for v in sims.values()))
    res = {"metric": "slope of ln(lifetime) vs omega, relative to dphi", "value": slope / dphi, "slope": slope,
           "dphi": dphi, "relaxation_rate_k": k, "sims": sims, "omega_needed_for_lifetime_in_relaxation_times": need,
           "ln_exact_T": lnT, "seed": SEED, "killed": killed}
    json.dump(res, open(RESULT_PATH, "w"), indent=1)
    print(json.dumps({k_: res[k_] for k_ in ["slope", "dphi", "relaxation_rate_k", "omega_needed_for_lifetime_in_relaxation_times", "killed"]}, indent=1))
    print({o: round(v["ratio"], 3) for o, v in sims.items()})

main()
