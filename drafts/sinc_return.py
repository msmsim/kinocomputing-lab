# Can a sampled signal be made continuous again? Sinc interpolation test.
import numpy as np
rng=np.random.default_rng(1)
fs=1.0; n=np.arange(-200,201); tt=np.linspace(-20,20,4001)
def recon(x): return np.array([np.sum(x*np.sinc(t-n)) for t in tt])
# band-limited: sum of tones below Nyquist 0.5
fr=rng.uniform(0.02,0.4,8); ph=rng.uniform(0,6.28,8)
f=lambda t: sum(np.sin(2*np.pi*a*t+b) for a,b in zip(fr,ph))
e=np.sqrt(np.mean((recon(f(n))-f(tt))**2))/np.std(f(tt))
# not band-limited: square wave period 7.3
sq=lambda t: np.sign(np.sin(2*np.pi*t/7.3))
e2=np.sqrt(np.mean((recon(sq(n))-sq(tt))**2))/np.std(sq(tt))
# tone above Nyquist (0.8): aliases
g=lambda t: np.sin(2*np.pi*0.8*t); e3=np.sqrt(np.mean((recon(g(n))-g(tt))**2))/np.std(g(tt))
print(round(e,4),round(e2,4),round(e3,4))
