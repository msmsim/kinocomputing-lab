# streamlines of flow squeezed through a narrow gap, matplotlib streamplot
import numpy as np, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
Y,X=np.mgrid[-3:3:400j,-4:4:600j]
# source/sink pair far apart plus a wall with a slit modelled by two opposing vortex-free dipoles
g=0.35
def pot(x0,y0,s): 
    r2=(X-x0)**2+(Y-y0)**2+g; return s*(X-x0)/r2, s*(Y-y0)/r2
u=np.zeros_like(X); v=np.zeros_like(X)
for y0 in np.linspace(-2.6,2.6,9):
    if abs(y0)<0.3: continue
    a,b=pot(0,y0,1.0); u+=a; v+=b
u+=1.2/(1+np.exp(-(X+3))); v+=0
a,b=pot(0,0,-6); u+=a; v+=b
fig=plt.figure(figsize=(8,5),dpi=200,facecolor="#0b0d12"); ax=fig.add_axes([0,0,1,1]); ax.set_facecolor("#0b0d12")
sp=np.hypot(u,v)
ys=np.linspace(-2.9,2.9,70); seeds=np.array([[-3.9,y] for y in ys])
ax.streamplot(X,Y,u,v,start_points=seeds,color=np.log1p(sp),cmap="magma",linewidth=0.7,arrowsize=0,density=10,integration_direction="forward",maxlength=40)
ax.set_xlim(-4,4); ax.set_ylim(-3,3); ax.axis("off")
fig.savefig("outbox/brief/art-streamlines.png",facecolor=fig.get_facecolor())
