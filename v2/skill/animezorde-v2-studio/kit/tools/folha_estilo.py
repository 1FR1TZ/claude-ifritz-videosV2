#!/usr/bin/env python3
"""Quadros de estilo com a legenda do canal (mesma fonte, tamanho, contorno e altura do captions.py), numa folha de 3 colunas.

uso: node render.mjs stills/estilo "6,36,66"  e depois
     python3 tools/folha_estilo.py saida.jpg "6:Ele dá 10 mil" "36:socos por dia" "66:só pra dizer" [--pasta stills/estilo]
"""
import sys
from PIL import Image, ImageDraw, ImageFont

a = sys.argv[1:]; pasta = 'stills/estilo'
if '--pasta' in a: i = a.index('--pasta'); pasta = a[i + 1]; del a[i:i + 2]
if len(a) < 2: sys.exit(__doc__)
F = ImageFont.truetype('fonts/LibreFranklin-Black.ttf', 76); I = []
for q in a[1:]:
    f, _, t = q.partition(':'); im = Image.open(f'{pasta}/f{int(f):04d}.jpg').convert('RGB').resize((1080, 1920), Image.LANCZOS)
    if t: ImageDraw.Draw(im).text((540, 1351), t, font=F, fill='#ffffff', stroke_width=7, stroke_fill='#000000', anchor='mm')
    I.append(im.resize((720, 1280), Image.LANCZOS))
c = min(3, len(I)); l = -(-len(I) // c); W = Image.new('RGB', (732 * c - 12, 1292 * l - 12), '#ffffff')
for i, im in enumerate(I): W.paste(im, ((i % c) * 732, (i // c) * 1292))
W.save(a[0], quality=92); print(a[0], W.size)
