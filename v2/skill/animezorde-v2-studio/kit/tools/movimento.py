#!/usr/bin/env python3
"""Régua de movimento: quanto a câmera viaja, se aproxima e mostra profundidade, comparado com os cinco vídeos de referência.

uso: python3 tools/movimento.py "out/<vídeo>.mp4" [outro.mp4 ...]      serve também para prévia em tamanho menor
Mede o fluxo da imagem 15 vezes por segundo, em % da largura do quadro por segundo, sem contar as trocas de plano nem a faixa da legenda.
  câmera  = deslocamento e aproximação da imagem inteira     prof. = quanto as partes andam diferente entre si (paralaxe e gente)
  viagem  = trecho em que a câmera passa de 55 %/s
Fora da meta não é erro sozinho: plano parado de propósito (piada, silêncio) derruba a conta. Dois números fora = câmera presa.
"""
import sys
import cv2
import numpy as np

W, H, PASSO = 216, 384, 2
META = {'câmera': (25, '≥'), 'aprox.': (22, '≥'), 'prof.': (25, '≥'), '>25': (25, '≥'), '>60': (8, '≥'), 'parado': (8, '≤'), 'viagem a cada': (5, '≤')}
passa = lambda v, m, s: v >= m * 0.98 if s == '≥' else v <= m * 1.02   # 2% de folga: a medida muda um pouco com o tamanho do vídeo (o mesmo filme deu 25,0 em 720p e 24,8 em 1080p)


def mede(arq):
    cap = cv2.VideoCapture(arq); fps = cap.get(cv2.CAP_PROP_FPS) or 30; dis = cv2.DISOpticalFlow_create(cv2.DISOPTICAL_FLOW_PRESET_FAST)
    ys, xs = np.mgrid[12:H - 12:12, 12:W - 12:12]; P = np.stack([xs.ravel(), ys.ravel()], 1).astype(np.float32)
    P = P[~((P[:, 1] > H * .655) & (P[:, 1] < H * .75) & (P[:, 0] > W * .2) & (P[:, 0] < W * .8))]
    e = 100 * fps / PASSO / W; ant = None; R = []; n = 0
    while cap.grab():
        if n % PASSO == 0:
            g = cv2.cvtColor(cv2.resize(cap.retrieve()[1], (W, H), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY)
            if ant is not None:
                F = dis.calc(ant, g, None); d = F[P[:, 1].astype(int), P[:, 0].astype(int)]; Q = P + d
                h = [cv2.normalize(cv2.calcHist([x], [0], None, [32], [0, 256]), None) for x in (ant, g)]
                corte = cv2.compareHist(h[0], h[1], cv2.HISTCMP_CORREL) < .55 or cv2.absdiff(ant, g).mean() > 38
                M, _ = cv2.estimateAffinePartial2D(P, Q, method=cv2.RANSAC, ransacReprojThreshold=1.2)
                M = np.array([[1, 0, 0], [0, 1, 0]], float) if M is None else M; c = M @ np.array([W / 2, H / 2, 1])
                esc = (np.hypot(M[0, 0], M[1, 0]) - 1) * 100 * fps / PASSO; res = np.hypot(*(Q - (P @ M[:, :2].T + M[:, 2])).T)
                R.append((n / fps, np.hypot(d[:, 0], d[:, 1]).mean() * e, np.hypot(np.hypot(c[0] - W / 2, c[1] - H / 2) * e, abs(esc) * .35), abs(esc), np.percentile(res, 80) * e, corte))
            ant = g
        n += 1
    R = np.array(R, float); dur = n / fps; t, img, cam, z, pr, co = R[R[:, 5] == 0].T
    # viagem: a câmera passa de 55 %/s, e dois trechos com menos de 0,4 s entre eles contam como um só
    v = t[cam > 55]; viagens = 0 if not len(v) else 1 + int((np.diff(v) > .4).sum())
    return {'câmera': cam.mean(), 'aprox.': z.mean(), 'prof.': pr.mean(), '>25': (cam > 25).mean() * 100, '>60': (cam > 60).mean() * 100, 'parado': (img < 4).mean() * 100, 'viagem a cada': dur / viagens if viagens else 999}


if __name__ == '__main__':
    if len(sys.argv) < 2: sys.exit(__doc__)
    print(f"{'':34s}" + ''.join(f'{k:>15s}' for k in META)); print(f"{'meta (referências)':34s}" + ''.join(f"{s + ' ' + str(m):>15s}" for m, s in META.values()))
    for a in sys.argv[1:]:
        r = mede(a); print(f"{a.split('/')[-1][:33]:34s}" + ''.join(f"{r[k]:>14.1f}" + (' ' if passa(r[k], m, s) else '✗') for k, (m, s) in META.items()))
