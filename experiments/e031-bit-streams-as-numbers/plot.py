# /// script
# dependencies = ["numpy","matplotlib"]
# ///
import json, sys, numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("config/house/house.mplstyle")
r = json.load(open("experiments/e031-bit-streams-as-numbers/result.json"))
N = sorted(int(k) for k in r["rmse_independent"])
fig, ax = plt.subplots(figsize=(5.4, 3.8))
ax.loglog(N, [r["rmse_independent"][str(n)] for n in N], "o-", lw=2, label="independent streams")
ax.loglog(N, [r["rmse_correlated"][str(n)] for n in N], "s-", lw=2, label="streams sharing random numbers")
ax.axhline(1/(256*np.sqrt(12)), lw=0.8, ls=":", color="#555555")
ax.text(16, 1/(256*np.sqrt(12))*1.15, "8-bit rounding error", fontsize=15)
ax.set_xlabel("stream length (bits)"); ax.set_ylabel("RMS error of the product")
from matplotlib.ticker import NullFormatter, FuncFormatter
for a_ in (ax.xaxis, ax.yaxis):
    a_.set_minor_formatter(NullFormatter()); a_.set_major_formatter(FuncFormatter(lambda v, _: f"{v:g}"))
ax.set_xticks([16, 1024, 65536])
ax.legend(frameon=False, loc="upper center", bbox_to_anchor=(0.5, -0.22))
fig.savefig(sys.argv[1], bbox_inches="tight")
