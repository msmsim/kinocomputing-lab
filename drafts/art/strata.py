# sediment strata: bright "lessons" sink through layers that forget at different rates (numpy, Pillow)
import numpy as np
from PIL import Image, ImageFilter
rng=np.random.default_rng(28)
W,H=1500,1000
nl=40
leaks=np.geomspace(0.08,0.0005,nl)
img=np.zeros((H,W,3),float)
bg=np.array([10,12,24.]);img[:]=bg
ys=np.linspace(0,H,nl+1).astype(int)
state=np.zeros((nl,W))
rows=[]
for t in range(W):
    if rng.random()<0.05:
        state[0,t%W]=0
    rows.append(0)
# columns = time; each layer's amplitude evolves with injection at top, transfer down, leak per layer
a=np.zeros(nl); cols=np.zeros((nl,W))
for t in range(W):
    if rng.random()<0.025: a[0]+=rng.uniform(0.6,1.5)
    flow=0.06*a[:-1]
    a[:-1]-=flow; a[1:]+=flow
    a*=1-leaks
    cols[:,t]=a
cols=(cols/(cols.max(1,keepdims=True)+1e-12))**0.55
pal=[np.array([255,190,90.]),np.array([200,70,120.]),np.array([70,60,170.]),np.array([40,140,170.])]
for i in range(nl):
    f=i/(nl-1); c=pal[min(3,int(f*4))]*(1-(f*4)%1)+pal[min(3,int(f*4)+1)]*((f*4)%1)
    for x in range(W):
        h=ys[i+1]-ys[i]
        v=min(1,cols[i,x]*1.1)
        img[ys[i]:ys[i+1],x]=bg*(1-v)+c*v
im=Image.fromarray(img.clip(0,255).astype('uint8')).filter(ImageFilter.GaussianBlur(2.2))
n=rng.normal(0,5,(H,W,1)); im=Image.fromarray((np.asarray(im)+n).clip(0,255).astype('uint8'))
im.save('outbox/brief/art-strata.png')
