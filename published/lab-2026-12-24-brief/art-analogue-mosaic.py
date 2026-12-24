# Nearest-neighbour mosaic of a storm: a smooth spiral field is "remembered"
# only at a few hundred random library points; each pixel takes its nearest
# memory. Left: sparse library, right: dense. numpy + Pillow.
import numpy as np
from PIL import Image
rng = np.random.default_rng(24)
W, H = 1400, 900
y, x = np.mgrid[0:H, 0:W].astype(float)
def storm(x, y):
    cx, cy = W*0.5, H*0.5
    dx, dy = x-cx, y-cy
    r = np.hypot(dx, dy)+1
    th = np.arctan2(dy, dx)
    return np.sin(3*th + r/55.0) * np.exp(-r/520) + 0.35*np.sin(x/180+np.cos(y/140))
def lib(n_left, n_right):
    pts = []
    for n, lo, hi in ((n_left, 0, W/2), (n_right, W/2, W)):
        px = rng.uniform(lo, hi, n); py = rng.uniform(0, H, n)
        pts.append(np.c_[px, py])
    return np.vstack(pts)
P = lib(60, 2600)
vals = storm(P[:,0], P[:,1])
img = np.zeros((H, W))
step = 100
for r0 in range(0, H, step):
    yy = y[r0:r0+step]; xx = x[r0:r0+step]
    d = (xx[...,None]-P[:,0])**2 + (yy[...,None]-P[:,1])**2
    img[r0:r0+step] = vals[d.argmin(-1)]
t = (img - img.min())/(img.max()-img.min())
stops = np.array([[10,18,38],[32,74,120],[200,85,61],[245,232,200]], float)
pos = np.array([0,.4,.75,1.0])
rgb = np.stack([np.interp(t, pos, stops[:,i]) for i in range(3)], -1)
Image.fromarray(rgb.astype(np.uint8)).save("outbox/brief/art-analogue-mosaic.png")
