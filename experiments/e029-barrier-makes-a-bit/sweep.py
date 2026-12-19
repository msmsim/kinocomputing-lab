# /// script
# requires-python = ">=3.11"
# dependencies = ["numpy"]
# ///
"""Follow-up to the review: does the +8% offset come from dt or the escape threshold? Ratio 4 only."""
import numpy as np, sys
ratio=4; D=0.25/ratio; K=2*np.pi/np.sqrt(2)*np.exp(ratio)
for dt in (0.01,0.005,0.0025):
  for seed in (1,2,3):
    rng=np.random.default_rng(seed); n=3000
    x=np.ones(n); t=0; s=np.sqrt(2*D*dt)
    T={-0.5:np.full(n,np.nan),-1.0:np.full(n,np.nan),0.0:np.full(n,np.nan)}
    while t<6*K and np.isnan(T[-1.0]).any():
      x=x-(x**3-x)*dt+s*rng.standard_normal(n); t+=dt
      for th in T:
        m=np.isnan(T[th])&(x<th); T[th][m]=t
    print(dt,seed,{th:round(float(np.nanmean(v)/K),3) for th,v in T.items()},flush=True)
