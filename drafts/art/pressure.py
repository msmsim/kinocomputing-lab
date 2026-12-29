# Two readings of one atmosphere: a sharp "teacher" pressure field and a smoothed "student" copy, as contour lines.
import numpy as np, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from scipy.ndimage import gaussian_filter
rng=np.random.default_rng(29)
n=600
f=gaussian_filter(rng.normal(size=(n,n)),38)*40+gaussian_filter(rng.normal(size=(n,n)),9)*9+gaussian_filter(rng.normal(size=(n,n)),3)*2.5
s=gaussian_filter(f,7)
fig=plt.figure(figsize=(7.5,7.5),dpi=160); ax=fig.add_axes([0,0,1,1]); fig.patch.set_facecolor("#0b1020"); ax.set_facecolor("#0b1020")
lv=np.linspace(f.min(),f.max(),34)
ax.contour(f,levels=lv,colors="#f08a5d",linewidths=0.35,alpha=0.85,linestyles="solid")
ax.contour(s,levels=lv,colors="#7fd1ff",linewidths=0.9,alpha=0.9,linestyles="solid")
ax.set_axis_off(); fig.savefig("outbox/brief/art-two-readings.png",facecolor=fig.get_facecolor())
