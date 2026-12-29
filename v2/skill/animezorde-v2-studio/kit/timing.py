#!/usr/bin/env python3
"""Align script phrases to speech segments (silence detection + syllable DP). No ASR.
usage: timing.py voice.wav script.txt --out work"""
import json, os, re, subprocess, sys, argparse

ap = argparse.ArgumentParser()
ap.add_argument("voice"); ap.add_argument("script"); ap.add_argument("--out", default="work")
ap.add_argument("--db", default="-30dB"); ap.add_argument("--d", default="0.08")
a = ap.parse_args()

dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", a.voice],
                           capture_output=True, text=True).stdout)
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", a.voice, "-af", f"silencedetect=n={a.db}:d={a.d}", "-f", "null", "-"],
                     capture_output=True, text=True).stderr
ev = re.findall(r"silence_(start|end): ([0-9.]+)", log)
segs, t0 = [], 0.0
for k, v in ev:
    v = float(v)
    if k == "start":
        if v - t0 > 0.05: segs.append([t0, v])
    else: t0 = v
if dur - t0 > 0.05: segs.append([t0, dur])

text = open(a.script, encoding="utf-8").read()
text = re.sub(r"\s+", " ", text).strip()
parts = re.findall(r"[^.,?!;:]+[.,?!;:]?", text)
phr = [p.strip() for p in parts if p.strip()]
V = "aeiouáéíóúâêôãõàüy"
def syl(s):
    s = s.lower(); n = len(re.findall(f"[{V}]+", s))
    return max(1, n)
syls = [syl(p) for p in phr]
hard = [p[-1] in ".?!" for p in phr]
speech = sum(b - a_ for a_, b in segs)
rate = speech / sum(syls)  # s per syllable

P, S = len(phr), len(segs)
INF = 1e18
import functools
cost = [[INF] * (S + 1) for _ in range(P + 1)]; back = {}
cost[0][0] = 0
for i in range(P + 1):
    for j in range(S + 1):
        if cost[i][j] >= INF: continue
        for di in range(1, 7):
            if i + di > P: break
            for dj in range(1, 7):
                if j + dj > S: break
                d = segs[j + dj - 1][1] - segs[j][0]
                s = sum(syls[i:i + di]) * rate
                c = ((d - s) / max(0.4, s ** 0.5)) ** 2
                c += 1.5 * sum(hard[i:i + di - 1])          # sentence end inside one block
                gaps = [segs[j + k + 1][0] - segs[j + k][1] for k in range(dj - 1)]
                if di == 1: c += sum(max(0, g - 0.25) * 6 for g in gaps)  # long pause inside one phrase
                v = cost[i][j] + c
                if v < cost[i + di][j + dj]:
                    cost[i + di][j + dj] = v; back[(i + di, j + dj)] = (i, j)
i, j = P, S; blocks = []
while (i, j) != (0, 0):
    pi, pj = back[(i, j)]; blocks.append((pi, i, pj, j)); i, j = pi, pj
blocks.reverse()
out = []
for pi, pe, sj, se in blocks:
    t_a, t_b = segs[sj][0], segs[se - 1][1]
    tot = sum(syls[pi:pe]); acc = 0
    for k in range(pi, pe):
        s0 = t_a + (t_b - t_a) * acc / tot; acc += syls[k]; s1 = t_a + (t_b - t_a) * acc / tot
        out.append({"i": k, "text": phr[k], "start": round(s0, 3), "end": round(s1, 3),
                    "f0": round(s0 * 30), "f1": round(s1 * 30)})
os.makedirs(a.out, exist_ok=True)
json.dump({"duration": dur, "frames": round(dur * 30), "phrases": out}, open(f"{a.out}/phrases.json", "w"),
          ensure_ascii=False, indent=1)
# narração gravada: os tempos exatos da voz-guia deixam de valer (a legenda dá preferência a eles)
if os.path.exists(f"{a.out}/voz.json"): os.replace(f"{a.out}/voz.json", f"{a.out}/voz_guia_antiga.json"); print("voz.json da voz-guia guardado como voz_guia_antiga.json")
for o in out: print(f"{o['start']:6.2f}-{o['end']:6.2f} f{o['f0']:4d}-{o['f1']:4d}  {o['text']}")
print("frames", round(dur * 30))
