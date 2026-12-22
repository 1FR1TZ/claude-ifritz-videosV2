#!/usr/bin/env python3
"""Split the narration into beats and draft a shot plan.

usage: python3 tools/beats.py [work/phrases.json] [--fps 30] [--max 2.7] [--pause 0.25]

Reads work/phrases.json (from timing.py) and writes:
  work/beats.md          readable table: beat, frames, words, suggested shot
  work/plan_draft.json   one entry per beat: {a, b, text, shot} (frames), ready to copy into story.js
  work/voice_text.txt    the narration text with one paragraph per sentence group, for the TTS platform

A beat is one idea on screen. A new beat starts at:
  - a pause in the voice longer than --pause seconds (gap between phrases),
  - strong punctuation (. ? ! :),
  - or when the beat already runs --max seconds (split at the nearest word, by syllables).
The cut lands on the first frame of the beat's first word. The suggested shot rotates
wide -> medium -> close -> insert -> reaction so neighbouring beats never repeat a framing;
it is only a starting point.
"""
import json, re, sys, argparse

ap = argparse.ArgumentParser()
ap.add_argument("phrases", nargs="?", default="work/phrases.json")
ap.add_argument("--fps", type=float, default=30)
ap.add_argument("--max", type=float, default=2.7)
ap.add_argument("--pause", type=float, default=0.25)
a = ap.parse_args()

P = json.load(open(a.phrases, encoding="utf-8"))["phrases"]
V = "aeiouáéíóúâêôãõàüy"
syl = lambda w: max(1, len(re.findall(f"[{V}]+", w.lower())))

# words with times, by syllables inside each phrase
words = []
for i, p in enumerate(P):
    toks = p["text"].split()
    tot = sum(syl(t) for t in toks) or 1
    acc = 0
    for t in toks:
        s = p["start"] + (p["end"] - p["start"]) * acc / tot
        acc += syl(t)
        e = p["start"] + (p["end"] - p["start"]) * acc / tot
        words.append({"w": t, "s": s, "e": e, "phrase": i})

beats, cur = [], []
for k, w in enumerate(words):
    if cur:
        prev = cur[-1]
        gap = w["s"] - prev["e"]
        strong = bool(re.search(r"[.?!:]$", prev["w"]))
        rest = P[w["phrase"]]["end"] - w["s"] if w["phrase"] == prev["phrase"] else 9
        long_ = w["e"] - cur[0]["s"] > a.max and rest > 0.9   # never leave a scrap under 0.9 s
        if gap > a.pause or strong or long_:
            beats.append(cur); cur = []
    cur.append(w)
if cur: beats.append(cur)

ROT = ["geral (wide)", "médio", "close no rosto", "insert / close no objeto", "reação"]
plan, rows = [], []
for i, b in enumerate(beats):
    f0 = int(round(b[0]["s"] * a.fps))
    f1 = int(round(beats[i + 1][0]["s"] * a.fps)) - 1 if i + 1 < len(beats) else int(round(b[-1]["e"] * a.fps)) + int(2 * a.fps)
    text = " ".join(w["w"] for w in b)
    shot = "GANCHO (ação já acontecendo)" if i == 0 else ROT[i % len(ROT)]
    plan.append({"a": f0, "b": f1, "text": text, "shot": shot})
    rows.append(f"| {i} | {f0}–{f1} | {(f1 - f0 + 1) / a.fps:.1f} s | {text} | {shot} |")

open("work/plan_draft.json", "w", encoding="utf-8").write(json.dumps(plan, ensure_ascii=False, indent=1))
md = ["| batida | quadros | duração | fala | plano sugerido |", "|---|---|---|---|---|"] + rows
avg = sum((p["b"] - p["a"] + 1) for p in plan) / a.fps / max(1, len(plan))
md.append(f"\n{len(plan)} batidas, média {avg:.1f} s por batida.")
open("work/beats.md", "w", encoding="utf-8").write("\n".join(md) + "\n")

# text for the TTS platform: one paragraph per sentence (pauses land between paragraphs)
sent = re.findall(r"[^.?!]+[.?!]?", " ".join(p["text"] for p in P))
open("work/voice_text.txt", "w", encoding="utf-8").write("\n\n".join(s.strip() for s in sent if s.strip()) + "\n")
print(f"{len(plan)} beats, avg {avg:.2f} s -> work/beats.md, work/plan_draft.json, work/voice_text.txt")
