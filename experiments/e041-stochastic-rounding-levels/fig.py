# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "matplotlib"]
# ///
import csv, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("../../config/house/house.mplstyle")
rows = list(csv.DictReader(open("curve.csv")))
L = [int(r["levels"]) for r in rows]
fig, ax = plt.subplots()
ax.axhline(float(rows[0]["unquantised"]) * 100, color="#555555", lw=1, ls="--")
ax.text(3, float(rows[0]["unquantised"]) * 100 + 0.8, "no rounding", fontsize=13, color="#555555")
for key, label, c, ls in [("vote33", "33-model vote", "#2f5d8c", "-"), ("vote1", "one random model", "#c8553d", "-"), ("nearest", "nearest rounding", "#1a1a1a", "-")]:
    ax.plot(range(len(L)), [float(r[key]) * 100 for r in rows], marker="o", ms=4, color=c, label=label)
ax.set_xticks(range(len(L))); ax.set_xticklabels([str(l) for l in L])
ax.set_xlabel("coupling levels")
ax.set_ylabel("held-out accuracy (%)")
ax.set_ylim(55, 90)
ax.legend(fontsize=13, frameon=False, loc="lower right")
ax.set_title("A crowd beats coarse levels")
fig.savefig(sys.argv[1])
