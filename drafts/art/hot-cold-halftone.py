# Two-ink riso-style halftone of a double-well Boltzmann sampler at two temperatures.
import numpy as np
from PIL import Image, ImageDraw
rng=np.random.default_rng(7)
W=H=1400
def E(x,y): return 3*((x**2-1)**2)+2*y**2+0.6*x*y
def metropolis(T,n,burn=2000):
    x=np.array([-1.0,0.0]); pts=[]
    for i in range(n+burn):
        p=x+rng.normal(0,0.45,2)
        if rng.random()<np.exp(-(E(*p)-E(*x))/T): x=p
        if i>=burn: pts.append(x.copy())
    return np.array(pts)
cold=metropolis(0.5,60000)   # trapped near one well
hot=metropolis(4.0,60000)    # spread everywhere
bg=(238,228,207)
img=Image.new("RGB",(W,H),bg)
def layer(pts,color,off,r0,cell=14):
    L=Image.new("RGB",(W,H),(255,255,255)); d=ImageDraw.Draw(L)
    lim=3.2
    gx=((pts[:,0]+lim)/(2*lim)*(W/cell)).astype(int); gy=((pts[:,1]+lim)/(2*lim)*(H/cell)).astype(int)
    m=np.zeros((int(H/cell)+1,int(W/cell)+1))
    ok=(gx>=0)&(gx<W/cell)&(gy>=0)&(gy<H/cell)
    np.add.at(m,(gy[ok],gx[ok]),1); m=m/m.max()
    for j in range(m.shape[0]):
        for i in range(m.shape[1]):
            v=m[j,i]**0.5
            if v<0.02: continue
            r=r0*v; cx=i*cell+cell/2+off[0]; cy=j*cell+cell/2+off[1]
            d.ellipse([cx-r,cy-r,cx+r,cy+r],fill=color)
    return L
a=layer(hot,(30,60,160),(0,0),8.5)
b=layer(cold,(225,70,45),(5,-4),8.5)
arr=np.array(img).astype(float)/255
for L in (a,b):
    l=np.array(L).astype(float)/255
    arr=arr*l  # multiply blend, like overprinted inks
grain=rng.normal(0,0.02,arr.shape[:2])[...,None]
arr=np.clip(arr+grain,0,1)
Image.fromarray((arr*255).astype("uint8")).save("outbox/brief/art-hot-and-cold-samples.png")
