import numpy as np, matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
rng=np.random.default_rng(28)
fig=plt.figure(figsize=(8,8),dpi=200); ax=fig.add_axes([0,0,1,1]); fig.patch.set_facecolor("#0b1a1f"); ax.set_facecolor("#0b1a1f")
ax.set_xlim(0,10); ax.set_ylim(0,10); ax.axis("off")
cols=["#7fe0d0","#f2c879","#e98a8a","#a9b8ff"]
for k in range(46):
    x,y=rng.uniform(0.5,9.5,2); th=rng.uniform(0,6.28)
    curv=rng.choice([0,rng.uniform(.4,3.0)])*rng.choice([-1,1]); sp=rng.uniform(.8,2.2)
    n=int(rng.uniform(250,700)); xs=[x];ys=[y]
    for i in range(n):
        th+=curv*0.012+rng.normal(0,0.012); x+=sp*0.012*np.cos(th)*1.5; y+=sp*0.012*np.sin(th)*1.5
        xs.append(x);ys.append(y)
    xs=np.array(xs);ys=np.array(ys); c=cols[k%4]
    for a in range(0,n,25):
        ax.plot(xs[a:a+26],ys[a:a+26],color=c,lw=0.4+1.6*a/n,alpha=0.15+0.7*a/n,solid_capstyle="round")
    r=rng.uniform(.07,.2); t=np.linspace(0,6.28,24)
    for a in t: ax.plot([xs[-1]+r*np.cos(a),xs[-1]+1.7*r*np.cos(a)],[ys[-1]+r*np.sin(a),ys[-1]+1.7*r*np.sin(a)],color=c,lw=.6,alpha=.8)
    ax.add_patch(plt.Circle((xs[-1],ys[-1]),r,color=c))
fig.savefig("outbox/brief/art-swimmers.png",facecolor=fig.get_facecolor())
