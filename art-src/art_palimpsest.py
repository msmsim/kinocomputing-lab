# Palimpsest: lines of handwriting-like strokes; a vertical reset wipes most, a few "saved" lines survive.
import random, math
from PIL import Image, ImageDraw, ImageFilter
random.seed(1223)
W,H=1400,1000
im=Image.new("RGB",(W,H),(24,22,30)); d=ImageDraw.Draw(im,"RGBA")
reset=int(W*0.52)
rows=34; saved={4,11,12,19,26,30}
for r in range(rows):
    y=60+r*(H-120)/rows
    x=70
    while x<W-70:
        w=random.randint(10,46); h=random.uniform(10,22)
        pts=[]
        for k in range(7):
            t=k/6
            pts.append((x+t*w, y+math.sin(t*random.uniform(3,9)+r)*h*0.5+random.uniform(-2,2)))
        if x<reset:
            col=(226,214,190,200); wd=2
        elif r in saved:
            col=(255,120,80,235); wd=3
        else:
            col=(226,214,190,int(max(0,60-(x-reset)*0.12))); wd=1
        if x>=reset and r not in saved and random.random()<0.82: x+=w+random.randint(6,16); continue
        d.line(pts,fill=col,width=wd,joint="curve")
        x+=w+random.randint(6,16)
# reset seam
for i in range(60):
    d.line([(reset+random.uniform(-3,3),0),(reset+random.uniform(-3,3),H)],fill=(120,180,255,12),width=2)
im=im.filter(ImageFilter.GaussianBlur(0.6))
im.save("outbox/brief/art-palimpsest.png")
