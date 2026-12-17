# Elementary cellular automaton (rule 110) read through a vertical "memory wall":
# left of the wall cells update every step, right of it only every 4th step.
import numpy as np
from PIL import Image
W,H=900,1000
rng=np.random.default_rng(17)
s=rng.integers(0,2,W).astype(np.uint8)
rule=110
tab=np.array([(rule>>i)&1 for i in range(8)],dtype=np.uint8)
img=np.zeros((H,W,3),float)
wall=W*0.58
heat=np.zeros(W)
for y in range(H):
    n=tab[(np.roll(s,1)*4+s*2+np.roll(s,-1)).astype(int)]
    new=s.copy()
    if True:
        new[:int(wall)]=n[:int(wall)]
        if y%4==0: new[int(wall):]=n[int(wall):]
    heat=0.97*heat+(new!=s)
    s=new
    x=np.arange(W)
    t=np.clip(heat/3,0,1)
    base=np.array([8,10,26])
    warm=np.array([255,140,40])
    cool=np.array([120,200,255])
    col=np.where((x<wall)[:,None],cool,warm)
    img[y]=base+(col-base)*(s[:,None]*(0.35+0.65*t[:,None]))
img[:, int(wall)-1:int(wall)+1]=255
im=Image.fromarray(img.clip(0,255).astype(np.uint8)).resize((1350,1500),Image.NEAREST)
im=im.crop((0,0,1350,1000))
im.save('outbox/brief/art-wall.png',optimize=True)
