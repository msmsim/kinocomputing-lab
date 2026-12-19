import numpy as np
from PIL import Image
# a Clifford strange attractor, iterated alone (left) and nudged by a drifting external signal (right)
N=1600; H=900
def run(ext, a=-1.7,b=1.8,c=-1.9,d=-0.4,n=2_000_000):
    rng=np.random.default_rng(3); x=np.zeros(4000)+rng.normal(0,.1,4000); y=np.zeros(4000)
    pts=[]
    for i in range(n//4000):
        e=ext*np.sin(i/40.0)
        x,y=np.sin(a*y)+c*np.cos(a*x)+e, np.sin(b*x)+d*np.cos(b*y)
        pts.append(np.stack([x,y]))
    return np.concatenate(pts,axis=1)
img=np.zeros((H,N))
for k,ext in enumerate([0.0,0.12]):
    p=run(ext)
    xs=((p[0]+3.2)/6.4*(N/2-1)).astype(int)+k*N//2; ys=((p[1]+3.2)/6.4*(H-1)).astype(int)
    m=(xs>=k*N//2)&(xs<(k+1)*N//2)&(ys>=0)&(ys<H)
    np.add.at(img,(ys[m],xs[m]),1)
v=np.log1p(img); v/=v.max()
r=np.clip(v*1.6,0,1)**1.2; g=np.clip(v*1.1-0.1,0,1)**1.6; b=np.clip(0.25+v*0.5,0,1)*(v>0)+0.04
rgb=np.stack([r*255+8,g*220+10,b*255*0.9+30],-1).clip(0,255).astype('uint8')
Image.fromarray(rgb).save('outbox/brief/art-closed-and-open-loop.png')
