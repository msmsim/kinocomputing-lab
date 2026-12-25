import numpy as np
from PIL import Image
rng=np.random.default_rng(25); N=480; A=6000
f=np.zeros((N,N)); x=rng.uniform(0,N,A); y=rng.uniform(0,N,A); th=rng.uniform(0,6.28,A)
food=np.array([[100,120],[380,90],[420,330],[260,420],[70,340],[240,230],[330,200]])
def sample(px,py): return f[(py.astype(int))%N,(px.astype(int))%N]
for t in range(420):
    for fx,fy in food: f[fy-3:fy+4,fx-3:fx+4]+=0.6
    s=[]
    for d in (-0.6,0,0.6):
        s.append(sample(x+9*np.cos(th+d),y+9*np.sin(th+d)))
    s=np.array(s); b=s.argmax(0); th+=np.where(b==0,-0.35,np.where(b==2,0.35,0))+rng.normal(0,0.12,A)
    x=(x+1.6*np.cos(th))%N; y=(y+1.6*np.sin(th))%N
    np.add.at(f,(y.astype(int),x.astype(int)),1.0)
    g=f.copy(); f=(4*g+np.roll(g,1,0)+np.roll(g,-1,0)+np.roll(g,1,1)+np.roll(g,-1,1))/8*0.94
v=np.log1p(f); v=(v-v.min())/(np.percentile(v,99.7)-v.min()); v=np.clip(v,0,1)
r=np.clip(v*2.2,0,1)**1.4; gch=np.clip(v*1.6-0.1,0,1)**2; bch=np.clip(v*0.5+0.12*(1-v),0,1)
img=np.stack([0.04+0.96*r,0.03+0.9*gch,0.10+0.4*bch],-1)
Image.fromarray((img*255).astype('uint8')).resize((960,960),Image.LANCZOS).save('outbox/brief/art-slime-trails.png')
