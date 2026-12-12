import numpy as np
from PIL import Image
W,H=1400,900
y,x=np.mgrid[0:H,0:W].astype(float)
u=x/W; v=y/H
# smooth field: interfering waves; left side quantised to blocks, right continuous
f=np.sin(9*u+3*np.sin(5*v))+np.sin(7*v-4*u+2*np.sin(6*u))+np.sin(14*np.hypot(u-.5,v-.5))
f=(f-f.min())/(f.max()-f.min())
blk=36
q=f[::blk,::blk]
fq=np.kron(q,np.ones((blk,blk)))[:H,:W]
mix=1/(1+np.exp(-(x-W/2)/110.0))          # 0 left (grid) -> 1 right (flow)
levels=np.round(fq*5)/5
val=(1-mix)*levels+mix*f
r=np.hypot(x-W/2,(y-H/2)*1.0)
ring=np.exp(-((r-190)/9)**2)
glow=np.exp(-((r-190)/60)**2)*0.25
pal=lambda t:np.stack([20+235*t**1.5, 10+150*t**2.2, 60+120*(1-t)],-1)
img=pal(np.clip(val,0,1))
img=img*(1-ring[...,None]*0.9)+ring[...,None]*np.array([255,236,190])
img+=glow[...,None]*np.array([120,40,20])
Image.fromarray(np.clip(img,0,255).astype('uint8')).save('outbox/brief/art-threshold.png')
