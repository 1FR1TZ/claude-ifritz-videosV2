#!/usr/bin/env python3
"""Voz-guia sintética, para montar a prévia antes da narração do canal chegar (foi assim no vídeo aprovado).
É provisória: na versão de publicar entra a gravação do usuário (timing.py), e a imagem é reajustada aos tempos dela.

uso: python3 tools/voz_guia.py roteiro.txt [--voz pm_alex] [--vel 1.06]
       -> voice.wav, work/voz.json (tempo exato de cada palavra) e work/phrases.json (tempo de cada frase)
     python3 tools/voz_guia.py coro "Apaga isso!|Para!" vozes/c_apaga.ogg [--n 14] [--dur 1.9] [--espalha 0.16]
       -> multidão gritando ou conversando (várias vozes; --espalha maior que 1 = conversa solta)

Modelo aberto Kokoro-82M (licença Apache 2.0) com kokoro-onnx (MIT). Uma vez por ambiente:
  pip install --break-system-packages kokoro-onnx onnx soundfile scipy
  o modelo (~350 MB) é baixado para ~/.cache/kokoro (ou a pasta da variável KOKORO) na primeira vez.
Palavra mal pronunciada: work/pronuncia.json = { "frase inteira": "fonemas corrigidos" } (a fala impressa ajuda a achar o trecho).
"""
import json, os, re, subprocess, sys
import numpy as np, soundfile as sf
ARG = sys.argv[1:]
def op(nome, padrao): return type(padrao)(ARG[ARG.index(nome) + 1]) if nome in ARG else padrao
if not ARG: sys.exit(__doc__)
DIR = os.environ.get('KOKORO', os.path.expanduser('~/.cache/kokoro')); os.makedirs(DIR, exist_ok=True); SR = 24000
URL = 'https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/'
for a in ('kokoro-v1.0.onnx', 'voices-v1.0.bin'):
    if not os.path.exists(f'{DIR}/{a}'): print('baixando', a); subprocess.run(['curl', '-fL', '-sS', '-o', f'{DIR}/{a}.parte', URL + a], check=True); os.rename(f'{DIR}/{a}.parte', f'{DIR}/{a}')
if not os.path.exists(f'{DIR}/kokoro-dur.onnx'):   # mesma rede, com a duração de cada fonema como segunda saída
    import onnx
    from onnx import TensorProto, helper
    m = onnx.load(f'{DIR}/kokoro-v1.0.onnx'); m.graph.output.append(helper.make_tensor_value_info('/encoder/Clip_output_0', TensorProto.FLOAT, None)); onnx.save(m, f'{DIR}/kokoro-dur.onnx')
import onnxruntime as ort
from kokoro_onnx import Kokoro
K = Kokoro(f'{DIR}/kokoro-v1.0.onnx', f'{DIR}/voices-v1.0.bin'); S = ort.InferenceSession(f'{DIR}/kokoro-dur.onnx', providers=['CPUExecutionProvider'])


def fala(texto, voz, vel=1.0, ph=None):
    """-> (áudio 24 kHz, [[fonemas da palavra, início, fim], ...], fonemas)"""
    ph = ph or K.tokenizer.phonemize(texto, 'pt-br'); tk = K.tokenizer.tokenize(ph); st = K.get_voice_style(voz)[len(tk)]; nm = [i.name for i in S.get_inputs()]
    a, d = S.run(None, {nm[0]: np.array([[0, *tk, 0]], np.int64), nm[1]: np.array(st, np.float32).reshape(1, -1), nm[2]: np.array([vel], np.float32)})
    a, d = np.asarray(a).ravel(), np.asarray(d).ravel(); t = np.concatenate([[0], np.cumsum(d)]) * 600 / SR; P, cur = [], None
    for i, c in enumerate([c for c in ph if K.tokenizer.tokenize(c)]):
        if c == ' ': cur = None; continue
        if c in '.,;:!?…—"«»()“”': continue
        if cur is None: cur = [c, t[i + 1], t[i + 2]]; P.append(cur)
        else: cur[0] += c; cur[2] = t[i + 2]
    return a, P, ph


if ARG[0] == 'coro':
    from scipy.signal import resample
    frases, saida, n, dur, esp = ARG[1].split('|'), ARG[2], op('--n', 14), op('--dur', 1.9), op('--espalha', 0.16); rg = np.random.default_rng(op('--semente', 4)); V = [v for v in K.get_voices() if v[1] in 'mf']; out = np.zeros(int(dur * 48000))
    for i in range(n):
        a, P, _ = fala(frases[i % len(frases)], V[int(rg.random() * len(V))], 1.0 + .25 * rg.random()); x = a[int(max(0, P[0][1] - .04) * SR):int((P[-1][2] + .12) * SR)]; x = resample(x, int(len(x) * 2 / (.86 + .34 * rg.random()))); x /= np.abs(x).max() + 1e-6
        at = int(rg.random() * (esp * 48000 if esp < 1 else max(1, len(out) - .6 * len(x)))); j = min(len(out), at + len(x)); out[at:j] += x[:j - at] * (.4 + .6 * rg.random())
    os.makedirs(os.path.dirname(saida) or '.', exist_ok=True); out /= np.abs(out).max()
    with sf.SoundFile(saida, 'w', 48000, 1) as arq: [arq.write(out[k:k + 24000]) for k in range(0, len(out), 24000)]   # aos poucos: de uma vez só, o .ogg longo derruba a biblioteca
    print(saida, dur, 's,', n, 'vozes'); sys.exit()

voz, vel = op('--voz', 'pm_alex'), op('--vel', 1.06); PR = json.load(open('work/pronuncia.json', encoding='utf-8')) if os.path.exists('work/pronuncia.json') else {}
bruto = open(ARG[0], encoding='utf-8').read().strip(); PAR = [[s.strip() for s in re.findall(r'[^.!?…]+[.!?…]+|[^.!?…]+$', re.sub(r'\s+', ' ', p)) if s.strip()] for p in re.split(r'\n\s*\n', bruto) if p.strip()]
out, T, W, F = [np.zeros(int(.0 * SR), np.float32)], 0.0, [], []
for i, par in enumerate(PAR):
    for j, tx in enumerate(par):
        a, P, ph = fala(tx, voz, vel, PR.get(tx)); s0, s1 = max(0, P[0][1] - .03), min(len(a) / SR, P[-1][2] + .06); g = a[int(s0 * SR):int(s1 * SR)].astype(np.float32).copy(); n, m = int(.012 * SR), int(.04 * SR); g[:n] *= np.linspace(0, 1, n); g[-m:] *= np.linspace(1, 0, m)
        ws = tx.split(); fl = [[p, round(float(T + b - s0), 3), round(float(T + c - s0), 3)] for p, b, c in P]
        if len(fl) != len(ws):   # o sintetizador juntou ou separou palavras: reparte o tempo pelas letras
            print(f'aviso: {len(ws)} palavras e {len(fl)} falas em "{tx[:50]}"  {ph}'); q = np.cumsum([0] + [len(w) for w in ws]) / sum(map(len, ws)); A, Z = fl[0][1], fl[-1][2]; fl = [[w, round(A + (Z - A) * q[k], 3), round(A + (Z - A) * q[k + 1], 3)] for k, w in enumerate(ws)]
        W.append({'cena': [], 'texto': tx, 'ph': ph, 'fala': fl, 'ini': fl[0][1], 'fim': fl[-1][2], 'npal': len(ws)}); k0 = 0
        for k, w in enumerate(ws):   # phrases.json: um item por trecho entre pontuações, como no timing.py
            if w[-1] in '.,?!;:…' or k == len(ws) - 1: F.append({'i': len(F), 'text': ' '.join(ws[k0:k + 1]), 'start': fl[k0][1], 'end': fl[k][2], 'f0': round(fl[k0][1] * 30), 'f1': round(fl[k][2] * 30)}); k0 = k + 1
        ps = .10 if (i, j) == (len(PAR) - 1, len(par) - 1) else .36 if j == len(par) - 1 else .22; out += [g, np.zeros(int(ps * SR), np.float32)]; T += len(g) / SR + ps
x = np.concatenate(out); os.makedirs('work', exist_ok=True); sf.write('voice.wav', x, SR); json.dump(W, open('work/voz.json', 'w', encoding='utf-8'), ensure_ascii=False); json.dump({'duration': len(x) / SR, 'frames': round(len(x) / SR * 30), 'phrases': F}, open('work/phrases.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
n = sum(w['npal'] for w in W); print(f'voice.wav: {len(x) / SR:.1f} s, {n} palavras, {60 * n * SR / len(x):.0f} por minuto -> N = {round((W[-1]["fim"] + .1 + .15) * 30)} no story.js')
