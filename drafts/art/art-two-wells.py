import numpy as np
from PIL import Image
rng=np.random.default_rng(7)
W,H=1500,900
n=40000;steps=2400;dt=0.01
x=rng.normal(0,0.05,n)
acc=np.zeros((H,W),np.float32)
sig=np.linspace(0.25,0.9,n)  # noise varies by particle -> sorted across the page
order=np.argsort(sig);x=x[order];sig=sig[order]
col=(np.arange(n)*W//n)
for t in range(steps):
    x+= (x-x**3)*dt*4 + sig*np.sqrt(dt)*rng.normal(size=n)
    if t%3==0:
        y=((x+2.0)/4.0*(H-1)).clip(0,H-1).astype(int)
        np.add.at(acc,(H-1-y,col),1)
a=acc/np.percentile(acc,99.5);a=np.clip(a,0,1)**0.6
from scipy.ndimage import gaussian_filter
a=gaussian_filter(a,(1.2,3))
img=np.zeros((H,W,3),np.float32)
bg=np.array([12,10,24],np.float32)
c1=np.array([255,170,60],np.float32);c2=np.array([80,200,230],np.float32)
mix=np.linspace(0,1,W)[None,:,None]
cl=c1*(1-mix)+c2*mix
img=bg+(cl-bg)*a[...,None]
Image.fromarray(img.clip(0,255).astype(np.uint8)).save('outbox/brief/art-two-wells.png')
