# /// script
# requires-python = ">=3.11"
# dependencies = ["matplotlib"]
# ///
import json, sys
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("config/house/house.mplstyle")
r = json.load(open("experiments/e019-stentor-long-delay/result.json"))["n_per_arm"]
days = [2, 7, 14, 30]; keys = ["2d", "7d", "14d", "30d"]
fig, ax = plt.subplots(figsize=(5.0, 3.6))
series = [("Against a simple store", r["cascade_truth_tau30d"], "-"),
          ("Against a flexible store", r["sensitivity"]["cascade_truth_tau30d_vs_two_timescale_store"], "--")]
for lab, d, ls in series:
    ax.plot(days, [d[k] for k in keys], ls, marker="o", label=lab, color=("#1a1a1a" if ls=="-" else "#c8553d"))
ax.axhline(50, lw=0.8, color="#555555")
ax.text(2.1, 58, "50 cells", fontsize=16)
ax.tick_params(labelsize=17, which="both")
ax.set_yscale("log"); ax.set_xscale("log")
ax.set_xticks(days); ax.set_xticklabels([f"{d} d" for d in days])
ax.set_xlabel("Delay before test"); ax.set_ylabel("Cells per arm")
ax.legend(loc="upper right", fontsize=16, frameon=False)
fig.savefig("outbox/lab-2026-12-11-how-long-a-delay-tells-decay-from-a-permanent-store/fig-cells-needed.svg")
