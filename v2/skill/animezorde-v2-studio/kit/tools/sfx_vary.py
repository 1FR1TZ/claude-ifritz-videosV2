"""Variation for repeated sound effects: no two hits of the same effect are identical.

from tools.sfx_vary import vary
put(sfx, vary(thud(), rng), at)      # each call: pitch +-4 %, length +-6 %, gain +-1.5 dB, slightly different tone

Works on any mono float array at 48 kHz. Use a seeded rng (np.random.default_rng(7)) so renders are repeatable.
"""
import numpy as np

def vary(x, rng, pitch=0.04, gain_db=1.5, tone=0.25):
    x = np.asarray(x, float)
    r = 1 + rng.uniform(-pitch, pitch)                      # resample = pitch and length together
    n = max(8, int(len(x) / r)); src = np.linspace(0, len(x) - 1, n)
    y = np.interp(src, np.arange(len(x)), x)
    k = rng.uniform(-tone, tone)                             # tilt: a little darker or brighter
    if abs(k) > 1e-3:
        lp = np.empty_like(y); s = 0.0; a = 0.25
        for i in range(len(y)): s += a * (y[i] - s); lp[i] = s
        y = y + k * (lp - y) if k > 0 else y + (-k) * (y - lp) * 0.5
    return y * 10 ** (rng.uniform(-gain_db, gain_db) / 20)
