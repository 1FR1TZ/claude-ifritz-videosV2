#!/usr/bin/env python3
"""Trilha e efeitos de "O velho que queimou a colheita", o vídeo aprovado como modelo (tudo sintetizado em código).
Escreve work/music.wav e work/sfx.wav (48 kHz mono). Num vídeo novo, ficam as funções de som; os `put(...)` e o `niv` da trilha são refeitos
para a história nova, com o quadro de cada som tirado da animação."""
import os, re, sys, numpy as np, soundfile as sf
sys.path.insert(0, 'tools')
from sons import *
from sons import _pluck
from scipy.signal import lfilter, butter, sosfilt
FPS, NF = 30, int(re.search(r'export const N\s*=\s*(\d+)', open('web/story.js', encoding='utf-8').read()).group(1)); DUR = NF / FPS; L = int((DUR + 0.5) * SR); rg = np.random.default_rng(5)
fr = lambda f: f / FPS
def bp(x, lo, hi, o=2): return sosfilt(butter(o, [lo / (SR / 2), hi / (SR / 2)], 'band', output='sos'), x)
def lpf(x, f, o=2): return sosfilt(butter(o, f / (SR / 2), 'low', output='sos'), x)
def hpf(x, f, o=2): return sosfilt(butter(o, f / (SR / 2), 'high', output='sos'), x)
def put(b, x, at, g=1.0, fi=0.004, fo=0.03):
    x = np.asarray(x, float).copy(); a = min(len(x), int(fi * SR)); r = min(len(x), int(fo * SR)); x[:a] *= np.linspace(0, 1, a); x[-r:] *= np.linspace(1, 0, r)
    i = int(at * SR); i0 = max(0, i); j = min(len(b), i + len(x)); 
    if j > i0: b[i0:j] += g * x[i0 - i:j - i]
def corta(x, d): return np.asarray(x)[: int(d * SR)]
def curva(p, d):  # envelope por pontos (segundos, valor)
    t = np.arange(int(d * SR)) / SR; return np.interp(t, [a for a, _ in p], [b for _, b in p])
def V(n):  # gritos e vozerio (tools/voz_guia.py coro); sem o arquivo, fica em silêncio e avisa
    p = f'vozes/c_{n}.ogg'
    if os.path.exists(p): return sf.read(p)[0]
    print('sem', p); return np.zeros(5 * SR)
sfx = np.zeros(L)

def fogo_grande(d, pts):  # ronco + estalos secos
    n = int(d * SR); base = lpf(rg.standard_normal(n), 320) * 2.6 * (0.75 + 0.25 * np.sin(2 * np.pi * 1.3 * np.arange(n) / SR) * np.sin(2 * np.pi * 0.37 * np.arange(n) / SR)); est = np.zeros(n)
    for _ in range(int(34 * d)):
        i = int(rg.random() * max(1, n - 900)); k = int((0.002 + 0.008 * rg.random()) * SR); est[i:i + k] += bp(rg.standard_normal(k + 50), 900, 5200)[:k] * np.exp(-np.arange(k) / SR * 420) * rg.random() ** 2 * 2.4
    return norm(base * 0.55 + est) * curva(pts, d)[:n]
def acende(f=1.0): t = t_(0.9); return norm(lpf(rg.standard_normal(len(t)), 900) * np.minimum(1, t / 0.05) * np.exp(-t * 4.5) * 2 + 0.5 * osc(varre(150, 60, 0.9, 7)) * np.exp(-t * 6)) * f
def passos(n, d, g=1.0, agua=False):
    out = np.zeros(int(d * SR))
    for _ in range(n):
        x = bp(rg.standard_normal(int(0.09 * SR)), *( (300, 2600) if agua else (90, 900))) * np.exp(-t_(0.09) * (26 if agua else 40)); i = int(rg.random() * (len(out) - len(x))); out[i:i + len(x)] += x * (0.3 + 0.7 * rg.random())
    return norm(out) * g
def taiko(f=1.0): t = t_(0.7); return norm(osc(62 + 85 * np.exp(-t * 26)) * np.exp(-t * 6.5) + 0.5 * lpf(rg.standard_normal(len(t)), 700) * np.exp(-t * 34) + 0.25 * np.sin(2 * np.pi * 180 * t) * np.exp(-t * 14)) * f
def sino_bronze(d=5.0):
    t = t_(d); x = sum(a * np.sin(2 * np.pi * f * t + p) * np.exp(-t * k) for f, a, k, p in ((116, 1, .7, 0), (117.3, .8, .75, 1), (233, .7, 1.1, 2), (292, .5, 1.5, .5), (349, .45, 1.9, 1.2), (467, .35, 2.6, 0), (622, .22, 3.6, 2), (880, .14, 5, 1), (1320, .08, 8, 0))); return norm(x + 0.5 * bp(rg.standard_normal(len(t)), 200, 1800) * np.exp(-t * 45))
def tremor_terra(d, pts): n = int(d * SR); t = np.arange(n) / SR; return norm(lpf(rg.standard_normal(n), 110) * (0.7 + 0.3 * np.sin(2 * np.pi * 9 * t)) + 0.35 * np.tanh(3 * np.sin(2 * np.pi * 47 * t + 2 * np.sin(2 * np.pi * 5 * t)))) * curva(pts, d)[:n]
def louca(d):  # xícara tremendo
    out = np.zeros(int(d * SR)); at = 0.0
    while at < d - 0.12:
        f = 2300 + 700 * rg.random(); t = t_(0.1); x = (np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 1.52 * t)) * np.exp(-t * 55); i = int(at * SR); out[i:i + len(x)] += x * (0.35 + 0.65 * rg.random()); at += 0.045 + 0.03 * rg.random()
    return norm(out)
def agua(d, pts, lo=180, hi=1500, vel=0.55, fase=0):  # mar: ruído que vai e vem
    n = int(d * SR); t = np.arange(n) / SR; m = 0.45 + 0.55 * (0.5 + 0.5 * np.sin(2 * np.pi * vel * t + fase)) ** 2; return norm(bp(rg.standard_normal(n), lo, hi) * m) * curva(pts, d)[:n]

def respinga(f=1.0):
    d = 0.9; t = t_(d); x = bp(rg.standard_normal(len(t)), 350, 4200) * np.exp(-t * 7) * np.minimum(1, t / .012)
    for _ in range(9):
        i = int((0.08 + 0.6 * rg.random()) * SR); q = t_(0.05); x[i:i + len(q)] += 0.35 * np.sin(2 * np.pi * (700 + 900 * rg.random() + 5000 * q) * q) * np.exp(-q * 60)
    return norm(x) * f
def ar(d=0.5, f0=300, f1=1400):  # passagem de ar grave (sem chiado)
    n = int(d * SR); t = np.arange(n) / SR; w = np.sin(np.pi * t / d) ** 2; x = rg.standard_normal(n); a = bp(x, f0 * .6, f0 * 1.6); b = bp(x, f1 * .6, f1 * 1.3); u = t / d; return norm((a * (1 - u) + b * u) * w)
def madeira(f=900): t = t_(0.09); return norm((np.sin(2 * np.pi * f * t) + 0.5 * np.sin(2 * np.pi * f * 2.7 * t)) * np.exp(-t * 60) + 0.3 * bp(rg.standard_normal(len(t)), 500, 3000) * np.exp(-t * 130))
def moeda_som(): t = t_(0.35); f = 2700 + 900 * rg.random(); return norm((np.sin(2 * np.pi * f * t) + .6 * np.sin(2 * np.pi * f * 1.48 * t) + .3 * np.sin(2 * np.pi * f * 2.3 * t)) * np.exp(-t * 16))
def grilos(d): n = int(d * SR); t = np.arange(n) / SR; return norm(np.sin(2 * np.pi * 3900 * t) * (np.sin(2 * np.pi * 24 * t) > 0.2) * (np.sin(2 * np.pi * 1.6 * t) > -0.1) * 0.6 + np.sin(2 * np.pi * 4350 * t) * (np.sin(2 * np.pi * 27 * t + 1) > 0.3) * (np.sin(2 * np.pi * 1.25 * t + 1) > 0.1) * 0.4)
def passarinho():
    out = np.zeros(int(0.7 * SR))
    for k in range(3): t = t_(0.13); f = 2500 + 900 * np.sin(np.pi * t / .13) + 250 * k; x = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.sin(np.pi * t / .13) ** 2; i = int(k * .19 * SR); out[i:i + len(x)] += x
    return norm(out)
def plim(m=84): t = t_(0.9); return norm(sum(np.sin(2 * np.pi * nota(m + k) * t) * a for k, a in ((0, 1), (7, .5), (12, .4))) * np.exp(-t * 5))
def abafa(x, f): return lpf(x, f)

# 1-2 fogo e vila
put(sfx, acende(), 0, .55); put(sfx, fogo_grande(3.1, [(0, .55), (.8, 1), (2.6, .9), (3.1, 0)]), 0, .5)
put(sfx, ar(.7, 200, 700), fr(14), .22)
put(sfx, corta(V('brabo'), 2.75) * curva([(0, .25), (.6, .7), (2.3, 1), (2.75, 0)], 2.75), fr(82), .34); put(sfx, passos(70, 2.7), fr(84), .3)
# 3 festa
put(sfx, ar(.55, 900, 250), fr(157), .3)
put(sfx, corta(V('festa'), 4.1) * curva([(0, 0), (.4, .7), (3.4, .7), (4.1, 0)], 4.1), fr(162), .22); put(sfx, agua(4.3, [(0, 0), (.5, .7), (3.7, .7), (4.3, 0)], vel=.3), fr(162), .1)
for f, g in [(168, .22), (180, .28), (186, .16), (192, .26), (204, .3), (210, .18), (216, .3), (228, .6), (240, .66), (246, .3), (252, .66), (258, .3), (264, .8), (276, .62)]: put(sfx, taiko(), fr(f), g * .8)
# 4 tremor
put(sfx, tremor_terra(2.0, [(0, 0), (.12, 1), (1.4, .7), (2.0, 0)]), fr(290), .62); put(sfx, louca(.55), fr(292), .3); put(sfx, louca(1.0) * curva([(0, .5), (1, .1)], 1.0), fr(309), .14)
# 5 mar indo embora
put(sfx, plim(62), fr(371), .16); put(sfx, impacto3(.4), fr(371), .2)
put(sfx, agua(2.0, [(0, 0), (.3, .5), (1.2, 1), (2, 0)], 140, 900, .35), fr(378), .34); put(sfx, ar(1.3, 900, 200), fr(380), .26)
# 6 barcos, peixes, correria
put(sfx, madeira(260), fr(443), .5); put(sfx, impacto3(.45, 1.3), fr(446), .4); put(sfx, bp(np.sign(osc(varre(190, 110, .5, 5))) * rg.standard_normal(int(.5 * SR)), 150, 900) * np.exp(-t_(.5) * 5), fr(440), .16)
for f in (445, 451, 458, 466, 475, 489, 503): put(sfx, respinga(.5), fr(f), .16)
put(sfx, passos(60, 1.9, agua=True), fr(463), .24); put(sfx, corta(V('curioso'), 1.95) * curva([(0, 0), (.25, 1), (1.6, 1), (1.95, 0)], 1.95), fr(463), .24)
# 7 grito que some
g = V('velho'); put(sfx, g * np.interp(np.arange(len(g)) / SR, [0, .45, .9, 1.4], [1, .8, .25, .15]), fr(529), .42); e = abafa(g, 900); put(sfx, e, fr(537), .13); put(sfx, e, fr(545), .07); put(sfx, ar(.75, 250, 1100), fr(536), .4)
put(sfx, corta(V('curioso'), 1.6) * curva([(0, 0), (.15, 1), (1.3, 1), (1.6, 0)], 1.6), fr(568), .26); put(sfx, abafa(g, 600), fr(577), .1)
# 8 tocha
put(sfx, abafa(fogo_grande(.9, [(0, .6), (.9, .6)]), 2500), fr(616), .12); put(sfx, acende(), fr(639), .85); put(sfx, impacto3(.6, 1.2), fr(639), .3); put(sfx, fogo_grande(3.4, [(0, 0), (.25, 1), (.75, 1), (.95, .4), (3.0, .5), (3.4, 0)]), fr(639), .5); put(sfx, abafa(V('susto'), 1600), fr(688), .16)
# 9 neto
put(sfx, fogo_grande(3.4, [(0, .5), (3, .5), (3.4, 0)]), fr(725), .26); put(sfx, passos(7, .5), fr(725), .3); put(sfx, acende(), fr(807), .55); put(sfx, fogo_grande(.8, [(0, .3), (.3, 1), (.8, .2)]), fr(805), .5)
# 10 sino, subida, apaga isso
put(sfx, ar(.25, 150, 420), fr(834), .25); put(sfx, sino_bronze(4.5), fr(840), .85); put(sfx, madeira(180), fr(840), .5)
for f, q in ((879, .4), (918, .3), (957, .2)): put(sfx, sino_bronze(3.5), fr(f), q)
put(sfx, passos(110, 3.2), fr(853), .3); put(sfx, corta(V('brabo')[int(1.2 * SR):], 3.2) * curva([(0, .2), (1.2, .8), (2.6, 1), (3.2, 0)], 3.2), fr(853), .36); put(sfx, V('apaga'), fr(917), .3)
# 11 barra e conta
put(sfx, golpe_ar(.25), fr(956), .3); put(sfx, taiko(), fr(962), .6); put(sfx, fogo_grande(3.5, [(0, .8), (1.2, .7), (1.6, .3), (3.5, 0)]), fr(947), .34)
for i, f in enumerate((996, 1003, 1010, 1017, 1024, 1031, 1038)): put(sfx, madeira(760 + 70 * i), fr(f), .5)
# 12 avó, quatrocentos, aponta
put(sfx, passos(9, 1.2), fr(1050), .3)
for i, m in enumerate((79, 83, 86)): put(sfx, plim(m), fr(1087 + i * 2), .24)
put(sfx, V('viva'), fr(1088), .22); put(sfx, golpe_ar(.3), fr(1101), .25); put(sfx, ar(.5, 250, 1000), fr(1110), .42); put(sfx, tremor_terra(1.5, [(0, 0), (.8, .8), (1.3, 1), (1.5, 0)]), fr(1108), .45); put(sfx, swell(1.1, 45), fr(1145) - 1.1, .14)
# 13 banheira
ph = -(0.0); put(sfx, agua(3.8, [(0, 0), (.2, .5), (2.0, 1), (3.4, .8), (3.8, 0)], 220, 1700, .55, -1.2), fr(1168), .34); put(sfx, agua(3.8, [(0, 0), (.2, .5), (2.0, 1), (3.4, .8), (3.8, 0)], 90, 380, .55, -1.2), fr(1168), .3)
for f in (1183, 1210): put(sfx, bp(rg.standard_normal(int(.35 * SR)), 180, 700) * np.exp(-t_(.35) * 8), fr(f), .12)
put(sfx, respinga(), fr(1246), .6); t = t_(.18); put(sfx, np.sin(2 * np.pi * (260 + 2400 * t) * t) * np.exp(-t * 14), fr(1244), .34); put(sfx, plim(76), fr(1257), .12)
# 14 corte: some e volta
put(sfx, agua(2.6, [(0, .3), (1.2, 1), (2.2, .4), (2.6, 0)], 150, 1000, .3), fr(1290), .32); put(sfx, tremor_terra(2.2, [(0, 0), (1.6, 1), (2.2, .2)]), fr(1370), .5); put(sfx, agua(2.2, [(0, 0), (1.5, 1), (2.0, 1), (2.2, 0)], 120, 1300, .2), fr(1370), .4); put(sfx, swell(1.6, 43), fr(1431) - 1.6, .16)
# 15 viram: quase silêncio, depois o rugido
put(sfx, ar(.3, 200, 500), fr(1449), .24); put(sfx, tremor_terra(3.6, [(0, 0), (.5, .3), (1.6, .8), (3.3, 1), (3.6, 1)]), fr(1452), .62); put(sfx, agua(3.4, [(0, 0), (.6, .3), (1.4, .75), (3.0, 1), (3.4, 1)], 110, 1500, .22, 1), fr(1460), .55)
for f in (1487, 1513): put(sfx, taiko(), fr(f), .75)
# 16 leva tudo; debaixo d'água
put(sfx, explosao_som(1.2), fr(1541), .95); put(sfx, agua(.95, [(0, 1), (.65, 1), (.95, .3)], 150, 3000, 1.2), fr(1541), .8); 
for f in (1545, 1550, 1555): put(sfx, impacto3(.8, 1.3), fr(f), .4)
put(sfx, tremor_terra(2.0, [(0, 1), (.3, .5), (1.7, .4), (2.0, 0)]), fr(1561), .5); put(sfx, abafa(agua(2.0, [(0, 1), (.4, .5), (1.8, .5), (2, 0)], 80, 500, .4), 420), fr(1561), .5)
for i in range(13): t = t_(.09); put(sfx, np.sin(2 * np.pi * (240 + 260 * rg.random() + 3200 * t) * t) * np.exp(-t * 34), fr(1566 + i * 4.1), .16 + .1 * rg.random())
put(sfx, moeda_som()[: int(.2 * SR)], fr(1594), .1)
# 17 rolo; escuro; fogueiras
put(sfx, bp(rg.standard_normal(int(.6 * SR)), 900, 3600) * np.sin(np.pi * t_(.6) / .6) ** 2, fr(1612), .1); put(sfx, bp(rg.standard_normal(int(.62 * SR)), 700, 3000) * np.sin(np.pi * t_(.62) / .62) ** 2, fr(1640), .15); put(sfx, madeira(330), fr(1658), .6); put(sfx, grilos(3.5) * curva([(0, 0), (.4, 1), (1.7, 1), (2.3, .35), (3.5, 0)], 3.5), fr(1661), .06)
for i in range(11): put(sfx, acende(), fr(1713 + i * 3.0), .5 - .025 * i)
put(sfx, fogo_grande(1.7, [(0, 0), (.6, .7), (1.4, .7), (1.7, 0)]), fr(1711), .28); put(sfx, passos(40, 1.5), fr(1716), .2)
# 18 moedas e muro
put(sfx, passarinho(), fr(1768), .1)
for i in range(11): put(sfx, moeda_som(), fr(1788 + i * 2.6), .22 + .08 * rg.random())
for i in range(12): put(sfx, madeira(420 + 240 * rg.random()), fr(1768 + i * 7.4), .14)
put(sfx, ar(1.0, 220, 800), fr(1817), .34)
for i in range(9): put(sfx, madeira(420 + 300 * rg.random()), fr(1820 + i * 3.7), .16)
# 19 noventa e dois anos; onda no muro
n = int(2.0 * SR); u = np.arange(n) / n; put(sfx, norm(bp(rg.standard_normal(n), 250, 1200) * np.sin(np.pi * u) ** 1.2 * (0.6 + 0.4 * np.sin(2 * np.pi * 3 * u * 2))), fr(1856), .28)
for i in range(12): put(sfx, _pluck(nota(67 + [0, 2, 5, 7, 9, 12, 14, 17, 19, 21, 24, 26][i]), .3), fr(1862 + i * 4), .12)
put(sfx, tremor_terra(1.1, [(0, 0), (.85, 1), (1.1, .4)]), fr(1911), .5); put(sfx, agua(1.05, [(0, 0), (.85, 1), (1.05, 1)], 130, 1500, .2), fr(1912), .45); put(sfx, explosao_som(1.0), fr(1941), .8); put(sfx, respinga(), fr(1942), .6); put(sfx, agua(1.6, [(0, 1), (.4, .6), (1.6, 0)], 250, 2600, .8), fr(1943), .42)
for f in (1960, 1971): put(sfx, passarinho(), fr(f), .1)
# 20 laço
put(sfx, tremor_terra(1.9, [(0, 0), (.4, .4), (1.6, .5), (1.9, 0)]), fr(1983), .28); put(sfx, ar(.4, 180, 500), fr(2008), .16); t = t_(.22); put(sfx, bp(rg.standard_normal(len(t)), 1200, 4200) * np.exp(-t * 16), fr(2027), .24); put(sfx, acende(), fr(2031), .6); put(sfx, fogo_grande(.62, [(0, .2), (.4, .9), (.62, .9)]), fr(2030), .5, fo=.004)

# trilha: koto, flauta e taiko do japonês, mais tensão onde a história aperta
S = tema('japones', DUR + .5, bpm=96, stems=True); D = tema('misterio', DUR + .5, bpm=96, stems=True)
def auto(P): return np.interp(np.arange(L) / SR, [fr(a) for a, _ in P], [b for _, b in P])
def ajusta(x): x = np.asarray(x); return np.pad(x, (0, max(0, L - len(x))))[:L]
niv = {'tambor': [(0, .9), (80, .9), (155, .9), (175, .5), (520, .5), (616, .9), (1040, 1), (1100, .6), (1160, .4), (1430, .8), (1440, .1), (1465, .3), (1540, 1), (1560, .1), (1660, .1), (1720, .7), (1850, .9), (1980, .5), (2047, .9)],
       'baixo': [(0, .8), (1430, .8), (1440, .2), (1540, .9), (1560, .3), (2047, .8)], 'base': [(0, .3), (160, .9), (520, .8), (616, .3), (1160, .8), (1430, .5), (1445, .1), (1560, .5), (1700, .9), (1980, .7), (2047, .3)],
       'melodia': [(0, .5), (165, 1), (520, .9), (616, .5), (1050, .8), (1160, 1), (1425, .6), (1440, .1), (1560, .5), (1700, 1), (1980, .8), (2047, .5)]}
mus = sum(ajusta(S[k]) * auto(v) for k, v in niv.items()); ten = auto([(0, .7), (155, .5), (170, 0), (370, 0), (378, .5), (520, .3), (616, .8), (1085, .8), (1100, .9), (1150, .2), (1280, .4), (1430, .9), (1445, .5), (1540, 1), (1562, .6), (1620, .1), (1980, .1), (2010, .7), (2047, .7)])
mus = mus + (ajusta(D['base']) * 1.1 + ajusta(D['baixo']) * .7) * ten
for nome, x in (('music', mus[: int(DUR * SR)]), ('sfx', sfx[: int(DUR * SR)])):
    x = x / (np.abs(x).max() + 1e-9) * .9; sf.write(f'work/{nome}.wav', x.astype(np.float32), SR); print(nome, round(len(x) / SR, 2), 's')
