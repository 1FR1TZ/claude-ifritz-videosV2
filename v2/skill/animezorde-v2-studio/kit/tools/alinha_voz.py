#!/usr/bin/env python3
"""Tempo exato de cada palavra na narração gravada (o timing.py dá só o de cada frase). A legenda e as ações passam a cair na palavra.

uso: python3 tools/alinha_voz.py voice.wav roteiro.txt        -> work/voz.json (usado pelo captions.py e pelo compasso.py)
     python3 tools/alinha_voz.py nova.wav trecho.txt --saida work/trecho.json      só um trecho regravado

Como funciona: sintetiza cada frase com a voz-guia (que tem o tempo de cada palavra), compara o som das duas (DTW) e leva as marcas para a
gravação; nas vírgulas e pontos, acerta na pausa real, e pausa que o texto não mostra separa a frase em duas. As linhas marcadas com "conferir"
pedem uma olhada no desenho do som: --espectro stills/voz.png  (as marcas aparecem por cima; corrija o .json à mão).
Precisa do modelo da voz-guia (tools/voz_guia.py)."""
import json, os, re, subprocess, sys, tempfile
import numpy as np, soundfile as sf
from scipy.fftpack import dct
from scipy.signal import resample_poly
arg = [a for a in sys.argv[1:] if not a.startswith('--')]; op = lambda n, d=None: sys.argv[sys.argv.index(n) + 1] if n in sys.argv else d
for n in ('--saida', '--espectro'):
    if n in sys.argv: arg.remove(op(n))
if len(arg) < 2: sys.exit(__doc__)
AQUI = os.path.dirname(os.path.abspath(__file__)); src = open(f'{AQUI}/voz_guia.py', encoding='utf-8').read(); i = src.index('def fala('); j = i + 5 + re.search(r'\n(?=[^\s#])', src[i + 5:]).start(); ns = {}; av, sys.argv = sys.argv, ['voz_guia.py', 'x']; exec(src[:j], ns); sys.argv = av; fala = ns['fala']   # só a função fala()
a, sr0 = sf.read(arg[0]); a = a if a.ndim == 1 else a.mean(1); SR = 24000
if sr0 != SR: g = np.gcd(sr0, SR); a = resample_poly(a, SR // g, sr0 // g)
FR = [s.strip() for s in re.findall(r'[^.!?…]+[.!?…]+|[^.!?…]+$', re.sub(r'\s+', ' ', open(arg[1], encoding='utf-8').read())) if s.strip()]
h = int(.005 * SR); E = 20 * np.log10(np.array([np.sqrt(np.mean(a[i:i + h] ** 2)) for i in range(0, len(a) - h, h)]) + 1e-6); lim = max(-46, np.percentile(E, 90) - 30)


def sons(t0, t1, junta=8):   # trechos com som entre t0 e t1 (junta silêncios de até 40 ms)
    s, i, fim = [], int(t0 / .005), min(len(E), int(t1 / .005))
    while i < fim:
        if E[i] <= lim: i += 1; continue
        j = i
        while j < fim and (E[j] > lim or (E[j:j + junta] > lim).any()): j += 1
        s.append((i * .005, j * .005)); i = j
    return s


HOP, WIN, NF = 120, 600, 1024
def _mel(n=32, lo=80, hi=8000):
    m = lambda f: 2595 * np.log10(1 + f / 700); im = lambda q: 700 * (10 ** (q / 2595) - 1); b = np.floor((NF + 1) * im(np.linspace(m(lo), m(hi), n + 2)) / SR).astype(int); M = np.zeros((n, NF // 2 + 1))
    for i in range(n): l, c, r = b[i], b[i + 1], b[i + 2]; c = max(c, l + 1); r = max(r, c + 1); M[i, l:c] = (np.arange(l, c) - l) / (c - l); M[i, c:r] = (r - np.arange(c, r)) / (r - c)
    return M
MB, W = _mel(), np.hanning(WIN)
def feat(x):
    x = np.append(x[0], x[1:] - .95 * x[:-1]); n = max(1, 1 + (len(x) - WIN) // HOP); f = np.stack([np.abs(np.fft.rfft(np.pad(x[i * HOP:i * HOP + WIN], (0, max(0, WIN - len(x[i * HOP:i * HOP + WIN])))) * W, NF)) ** 2 for i in range(n)]); c = dct(np.log(f @ MB.T + 1e-7), type=2, axis=1, norm='ortho')[:, :14]
    en, q = c[:, :1], c[:, 1:]; q = (q - q.mean(0)) / (q.std(0) + 1e-6); en = (en - np.percentile(en, 95)) / (np.percentile(en, 95) - np.percentile(en, 5) + 1e-6); d = np.vstack([q[1:], q[-1:]]) - np.vstack([q[:1], q[:-1]]); return np.hstack([q, .8 * d, 3.2 * en])
def dtw(A, B):
    D = np.sqrt(np.maximum(0, (A ** 2).sum(1)[:, None] + (B ** 2).sum(1)[None] - 2 * A @ B.T)); n, m = D.shape; C = np.full((n + 1, m + 1), 1e18); C[0, 0] = 0; T = np.zeros((n, m), np.int8)
    for i in range(n):
        d, up, di, row = D[i], C[i, 1:], C[i, :-1], C[i + 1]
        for j in range(m):
            o = (di[j] + d[j], up[j] + d[j] * 1.12, row[j] + d[j] * 1.12); k = 0 if o[0] <= o[1] and o[0] <= o[2] else 1 if o[1] <= o[2] else 2; row[j + 1] = o[k]; T[i, j] = k
    i, j = n - 1, m - 1; p = [(i, j)]
    while i > 0 or j > 0: t = T[i, j] if i > 0 and j > 0 else (1 if i > 0 else 2); i -= t != 2; j -= t != 1; p.append((i, j))
    return np.array(p[::-1]), C[n, m] / (n + m)


# onde cada frase começa e acaba: quem divide é o timing.py (pausas reais + sílabas)
with tempfile.TemporaryDirectory() as d:
    subprocess.run([sys.executable, next(q for q in (f'{AQUI}/../timing.py', 'timing.py') if os.path.exists(q)), arg[0], arg[1], '--out', d], check=True, capture_output=True); PH = json.load(open(f'{d}/phrases.json', encoding='utf-8'))['phrases']
Q, cur = [], []
for q in PH:
    cur.append(q)
    if q['text'][-1] in '.!?…': Q.append((cur[0]['start'], cur[-1]['end'])); cur = []
if cur: Q.append((cur[0]['start'], cur[-1]['end']))
assert len(Q) == len(FR), f'{len(Q)} frases no áudio e {len(FR)} no texto'
LIM = [0.0, *[(x[1] + y[0]) / 2 for x, y in zip(Q, Q[1:])], len(a) / SR]; G = [fala(t, 'pm_alex', 1.0) for t in FR]; MEMO = {}


def guia(k):   # palavras da frase k na voz-guia, uma por palavra do texto
    pal, Wd = FR[k].split(), G[k][1]
    if len(pal) != len(Wd): print(f'AVISO: "{FR[k]}": {len(pal)} palavras no texto e {len(Wd)} na guia; confira'); Wd = [[w, Wd[0][1] + (Wd[-1][2] - Wd[0][1]) * q / len(pal), Wd[0][1] + (Wd[-1][2] - Wd[0][1]) * (q + 1) / len(pal)] for q, w in enumerate(pal)]; G[k] = (G[k][0], Wd, G[k][2])
    return pal, Wd


def encosta(k, i, j, ini, fim):   # palavras i..j da frase k dentro de ini..fim -> (custo, [[palavra, começo, fim]])
    pal, Wd = guia(k); g, M = G[k][0], .03; g0, g1, a0, a1 = max(0, Wd[i][1] - M), Wd[j][2] + M, max(0, ini - M), min(len(a) / SR, fim + M); A = feat(np.asarray(g[int(g0 * SR):int(g1 * SR)], float)); p, c = dtw(A, feat(a[int(a0 * SR):int(a1 * SR)]))
    def leva(t): f = np.clip((t - g0) * SR / HOP - WIN / 2 / HOP, 0, len(A) - 1); q = p[np.abs(p[:, 0] - f) <= .6]; return a0 + ((q[:, 1].mean() if len(q) else np.interp(f, p[:, 0], p[:, 1])) * HOP + WIN / 2) / SR
    fl = [[w, leva(x[1]), leva(x[2])] for w, x in zip(pal[i:j + 1], Wd[i:j + 1])]; fl[0][1], fl[-1][2] = ini, fim; return float(c), fl


def casa(k, t0, t1):   # encaixa a frase k no trecho t0..t1 da gravação -> (custo, palavras, início, fim, pausas onde o texto não tem vírgula)
    if (k, t0, t1) in MEMO: return MEMO[k, t0, t1]
    s = sons(t0, t1); n = len(guia(k)[0])
    if not s: return 1e9, [], t0, t1, []
    ini, fim = s[0][0], s[-1][1]; c, fl = encosta(k, 0, n - 1, ini, fim); gaps = [(x[1], y[0]) for x, y in zip(s, s[1:]) if y[0] - x[1] >= .09]; usados = []
    for q in range(n - 1):
        if fl[q][0][-1] in ',:;.!?':
            z = [(abs((x + y) / 2 - (fl[q][2] + fl[q + 1][1]) / 2), x, y) for x, y in gaps]
            if z and min(z)[0] < .45: _, fl[q][2], fl[q + 1][1] = min(z); usados.append(fl[q][2])
        if fl[q + 1][1] < fl[q][2]: mm = (fl[q + 1][1] + fl[q][2]) / 2; fl[q][2] = fl[q + 1][1] = mm
    solta = [x for x, y in gaps if y - x > .2 and x not in usados]
    for x, y in [g for g in gaps if g[0] in solta]:   # pausa que o texto não mostra: acha entre quais palavras ela caiu e encaixa cada lado sozinho
        i0 = max([q + 1 for q in range(n - 1) if fl[q][2] in usados and fl[q][2] < x] or [0]); i1 = min([q for q in range(n - 1) if fl[q][2] in usados and fl[q][2] > y] or [n - 1])   # só mexe entre as vírgulas vizinhas
        if i1 <= i0: continue
        perto = min(range(i0, i1), key=lambda q: abs((fl[q][2] + fl[q + 1][1]) / 2 - (x + y) / 2)); ta, tb = fl[i0][1], fl[i1][2]; op_ = []
        for q in range(max(i0, perto - 2), min(i1, perto + 3)):
            if x - ta > .04 and tb - y > .04: l, r = encosta(k, i0, q, ta, x), encosta(k, q + 1, i1, y, tb); op_.append(((l[0] * (x - ta) + r[0] * (tb - y)) / (tb - ta), q, l[1] + r[1]))
        if op_: _, q, novo = min(op_, key=lambda o: o[0]); fl[i0:i1 + 1] = novo; usados.append(fl[q][2])
    MEMO[k, t0, t1] = c, fl, ini, fim, solta; return MEMO[k, t0, t1]


# desconfiou de um corte (pausa sem vírgula perto da ponta da frase, ou custo alto)? testa os cortes vizinhos e fica com o que encaixa melhor
soma = lambda k, x: casa(k, LIM[k], x)[0] * len(FR[k]) + casa(k + 1, x, LIM[k + 2])[0] * len(FR[k + 1]); S = sons(0, len(a) / SR, 24)
for k in range(len(FR) - 1):
    e, d = casa(k, LIM[k], LIM[k + 1]), casa(k + 1, LIM[k + 1], LIM[k + 2])
    if not (max(e[0], d[0]) > 2.62 or any(e[3] - x < 1.6 for x in e[4]) or any(x - d[2] < 1.6 for x in d[4])): continue
    cand = sorted({(x[1] + y[0]) / 2 for x, y in zip(S, S[1:]) if abs((x[1] + y[0]) / 2 - LIM[k + 1]) < 1.7 and LIM[k] + .2 < x[1] and y[0] < LIM[k + 2] - .1}); atual = soma(k, LIM[k + 1]); melhor = min(cand, key=lambda x: soma(k, x), default=None)
    if melhor is not None and soma(k, melhor) < atual * .97: print(f'corte entre "…{FR[k][-14:]}" e "{FR[k + 1][:14]}…" passou de {LIM[k + 1]:.2f} para {melhor:.2f} s'); LIM[k + 1] = melhor
out = []
for k, tx in enumerate(FR):
    c, fl, ini, fim, solta = casa(k, LIM[k], LIM[k + 1])
    out.append({'texto': tx, 'fala': [[w, round(float(x), 3), round(float(max(y, x + .04)), 3)] for w, x, y in fl], 'ini': round(ini, 3), 'fim': round(fim, 3), 'npal': len(fl), 'custo': round(c, 2)})
    print(f"{ini:6.2f}-{fim:6.2f}  custo {c:4.2f}  {tx[:70]}" + ('   <- conferir: ' + ', '.join(f'pausa sem vírgula em {x:.2f} s' for x in solta) if solta else '') + ('   <- conferir: custo alto' if c > 2.8 else ''))
saida = op('--saida', 'work/voz.json'); os.makedirs(os.path.dirname(saida) or '.', exist_ok=True); json.dump(out, open(saida, 'w', encoding='utf-8'), ensure_ascii=False); print(len(out), 'frases ->', saida)
if op('--espectro'):
    import matplotlib; matplotlib.use('Agg'); import matplotlib.pyplot as plt
    from scipy.signal import spectrogram
    T = len(a) / SR; L = 4.0; nl = int(np.ceil(T / L)); fig, ax = plt.subplots(nl, 1, figsize=(22, 4.4 * nl), squeeze=False)
    for r in range(nl):
        x = ax[r][0]; t0 = r * L; s = a[int(t0 * SR):int(min(T, t0 + L) * SR)]; f, t, Z = spectrogram(s, SR, window='hann', nperseg=384, noverlap=336, nfft=1024); x.pcolormesh(t + t0, f, 10 * np.log10(Z + 1e-12), vmin=-95, vmax=-35, cmap='magma', shading='nearest'); x.set_ylim(0, 8000); x.set_xlim(t0, t0 + L); x.set_xticks(np.arange(t0, t0 + L, .2))
        for o in out:
            for w, p0, p1 in o['fala']:
                if t0 <= p0 < t0 + L: x.axvline(p0, color='lime', lw=1.3); x.text(p0 + .01, 7300, w, color='white', fontsize=13, weight='bold')
    plt.tight_layout(); plt.savefig(op('--espectro'), dpi=60); print('desenho ->', op('--espectro'))
