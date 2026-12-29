# A chirp sampled on a fixed grid: the true curve (thin) and what the samples claim (aliased), as plain SVG.
import math
W,H=1600,1000; out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}"><rect width="{W}" height="{H}" fill="#0e0b12"/>']
rows=14
for r in range(rows):
    y0=90+r*(H-180)/(rows-1); amp=26; k=0.012+0.0016*r  # chirp rate grows by row
    f=lambda x: math.sin(k*x*x/ (W/ 40) )
    pts=[(x,y0-amp*f(x)) for x in range(0,W+1,2)]
    out.append('<polyline fill="none" stroke="#f2b46d" stroke-width="1" opacity="0.55" points="%s"/>'%' '.join(f'{x},{y:.1f}' for x,y in pts))
    step=19; xs=list(range(40,W-20,step))
    sp=[(x,y0-amp*f(x)) for x in xs]
    out.append('<polyline fill="none" stroke="#7fd4e8" stroke-width="2" points="%s"/>'%' '.join(f'{x},{y:.1f}' for x,y in sp))
    for x,y in sp: out.append(f'<circle cx="{x}" cy="{y:.1f}" r="2.6" fill="#e8f7fb"/>')
out.append('</svg>')
open('outbox/brief/art-alias.svg','w').write('\n'.join(out))
