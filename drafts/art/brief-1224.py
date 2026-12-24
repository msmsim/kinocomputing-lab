# Art for 2026-12-24 brief: designed network of blobs joined by channels, written as raw SVG.
import math, random
random.seed(1224)
W,H=1600,1000
pts=[]
while len(pts)<18:
    x,y=random.uniform(120,W-120),random.uniform(120,H-120)
    if all((x-a)**2+(y-b)**2>190**2 for a,b,_ in pts): pts.append((x,y,random.uniform(38,74)))
edges=set()
for i,(x,y,_) in enumerate(pts):
    d=sorted(range(len(pts)),key=lambda j:(pts[j][0]-x)**2+(pts[j][1]-y)**2)[1:3]
    for j in d: edges.add(tuple(sorted((i,j))))
o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">',
'<defs><radialGradient id="g"><stop offset="0" stop-color="#ffd9a0"/><stop offset=".55" stop-color="#e0609a"/><stop offset="1" stop-color="#3a0f3f"/></radialGradient>',
'<filter id="b"><feGaussianBlur stdDeviation="9"/></filter></defs>',
f'<rect width="{W}" height="{H}" fill="#0b0a12"/>']
for i,j in edges:
    (x1,y1,_),(x2,y2,_)=pts[i],pts[j]
    mx,my=(x1+x2)/2+random.uniform(-90,90),(y1+y2)/2+random.uniform(-90,90)
    o.append(f'<path d="M{x1:.0f},{y1:.0f} Q{mx:.0f},{my:.0f} {x2:.0f},{y2:.0f}" stroke="#6fd3c8" stroke-opacity=".18" stroke-width="14" fill="none" filter="url(#b)"/>')
    o.append(f'<path d="M{x1:.0f},{y1:.0f} Q{mx:.0f},{my:.0f} {x2:.0f},{y2:.0f}" stroke="#8fe9dc" stroke-opacity=".7" stroke-width="1.4" fill="none"/>')
    for t in (.3,.62):
        if random.random()<.6:
            px=(1-t)**2*x1+2*(1-t)*t*mx+t*t*x2; py=(1-t)**2*y1+2*(1-t)*t*my+t*t*y2
            o.append(f'<circle cx="{px:.0f}" cy="{py:.0f}" r="4" fill="#fff4d0"/>')
for k,(x,y,r) in enumerate(pts):
    n=60; d=[]
    ph=[random.uniform(0,6.28) for _ in range(4)]
    for s in range(n):
        a=2*math.pi*s/n
        rr=r*(1+.16*math.sin(3*a+ph[0])+.09*math.sin(5*a+ph[1])+.05*math.sin(9*a+ph[2]))
        d.append(f'{x+rr*math.cos(a):.1f},{y+rr*math.sin(a):.1f}')
    o.append(f'<circle cx="{x:.0f}" cy="{y:.0f}" r="{r*1.9:.0f}" fill="#e0609a" opacity=".10" filter="url(#b)"/>')
    o.append(f'<polygon points="{" ".join(d)}" fill="url(#g)" stroke="#ffd9a0" stroke-opacity=".5"/>')
    for _ in range(7):
        a=random.uniform(0,6.28); q=random.uniform(.1,.7)*r
        o.append(f'<circle cx="{x+q*math.cos(a):.0f}" cy="{y+q*math.sin(a):.0f}" r="{random.uniform(1.5,3.5):.1f}" fill="#fff4d0" opacity=".8"/>')
o.append('</svg>')
open('outbox/brief/art-wired-clusters.svg','w').write("\n".join(o))
