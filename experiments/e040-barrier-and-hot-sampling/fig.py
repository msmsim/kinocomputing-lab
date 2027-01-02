# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy", "matplotlib"]
# ///
import csv, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("../../config/house/house.mplstyle")
rows = list(csv.reader(open("curve.csv")))
ratios = [float(h[1:]) for h in rows[0][1:]]
fig, ax = plt.subplots()
for row, ls in zip(rows[1:], ["-", "-", "-", "-"]):
    B = row[0]
    ys = [float(v) for v in row[1:]]
    ax.plot(ratios, ys, marker="o", ms=4, label=f"barrier {B}")
    ax.annotate(f"{B}", (ratios[-1], ys[-1]), xytext=(4, 0), textcoords="offset points", fontsize=13, va="center")
ax.set_xscale("log")
ax.set_xticks([1, 2, 4, 8, 16]); ax.set_xticklabels(["1", "2", "4", "8", "16"])
ax.set_xlabel("sampling temperature / target")
ax.set_ylabel("error in well probability")
ax.set_title("Hotter pays most behind a barrier")
fig.savefig(sys.argv[1])
