# /// script
# requires-python = ">=3.11"
# dependencies = ["matplotlib"]
# ///
import json, sys, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use(sys.argv[1])
r = json.load(open(sys.argv[2]))["nmse"]
bits = [1,2,3,4,6,8,10,12]
fig, ax = plt.subplots()
ax.plot(bits,[r[f"edge{b}"] for b in bits],marker="o",label="Readout only")
ax.plot(bits,[r[f"loop{b}"] for b in bits],marker="s",linestyle="--",label="Inside the loop too")
ax.axhline(r["cont"],color="#555555",linewidth=1)
ax.text(1,r["cont"]-0.09,"continuous (no rounding)",color="#555555",ha="left")
ax.set_xlabel("Bits per state"); ax.set_ylabel("Error (NMSE)")
ax.set_xticks([1,4,8,12]); ax.legend(frameon=False); ax.set_ylim(0,1.15)
fig.savefig(sys.argv[3])
