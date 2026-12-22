#!/usr/bin/env python3
"""Mixagem do modelo aprovado (22/12/2026): voz inteira na frente, efeitos comprimidos e abaixados sob a fala, trilha bem baixa.

uso: python3 mix.py voice.wav work/music.wav work/sfx.wav [--delay 0.1]
     -> work/mix.wav, work/master.wav (pronto para o vídeo) e work/mix.json (os níveis, para o revisao.py)

- A voz entra 0,1 s depois da imagem e é completada até o fim do vídeo (N/30 s, lido do web/story.js). Passe a gravação
  original (ou a saída do voice_ride), nunca uma cópia já atrasada. Ela não é cortada, acelerada nem comprimida aqui.
- Trilha e efeitos saem nos níveis de MUS_DB e SFX_DB em relação à voz e ainda abaixam um pouco enquanto alguém fala.
- Lista as palavras mais cobertas por trilha e efeitos (dB de folga na faixa da fala): o vídeo aprovado chega a 1,6 dB; menos que isso, abaixe o efeito daquele instante.
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
from scipy.signal import butter, lfilter, resample_poly, sosfilt

SR, MUS_DB, SFX_DB = 48000, -19.0, -8.0
arg = [a for a in sys.argv[1:] if not a.startswith('--')]; DELAY = float(sys.argv[sys.argv.index('--delay') + 1]) if '--delay' in sys.argv else 0.1
if '--delay' in sys.argv: arg = [a for a in arg if a != sys.argv[sys.argv.index('--delay') + 1]]
if len(arg) < 3: sys.exit(__doc__)
NF = int(re.search(r'export const N\s*=\s*(\d+)', open('web/story.js', encoding='utf-8').read()).group(1)); L = int(NF / 30 * SR)
db = lambda a: 20 * np.log10(a + 1e-12)


def le(p):
    if not p.lower().endswith(('.wav', '.flac', '.ogg')): subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(SR), 'work/_voz.wav'], check=True); p = 'work/_voz.wav'
    x, sr = sf.read(p); x = x if x.ndim == 1 else x.mean(1); return x if sr == SR else resample_poly(x, SR, sr)


cabe = lambda x: np.pad(x, (0, max(0, L - len(x))))[:L]
def grms(x): n = len(x) // 2400; r = np.sqrt((x[: n * 2400].reshape(n, 2400) ** 2).mean(1) + 1e-12); t = np.percentile(r, 95); g = r[r > t * 10 ** (-30 / 20)]; return np.sqrt((g ** 2).mean())
def seg(x, tc): k = np.exp(-1 / (tc * SR)); return lfilter([1 - k], [1, -k], np.abs(x))
env = lambda x, a, r: np.maximum(seg(x, r), seg(x, a))


bruta = le(arg[0]); v = np.concatenate([np.zeros(int(DELAY * SR)), bruta])
if len(v) > L + 0.02 * SR: print(f'AVISO: a voz ({len(v) / SR:.2f} s com o atraso) passa do vídeo ({NF} quadros = {L / SR:.2f} s): aumente o N do story.js')
v, m, s = cabe(v), cabe(le(arg[1])), cabe(le(arg[2]))
v *= 10 ** (-18 / 20) / grms(v)
e = env(s, .008, .12); lim = np.percentile(e[e > 1e-4], 60) if (e > 1e-4).any() else 1.0; s = s * np.maximum(e / lim, 1) ** (1 / 3.0 - 1); s *= 10 ** (SFX_DB / 20) * grms(v) / grms(s)
teto = 0.8 * np.abs(v).max(); s = np.tanh(s / teto) * teto
fala = np.clip(env(v, .02, .18) / (0.35 * grms(v)), 0, 1); s *= 1 - 0.38 * fala
m = sosfilt(butter(1, 60 / (SR / 2), 'high', output='sos'), m); m *= 10 ** (MUS_DB / 20) * grms(v) / grms(m); m *= 1 - 0.2 * fala
mix = v + s + m; fo = int(.05 * SR); mix[-fo:] *= np.linspace(1, .55, fo)   # corta na última palavra, sem estalo
sf.write('work/mix.wav', (mix / max(1, np.abs(mix).max() / .97)).astype(np.float32), SR)
ns, nm = db(grms(s)) - db(grms(v)), db(grms(m)) - db(grms(v)); print(f'efeitos {ns:+.1f} dB e trilha {nm:+.1f} dB em relação à voz')

# palavras cobertas
B = butter(3, [300 / (SR / 2), 4000 / (SR / 2)], 'band', output='sos'); vb, ob = sosfilt(B, v), sosfilt(B, s + m); T = []
if os.path.exists('work/legenda.json'): T = [(b[0], b[1], b[2]) for b in json.load(open('work/legenda.json', encoding='utf-8'))]
ruim = sorted((round(float(db(np.sqrt((vb[int(a * SR):int(b * SR)] ** 2).mean())) - db(np.sqrt((ob[int(a * SR):int(b * SR)] ** 2).mean()))), 1), t, round(a, 2)) for t, a, b in T if int(b * SR) - int(a * SR) > 200 and int(b * SR) <= L)
if ruim: print('trechos mais cobertos (dB de folga, texto, segundo):', ruim[:10])

# master: ganho até perto de -14 LUFS e limitador suave
lufs = lambda p: subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'ebur128=peak=true', '-f', 'null', '-'], capture_output=True, text=True).stderr
I = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', lufs('work/mix.wav'))[-1])
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', 'work/mix.wav', '-af', f'volume={-14 - I}dB,alimiter=limit=0.82:level=false:attack=2:release=60', '-ar', str(SR), 'work/master.wav'], check=True)
r = lufs('work/master.wav'); If, pk = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', r)[-1]), float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', r)[-1]); print(f'master: {If} LUFS, pico {pk} dBFS')
json.dump({'efeitos_db': round(float(ns), 1), 'trilha_db': round(float(nm), 1), 'lufs': If, 'pico': pk}, open('work/mix.json', 'w'))
