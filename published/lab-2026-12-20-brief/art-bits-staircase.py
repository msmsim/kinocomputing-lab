import numpy as np
from PIL import Image
# quantisation staircases: a smooth curve cut at 1..6 bits, shown as interference bands (numpy + Pillow)
W,H=1400,900
y,x=np.mgrid[0:H,0:W]/np.array([H,W])[:,None,None]
u=x*2*np.pi*3
f=0.5+0.5*np.sin(u+2.5*np.sin(y*7+x*5))
bits=1+y*7                      # precision grows down the page
lv=2**bits
q=np.floor(f*lv)/lv
r=np.abs(f-q)*lv                # position inside a step
img=np.zeros((H,W,3))
img[...,0]=0.08+0.9*q**1.5
img[...,1]=0.05+0.55*q*(1-0.5*r)
img[...,2]=0.2+0.7*(1-q)*(0.4+0.6*r)
img=np.clip(img,0,1)
Image.fromarray((img*255).astype('uint8')).save('outbox/brief/art-bits-staircase.png')
