#!/usr/bin/env python3
"""Cruza a curva de retenção do TikTok com as frases e os planos do vídeo: mostra onde o público sai e o que estava
na tela nesse momento, para virar regra (Parte 5 do padrão de qualidade).

uso (na pasta do projeto):
  python3 tools/retencao.py "out/<Título>.mp4" "0:100,1:90,3:78,5:72,10:63,20:55,30:49,45:42,60:37,75:33"
  python3 tools/retencao.py "out/<Título>.mp4" retencao.csv        (linhas "segundo,porcentagem")
Os pontos saem do gráfico de retenção do TikTok (o usuário manda a captura; leia os valores em alguns segundos).
Gera out/retencao.md e stills/retencao.jpg (curva + o quadro de cada queda, com a frase daquele momento).
"""
import json, os, re, subprocess, sys
from PIL import Image, ImageDraw, ImageFont
from _planos import planos

if len(sys.argv) < 3:
    print(__doc__); sys.exit(1)
MP4, SRC = sys.argv[1], sys.argv[2]
DELAY = float(open('work/atraso.txt').read()) if os.path.exists('work/atraso.txt') else 0.1
if os.path.exists(SRC):
    pts = [tuple(float(x) for x in re.split(r'[,;\t]', l.strip())[:2]) for l in open(SRC) if re.match(r'\s*[\d.]', l)]
else:
    pts = [tuple(float(x) for x in p.split(':')) for p in SRC.split(',') if ':' in p]
pts = sorted(pts)
P = json.load(open('work/phrases.json', encoding='utf-8'))['phrases'] if os.path.exists('work/phrases.json') else []
starts = [p['a'] for p in planos()[1]] if os.path.exists('web/story.js') else []


def frase(t):
    tv = t - DELAY
    for p in P:
        if p['start'] - 0.15 <= tv <= p['end'] + 0.15: return p['text']
    return ''


def plano(t):
    f = t * 30; k = sum(1 for a in starts if a <= f) - 1
    return k if starts else None


# quedas: perda por segundo entre pontos seguidos; o começo (0 a 3 s) é o gancho e fica à parte
quedas = []
for (t0, r0), (t1, r1) in zip(pts, pts[1:]):
    if t1 <= 3: continue
    quedas.append(((r0 - r1) / max(0.5, t1 - t0), t0, t1, r0 - r1))
quedas.sort(reverse=True)
top = quedas[:4]
ganho = next((r for t, r in pts if t >= 3), None)
L = ['# Retenção × frases', '', f'Vídeo: `{MP4}`', '']
if ganho is not None: L.append(f'**Gancho:** {ganho:.0f}% ainda assistem aos 3 s.')
L += ['', '| Trecho | Queda | Por segundo | Plano | Frase no meio do trecho |', '|---|---|---|---|---|']
for v, t0, t1, d in top:
    tm = (t0 + t1) / 2
    L.append(f'| {t0:.0f}–{t1:.0f} s | {d:.0f} pontos | {v:.1f}/s | {plano(tm)} | {frase(tm)} |')
L += ['', 'Para cada queda, olhe o quadro em stills/retencao.jpg e pergunte: a imagem mostrava o que a voz dizia (E)? '
      'Havia algo parado, repetido ou ilegível (F, A)? A frase explicava demais (H)? A resposta vira regra na família certa.']
os.makedirs('out', exist_ok=True); open('out/retencao.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('\n'.join(L))

# imagem: curva em cima, quadros das quedas embaixo
fnt = lambda s: ImageFont.truetype('fonts/Poppins-Bold.ttf', s) if os.path.exists('fonts/Poppins-Bold.ttf') else ImageFont.load_default()
W, H, tw, th = 1200, 420, 300, 533
im = Image.new('RGB', (W, H + th + 110), 'white'); dr = ImageDraw.Draw(im)
T = max(t for t, _ in pts); X = lambda t: 60 + (W - 90) * t / T; Y = lambda r: 30 + (H - 70) * (1 - r / 100)
for r in (25, 50, 75, 100): dr.line([(60, Y(r)), (W - 30, Y(r))], fill='#dddddd'); dr.text((10, Y(r) - 9), f'{r}%', fill='#666', font=fnt(16))
dr.line([(X(t), Y(r)) for t, r in pts], fill='#e2453c', width=4)
for v, t0, t1, d in top: dr.rectangle([X(t0), 30, X(t1), H - 40], outline='#2f5aa8', width=2)
for k, (v, t0, t1, d) in enumerate(top):
    tm = (t0 + t1) / 2; p = f'stills/ret_{k}.jpg'
    subprocess.run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{tm:.2f}', '-i', MP4, '-frames:v', '1', '-vf', f'scale={tw}:{th}', p])
    x = k * tw
    if os.path.exists(p): im.paste(Image.open(p), (x, H + 10))
    dr.text((x + 6, H + th + 16), f'{t0:.0f}–{t1:.0f} s · −{d:.0f}', fill='black', font=fnt(18))
    dr.text((x + 6, H + th + 42), (frase(tm)[:34] + '…') if len(frase(tm)) > 34 else frase(tm), fill='#333', font=fnt(14))
os.makedirs('stills', exist_ok=True); im.save('stills/retencao.jpg', quality=88)
print('\nstills/retencao.jpg')
