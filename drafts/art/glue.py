# Coalition of cells: a ring of voltage-coupled oscillators that slowly lose coupling (Kuramoto on a ring), rendered as strings of beads.
import numpy as np, math
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(7)
W=1400; H=1000
img=Image.new("RGB",(W,H),(14,10,22)); d=ImageDraw.Draw(img,"RGBA")
N=240; rows=46
theta=rng.uniform(0,2*np.pi,N); om=rng.normal(0,0.6,N)
dt=0.05
for r in range(rows):
    K=2.4*(1-r/rows)**1.3
    for _ in range(40):
        left=np.roll(theta,1); right=np.roll(theta,-1)
        theta+=dt*(om+K*(np.sin(left-theta)+np.sin(right-theta)))
    y=70+r*(H-140)/rows
    for i in range(N):
        x=60+i*(W-120)/N + 6*math.sin(0.05*r+i*0.1)
        ph=theta[i]%(2*np.pi)
        h=ph/(2*np.pi)
        c=(int(240*abs(math.sin(math.pi*h))+15),int(110+90*math.cos(2*math.pi*h)**2*0.5),int(200-170*h))
        rad=3.2+2.2*(1-r/rows)
        d.ellipse([x-rad,y-rad,x+rad,y+rad],fill=c+(210,))
img=img.filter(ImageFilter.GaussianBlur(0.8))
a=np.asarray(img).astype(float)+rng.normal(0,2,(H,W,1))
Image.fromarray(np.clip(a,0,255).astype("uint8")).quantize(200).convert("RGB").save("outbox/brief/art-glue.png",optimize=True)
