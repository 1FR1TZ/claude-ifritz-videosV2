#!/usr/bin/env python3
"""Compasso: a imagem cai na palavra? Para cada plano, mostra a palavra que entra junto e a quantos quadros do corte.
uso: python3 tools/compasso.py [--antes story_antigo.js voz_antiga.json]      (precisa do work/voz.json: alinha_voz.py ou voz_guia.py)
O corte entra de 0 a 5 quadros antes da palavra. Com --antes, compara com a versão aprovada: depois de uma regravação, cada plano tem de ficar
à mesma distância da palavra dele (até 1 quadro). A legenda sai do work/voz.json; no fim, o programa confere se cada palavra tem voz ali mesmo."""
import json, os, re, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__))); import _planos
def planos(p): return [(x['a'], x['id']) for x in _planos.planos(p)[1]]
def pal(p): return [(w, (a + .1) * 30) for v in json.load(open(p, encoding='utf-8')) for w, a, b in v['fala']]
perto = lambda W, a: min(W, key=lambda w: abs(w[1] - a - 2.5)); N, WN = planos('web/story.js'), pal('work/voz.json'); A = sys.argv[sys.argv.index('--antes') + 1:] if '--antes' in sys.argv else None; V, WV = (dict((i, a) for a, i in planos(A[0])), pal(A[1])) if A else ({}, None); n = 0
for a, i in N:
    w = perto(WN, a); d = w[1] - a; t = f'{a:5d}  {i:12s} {d:+5.1f}  {w[0]}'
    if i in V: d0 = perto(WV, V[i])[1] - V[i]; ruim = abs(d - d0) > 1.5; t += f'   (antes {d0:+.1f})'
    else: ruim = not -1.5 <= d <= 8
    n += ruim; print(t + ('   <- VER' if ruim else ''))
print(f'{n} de {len(N)} planos para conferir')
# palavra marcada onde não há voz: é legenda e imagem adiantadas (ou atrasadas). Acontece quando a fala tem uma pausa que o texto não mostra.
if os.path.exists('voice.wav'):
    import numpy as np, soundfile as sf
    x, sr = sf.read('voice.wav'); x = x if x.ndim == 1 else x.mean(1); h = int(.005 * sr); E = 20 * np.log10(np.array([np.sqrt(np.mean(x[i:i + h] ** 2)) for i in range(0, len(x) - h, h)]) + 1e-6); lim = max(-46, np.percentile(E, 90) - 30); mudas = []
    for v in json.load(open('work/voz.json', encoding='utf-8')):
        for w, a, b in v['fala']:
            c = E[int(a / .005):][:200] > lim; espera = int(np.argmax(c)) * .005 if c.any() else 1.0   # quanto a voz demora para entrar depois da marca
            if espera > .12: mudas.append(f"{a + .1:6.2f} s no vídeo: \"{w}\" ({v['texto'][:40]}…), {espera:.2f} s antes da voz")
    print('nenhuma palavra marcada no silêncio' if not mudas else 'palavra marcada no silêncio (rode o alinha_voz.py ou corrija o work/voz.json):\n  ' + '\n  '.join(mudas))
