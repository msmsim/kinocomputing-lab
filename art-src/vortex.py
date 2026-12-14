import numpy as np
from PIL import Image
# Pillow+numpy: a lattice of quantised flux vortices (phase winding), colour = phase, brightness dips at cores,
# with a warm "fridge" gradient leaking in from one corner.
W=H=1200
y,x=np.mgrid[0:H,0:W].astype(float)
rng=np.random.default_rng(14)
pts=[(c*150+75+rng.normal(0,9),r*130+65+(75 if r%2 else 0)*0+ (c%2)*65+rng.normal(0,9),(-1)**(r+c)) for r in range(9) for c in range(8)]
ph=np.zeros((H,W)); amp=np.ones((H,W))
for px,py,s in pts:
    ph+=s*np.arctan2(y-py,x-px)
    amp*=np.tanh(np.hypot(x-px,y-py)/22)
h=(ph/(2*np.pi))%1
heat=np.clip((x+ (H-y))/ (W+H),0,1)**2
r=0.08+0.35*np.sin(2*np.pi*(h+0.0))**2*0.6+0.7*heat
g=0.12+0.45*np.sin(2*np.pi*(h+0.33))**2*0.55+0.25*heat
b=0.30+0.65*np.sin(2*np.pi*(h+0.66))**2*0.8-0.3*heat
img=np.stack([r,g,b],-1)*amp[...,None]**0.8
Image.fromarray((np.clip(img,0,1)*255).astype('uint8')).save('outbox/brief/art-flux-vortices.png',optimize=True)
