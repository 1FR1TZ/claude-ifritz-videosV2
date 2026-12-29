#!/usr/bin/env python3
"""Põe título e nomes na folha de personagens feita pelo prova.mjs.

uso: python3 tools/legenda_elenco.py stills/elenco.jpg stills/elenco_nomes.jpg work/elenco_nomes.json [--folha work/elenco.json] [--passo 1.27]
json = uma linha por faixa da folha, de cima para baixo: [["A FAMÍLIA", ["menino", "irmã", "avó"]], ["DENTRO DA TV", ["general", "lutador"]]]
--folha: o JSON do prova.mjs; dele saem a distância e o tamanho de cada faixa, e o nome cai sempre embaixo do personagem. Prefira esta opção.
--passo: a mesma distância entre personagens que está no JSON do prova.mjs. Nome vazio = sem etiqueta.
         Faixa com distância própria: [título, cor, distância, [nomes]].
"""
import json, sys
from PIL import Image, ImageDraw, ImageFont

a = sys.argv[1:]; passo = 1.27; F = None
if '--folha' in a: i = a.index('--folha'); F = json.load(open(a[i + 1], encoding='utf-8')); del a[i:i + 2]
if '--passo' in a: i = a.index('--passo'); passo = float(a[i + 1]); del a[i:i + 2]
if len(a) < 3: sys.exit(__doc__)
im = Image.open(a[0]).convert('RGB'); R = json.load(open(a[2], encoding='utf-8')); d = ImageDraw.Draw(im); W, H = im.size; h = H // len(R); k = h / 540
T = ImageFont.truetype('fonts/Anton-Regular.ttf', round(44 * k)); L = ImageFont.truetype('fonts/LibreFranklin-Black.ttf', round(25 * k))
for i, faixa in enumerate(R):
    ps = faixa[2] if len(faixa) > 3 else passo; metro = h / 2.62
    if F: q = F[i]; ps = q.get('passo', 0.92); metro = h / max(q.get('alt', 2.15), (len(q['L']) * ps + 0.1) / (W / h))   # a mesma conta da câmera do prova.js
    t, nomes = faixa[0], faixa[-1]; d.text((34 * k, i * h + 22 * k), t, font=T, fill='#2a1f33')
    for j, s in enumerate(nomes):
        if s: d.text((W / 2 + (j - (len(nomes) - 1) / 2) * ps * metro, i * h + h - 46 * k), s, font=L, fill='#2a1f33', anchor='mm')
im.save(a[1], quality=93); print(a[1], im.size)
