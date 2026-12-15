import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng=np.random.default_rng(15)
W,H=1400,900
img=Image.new("RGB",(W,H),(8,10,22))
glow=Image.new("RGB",(W,H),(0,0,0))
d=ImageDraw.Draw(glow)
x=np.linspace(0,1,700)
N=140
traces=[]
for i in range(N):
    ph=rng.normal(0,0.9); noise=np.cumsum(rng.normal(0,0.18,x.size)); noise-=np.linspace(noise[0],noise[-1],x.size)
    y=np.sin(2*np.pi*3*x+ph)*0.55+np.sin(2*np.pi*7*x)*0.15+noise*0.06
    traces.append(y)
    pts=[(40+xx*(W-80),H/2+yy*H*0.36) for xx,yy in zip(x,y)]
    c=(int(60+60*rng.random()),int(80+60*rng.random()),int(160+80*rng.random()))
    d.line(pts,fill=c,width=2)
glow=glow.filter(ImageFilter.GaussianBlur(1.2))
base=np.asarray(glow).astype(float)*0.9
mean=np.mean(traces,axis=0)
m=Image.new("RGB",(W,H),(0,0,0)); dm=ImageDraw.Draw(m)
pts=[(40+xx*(W-80),H/2+yy*H*0.36) for xx,yy in zip(x,mean)]
dm.line(pts,fill=(255,214,120),width=5)
mg=np.asarray(m.filter(ImageFilter.GaussianBlur(8))).astype(float)*1.6+np.asarray(m).astype(float)
out=np.clip(np.asarray(img).astype(float)+base+mg,0,255).astype("uint8")
Image.fromarray(out).save("outbox/brief/art-ensemble.png")
