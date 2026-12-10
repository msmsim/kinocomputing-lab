# /// script
# dependencies=["matplotlib"]
# ///
import matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("config/house/house.mplstyle")
# ECMWF Research Report 857 (2020), Table 1, "relative cost of operational allocation", %
suites = {
 "4DV ED":4.9,"SEKF ED":0.2,"4DV LWDA":5.2,"SEKF LWDA":0.4,"EDA":18,"EDA FC":3,"EDA JB":1.1,
 "HRES":4.9,"HRES LWDA":1.2,"HRES PGEN":4.3,
 "ENS A":29.3,"ENS B":1.4,"ENS PGEN":1.9,"REF":23.5}
g = [("Data assimilation", sum(suites[k] for k in ["4DV ED","SEKF ED","4DV LWDA","SEKF LWDA","EDA","EDA FC","EDA JB"])),
     ("Ensemble forecasts", suites["ENS A"]+suites["ENS B"]),
     ("Reforecasts", suites["REF"]),
     ("Products", suites["HRES PGEN"]+suites["ENS PGEN"]),
     ("One 10-day forecast", suites["HRES"]+suites["HRES LWDA"])]
print(g, sum(v for _,v in g))
fig, ax = plt.subplots()
ys = list(range(len(g)))[::-1]
cols = ["#1a1a1a","#1a1a1a","#1a1a1a","#555555","#c8553d"]
ax.barh(ys, [v for _,v in g], color=cols, height=0.62)
for y,(n,v) in zip(ys,g):
    ax.text(v+0.8, y, f"{v:.0f}%", va="center", color="#1a1a1a")
ax.set_yticks(ys); ax.set_yticklabels([n for n,_ in g])
ax.grid(False); ax.set_xlim(0,42); ax.set_xticks([])
ax.spines["bottom"].set_visible(False)
ax.set_xlabel("")
fig.savefig("outbox/lab-2026-12-10-where-a-weather-centres-compute-goes/fig-cost-split.svg"); fig.savefig("/tmp/cs.png", transparent=False, facecolor="white")
