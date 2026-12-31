# Gray-Scott reaction-diffusion, two inks, grain. Seeded.
import numpy as np
from scipy.ndimage import laplace, gaussian_filter
from PIL import Image
rng=np.random.default_rng(31)
N=420
U=np.ones((N,N));V=np.zeros((N,N))
for _ in range(40):
    x,y=rng.integers(20,N-20,2);U[y-6:y+6,x-6:x+6]=.5;V[y-6:y+6,x-6:x+6]=.25
V+=rng.random((N,N))*.02
F,k=0.037,0.06
for i in range(9000):
    uvv=U*V*V
    U+=0.16*laplace(U)-uvv+F*(1-U)
    V+=0.08*laplace(V)+uvv-(F+k)*V
v=(V-V.min())/(V.max()-V.min())
v=gaussian_filter(v,.8)
a=np.array([14,18,38])/255;b=np.array([244,196,92])/255;c=np.array([214,64,52])/255
img=a+(b-a)*v[...,None]
edge=np.abs(np.gradient(gaussian_filter(v,1.5))[0])+np.abs(np.gradient(gaussian_filter(v,1.5))[1])
e=np.clip(edge/edge.max()*3,0,1)[...,None]
img=img*(1-e*.7)+c*e*.7
img+=rng.normal(0,.02,img.shape)
im=Image.fromarray((np.clip(img,0,1)*255).astype('uint8')).resize((1000,1000),Image.LANCZOS)
im.save('outbox/brief/art-wiring.png')
