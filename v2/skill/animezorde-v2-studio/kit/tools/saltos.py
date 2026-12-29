#!/usr/bin/env python3
"""Procura pulos de imagem nos quadros prontos (fora das trocas de plano) e trechos quase parados.
uso: python3 tools/saltos.py [primeiro] [último]     (lê frames/ e os `a:` de SHOTS em web/story.js)"""
import os, sys
import cv2, numpy as np
from _planos import corte_limpo, planos
N, L, _ = planos(); cortes = {p['a'] + k for p in L for k in range(1 if corte_limpo() else 9)}   # o quadro da troca (e os 8 da fusão, em vídeo antigo)
a = int(sys.argv[1]) if len(sys.argv) > 1 else 0; b = int(sys.argv[2]) if len(sys.argv) > 2 else N; ant = None; D = []
for f in range(a, b):
    q = f'frames/f{f:04d}.jpg'
    if not os.path.exists(q): break
    g = cv2.resize(cv2.imread(q, cv2.IMREAD_REDUCED_COLOR_4), (90, 160), interpolation=cv2.INTER_AREA).astype(np.int16)
    if ant is not None: D.append((f, float(np.abs(g - ant).mean())))
    ant = g
if not D: sys.exit('sem quadros em frames/')
v = np.array([x for _, x in D]); fs = [f for f, _ in D]; n = 0
for i, (f, x) in enumerate(D):
    viz = [v[j] for j in range(max(0, i - 4), min(len(v), i + 5)) if j != i and fs[j] not in cortes]; m = float(np.median(viz)) if viz else 0
    if f not in cortes and x > 3.2 * m + 3: n += 1; print('pulo no quadro', f, round(x, 1), 'vizinhos', round(m, 1))
par = [f for f, x in D if x < 0.12]; print(f'{n} pulo(s); {len(par)} quadro(s) quase parado(s) {par[:40]}; conferido até o quadro {fs[-1]}')
