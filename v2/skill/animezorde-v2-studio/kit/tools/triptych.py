#!/usr/bin/env python3
"""Prévia por plano: começo, meio e fim de cada plano, antes do render completo (Trava 3).

  1  python3 tools/triptych.py frames          -> lista de quadros para o render.mjs
  2  node render.mjs stills/trip "<lista>"
  3  python3 tools/triptych.py sheet           -> stills/triptych.jpg (uma linha por plano)

O começo é 6 quadros depois da entrada (a cena já assentou) e o fim, 6 antes da saída.
"""
import os, sys
from PIL import Image, ImageDraw
from _planos import planos

N, L, _ = planos(); pega = lambda a, b: [min(b, a + 6), (a + b) // 2, max(a, b - 6)]
if sys.argv[1:2] == ['frames']:
    print(','.join(str(f) for p in L for f in pega(p['a'], p['b'])))
else:
    d, tw, th = 'stills/trip', 240, 426; im = Image.new('RGB', (3 * tw + 130, len(L) * (th + 8)), 'white'); dr = ImageDraw.Draw(im)
    for r, p in enumerate(L):
        a, b = p['a'], p['b']; y = r * (th + 8); dr.text((8, y + 8), f"plano {r}\n{p['id']}\n{a} a {b}\n{(b - a + 1) / 30:.1f} s" + ('\ncorte seco' if p['seco'] else ''), fill='black')
        for k, f in enumerate(pega(a, b)):
            q = f'{d}/f{f:04d}.jpg'
            if os.path.exists(q): im.paste(Image.open(q).resize((tw, th)), (130 + k * tw, y))
    im.save('stills/triptych.jpg', quality=85); print('stills/triptych.jpg', len(L), 'planos')
