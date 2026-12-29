#!/usr/bin/env python3
"""Folha frase × imagem (família E do padrão de qualidade): um quadro no meio de cada frase da narração, com o
texto da frase embaixo, para conferir uma por uma se a imagem mostra o que a voz diz.

Antes do render completo (Trava 3):
  step 1  python3 tools/frase_sheet.py frames            -> lista de quadros para o render.mjs
  step 2  node render.mjs stills/frases "<lista>"
  step 3  python3 tools/frase_sheet.py sheet             -> stills/frase_sheet.jpg
Depois do vídeo pronto (conferência final):
          python3 tools/frase_sheet.py mp4 "out/<Título>.mp4"   -> stills/frase_sheet.jpg

Frases e tempos vêm de work/phrases.json (timing.py). A voz entra DELAY s depois da imagem (mix.py), então o
quadro de cada frase é o do meio da frase + DELAY.
"""
import json, os, re, subprocess, sys, textwrap
from PIL import Image, ImageDraw, ImageFont

DELAY = float(open('work/atraso.txt').read()) if os.path.exists('work/atraso.txt') else 0.1
FPS = 30
P = json.load(open("work/phrases.json", encoding="utf-8"))["phrases"]
N = None
if os.path.exists("web/story.js"):
    m = re.search(r"export const N\s*=\s*(\d+)", open("web/story.js", encoding="utf-8").read())
    N = int(m.group(1)) if m else None
mid = lambda p: (p["start"] + p["end"]) / 2 + DELAY
frames = [min(round(mid(p) * FPS), (N or 10 ** 9) - 1) for p in P]


def font(sz):
    for f in ("fonts/LibreFranklin-Black.ttf", "fonts/Poppins-Bold.ttf", "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"):
        if os.path.exists(f): return ImageFont.truetype(f, sz)
    return ImageFont.load_default()


def sheet(get, out="stills/frase_sheet.jpg", cols=8):
    tw, th, cap = 270, 480, 96
    rows = (len(P) + cols - 1) // cols
    im = Image.new("RGB", (cols * tw, rows * (th + cap)), "white"); dr = ImageDraw.Draw(im)
    f1, f2 = font(17), font(15)
    for i, p in enumerate(P):
        x, y = (i % cols) * tw, (i // cols) * (th + cap)
        tile = get(i)
        if tile is not None: im.paste(tile.resize((tw, th)), (x, y))
        else: dr.rectangle([x, y, x + tw - 1, y + th - 1], outline="red", width=3); dr.text((x + 10, y + 10), "sem quadro", fill="red", font=f2)
        dr.text((x + 6, y + th + 4), f"{i}  ·  {p['start'] + DELAY:.1f}s", fill="black", font=f1)
        dr.multiline_text((x + 6, y + th + 26), "\n".join(textwrap.wrap(p["text"], 27)[:3]), fill="#333333", font=f2, spacing=2)
        dr.line([x + tw - 1, y, x + tw - 1, y + th + cap], fill="#cccccc")
    os.makedirs(os.path.dirname(out), exist_ok=True); im.save(out, quality=85)
    print(out, len(P), "frases")


if sys.argv[1:2] == ["frames"]:
    print(",".join(str(f) for f in frames))
elif sys.argv[1:2] == ["mp4"]:
    video = sys.argv[2]; tmp = "stills/frases_mp4"; os.makedirs(tmp, exist_ok=True)
    for i, p in enumerate(P):
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", f"{mid(p):.3f}", "-i", video, "-frames:v", "1", "-vf", "scale=270:480", f"{tmp}/{i:03d}.jpg"])
    sheet(lambda i: Image.open(f"{tmp}/{i:03d}.jpg") if os.path.exists(f"{tmp}/{i:03d}.jpg") else None,
          sys.argv[3] if len(sys.argv) > 3 else "stills/frase_sheet.jpg")
else:
    d = sys.argv[2] if len(sys.argv) > 2 else "stills/frases"
    sheet(lambda i: Image.open(f"{d}/f{frames[i]:04d}.jpg") if os.path.exists(f"{d}/f{frames[i]:04d}.jpg") else None,
          sys.argv[3] if len(sys.argv) > 3 else "stills/frase_sheet.jpg")
