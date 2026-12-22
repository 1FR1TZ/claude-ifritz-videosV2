#!/usr/bin/env python3
"""Measure our render against the target look (numbers from the reference channel study) and name the biggest gap.

usage: python3 tools/lookmatch.py [frames_dir | video.mp4] [--every 15] [--fps 30] [--json out.json]

Per frame (caption band 55-86 % of the height masked out):
  lum      mean luma (Rec.709 on sRGB values)            target 0.36-0.54
  lum_std  contrast                                      target 0.17-0.29
  p2/p98   black and white points                         target p2 0.03-0.14, p98 0.82-1.0
  sat      median HSV saturation                          target 0.38-0.65
  detail   share of edge pixels above the captions (Canny 60/140 at 540x960)   target 0.041-0.073 (median 0.057)
Over the video:
  moving   share of frames whose camera/image moves (global shift or zoom)    target >= 0.60
  cuts/min hard cuts per minute                                                   target 5-21
Prints a per-3-second profile (a dark opening hides in an average) and the gaps sorted by size.
Targets come from 38 frames + 20 measured videos of the reference channel (private study; never published here), widened on
22/12/2026 to include the approved model video (contrast 0.18, black point 0.13, white point 0.83).
"""
import sys, os, glob, json, argparse, subprocess, tempfile
import numpy as np, cv2

T = {"lum": (0.36, 0.54), "lum_std": (0.17, 0.29), "p2": (0.03, 0.14), "p98": (0.82, 1.0), "sat": (0.38, 0.65),
     "detail": (0.041, 0.073), "moving": (0.60, 1.0), "cuts_min": (5, 21)}

ap = argparse.ArgumentParser(); ap.add_argument("src", nargs="?", default="frames")
ap.add_argument("--every", type=int, default=15); ap.add_argument("--fps", type=float, default=30)
ap.add_argument("--json"); a = ap.parse_args()

src = a.src
if os.path.isfile(src):
    tmp = tempfile.mkdtemp(); subprocess.run(["ffmpeg", "-v", "error", "-i", src, "-vf", "scale=540:960", f"{tmp}/f%04d.jpg"], check=True)
    files = sorted(glob.glob(f"{tmp}/f*.jpg"))
else:
    files = sorted(glob.glob(os.path.join(src, "f*.jpg")))
if not files: sys.exit("no frames")

def small(f): return cv2.resize(cv2.imread(f), (540, 960), interpolation=cv2.INTER_AREA)
def mask_cap(im): h = im.shape[0]; return np.concatenate([im[: int(h * 0.55)], im[int(h * 0.86):]])
rows = []
for i in range(0, len(files), a.every):
    im = small(files[i]); m = mask_cap(im)
    y = (0.0722 * m[..., 0] + 0.7152 * m[..., 1] + 0.2126 * m[..., 2]) / 255
    s = cv2.cvtColor(m, cv2.COLOR_BGR2HSV)[..., 1] / 255
    e = cv2.Canny(cv2.cvtColor(im[: int(960 * 0.55)], cv2.COLOR_BGR2GRAY), 60, 140)
    rows.append({"t": i / a.fps, "lum": float(y.mean()), "lum_std": float(y.std()), "p2": float(np.percentile(y, 2)),
                 "p98": float(np.percentile(y, 98)), "sat": float(np.median(s)), "detail": float((e > 0).mean())})

# motion: phase correlation shift + diff on 108x192 grey; cuts = large diff with poor alignment
prev = None; mov = []; cuts = 0
for f in files:
    g = cv2.cvtColor(cv2.resize(cv2.imread(f), (108, 192), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32)
    if prev is not None:
        (dx, dy), resp = cv2.phaseCorrelate(prev, g); d = float(np.abs(g - prev).mean())
        mov.append(abs(dx) + abs(dy) > 0.08 or d > 0.9)
        if d > 22 and resp < 0.3: cuts += 1
    prev = g
dur = len(files) / a.fps
agg = {k: float(np.median([r[k] for r in rows])) for k in ("lum", "lum_std", "p2", "p98", "sat", "detail")}
agg["moving"] = float(np.mean(mov)) if mov else 0.0; agg["cuts_min"] = cuts / (dur / 60)

print(f"{len(files)} frames, {dur:.1f} s\n")
print("profile (3 s):  t    lum   sat  detail")
for t0 in np.arange(0, dur, 3):
    rs = [r for r in rows if t0 <= r["t"] < t0 + 3]
    if rs: print(f"            {t0:5.0f}s  {np.mean([r['lum'] for r in rs]):.2f}  {np.mean([r['sat'] for r in rs]):.2f}  {np.mean([r['detail'] for r in rs]):.3f}")
gaps = []
print("\nmetric      ours    target")
for k, (lo, hi) in T.items():
    v = agg[k]; g = 0 if lo <= v <= hi else (lo - v) / lo if v < lo else (v - hi) / hi
    gaps.append((g, k)); print(f"{k:10s} {v:7.3f}   {lo}-{hi} {'OK' if g == 0 else ('LOW' if v < lo else 'HIGH')}")
gaps = sorted(gaps, reverse=True)
print("\nbiggest gaps:", ", ".join(f"{k} ({g:.0%})" for g, k in gaps if g > 0) or "none")
if a.json: json.dump({"agg": agg, "rows": rows, "gaps": gaps}, open(a.json, "w"), indent=1)
