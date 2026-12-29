#!/usr/bin/env python3
"""Procura o quadro solto: a câmera que atravessa uma árvore, a tela de uma cor só, a peça que aparece por 1 quadro.
uso: python3 tools/pisca.py [pasta=frames]     (compara cada quadro com os dois vizinhos, em tamanho pequeno)"""
import cv2, glob, os, sys, numpy as np
D = sys.argv[1] if len(sys.argv) > 1 else 'frames'; F = sorted(glob.glob(D + '/f*.jpg')); I = []
for f in F: I.append(cv2.resize(cv2.imread(f, cv2.IMREAD_REDUCED_COLOR_8), (68, 120), interpolation=cv2.INTER_AREA).astype('f4'))
num = lambda i: int(os.path.basename(F[i])[1:-4]); d = lambda a, b: float(np.abs(I[a] - I[b]).mean()); ruim = 0
for i in range(len(I)):
    s = float(I[i].reshape(-1, 3).std(0).mean()); claro = I[i].mean() > 205
    if s < 14 and not claro: print(f'quadro {num(i)}: tela quase de uma cor só'); ruim += 1
for i in range(1, len(I) - 1):
    a, b, c = d(i - 1, i), d(i, i + 1), d(i - 1, i + 1)
    if min(a, b) > 14 and c < 0.55 * min(a, b): print(f'quadro {num(i)}: difere dos dois vizinhos ({a:.0f} e {b:.0f}; entre eles {c:.0f})'); ruim += 1
print('quadros soltos:', ruim)
