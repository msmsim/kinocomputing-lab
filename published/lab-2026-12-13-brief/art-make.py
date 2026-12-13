import random, math
random.seed(13)
W,H=1600,700
o=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#14110f"/>']
cols,rows=32,14
for i in range(cols):
    t=i/(cols-1)
    for j in range(rows):
        x=40+i*(W-80)/(cols-1); y=50+j*(H-100)/(rows-1)
        v=max(0,(t-0.25)/0.75)**1.4
        dx=random.gauss(0,1)*v*22; dy=random.gauss(0,1)*v*22
        r=11*(1+random.uniform(-1,1)*v*0.8)
        hue=30+random.uniform(-1,1)*v*150
        sat=8+v*70
        l=62-v*8*random.random()
        sides=random.choice([3,4,5,6,7]) if v>0.05 and random.random()<v else 4
        if v<0.02: o.append(f'<rect x="{x-r:.1f}" y="{y-r:.1f}" width="{2*r:.1f}" height="{2*r:.1f}" fill="hsl(30,8%,62%)"/>')
        else:
            rot=random.uniform(0,6.28)*v
            pts=' '.join(f'{x+dx+r*math.cos(rot+2*math.pi*k/sides+math.pi/4):.1f},{y+dy+r*math.sin(rot+2*math.pi*k/sides+math.pi/4):.1f}' for k in range(sides))
            o.append(f'<polygon points="{pts}" fill="hsl({hue:.0f},{sat:.0f}%,{l:.0f}%)"/>')
o.append('</svg>')
open('outbox/brief/art-variety-grid.svg','w').write('\n'.join(o))
