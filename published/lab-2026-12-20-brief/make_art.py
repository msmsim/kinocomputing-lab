# Strata: experience settling into layers. Summed 1D sine noise, filled polygons in Pillow.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
rng = np.random.default_rng(20261220)
W, H = 1600, 1000
img = Image.new("RGB", (W, H), (14, 18, 28))
d = ImageDraw.Draw(img)
x = np.arange(W + 1)
def noise(amp, n=6):
    y = np.zeros_like(x, dtype=float)
    for k in range(1, n + 1):
        y += amp / k * np.sin(2 * np.pi * (k * rng.uniform(0.6, 1.4)) * x / W * 3 + rng.uniform(0, 6.28))
    return y
layers = 46
tops = []
for i in range(layers):
    t = i / (layers - 1)              # 0 at top (recent), 1 at bottom (deep)
    base = 120 + (H - 120) * (t ** 0.55)   # layers compress with depth
    amp = 70 * (1 - t) ** 2 + 2       # top layers turbulent, deep ones flat
    tops.append(base + noise(amp))
# ensure ordering
for i in range(1, layers):
    tops[i] = np.maximum(tops[i], tops[i - 1] + 1.5)
pal_top = np.array([235, 120, 70]); pal_mid = np.array([210, 190, 150]); pal_deep = np.array([40, 70, 110])
for i in range(layers):
    t = i / (layers - 1)
    c = pal_top * (1 - t) * 2 + pal_mid * t * 2 if t < 0.5 else pal_mid * (1 - t) * 2 + pal_deep * (t - 0.5) * 2
    if t >= 0.5: c = pal_mid * (2 - 2 * t) + pal_deep * (2 * t - 1)
    else: c = pal_top * (1 - 2 * t) + pal_mid * (2 * t)
    c = np.clip(c * rng.uniform(0.85, 1.1), 0, 255).astype(int)
    pts = [(0, H)] + list(zip(x.tolist(), tops[i].tolist())) + [(W, H)]
    d.polygon(pts, fill=tuple(c))
# a few bright grains caught at depth: what got written down
for _ in range(220):
    i = rng.integers(layers // 3, layers - 1)
    xx = rng.integers(0, W)
    yy = (tops[i][xx] + tops[i + 1][xx]) / 2
    r = rng.uniform(0.8, 2.4)
    d.ellipse([xx - r, yy - r, xx + r, yy + r], fill=(250, 235, 200))
img = img.filter(ImageFilter.GaussianBlur(0.6))
img.save("outbox/brief/art-strata.png", optimize=True)
