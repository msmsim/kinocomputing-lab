# Elastic lattice relaxed under a few poking contacts (Gauss-Seidel on a spring mesh), drawn as warped lines in Pillow.
import numpy as np
from PIL import Image, ImageDraw
rng=np.random.default_rng(26)
N=90; W=1500
g=np.stack(np.meshgrid(np.linspace(0,1,N),np.linspace(0,1,N)),-1)  # y,x order irrelevant
P=g.copy(); disp=np.zeros_like(P)
pins=[(rng.uniform(.2,.8),rng.uniform(.2,.8),rng.uniform(.05,.12)) for _ in range(5)]
F=np.zeros((N,N,2))
for cx,cy,r in pins:
    d=np.hypot(g[...,0]-cx,g[...,1]-cy)
    dirv=np.stack([g[...,0]-cx,g[...,1]-cy],-1)/(d[...,None]+1e-6)
    F+=dirv*np.exp(-(d/r)**2)[...,None]*0.09
# smooth displacement: relax Laplace with force source
D=F.copy()
for _ in range(400):
    D[1:-1,1:-1]=0.25*(D[2:,1:-1]+D[:-2,1:-1]+D[1:-1,2:]+D[1:-1,:-2])+0.25*F[1:-1,1:-1]
    D[0]=D[-1]=0; D[:,0]=D[:,-1]=0
D=D/np.abs(D).max()*0.07
P=g+D
img=Image.new("RGB",(W,W),(14,16,28)); dr=ImageDraw.Draw(img)
mag=np.hypot(D[...,0],D[...,1]); mag/=mag.max()
def col(m): 
    return (int(60+195*m),int(90+110*(1-abs(2*m-1))),int(200-150*m))
for i in range(N):
    for j in range(N-1):
        for (a,b) in (((i,j),(i,j+1)),((j,i),(j+1,i))):
            p=P[a]*W*0.9+W*0.05; q=P[b]*W*0.9+W*0.05
            m=(mag[a]+mag[b])/2
            dr.line([tuple(p),tuple(q)],fill=col(m),width=1+int(2*m))
img.save("outbox/brief/art-lattice-poked.png")
