# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy","matplotlib"]
# ///
import numpy as np, matplotlib; matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.colors import LinearSegmentedColormap
K=40
def tend(x,F): return (np.roll(x,-1)-np.roll(x,2))*np.roll(x,1)-x+F
def step(x,F,dt=0.01,n=5):
    for _ in range(n):
        k1=tend(x,F);k2=tend(x+dt/2*k1,F);k3=tend(x+dt/2*k2,F);k4=tend(x+dt*k3,F)
        x=x+dt/6*(k1+2*k2+2*k3+k4)
    return x
rng=np.random.default_rng(31)
x0=rng.normal(0,1,K)+3
for _ in range(300): x0=step(x0,8.0)
T=260
A=[x0];B=[x0.copy()]
for t in range(T):
    A.append(step(A[-1],8.0));B.append(step(B[-1],7.0))
A=np.array(A);B=np.array(B)
from PIL import Image, ImageFilter
c1=LinearSegmentedColormap.from_list("a",["#0b0b12","#1d3b6e","#3fa7d6","#f4f1de"])
c2=LinearSegmentedColormap.from_list("b",["#0b0b12","#6e1d2f","#e4572e","#ffd166"])
N=1500
yy,xx=np.mgrid[0:N,0:N]; u=(xx-N/2+.5)/(N/2); v=(yy-N/2+.5)/(N/2)
rad=np.hypot(u,v); ang=(np.arctan2(v,u)+np.pi)/(2*np.pi)
ti=np.clip(((rad-0.12)/0.88*T).astype(int),0,T); ki=np.clip((ang*K).astype(int),0,K-1)
a=A[ti,ki]; b=B[ti,ki]; d=np.abs(A-B)[ti,ki]
w=np.clip(d/5,0,1)[...,None]**1.1
ca=c1(np.clip((a+8)/20,0,1))[...,:3]; cb=c2(np.clip((b+8)/20,0,1))[...,:3]
img=ca*(1-w)+cb*w
mask=((rad>0.12)&(rad<1.0))[...,None]
img=np.where(mask,img,np.array([0.043,0.043,0.07]))
im=Image.fromarray((img*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
g=np.random.default_rng(1).normal(0,2.5,(N,N,1))
out=np.clip(np.asarray(im).astype(float)+g,0,255).astype(np.uint8)
Image.fromarray(out).resize((1200,1200)).save("outbox/brief/art-twin-atmospheres.png",optimize=True)
