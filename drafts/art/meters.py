import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
rng=np.random.default_rng(30)
fig=plt.figure(figsize=(10,10),facecolor="#0b0a12"); ax=fig.add_subplot(111,projection="polar"); ax.set_facecolor("#0b0a12"); ax.axis("off")
th=np.linspace(0,2*np.pi,2000)
base=1+0.35*np.sin(3*th)+0.2*np.sin(7*th+1)
cols=["#f4d35e","#ee964b","#f95738","#9d8df1","#4ecdc4"]
for k,c in enumerate(cols):
    for j in range(14):
        n=np.cumsum(rng.normal(0,.012+.006*k,th.size)); n-=np.linspace(n[0],n[-1],th.size)
        loss=1-0.1*k*(0.5+0.5*np.sin(th*(k+2)+j))
        r=(2+k*0.9)+ (base*loss+n)*0.55
        ax.plot(th,r,color=c,lw=.6,alpha=.35)
ax.set_ylim(0,9)
fig.savefig("outbox/brief/art-meters.png",dpi=150,facecolor=fig.get_facecolor(),bbox_inches="tight",pad_inches=0.2)
