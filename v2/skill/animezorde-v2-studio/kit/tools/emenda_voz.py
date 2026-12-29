#!/usr/bin/env python3
"""Junta narrações: troca só as frases regravadas e mantém o resto da gravação aprovada, sem descompasso.
Nenhuma palavra é cortada nem acelerada: o que se escolhe é a frase, a pausa entre as partes e o volume da parte nova.

uso: python3 tools/emenda_voz.py work/emenda.json        -> voice.wav, work/voz.json e a tabela de volume, tom e pausa de cada frase
     { "base": "work/voz_antiga.wav",  "base_tempos": "work/voz_antiga.json",      gravação aprovada e o tempo das palavras dela (alinha_voz.py)
       "nova": "work/nova.wav",        "nova_tempos": "work/trecho.json",
       "partes": [ {"base": [0, 3]}, {"nova": [1, 1], "pausa": 0.70}, {"base": [5, 13], "pausa": 0.74}, … ] }      números das frases, a partir de 0
     por parte, se quiser: "pausa" em segundos (padrão: a que vinha antes dela na gravação de origem) e "lufs" (padrão: o volume das vizinhas)

Regras (pedido do usuário em 23/12/2026, "atenção ao integrar os áudios pra não ficar descompassado"):
- da gravação nova saem só as frases novas; frase já aprovada continua a mesma, porque aí o tom muda menos na emenda;
- emendar na pausa entre frases, nunca dentro de uma; pausa entre 0,35 e 1,1 s, parecida com as vizinhas;
- volume da frase nova até 1,5 dB das vizinhas; tom mediano a menos de 8 semitons da frase ao lado;
- depois: a imagem segue os tempos novos (compasso.py) e as emendas são ouvidas no vídeo."""
import json, re, sys
import numpy as np, soundfile as sf
from scipy.signal import lfilter, resample_poly
if len(sys.argv) < 2: sys.exit(__doc__)
J = json.load(open(sys.argv[1], encoding='utf-8')); SR = 24000
def le(p): x, s = sf.read(p); x = x if x.ndim == 1 else x.mean(1); g = np.gcd(s, SR); return x if s == SR else resample_poly(x, SR // g, s // g)
X = {k: le(J[k]) for k in ('base', 'nova')}; T = {k: json.load(open(J[k + '_tempos'], encoding='utf-8')) for k in X}
def kw(x):   # filtro K (BS.1770) para 24 kHz
    f0, G, Q = 1681.974450955533, 3.999843853973347, .7071752369554196; K = np.tan(np.pi * f0 / SR); Vh = 10 ** (G / 20); Vb = Vh ** .4996667741545416; a0 = 1 + K / Q + K * K; y = lfilter([(Vh + Vb * K / Q + K * K) / a0, 2 * (K * K - Vh) / a0, (Vh - Vb * K / Q + K * K) / a0], [1, 2 * (K * K - 1) / a0, (1 - K / Q + K * K) / a0], x)
    f0, Q = 38.13547087602444, .5003270373238773; K = np.tan(np.pi * f0 / SR); d = 1 + K / Q + K * K; return lfilter([1, -2, 1], [1, 2 * (K * K - 1) / d, (1 - K / Q + K * K) / d], y)
def lufs(x): k = kw(np.pad(x, (int(.2 * SR),) * 2)); h, w = int(.1 * SR), int(.4 * SR); L = np.array([np.mean(k[i:i + w] ** 2) for i in range(0, max(1, len(k) - w), h)]); l = -.691 + 10 * np.log10(L + 1e-12); g = L[l > -50]; r = -.691 + 10 * np.log10(g.mean()) if len(g) else -99; return -.691 + 10 * np.log10(L[l > r - 10].mean() + 1e-12)
def tom(x):
    w, h, o = int(.04 * SR), int(.01 * SR), []; H = np.hanning(w); wn = np.fft.irfft(np.abs(np.fft.rfft(H, 2 * w)) ** 2)[:w]
    for i in range(0, len(x) - w, h):
        s = x[i:i + w] * H
        if np.sqrt(np.mean(s ** 2)) < .02: continue
        c = np.fft.irfft(np.abs(np.fft.rfft(s, 2 * w)) ** 2)[:w] / (wn + 1e-9); c /= c[0]; a, b = int(SR / 340), int(SR / 70); k = a + int(np.argmax(c[a:b])); o += [SR / k] if c[k] > .55 else []
    return float(np.median(o)) if o else 0.0
fr = lambda k, i: X[k][int(T[k][i]['ini'] * SR):int(T[k][i]['fim'] * SR)]; L = {(k, i): lufs(fr(k, i)) for k in X for i in range(len(T[k]))}
Z = np.zeros(int((sum(len(x) for x in X.values()) / SR + 30) * SR)); W, fim = [], None; partes = [((k := 'base' if 'base' in p else 'nova'), *p[k], p) for p in J['partes']]
for n, (k, i0, i1, p) in enumerate(partes):
    x, t = X[k], T[k]; viz = [L[q, j] for q, a, b, _ in partes[max(0, n - 1):n + 2] if q == 'base' for j in range(max(a, b - 1), b + 1)]; pausa = p.get('pausa', t[i0]['ini'] - t[i0 - 1]['fim'] if i0 else .7); a = t[i0]['ini'] if fim is None else fim + pausa; d = a - t[i0]['ini']
    for i in range(i0, i1 + 1):   # frase a frase, para o ganho acompanhar
        alvo = p.get('lufs', np.mean(viz) if viz else L[k, i]); g = 0.0 if k == 'base' and 'lufs' not in p else alvo - L[k, i]; e0, e1 = t[i]['ini'], t[i]['fim']; antes = min(.06, (e0 - t[i - 1]['fim']) / 2) if i else min(.06, e0); prox = t[i + 1]['ini'] if i + 1 < len(t) else len(x) / SR; depois = min(.22, max(.01, (prox - e1) / 2 if i < i1 else prox - e1 - .01))
        y = x[int((e0 - antes) * SR):int((e1 + depois) * SR)].copy() * 10 ** (g / 20); m, q = int(min(.012, antes + .002) * SR), int(min(.05, depois) * SR); y[:m] *= np.linspace(0, 1, m); y[-q:] *= np.linspace(1, 0, q); j = int((e0 - antes + d) * SR); Z[max(0, j):max(0, j) + len(y)] += y[max(0, -j):]
        W.append({**t[i], 'fala': [[w, round(b + d, 3), round(c + d, 3)] for w, b, c in t[i]['fala']], 'ini': round(e0 + d, 3), 'fim': round(e1 + d, 3), '_': (k, g)})
    fim = t[i1]['fim'] + d
Z = Z[:int((fim + .09) * SR)]; pk = np.abs(Z).max(); Z /= max(1, pk / .98); ant = None; ruim = 0
for w in W:
    x = Z[int(w['ini'] * SR):int(w['fim'] * SR)]; v, h, (k, g) = lufs(x), tom(x), w.pop('_'); pausa = w['ini'] - ant[0] if ant else 0; av = []
    if ant and not .35 <= pausa <= 1.1: av.append('pausa fora do comum')
    if ant and k != ant[3] and abs(v - ant[1]) > 3.5: av.append('volume muda na emenda')
    if ant and k != ant[3] and h and ant[2] and abs(12 * np.log2(h / ant[2])) > 8: av.append('tom muda na emenda')
    print(f"{w['ini']:6.2f}  pausa {pausa:4.2f}  {v:6.1f} LUFS  {h:4.0f} Hz  {'NOVA' if k == 'nova' else '    '} {g:+5.1f} dB  {w['texto'][:56]}" + ('   <- ' + ', '.join(av) if av else '')); ruim += len(av); ant = (w['fim'], v, h, k)
sf.write('voice.wav', Z, SR); json.dump(W, open('work/voz.json', 'w', encoding='utf-8'), ensure_ascii=False); print(f'voice.wav: {len(Z) / SR:.2f} s; {ruim} ponto(s) para ouvir com atenção')
