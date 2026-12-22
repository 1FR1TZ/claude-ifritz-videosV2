#!/usr/bin/env python3
"""Biblioteca de sons sintetizados em código (sem direitos autorais), um para cada efeito do fx.js e cada ação forte.

Uso dentro do audio.py de cada vídeo:
    import sys; sys.path.insert(0, 'tools'); from sons import *
    put(sfx, impacto3(1.0), fr(1192), 0.5)            # golpe que acerta: estalo + corpo + cauda (três camadas)
    put(sfx, swell(1.2), fr(1192) - 1.2, 0.3)         # sobe e termina exatamente no quadro do impacto
    musica = tema('shonen', DUR, bpm=104)             # trilha pronta por gênero (stems: tema(..., stems=True))
Amostra para ouvir tudo: python3 tools/sons.py  ->  out/sons_amostra.wav e a lista com o tempo de cada som.

Cada função devolve um array mono (float, 48 kHz) com pico perto de 1: o volume final fica no put() e no mix.py
(trilha cerca de 20 dB e efeitos cerca de 12 dB abaixo da voz). Regras do padrão (família I): som de golpe = três camadas; o swell termina NO quadro do
impacto, não antes; efeito começa no quadro da ação (nunca antes da imagem); nada de chiado agudo longo.
"""
import sys, wave
import numpy as np
from scipy.signal import lfilter

SR = 48000
rng = np.random.default_rng(11)
t_ = lambda d: np.arange(int(d * SR)) / SR
nota = lambda m: 440.0 * 2 ** ((m - 69) / 12)


def noise(d): return rng.standard_normal(int(d * SR))
def lp(x, a): return lfilter([a], [1, -(1 - a)], x)          # passa-baixa de um polo (a 0..1: maior = mais agudo)
def hp(x, a): return x - lp(x, a)
def env(n, a=0.005, r=0.2):
    e = np.ones(n); na = max(1, min(n, int(a * SR))); e[:na] = np.linspace(0, 1, na)
    nr = max(1, min(n, int(r * SR))); e[-nr:] *= np.linspace(1, 0, nr) ** 2; return e
def norm(x, pk=0.95): return x / (np.max(np.abs(x)) + 1e-9) * pk
def mixa(*partes):
    n = max(len(p) for p in partes); out = np.zeros(n)
    for p in partes: out[: len(p)] += p
    return out
def varre(f0, f1, d, curva=6.0):  # frequência que cai (ou sobe) exponencialmente de f0 a f1
    t = t_(d); return f1 + (f0 - f1) * np.exp(-t * curva)
def osc(freq):  # seno com frequência variável
    return np.sin(2 * np.pi * np.cumsum(freq) / SR)


# ---------------- golpes e impactos ----------------
def impacto3(forca=1.0, peso=1.0):
    """golpe que acerta, em três camadas: estalo (o 'tchak' agudo e curto), corpo (o 'tum' grave que dá peso) e
    cauda (o ronco que fica). forca 0,5 (tapa) .. 1,5 (golpe final); peso muda o grave do corpo."""
    # celular quase não toca abaixo de 200 Hz: o peso vem do corpo SATURADO (harmônicos nos médios) e do estalo
    d = 0.9 + 0.5 * forca
    te = t_(0.04); est = lp(hp(noise(0.04), 0.3), 0.55) * np.exp(-te * 120) + 0.6 * np.sin(2 * np.pi * 2300 * te) * np.exp(-te * 260)
    tk = t_(0.09); soco = lp(hp(noise(0.09), 0.06), 0.2) * np.exp(-tk * 45) * 2.2           # o 'toc' médio (400-1500 Hz)
    t = t_(0.35); corpo = np.tanh(4.0 * osc(varre(230 / peso, 55 / peso, 0.35, 14)) * np.exp(-t * 10))
    tc = t_(d); cauda = lp(noise(d), 0.035) * np.exp(-tc * 4.5) * 3.0 + 0.6 * np.sin(2 * np.pi * 34 * tc) * np.exp(-tc * 5) * (forca > 1)
    return norm(mixa(0.9 * est, 0.8 * soco, 0.85 * corpo, 0.45 * forca * cauda))


def golpe_ar(d=0.25, sobe=True):
    """o ar cortado por um soco ou chute passando (antes do impacto): ruído com filtro que abre e fecha rápido"""
    t = t_(d); n = noise(d); k = np.sin(np.pi * t / d) ** 2
    a = 0.05 + 0.5 * (t / d if sobe else 1 - t / d)
    lo = lp(n, 0.05); hi = lp(n, 0.15)  # escuro de propósito: nada de 'fuuu' chiado
    y = lo * (1 - a) + hi * a
    return norm(hp(y, 0.05) * k)


def swell(d=1.0, base=50, oitavas=1.0):
    """subida tonal antes de uma revelação ou golpe: notas que sobem e crescem e PARAM no fim (o impacto entra ali)"""
    t = t_(d); u = t / d; f = nota(base) * 2 ** (oitavas * u ** 1.6)
    ton = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in (1, 2, 3, 4, 5)) * (0.15 + 0.85 * u ** 2.2)
    ton = lp(ton, 0.1 + 0.4 * 1.0)
    ar = hp(noise(d), 0.3) * u ** 3 * 0.35  # um sopro que cresce junto (pratos ao contrário)
    x = mixa(ton, ar); x[-int(0.004 * SR):] *= np.linspace(1, 0, int(0.004 * SR))
    return norm(x)


def passo():
    t = t_(0.14); return norm(lp(noise(0.14), 0.12) * np.exp(-t * 32) + 0.4 * np.sin(2 * np.pi * 90 * t) * np.exp(-t * 40))


def pouso(forca=1.0):
    """chegada no chão depois de um pulo: tum grave + poeira"""
    return norm(mixa(impacto3(0.4 * forca, 1.3) * 0.7, poeira_som(0.6) * 0.5))


# ---------------- sons dos efeitos (mesmos nomes do fx.js) ----------------
def carga(d=2.0):
    """energia carregando (energia com suga): zumbido que sobe, treme cada vez mais e estala"""
    t = t_(d); u = t / d; f = 70 + 90 * u ** 1.4
    hum = sum(np.sin(2 * np.pi * np.cumsum(f * k) / SR) / k for k in (1, 2, 3, 5)) * (0.4 + 0.6 * u)
    hum *= 1 + (0.2 + 0.5 * u) * np.sin(2 * np.pi * (6 + 18 * u) * t)
    cr = np.zeros_like(t)
    for _ in range(int(14 * d)):
        i = int(rng.random() ** 0.6 * len(t)) if len(t) else 0; L = int(0.012 * SR)
        if i + L < len(t): cr[i:i + L] += hp(noise(0.012), 0.5) * np.exp(-np.arange(L) / SR * 300) * (0.3 + u[i])
    return norm(mixa(lp(hum, 0.2), 0.5 * cr) * env(len(t), 0.2, 0.05))


def disparo(d=1.5):
    """o raio saindo: estouro + rugido contínuo + chiado de energia, que solta no fim"""
    t = t_(d); ronco = lp(noise(d), 0.05) * 2.5 + 0.6 * np.sign(np.sin(2 * np.pi * 62 * t)) * 0.4
    fase = 1 + 0.3 * np.sin(2 * np.pi * 3 * t)
    chiado = lp(hp(noise(d), 0.2), 0.5) * 0.25 * fase
    corpo = (ronco + chiado) * env(len(t), 0.01, 0.5)
    return norm(mixa(impacto3(0.8) * 0.8, lp(corpo, 0.3)))


def explosao_som(forca=1.0):
    d = 2.2; t = t_(d)
    ronco = lp(noise(d), 0.015) * np.exp(-t * 1.8) * 5
    estilhaco = np.zeros(len(t))
    for _ in range(18):
        i = int((0.05 + rng.random() * 0.9) * len(t) * 0.6); L = int(0.02 * SR)
        estilhaco[i:i + L] += hp(noise(0.02), 0.4) * np.exp(-np.arange(L) / SR * 180) * rng.random()
    return norm(mixa(impacto3(1.4 * forca, 1.2), 0.8 * ronco, 0.25 * estilhaco))


def relampago_som():
    est = lp(hp(noise(0.18), 0.2), 0.5) * np.exp(-t_(0.18) * 25) * (1 + np.sign(np.sin(2 * np.pi * 40 * t_(0.18)))) * 0.5
    d = 2.0; t = t_(d); trovao = lp(noise(d), 0.02) * (np.exp(-t * 1.6) * (0.6 + 0.4 * np.sin(2 * np.pi * 2.3 * t) ** 2)) * 4
    out = np.zeros(int(2.3 * SR)); out[: len(est)] += est; i = int(0.15 * SR); out[i:i + len(trovao)] += trovao[: len(out) - i]
    return norm(out)


def poeira_som(d=0.8):
    t = t_(d); sopro = lp(noise(d), 0.06) * np.exp(-t * 5) * 2
    cascalho = np.zeros(len(t))
    for _ in range(12):
        i = int(rng.random() * len(t) * 0.7); L = int(0.008 * SR)
        cascalho[i:i + L] += hp(noise(0.008), 0.3) * 0.4
    return norm(mixa(sopro, lp(cascalho, 0.3)))


def fogo_som(d=3.0):
    t = t_(d); base = lp(noise(d), 0.04) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.7 * t)) * 1.5
    est = np.zeros(len(t))
    for _ in range(int(25 * d)):
        i = int(rng.random() * (len(t) - 600)); L = int((0.002 + 0.01 * rng.random()) * SR)
        est[i:i + L] += hp(rng.standard_normal(L), 0.4) * rng.random() * 0.8
    return norm(mixa(base, lp(est, 0.35)) * env(len(t), 0.3, 0.3))


def fumaca_som(d=2.0):
    t = t_(d); return norm(lp(noise(d), 0.03) * (0.5 + 0.5 * np.sin(np.pi * t / d)))


def aura_som(d=3.0):
    """aura ligada: ronco que pulsa + chama"""
    t = t_(d); ronco = lp(noise(d), 0.02) * 3 * (0.75 + 0.25 * np.sin(2 * np.pi * 4 * t))
    tom = sum(np.sin(2 * np.pi * 55 * k * t) / k for k in (1, 2, 3)) * 0.3
    return norm(mixa(ronco, tom, 0.3 * fogo_som(d)) * env(len(t), 0.4, 0.4))


def brilho_som():
    out = np.zeros(int(1.0 * SR))
    for i, m in enumerate((88, 91, 95, 100)):
        t = t_(0.7); x = (np.sin(2 * np.pi * nota(m) * t) + 0.3 * np.sin(2 * np.pi * nota(m) * 2.76 * t)) * np.exp(-t * 6)
        j = int(i * 0.07 * SR); out[j:j + len(x)] += x[: len(out) - j]
    return norm(out)


def onda_som():
    """onda de choque no chão: tum + vento abrindo"""
    d = 1.2; t = t_(d); vento = lp(hp(noise(d), 0.02), 0.11) * np.sin(np.pi * np.minimum(1, t / d * 1.4)) ** 2
    return norm(mixa(impacto3(0.7, 1.2) * 0.7, vento * 0.8))


def velocidade_som(d=1.0):
    """linhas de velocidade / correria: vento contínuo que passa"""
    t = t_(d); return norm(lp(hp(noise(d), 0.03), 0.15) * (0.6 + 0.4 * np.sin(2 * np.pi * 1.5 * t)) * env(len(t), 0.1, 0.2))


# ---------------- trilhas por gênero ----------------
def _taiko(): t = t_(0.5); return osc(58 + 70 * np.exp(-t * 25)) * np.exp(-t * 7) + 0.25 * lp(noise(0.5), 0.08) * np.exp(-t * 18)
def _rim(): t = t_(0.08); return (np.sin(2 * np.pi * 820 * t) * 0.6 + noise(0.08) * 0.3) * np.exp(-t * 60)
def _hat(): t = t_(0.06); return hp(noise(0.06), 0.3) * np.exp(-t * 70) * 0.5
def _kick(): t = t_(0.35); return osc(45 + 90 * np.exp(-t * 30)) * np.exp(-t * 9)
def _bass(f, d): t = t_(d); return np.tanh(2 * np.sin(2 * np.pi * f * t)) * np.exp(-t * 3) * env(len(t), 0.005, 0.08)
def _pluck(f, d=0.35): t = t_(d); return (np.sin(2 * np.pi * f * t) + 0.3 * np.sin(4 * np.pi * f * t)) * np.exp(-t * 7) * env(len(t), 0.003, 0.05)
def _koto(f, d=0.6):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t) * a for k, a in ((1, 1), (2, 0.45), (3, 0.2), (4, 0.1))); return x * np.exp(-t * 6) * env(len(t), 0.002, 0.05)
def _cordas(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t * (1 + 0.003 * np.sin(2 * np.pi * 5 * t))) / k for k in range(1, 7)); return lp(x, 0.25) * env(len(t), 0.12, 0.35) * 0.5
def _pad(f, d):
    t = t_(d); x = sum(np.sin(2 * np.pi * f * k * t + k) / k for k in (1, 2, 3)) + 0.5 * np.sin(2 * np.pi * f * 1.005 * t); return x * env(len(t), 0.3, 1.0) * 0.35
def _flauta(f, d):  # sopro com vibrato (lembra flauta de bambu, sem imitar gravação)
    t = t_(d); vib = 1 + 0.006 * np.sin(2 * np.pi * 5.5 * t) * np.minimum(1, t / 0.3)
    return (np.sin(2 * np.pi * np.cumsum(f * vib) / SR) + 0.15 * lp(noise(d), 0.1)) * env(len(t), 0.08, 0.25) * 0.6
def _put(buf, x, at, g=1.0):
    i = int(at * SR); j = min(len(buf), i + len(x))
    if 0 <= i < len(buf): buf[i:j] += g * x[: j - i]

GENEROS = {
    'shonen':   dict(bpm=104, acordes=[(50, [50, 53, 57]), (46, [46, 50, 53]), (48, [48, 52, 55]), (45, [45, 49, 52])], escala=[62, 65, 69, 67, 65, 64, 62, 64, 65, 69, 70, 69, 67, 65, 64, 61]),
    'misterio': dict(bpm=80, acordes=[(38, [50, 53, 57]), (38, [49, 53, 56]), (36, [48, 51, 55]), (37, [49, 52, 56])], escala=[62, 63, 67, 68, 74, 72, 68, 67]),
    'comedia':  dict(bpm=122, acordes=[(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [53, 57, 60]), (43, [55, 59, 62])], escala=[72, 74, 76, 79, 76, 74, 72, 67, 69, 72, 74, 76, 74, 72, 71, 67]),
    'drama':    dict(bpm=70, acordes=[(45, [57, 60, 64]), (41, [53, 57, 60]), (48, [55, 60, 64]), (43, [55, 59, 62])], escala=[69, 72, 71, 69, 67, 64, 65, 67]),
    'japones':  dict(bpm=90, acordes=[(50, [50, 57, 62]), (50, [50, 57, 62]), (46, [46, 53, 58]), (45, [45, 52, 57])], escala=[62, 63, 67, 69, 70, 74, 70, 69, 67, 63]),
}


def tema(genero='shonen', dur=80.0, bpm=None, stems=False):
    """trilha contínua por gênero, no mesmo andamento do começo ao fim (camadas entram e saem no audio.py).
    shonen (taiko, baixo, cordas: luta, treino) · misterio (zumbido grave, notas soltas: teoria, segredo) ·
    comedia (baixo saltitante, pizzicato: absurdo, humor) · drama (cordas lentas: perda, história triste) ·
    japones (koto e flauta: tradição, Japão antigo). Devolve o mix (ou os stems: tambor, baixo, base, melodia)."""
    G = GENEROS[genero]; bpm = bpm or G['bpm']; b = 60 / bpm; L = int((dur + 1) * SR)
    st = {k: np.zeros(L) for k in ('tambor', 'baixo', 'base', 'melodia')}
    for i in range(int(dur / b) + 1):
        at = i * b; raiz, ac = G['acordes'][(i // 4) % len(G['acordes'])]; esc = G['escala']
        if genero == 'shonen':
            if i % 4 in (0, 2): _put(st['tambor'], _taiko(), at, 1.0 if i % 4 == 0 else 0.7)
            if i % 4 in (1, 3): _put(st['tambor'], _rim(), at, 0.5)
            _put(st['tambor'], _hat(), at + b / 2, 0.3)
            _put(st['baixo'], _bass(nota(raiz - 12), b * 0.9), at, 0.5)
            if i % 4 == 0: _put(st['base'], sum(_pad(nota(m), b * 4 + 1) for m in ac), max(0, at - 0.15), 0.25)
            if i % 2 == 0: _put(st['melodia'], _cordas(nota(esc[(i // 2) % len(esc)]), b * 2.2), at, 0.3)
        elif genero == 'misterio':
            if i % 8 == 0: _put(st['base'], _pad(nota(raiz), b * 8 + 1) + 0.6 * _pad(nota(raiz + 7), b * 8 + 1), max(0, at - 0.2), 0.35)
            if i % 2 == 0: _put(st['tambor'], _kick() * 0.6, at, 0.5); _put(st['tambor'], _kick() * 0.35, at + 0.18, 0.4)  # batida de coração
            if rng.random() < 0.45: _put(st['melodia'], _koto(nota(esc[int(rng.random() * len(esc))]), 1.2), at + b * 0.5 * (rng.random() > 0.5), 0.28)
            if i % 4 == 0: _put(st['baixo'], _bass(nota(raiz), b * 3.5) * 0.6, at, 0.4)
        elif genero == 'comedia':
            _put(st['tambor'], _kick(), at, 0.5 if i % 2 == 0 else 0.0); _put(st['tambor'], _hat(), at + b / 2, 0.35)
            if i % 4 in (1, 3): _put(st['tambor'], _rim(), at, 0.45)
            _put(st['baixo'], _pluck(nota(raiz - 12 + (7 if i % 2 else 0)), b * 0.6), at, 0.6)
            _put(st['melodia'], _pluck(nota(esc[i % len(esc)]), b * 0.45), at + (b / 2 if i % 3 == 2 else 0), 0.3)
            if i % 4 == 0: _put(st['base'], sum(_pluck(nota(m), b * 0.5) for m in ac), at + b / 2, 0.2)
        elif genero == 'drama':
            if i % 4 == 0: _put(st['base'], sum(_cordas(nota(m), b * 4.4) for m in ac), max(0, at - 0.2), 0.35); _put(st['baixo'], _cordas(nota(raiz - 12), b * 4.4), at, 0.35)
            if i % 2 == 0: _put(st['melodia'], _pluck(nota(esc[(i // 2) % len(esc)]), 1.4), at, 0.3)
            if i % 8 == 4: _put(st['tambor'], _taiko() * 0.5, at, 0.4)
        elif genero == 'japones':
            if i % 4 == 0: _put(st['tambor'], _taiko(), at, 0.8)
            if i % 8 == 6: _put(st['tambor'], _taiko(), at + b / 2, 0.5)
            _put(st['melodia'], _koto(nota(esc[i % len(esc)]), b * 1.6), at, 0.35)
            if i % 8 == 0: _put(st['base'], _flauta(nota(esc[(i // 8) % len(esc)] + 12), b * 6), at, 0.22)
            if i % 4 == 0: _put(st['baixo'], _koto(nota(raiz - 12), b * 3.5), at, 0.4)
    for k in st: st[k] = st[k][: int(dur * SR)]
    if stems: return st
    return norm(sum(st.values()), 0.9)


def salva(nome, x):
    x = np.clip(x, -1, 1)
    with wave.open(nome, 'wb') as w:
        w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((x * 32767).astype(np.int16).tobytes())


if __name__ == '__main__':  # amostra: cada som com um respiro, depois 8 s de cada trilha
    import os
    os.makedirs('out', exist_ok=True)
    lista = [('impacto3 fraco (tapa)', impacto3(0.5)), ('impacto3 médio (soco)', impacto3(1.0)), ('impacto3 forte (golpe final)', impacto3(1.5)),
             ('golpe_ar (soco passando)', golpe_ar()), ('golpe_ar + impacto3', mixa(golpe_ar(), np.concatenate([np.zeros(int(0.22 * SR)), impacto3(1.0)]))),
             ('swell 1,2 s (termina no impacto)', np.concatenate([swell(1.2), impacto3(1.2)])), ('passo', passo()), ('pouso', pouso()),
             ('carga 2 s', carga(2.0)), ('disparo 1,5 s', disparo(1.5)), ('carga + disparo', np.concatenate([carga(1.6), disparo(1.4)])),
             ('explosao', explosao_som()), ('relampago', relampago_som()), ('poeira', poeira_som()), ('fogo 2,5 s', fogo_som(2.5)),
             ('fumaca', fumaca_som()), ('aura 2,5 s', aura_som(2.5)), ('brilhos', brilho_som()), ('onda de choque', onda_som()), ('velocidade', velocidade_som())]
    lista += [(f'trilha {g}', tema(g, 8.0) * env(int(8.0 * SR), 0.3, 1.0)) for g in GENEROS]
    partes, t, linhas = [], 0.0, []
    for nome, x in lista:
        x = norm(x, 0.8); linhas.append(f'{int(t // 60)}:{t % 60:05.2f}  {nome}'); partes += [x, np.zeros(int(0.7 * SR))]; t += len(x) / SR + 0.7
    salva('out/sons_amostra.wav', np.concatenate(partes))
    open('out/sons_amostra.txt', 'w').write('\n'.join(linhas) + '\n')
    print('\n'.join(linhas)); print(f'out/sons_amostra.wav  {t:.1f} s')
