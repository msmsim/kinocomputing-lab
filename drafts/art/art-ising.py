# /// script
# dependencies = ["numpy","pillow"]
# ///
import numpy as np
from PIL import Image
rng=np.random.default_rng(21)
H,W=400,640
s=rng.choice([-1,1],size=(H,W))
T=np.linspace(1.2,4.5,W)[None,:]  # cold (ordered) left, hot right
for sweep in range(300):
    for par in (0,1):
        nb=np.roll(s,1,0)+np.roll(s,-1,0)+np.roll(s,1,1)+np.roll(s,-1,1)
        dE=2*s*nb
        p=1/(1+np.exp(dE/T))
        m=((np.add.outer(np.arange(H),np.arange(W))%2)==par)&(rng.random((H,W))<p)
        s=np.where(m,-s,s)
# blur-free colouring: domains in ink and ochre, with local disagreement glowing
nb=(np.roll(s,1,0)+np.roll(s,-1,0)+np.roll(s,1,1)+np.roll(s,-1,1))/4
img=np.zeros((H,W,3),float)
a=np.array([18,24,48]);b=np.array([236,196,120]);c=np.array([200,60,40])
base=(s[...,None]>0)*b+(s[...,None]<=0)*a
dis=(np.abs(nb-s)>1.0)[...,None]
img=np.where(dis,0.55*base+0.45*c,base)
Image.fromarray(img.astype(np.uint8)).resize((W*2,H*2),Image.NEAREST).save('outbox/brief/art-ising-gradient.png')
