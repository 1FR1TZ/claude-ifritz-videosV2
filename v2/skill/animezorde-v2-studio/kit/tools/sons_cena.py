#!/usr/bin/env python3
"""Sons de cena dos vídeos do v2, todos sintetizados em código (juntados de "O velho", "Dez mil socos", "Os cinco minutos" e "A corrida").
uso no audio.py:  from sons_cena import *      put(faixa, som, segundo, volume)
Regra (22/12/2026): nada de rangido, zumbido ou pano em série de 35 a 170 pulsos por segundo, que o ouvido escuta como pum; conferir com tools/ouvido.py."""
import numpy as np
from sons import *
from sons import _pluck, _cordas
from scipy.signal import lfilter, butter, sosfilt
from sfx_vary import vary
rg = np.random.default_rng(5)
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
def tremor_terra(d, pts): n = int(d * SR); t = np.arange(n) / SR; return norm(lpf(rg.standard_normal(n), 110) * np.interp(t, np.linspace(0, d, 14), .6 + .4 * rg.random(14))) * curva(pts, d)[:n]  # só ronco, sem motor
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

# ---------- sons desta história ----------
def soco_ar(f=1.0):  # braço que corta o ar e estala no fim: corpo grave curto + estalo + pano
    t = t_(0.34); w = bp(rg.standard_normal(len(t)), 260, 1500) * np.exp(-((t - .045) / .03) ** 2) * 1.6; e = bp(rg.standard_normal(len(t)), 900, 4200) * np.exp(-np.abs(t - .075) * 90) * 1.1; c = osc(70 + 150 * np.exp(-np.maximum(0, t - .06) * 34)) * np.exp(-np.maximum(0, t - .06) * 13) * (t > .055); return norm(w + e + 0.95 * c) * f
def palma(f=1.0): t = t_(0.2); return norm(bp(rg.standard_normal(len(t)), 500, 2300) * np.exp(-t * 55) + .5 * osc(150 + 60 * np.exp(-t * 40)) * np.exp(-t * 30)) * f
def pano(d=0.3): t = t_(d); return norm(bp(rg.standard_normal(len(t)), 350, 1700) * np.sin(np.pi * t / d) ** 2 * (0.6 + 0.4 * np.sin(2 * np.pi * 17 * t)))
def joelho(f=1.0): t = t_(0.5); return norm(osc(58 + 120 * np.exp(-t * 30)) * np.exp(-t * 9) + 0.8 * bp(rg.standard_normal(len(t)), 150, 1200) * np.exp(-t * 26)) * f
def susto_ar(d=.5): t = t_(d); return norm(bp(rg.standard_normal(len(t)), 500, 2600) * (np.minimum(1, t / (d * .8)) ** 2) * np.exp(-np.maximum(0, t - d * .82) * 60))
def reza_sino(m=74, d=2.6): t = t_(d); f = nota(m); return norm(sum(a * np.sin(2 * np.pi * f * r * t + p) * np.exp(-t * k) for r, a, k, p in ((1, 1, 1.5, 0), (2.01, .5, 2.4, 1), (2.99, .34, 3.4, 2), (4.2, .18, 5, .5), (5.4, .1, 7, 1.5))))

def risco_pedra(d=.3, f=1.0):  # risco: grãos soltos, sem batida regular
    t = t_(d); g = lpf(rg.random(len(t)), 90); g = (g - g.min()) / (g.max() - g.min() + 1e-9); return norm(bp(rg.standard_normal(len(t)), 1100, 4200) * np.minimum(1, t / .02) * (1 - (t / d) ** 3) * (.35 + .65 * g)) * f
def neve_passo(f=1.0):
    d = .16; t = t_(d); x = np.zeros(len(t))
    for _ in range(9): i = int(rg.random() * .1 * SR); q = t_(.03); x[i:i + len(q)] += bp(rg.standard_normal(len(q)), 500, 2400) * np.exp(-q * 160) * (.4 + .6 * rg.random())
    return norm(x + .5 * lpf(rg.standard_normal(len(t)), 260) * np.exp(-t * 34)) * f
def neve_cai(d=.45): t = t_(d); return norm(lpf(rg.standard_normal(len(t)), 800) * np.minimum(1, t / .012) * np.exp(-t * 11) + .5 * osc(70 + 60 * np.exp(-t * 28)) * np.exp(-t * 14))
def rasgo_pano(d=.34):  # pano que rasga: estalinhos irregulares que se juntam, agudos
    t = t_(d); x = np.zeros(len(t)); a = .004
    while a < d - .02: i = int(a * SR); q = t_(.016); x[i:i + len(q)] += rg.standard_normal(len(q)) * np.exp(-q * 330) * (.35 + .65 * rg.random()); a += rg.exponential(.011 - .008 * a / d) + .0006
    return norm(bp(x, 1300, 6500) + .22 * bp(rg.standard_normal(len(t)), 1500, 6000) * (t / d)) * np.sin(np.pi * np.minimum(1, t / d * 1.1 + .06)) ** .5
def cresce_som(d=.45): t = t_(d); f = 260 * (3.4 ** (t / d)) * (1 + .02 * np.sin(2 * np.pi * 9 * t)); return norm((np.sin(2 * np.pi * np.cumsum(f) / SR) + .25 * np.sin(4 * np.pi * np.cumsum(f) / SR)) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .04))
def poc(): t = t_(.09); return norm(osc(320 + 900 * np.exp(-t * 60)) * np.exp(-t * 48))
def tecla(m=76, f=1.0): t = t_(.13); return norm(np.sin(2 * np.pi * nota(m) * t) * np.exp(-t * 26) + .35 * np.sin(2 * np.pi * nota(m + 12) * t) * np.exp(-t * 40) + .3 * bp(rg.standard_normal(len(t)), 700, 2600) * np.exp(-t * 180)) * f
def destrava():
    out = np.zeros(int(.9 * SR)); 
    for i, (m, a) in enumerate(((76, .0), (83, .09), (88, .18))): x = plim(m); k = int(a * SR); out[k:k + len(x)] += x[: len(out) - k] * (.7 + .15 * i)
    c = madeira(1500); out[: len(c)] += .7 * c; return norm(out)
def tronco(f=150, forte=1.0, d=.42):  # pancada em madeira grossa: vários modos que morrem rápido e pouco tom
    t = t_(d); x = sum(a * np.sin(2 * np.pi * f * r * t + p) * np.exp(-t * k * 2.19) for r, a, k, p in ((1, 1, 26, 0), (1.83, .8, 34, 1.1), (2.61, .55, 44, .4), (3.9, .4, 60, 2), (5.7, .25, 85, .8), (8.3, .14, 120, 1.7)))
    return norm(.86 * x + .64 * bp(rg.standard_normal(len(t)), 180, 1400) * np.exp(-t * 85) + .4 * lpf(rg.standard_normal(len(t)), 240) * np.exp(-t * 34)) * forte
def portao(d=.84, k=1.0):
    """Portão de madeira: a tranca sai (tlac-tlac), a folha corre com ar grave e madeira que raspa macio, e encosta no batente.
    Nada de rangido em pulsos: de 40 a 170 pulsos por segundo o ouvido escuta um pum. Ajustado no classificador de sons (tools/ouvido.py): porta .68, batida .76, pum .00."""
    n = int((d + .6) * SR); out = np.zeros(n); t = np.arange(n) / SR
    def poe(x, a, g): i = int(a * SR); m = min(len(x), n - i); out[i:i + m] += g * x[:m]
    poe(tronco(389 * k, 1, .2), 0, .68); poe(tronco(272 * k, 1, .25), .118, .89)
    lento = np.interp(t, np.linspace(0, d + .6, 30), .45 + .55 * rg.random(30)); w = np.clip((t - .1) / .14, 0, 1) * np.clip((d + .02 - t) / .1, 0, 1)
    out += (norm(lpf(rg.standard_normal(n), 260)) * .157 + norm(bp(rg.standard_normal(n), 300, 900)) * .21) * lento * w; a = .2
    while a < d - .08: poe(tronco(571 * k * (.8 + .5 * rg.random()), 1, .1), a, .137 * (.4 + .6 * rg.random())); a += .06 + .14 * rg.random()     # estalos soltos, nunca em série
    poe(tronco(96 * k, 1, .5), d, 1.0); poe(tronco(182 * k, 1, .3), d + .035, .45); o2 = out.copy()
    for dl, q in ((.013, .5), (.021, .42), (.034, .33), (.047, .26), (.068, .18), (.093, .12)): i = int(dl * SR); o2[i:] += .147 * q * lpf(out, 2600)[:-i]
    return norm(o2)
def careca(f=1.0): t = t_(.16); return norm(osc(330 + 260 * np.exp(-t * 55)) * np.exp(-t * 26) + .2 * bp(rg.standard_normal(len(t)), 500, 1800) * np.exp(-t * 120)) * f
def tigela(f0=1500): t = t_(.3); return norm(sum(a * np.sin(2 * np.pi * f0 * r * t) * np.exp(-t * k) for r, a, k in ((1, 1, 17), (1.62, .5, 24), (2.44, .3, 34))))
def mastiga():
    x = np.zeros(int(.2 * SR))
    for a in (0, .075): q = t_(.07); i = int(a * SR); x[i:i + len(q)] += bp(rg.standard_normal(len(q)), 250, 1500) * np.exp(-((q - .02) / .015) ** 2)
    return norm(x)
def vibra(d=.5): t = t_(d); w = np.sin(np.pi * np.clip(t / d, 0, 1)) ** .7; return norm((np.sin(2 * np.pi * 196 * t) + .3 * np.sin(2 * np.pi * 392 * t)) * w)  # celular: zumbido liso, sem batida
def caneta(d=.22, f=900): t = t_(d); g = f * (1 + .16 * np.sin(2 * np.pi * 7 * t) + .3 * t / d); return norm(.5 * np.sin(2 * np.pi * np.cumsum(g) / SR) * np.sin(np.pi * t / d) + 1.2 * bp(rg.standard_normal(len(t)), 700, 2600) * np.sin(np.pi * t / d) ** .7)
def assobio(L, bat):  # [(nota midi, tempos)]
    out = np.zeros(int((sum(b for _, b in L) * bat + .3) * SR)); at = 0.0
    for m, b in L:
        d = b * bat
        if m: t = t_(d * .96); f = nota(m) * (1 + .006 * np.sin(2 * np.pi * 5.6 * t) - .03 * np.exp(-t * 34)); x = (np.sin(2 * np.pi * np.cumsum(f) / SR) + .05 * bp(rg.standard_normal(len(t)), 900, 2600)) * np.minimum(1, np.minimum(t / .03, (t[-1] - t) / .05)); i = int(at * SR); out[i:i + len(x)] += x
        at += d
    return norm(out)
def murmurio(d=1.0):
    n = int(d * SR); t = np.arange(n) / SR; x = np.zeros(n)
    for k in range(7): f0 = 130 + 28 * k + 14 * np.sin(2 * np.pi * (2.1 + .3 * k) * t + k); s = np.maximum(0, np.sin(2 * np.pi * (3.4 + .5 * k) * t + 1.7 * k)) ** 1.6; x += bp(np.sign(np.sin(2 * np.pi * np.cumsum(f0) / SR)) + .5 * rg.standard_normal(n), 260 + 40 * k, 900 + 90 * k) * s
    return norm(x * np.sin(np.pi * t / d) ** .6)
def mola(d=.8): t = t_(d); return norm(np.sin(2 * np.pi * np.cumsum(330 + 95 * np.sin(2 * np.pi * 13 * t) * np.exp(-t * 3.2)) / SR) * np.exp(-t * 6) * np.minimum(1, t / .006))  # mola de desenho, aguda
def coracao(f=1.0):
    x = np.zeros(int(.5 * SR))
    for a, g in ((0, 1), (.17, .7)): q = t_(.28); i = int(a * SR); x[i:i + len(q)] += g * osc(48 + 40 * np.exp(-q * 40)) * np.exp(-q * 16)
    return norm(x) * f
def telhas(d=1.4, n=34):
    out = np.zeros(int((d + .3) * SR))
    for _ in range(n): f = 520 + 900 * rg.random(); q = t_(.12); x = (np.sin(2 * np.pi * f * q) + .5 * np.sin(2 * np.pi * f * 1.73 * q)) * np.exp(-q * 45) + .5 * bp(rg.standard_normal(len(q)), 400, 2200) * np.exp(-q * 80); i = int(rg.random() ** .8 * d * SR); out[i:i + len(x)] += x * (.3 + .7 * rg.random())
    return norm(out)
def estrondo():  # o som do soco, que chega atrasado
    d = 2.6; t = t_(d); g = osc(34 + 120 * np.exp(-t * 9)) * np.exp(-t * 2.0) + .8 * lpf(rg.standard_normal(len(t)), 240) * np.exp(-t * 2.4) + .7 * bp(rg.standard_normal(len(t)), 220, 1500) * np.exp(-t * 7) + .6 * bp(rg.standard_normal(len(t)), 900, 3800) * np.exp(-t * 26); return norm(np.tanh(1.7 * norm(g)))
def para_fita(d=.42): t = t_(d); f = 520 * (1 - t / d) ** 1.4 + 30; return norm(np.sin(2 * np.pi * np.cumsum(f) / SR) * (1 - t / d) ** .5)
def vapor_som(): t = t_(.4); return norm(bp(rg.standard_normal(len(t)), 350, 1300) * np.sin(np.pi * t / .4) ** 2)


# ---------- "Os cinco minutos" ----------
def rachadura(d=.9):  # rocha rachando: estalos secos em intervalos soltos, com corpo de pedra
    out = np.zeros(int((d + .25) * SR)); a = 0.0
    while a < d: f = 170 + 480 * rg.random(); q = t_(.08); x = (np.sin(2 * np.pi * f * q) + .6 * np.sin(2 * np.pi * f * 1.87 * q)) * np.exp(-q * 55) + 1.1 * bp(rg.standard_normal(len(q)), 450, 3600) * np.exp(-q * 115); i = int(a * SR); out[i:i + len(x)] += x * (.35 + .65 * rg.random()); a += .02 + rg.exponential(.05)
    return norm(out)
def tique(f=2050): t = t_(.06); return norm(np.sin(2 * np.pi * f * t) * np.exp(-t * 120) + .5 * np.sin(2 * np.pi * f * 2.31 * t) * np.exp(-t * 190) + .3 * bp(rg.standard_normal(len(t)), 1200, 4500) * np.exp(-t * 260))
def campainha(f=1760, d=1.1): t = t_(d); return norm(sum(a * np.sin(2 * np.pi * f * r * t + p) * np.exp(-t * k) for r, a, k, p in ((1, 1, 4.5, 0), (1.505, .55, 6, 1), (2.02, .4, 8, 2), (2.74, .25, 12, .4))) + .2 * bp(rg.standard_normal(len(t)), 1500, 5000) * np.exp(-t * 160))
def papel(d=.2):  # folha que vira
    t = t_(d); e = sum(a * np.exp(-((t - c * d) / (w * d)) ** 2) for c, w, a in ((.18, .09, .7), (.45, .13, 1), (.78, .1, .6))); return norm(bp(rg.standard_normal(len(t)), 700, 3600) * e)
def rasgo_papel(d=.24): t = t_(d); g = lpf(rg.random(len(t)), 120); g = (g - g.min()) / (g.max() - g.min() + 1e-9); return norm(bp(rg.standard_normal(len(t)), 1200, 5200) * (.3 + .7 * g) * np.minimum(1, t / .015) * np.minimum(1, (d - t) / .04) * (.6 + .6 * t / d))
def chuvisco(d=.4): n = int(d * SR); t = np.arange(n) / SR; return norm(bp(rg.standard_normal(n), 900, 5200, 1)) * np.minimum(1, np.minimum(t / .015, (d - t) / .05))  # TV fora do ar
def desliza(f0, f1, d, harm=.2, vib=0.0): t = t_(d); f = f0 * (f1 / f0) ** (t / d) * (1 + vib * np.sin(2 * np.pi * 6 * t)); p = 2 * np.pi * np.cumsum(f) / SR; return norm((np.sin(p) + harm * np.sin(2 * p)) * np.minimum(1, t / .03) * np.minimum(1, (d - t) / .05))
def vidro(d=.6, n=16):  # vidro trincando: estalos secos e agudos, sem tom de sino
    out = np.zeros(int((d + .2) * SR))
    for _ in range(n): f = 1500 + 2400 * rg.random(); q = t_(.05); x = (np.sin(2 * np.pi * f * q) + .5 * np.sin(2 * np.pi * f * 1.41 * q)) * np.exp(-q * 150) + .9 * bp(rg.standard_normal(len(q)), 1200, 6000) * np.exp(-q * 190); i = int(rg.random() ** 1.5 * d * SR); out[i:i + len(x)] += x * (.25 + .75 * rg.random())
    return norm(out)
def metal(L, bat, brilho=5, wah=0.0, vibf=.012, atk=.02):  # sopro de metal de desenho: [(nota, tempos)]
    out = np.zeros(int((sum(b for _, b in L) * bat + .4) * SR)); at = 0.0
    for m, b in L:
        d = b * bat
        if m: t = t_(d * .97); f = nota(m) * (1 + vibf * np.sin(2 * np.pi * 5.4 * t) * np.minimum(1, t / .25)); p = 2 * np.pi * np.cumsum(f) / SR; x = sum(np.sin(h * p) / h ** (1.15 + (.0 if not wah else 1.3 * wah * (1 - np.sin(np.pi * np.minimum(1, t / d)) ** .7))) for h in range(1, brilho + 1)); x = x * np.minimum(1, np.minimum(t / atk, (t[-1] - t) / .05)); i = int(at * SR); out[i:i + len(x)] += x
        at += d
    return norm(out)
def bips(L, bat):  # bipe macio de aparelho
    out = np.zeros(int((sum(b for _, b in L) * bat + .1) * SR)); at = 0.0
    for m, b in L:
        d = b * bat; t = t_(d * .9); p = 2 * np.pi * nota(m) * t; x = (np.sin(p) + .3 * np.sin(3 * p) + .1 * np.sin(5 * p)) * np.minimum(1, np.minimum(t / .006, (t[-1] - t) / .02)); i = int(at * SR); out[i:i + len(x)] += x; at += d
    return norm(out)
def cigarra(d): n = int(d * SR); t = np.arange(n) / SR; am = (.5 + .5 * np.sin(2 * np.pi * 7.5 * t)) ** 2 * (.55 + .45 * np.sin(2 * np.pi * .8 * t - 1)); return norm((np.sin(2 * np.pi * 3600 * t) + .7 * np.sin(2 * np.pi * 3790 * t + 1) + .4 * np.sin(2 * np.pi * 4100 * t + 2)) * am)
def sininho(d=1.4):
    out = np.zeros(int((d + .9) * SR))
    for k in range(5): f = [1568, 1760, 2093, 2349, 2637][int(rg.random() * 5)]; q = t_(.9); x = (np.sin(2 * np.pi * f * q) + .4 * np.sin(2 * np.pi * f * 2.76 * q) * np.exp(-q * 9)) * np.exp(-q * 5); i = int((k / 5 + .1 * rg.random()) * d * SR); out[i:i + len(x)] += x * (.4 + .6 * rg.random())
    return norm(out)
def sono(d=1.0):  # quem dorme, em nota: sobe no ar que entra, assobia no que sai
    a = desliza(230, 330, d * .42, .1); b = desliza(980, 620, d * .5, .04, .02); out = np.zeros(int((d + .1) * SR)); out[: len(a)] += .8 * a * np.sin(np.pi * np.arange(len(a)) / len(a)); i = int(d * .48 * SR); out[i:i + len(b)] += .6 * b * np.sin(np.pi * np.arange(len(b)) / len(b)); return norm(out)
def corda_tensa(d=.5, f0=190, f1=300): t = t_(d); f = f0 * (f1 / f0) ** ((t / d) ** .6) * (1 + .02 * np.sin(2 * np.pi * 11 * t) * t / d); p = 2 * np.pi * np.cumsum(f) / SR; return norm((np.sin(p) + .5 * np.sin(2 * p) + .25 * np.sin(3 * p)) * np.minimum(1, t / .05) * np.minimum(1, (d - t) / .05))
def carimbo_som(f=1.0): t = t_(.3); return norm(.9 * osc(120 + 170 * np.exp(-t * 60)) * np.exp(-t * 20) + .8 * bp(rg.standard_normal(len(t)), 350, 2200) * np.exp(-t * 70) + .3 * lpf(rg.standard_normal(len(t)), 300) * np.exp(-t * 26)) * f
def chuva(d, pts):  # chuva na janela: água contínua e gotas miúdas
    n = int(d * SR); t = np.arange(n) / SR; x = bp(rg.standard_normal(n), 500, 5200, 1) * np.interp(t, np.linspace(0, d, int(9 * d) + 2), .6 + .4 * rg.random(int(9 * d) + 2))
    for _ in range(int(60 * d)): k = int(.012 * SR); i = int(rg.random() * (n - k)); x[i:i + k] += 1.6 * bp(rg.standard_normal(k + 40), 900, 5000)[:k] * np.exp(-np.arange(k) / SR * 420) * rg.random()
    return norm(x) * curva(pts, d)[:n]
def chuf(f=1.0, lo=150, hi=950): t = t_(.34); return norm(bp(rg.standard_normal(len(t)), lo, hi) * np.minimum(1, t / .035) ** 1.5 * np.exp(-np.maximum(0, t - .03) * 12) + .35 * osc(74 + 30 * np.exp(-t * 20)) * np.exp(-t * 13) * np.minimum(1, t / .02)) * f  # vapor da locomotiva: macio, sem estalo
def trilhos(): return norm(np.concatenate([tronco(330, 1, .12), np.zeros(int(.03 * SR)), tronco(300, .8, .14)]))  # tu-tum da emenda
def apito(d=.7, m=63):  # apito a vapor: acorde fanho com muito sopro
    t = t_(d); q = (1 - .07 * np.exp(-t * 14) - .05 * np.clip((t - d + .2) / .2, 0, 1)) * (1 + .004 * np.sin(2 * np.pi * 5.5 * t)); x = np.zeros(len(t))
    for k, a in ((0, 1), (3, .9), (7, .8), (10, .6)): p = 2 * np.pi * np.cumsum(nota(m + k) * q) / SR; x += a * (np.sin(p) + .5 * np.sin(2 * p) + .28 * np.sin(3 * p) + .12 * np.sin(4 * p))
    return norm((x + 1.5 * bp(rg.standard_normal(len(t)), 500, 3200)) * np.minimum(1, t / .07) * np.minimum(1, (d - t) / .16))
def freio(d=1.0):  # ferro no trilho: vários guinchos que não combinam, descendo, com raspado
    t = t_(d); w = np.minimum(1, t / .08) * np.minimum(1, (d - t) / .4); x = np.zeros(len(t))
    for f, a in ((1290, .8), (1412, 1), (1877, .7), (2391, .6), (2850, .4), (3390, .25)): j = np.interp(t, np.linspace(0, d, int(26 * d) + 2), rg.standard_normal(int(26 * d) + 2)); x += a * np.sin(2 * np.pi * np.cumsum(f * (1 - .22 * (t / d) ** 1.4) * (1 + .009 * j)) / SR) * (.55 + .45 * np.interp(t, np.linspace(0, d, int(17 * d) + 2), rg.random(int(17 * d) + 2)))
    return norm((x * .5 + 1.1 * bp(rg.standard_normal(len(t)), 900, 4200)) * w)
def martelo(f=1.0): t = t_(.5); return norm(sum(a * np.sin(2 * np.pi * h * t + p) * np.exp(-t * k) for h, a, k, p in ((1180, 1, 15, 0), (2710, .55, 22, 1), (4050, .25, 34, 2), (640, .5, 24, .5))) + .8 * bp(rg.standard_normal(len(t)), 500, 3500) * np.exp(-t * 120) + .6 * osc(90 + 120 * np.exp(-t * 50)) * np.exp(-t * 24)) * f
def estouro(): t = t_(.2); return norm(osc(420 + 900 * np.exp(-t * 80)) * np.exp(-t * 36) + .7 * bp(rg.standard_normal(len(t)), 500, 3200) * np.exp(-t * 60))
def desliga(d=.55): t = t_(d); f = 640 * (.07 ** (t / d)); p = 2 * np.pi * np.cumsum(f) / SR; return norm((np.sin(p) + .5 * np.sin(2 * p) + .3 * np.sin(3 * p)) * np.minimum(1, t / .01) * (1 - t / d) ** .5)
def papelao_som(f=1.0): t = t_(.3); return norm(bp(rg.standard_normal(len(t)), 180, 1000) * np.minimum(1, t / .012) * np.exp(-t * 24) + .8 * osc(120 + 40 * np.exp(-t * 30)) * np.minimum(1, t / .008) * np.exp(-t * 20)) * f  # chapa de papelão: oca e macia
def descarga(d=.7): n = int(d * SR); t = np.arange(n) / SR; m = np.interp(t, np.linspace(0, d, 9), .45 + .55 * rg.random(9)); return norm((bp(rg.standard_normal(n), 300, 2300) * m + .6 * bp(rg.standard_normal(n), 140, 700)) * np.minimum(1, t / .06) * np.minimum(1, (d - t) / (.5 * d)))  # água correndo
def clique(): t = t_(.07); return norm(np.sin(2 * np.pi * 1700 * t) * np.exp(-t * 90) + .6 * np.sin(2 * np.pi * 3100 * t) * np.exp(-t * 160) + .6 * bp(rg.standard_normal(len(t)), 900, 4500) * np.exp(-t * 240))
def tensao(d, m=45): t = t_(d); x = sum(_a * np.sin(2 * np.pi * np.cumsum(nota(m + k) * (1 + .004 * np.sin(2 * np.pi * 5.2 * t + k))) / SR) for k, _a in ((0, 1), (7, .5), (12, .45), (13, .3))); return norm(x * (t / d) ** 1.3 * np.minimum(1, (d - t) / .05))
def corrida(d=1.0):  # gente correndo em casa: pés no assoalho, macios
    out = np.zeros(int((d + .2) * SR)); a = .0
    while a < d: q = t_(.12); x = lpf(rg.standard_normal(len(q)), 420) * np.minimum(1, q / .012) * np.exp(-q * 30) + .5 * osc(95 + 40 * np.exp(-q * 50)) * np.exp(-q * 26); i = int(a * SR); out[i:i + len(x)] += x * (.45 + .55 * rg.random()); a += .075 + .05 * rg.random()
    return norm(out)
def locomotiva(P, d):  # tchu-tchu contínuo: P = [(segundo, bufos por segundo, força)]; o vapor nunca para entre um bufo e outro
    n = int(d * SR); t = np.arange(n) / SR; v = np.interp(t, [a for a, _, _ in P], [b for _, b, _ in P]); g = np.interp(t, [a for a, _, _ in P], [c for _, _, c in P]); f = np.cumsum(v) / SR; u = f % 1; e = np.minimum(1, u / .22) * np.exp(-np.maximum(0, u - .22) * 4.2); k = 1 - .35 * ((f % 4) >= 1)
    x = bp(rg.standard_normal(n), 220, 1500) * (.16 + .95 * e * k) + .5 * bp(rg.standard_normal(n), 1500, 4200) * (.10 + .4 * e * k) + .9 * lpf(rg.standard_normal(n), 130) * .5
    return norm(x * g) if g.max() > 0 else x * 0

# ---------- de "A corrida que quase invadiu a Área 51" ----------
def passo_areia():  # passo macio, sem o ataque seco que parece tiro
    x = np.array(lpf(passo(), 380)); k = int(.012 * SR); x[:k] *= np.linspace(0, 1, k) ** .5; return norm(x)
def nuvem_som(d=1.3, sobe=.45):  # poeira que sobe: sopro que cresce e some, sem pancada
    n = int(d * SR); u = np.arange(n) / n; e = np.where(u < sobe, (u / sobe) ** 1.6, (1 - (u - sobe) / (1 - sobe)) ** 1.4)
    return norm((bp(rg.standard_normal(n), 160, 620) + .5 * lpf(rg.standard_normal(n), 200)) * e)
