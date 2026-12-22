#!/usr/bin/env python3
"""Fusão de 8 quadros (~0,27 s) em cada troca de plano, aplicada nos quadros prontos. Só depois do render completo (DONE).

uso: python3 tools/dissolve.py [--len 8] [--frames frames]

As trocas são os `a:` de SHOTS no web/story.js. Plano com `seco: true` entra em corte seco, sem fusão: só na abertura (0 a 3 s) e no
clímax. Na troca do quadro c, o quadro c-1 se mistura aos quadros c .. c+7. Os originais ficam em frames/_orig/, então rodar duas vezes
não soma a fusão.
"""
import argparse, os, shutil
import cv2
from _planos import corte_livre, planos

ap = argparse.ArgumentParser(); ap.add_argument('--len', type=int, default=8); ap.add_argument('--frames', default='frames'); a = ap.parse_args()
N, L, climax = planos(); secos = [p for p in L[1:] if p['seco']]; fusoes = [p['a'] for p in L[1:] if not p['seco']]
for p in secos:
    if not corte_livre(p['a'], climax): print(f"aviso: corte seco em \"{p['id']}\" ({p['a'] / 30:.1f} s), fora da abertura e do clímax")
orig = os.path.join(a.frames, '_orig'); os.makedirs(orig, exist_ok=True); fn = lambda f: os.path.join(a.frames, f'f{f:04d}.jpg')


def guarda(f):
    b = os.path.join(orig, f'f{f:04d}.jpg')
    if not os.path.exists(b): shutil.copy(fn(f), b)
    return b


n = 0
for p in secos:   # troca que era fusão numa rodada anterior e virou corte seco: volta ao quadro original
    for f in range(p['a'], p['a'] + a.len):
        b = os.path.join(orig, f'f{f:04d}.jpg')
        if os.path.exists(b): shutil.copy(b, fn(f))
for c in fusoes:
    if not os.path.exists(fn(c - 1)): continue
    velho = cv2.imread(guarda(c - 1))
    for k in range(a.len):
        f = c + k
        if not os.path.exists(fn(f)): break
        novo = cv2.imread(guarda(f)); t = (k + 1) / (a.len + 1); w = t * t * (3 - 2 * t)
        cv2.imwrite(fn(f), cv2.addWeighted(velho, 1 - w, novo, w, 0), [cv2.IMWRITE_JPEG_QUALITY, 95]); n += 1
print(f'{len(fusoes)} fusões, {len(secos)} cortes secos, {n} quadros misturados')
