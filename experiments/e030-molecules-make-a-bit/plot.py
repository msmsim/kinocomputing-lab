# /// script
# dependencies = ["numpy","matplotlib"]
# ///
import json, sys, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("config/house/house.mplstyle")
r = json.load(open("experiments/e030-molecules-make-a-bit/result.json"))
om = sorted(int(k) for k in r["ln_exact_T"]); k = r["relaxation_rate_k"]
y = [(r["ln_exact_T"][str(o)] + np.log(k)) / np.log(10) for o in om]
fig, ax = plt.subplots(figsize=(6.4, 3.8))
ax.plot(om, y, lw=2, label="exact lifetime")
so = sorted(int(o) for o in r["sims"])
ax.plot(so, [np.log10(r["sims"][str(o)]["sim"] * k) for o in so], "o", ms=6, label="simulated (300 runs each)")
for t in (3, 6, 9): ax.axhline(t, lw=0.6, ls=":", color="#555555")
ax.set_xlabel("system size Ω (the low state holds Ω molecules)")
ax.set_ylabel("log10 of lifetime, in relaxation times")
ax.legend(frameon=False)
fig.savefig(sys.argv[1], bbox_inches="tight")
