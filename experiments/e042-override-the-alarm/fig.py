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
x = [float(r["rate"]) for r in rows]
fig, ax = plt.subplots()
for key, label, c in [("override", "override", "#2f5d8c"), ("obey", "obey", "#1a1a1a"), ("ignore", "ignore", "#c8553d")]:
    ax.plot(x, [float(r[key]) for r in rows], marker="o", ms=4, color=c, label=label)
ax.set_xscale("log")
ax.set_xticks([0.0005, 0.005, 0.05]); ax.set_xticklabels(["0.0005", "0.005", "0.05"])
ax.minorticks_off()
ax.set_xlabel("window chance per step")
ax.set_ylabel("output per step")
ax.legend(fontsize=15, frameon=False, loc="upper left")
ax.set_title("Overriding pays while windows are rare")
fig.savefig(sys.argv[1])
