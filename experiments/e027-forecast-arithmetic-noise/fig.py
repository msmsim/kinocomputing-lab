import json, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
plt.style.use("../../config/house/house.mplstyle")
d=json.load(open("inflation-control.json"))["1.2"]
d={"relative_rise_lead12":d["random_rise_lead12"],"fixed_relative_rise_lead12":d["fixed_rise_lead12"]}
eps=[1e-4,1e-3,1e-2,3e-2,1e-1]
r=[100*d["relative_rise_lead12"][str(e)] for e in eps]
f=[100*d["fixed_relative_rise_lead12"][str(e)] for e in eps]
fig,ax=plt.subplots(figsize=(5,3.6))
ax.plot(eps,f,marker="o",label="Fixed, per unit")
ax.plot(eps,r,marker="s",label="Fresh each step")
ax.axhline(0,lw=.8,color="#555555")
ax.set_xscale("log"); ax.set_xticks(eps); ax.set_xticklabels(["0.01%","0.1%","1%","3%","10%"]); ax.minorticks_off(); ax.set_xlabel("Relative arithmetic error")
ax.set_ylabel("Rise in forecast error (%)")
ax.legend(frameon=False,fontsize=15); ax.tick_params(labelsize=15)
fig.tight_layout(); fig.savefig("fig-noise-tolerance.svg")
