import numpy as np
from PIL import Image
n=360; rng=np.random.default_rng(18)
U=np.ones((n,n)); V=np.zeros((n,n))
for _ in range(14):
    x,y=rng.integers(30,n-30,2); U[y-5:y+5,x-5:x+5]=.5; V[y-5:y+5,x-5:x+5]=.25
V+=rng.random((n,n))*.02
# feed rate varies left to right: spots -> stripes -> maze
F=np.linspace(.022,.058,n)[None,:]*np.ones((n,1)); k=.061
def lap(Z): return np.roll(Z,1,0)+np.roll(Z,-1,0)+np.roll(Z,1,1)+np.roll(Z,-1,1)-4*Z
for i in range(12000):
    uvv=U*V*V
    U+=.2097*lap(U)-uvv+F*(1-U); V+=.105*lap(V)+uvv-(F+k)*V
v=(V-V.min())/(V.max()-V.min()+1e-9)
a=np.array([8,10,28]);b=np.array([240,196,92]);c=np.array([255,250,235])
img=np.where(v[...,None]<.5,a+(b-a)*(v[...,None]/.5),b+(c-b)*((v[...,None]-.5)/.5))
im=Image.fromarray(img.astype('uint8')).resize((1440,1440),Image.BICUBIC)
im.save('outbox/brief/art-small-checked-patterns.png',optimize=True)
