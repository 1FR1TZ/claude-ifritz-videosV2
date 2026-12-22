#!/usr/bin/env python3
"""Smooth volume ride on the narration (no timing change). For lines that came out louder than the rest.

usage: python3 tools/voice_ride.py voice.wav work/voice_ride.wav "27.5-28.7:-2" "37.7-38.4:-1.5" [--ramp 0.3] [--pad 2.2]

Each span "t0-t1:dB" gets that gain with cosine ramps of --ramp seconds in and out (never a step).
--pad adds silence at the end so the picture tail has audio under it. Use the output as the voice
input of mix.py.
"""
import sys, subprocess, wave, argparse
import numpy as np

ap = argparse.ArgumentParser()
ap.add_argument("src"); ap.add_argument("dst"); ap.add_argument("spans", nargs="*")
ap.add_argument("--ramp", type=float, default=0.3); ap.add_argument("--pad", type=float, default=2.2)
a = ap.parse_args()
SR = 48000
raw = subprocess.run(["ffmpeg", "-v", "error", "-i", a.src, "-ac", "1", "-ar", str(SR), "-f", "s16le", "-"], capture_output=True).stdout
x = np.frombuffer(raw, np.int16).astype(np.float64) / 32768
x = np.concatenate([x, np.zeros(int(a.pad * SR))])
g = np.zeros(len(x))  # gain in dB
t = np.arange(len(x)) / SR
for sp in a.spans:
    rng, db = sp.split(":"); t0, t1 = map(float, rng.split("-")); db = float(db)
    r = a.ramp
    up = np.clip((t - (t0 - r)) / r, 0, 1); dn = np.clip(((t1 + r) - t) / r, 0, 1)
    w = np.minimum(0.5 - 0.5 * np.cos(np.pi * up), 0.5 - 0.5 * np.cos(np.pi * dn))
    g += db * w
y = x * 10 ** (g / 20)
with wave.open(a.dst, "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR)
    w.writeframes((np.clip(y, -1, 1) * 32767).astype(np.int16).tobytes())
print(f"{len(a.spans)} spans -> {a.dst}")
