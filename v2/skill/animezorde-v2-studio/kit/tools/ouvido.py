#!/usr/bin/env python3
"""Ouvido automático: diz com o que cada som se parece (521 categorias do YAMNet) e avisa quando um efeito soa como pum, arroto e afins.
Existe porque a conferência é por medição, não de ouvido: um rangido sintetizado com 46 a 120 pulsos por segundo passou na conferência e o usuário escutou um pum.
uso: python3 tools/ouvido.py                          varre work/sfx.wav e work/master.wav (rodar sempre depois do audio.py e do mix.py)
     python3 tools/ouvido.py arquivo.wav 13.6 14.7    mostra com o que o trecho se parece (repita início e fim para vários trechos)
Os pesos (15 MB, só para conferência, nunca vão no vídeo) são baixados uma vez para ~/.cache/animezorde. Tudo em numpy."""
import csv, os, pickle, struct, subprocess, sys, numpy as np, soundfile as sf
from scipy.signal import resample_poly
C = os.path.expanduser('~/.cache/animezorde/'); URL = {'yamnet.pth': 'https://github.com/w-hc/torch_audioset/releases/download/v0.1/yamnet.pth', 'yamnet_class_map.csv': 'https://raw.githubusercontent.com/tensorflow/models/master/research/audioset/yamnet/yamnet_class_map.csv'}
RUINS = {'Fart': .15, 'Burping, eructation': .25, 'Toilet flush': .3, 'Screaming': .5, 'Gunshot, gunfire': .75}   # categoria: nota a partir da qual avisa (só na faixa de efeitos)
def baixa():
    os.makedirs(C, exist_ok=True)
    for n, u in URL.items():
        if not os.path.exists(C + n): subprocess.run(['curl', '-sSfL', '-m', '120', '-o', C + n + '.parte', u], check=True); os.replace(C + n + '.parte', C + n)
class OD(dict): pass
TIPO = {'FloatStorage': np.float32, 'LongStorage': np.int64}
class Up(pickle.Unpickler):  # leitura restrita: só tensores, nenhum código do arquivo é executado
    def find_class(s, m, n):
        if (m, n) == ('collections', 'OrderedDict'): return OD
        if m == 'torch._utils' and n in ('_rebuild_tensor_v2', '_rebuild_tensor'): return lambda st, off, size, stride, *a: ('T', st, off, size, stride)
        if m == 'torch' and n in TIPO: return TIPO[n]
        raise pickle.UnpicklingError(f'proibido: {m}.{n}')
    def persistent_load(s, pid): return ('S', pid[1], pid[2], pid[4])
def pesos():
    with open(C + 'yamnet.pth', 'rb') as f:
        if Up(f).load() != 0x1950a86a20f9469cfc6c: sys.exit('pesos em formato inesperado')
        Up(f).load(); Up(f).load(); sd = Up(f).load(); ch = Up(f).load(); tp = {v[1][2]: np.dtype(v[1][1]) for v in sd.values() if isinstance(v, tuple)}; D = {}
        for k in ch: n = struct.unpack('<q', f.read(8))[0]; D[k] = np.frombuffer(f.read(n * tp[k].itemsize), tp[k])
    return {n: np.lib.stride_tricks.as_strided(D[s[2]][off:], size, [x * D[s[2]].itemsize for x in st]).copy() for n, (_, s, off, size, st) in sd.items() if len(size)}
def rede(x, W):
    def jan(x, s): P = [(lambda p: (p // 2, p - p // 2))(max((int(np.ceil(n / s)) - 1) * s + 3 - n, 0)) for n in x.shape[2:]]; return np.lib.stride_tricks.sliding_window_view(np.pad(x, ((0, 0), (0, 0), *P)), (3, 3), (2, 3))[:, :, ::s, ::s]
    def bn(x, p): r = lambda k: W[p + k][None, :, None, None]; return np.maximum(0, (x - r('running_mean')) / np.sqrt(r('running_var') + 1e-4) * r('weight') + r('bias'))
    x = bn(np.einsum('bcijhw,ochw->boij', jan(x, 2), W['layer1.fused.conv.weight'], optimize=True), 'layer1.fused.bn.')
    for i, s in enumerate((1, 2, 1, 2, 1, 2, 1, 1, 1, 1, 1, 2, 1), 2):
        p = f'layer{i}.'; x = bn(np.einsum('bcijhw,chw->bcij', jan(x, s), W[p + 'depthwise_conv.conv.weight'][:, 0], optimize=True), p + 'depthwise_conv.bn.'); x = bn(np.moveaxis(np.tensordot(x, W[p + 'pointwise_conv.conv.weight'][:, :, 0, 0], ((1,), (1,))), 3, 1), p + 'pointwise_conv.bn.')
    return 1 / (1 + np.exp(-(x.mean((2, 3)) @ W['classifier.weight'].T + W['classifier.bias'])))
class Ouvido:
    def __init__(s):
        baixa(); s.W = pesos(); s.nomes = [r[2] for r in csv.reader(open(C + 'yamnet_class_map.csv', encoding='utf8'))][1:]; h = lambda x: 1127 * np.log(1 + x / 700); m = h(np.linspace(0, 8000, 257)); e = np.linspace(h(125.), h(7500.), 66)
        s.M = np.stack([np.maximum(0, np.minimum((m - e[i]) / (e[i + 1] - e[i]), (e[i + 2] - m) / (e[i + 2] - e[i + 1]))) for i in range(64)], 1); s.M[0] = 0; s.J = .5 - .5 * np.cos(2 * np.pi * np.arange(400) / 400)
    def notas(s, x, sr):
        """nota de 0 a 1 em cada categoria para um trecho (o volume é igualado antes)"""
        x = resample_poly(x / (np.abs(x).max() + 1e-9) * .7, 1, sr // 16000); x = np.pad(x, (0, max(0, 15600 - len(x)))); n = 1 + (len(x) - 400) // 160; L = np.log(np.abs(np.fft.rfft(np.stack([x[i * 160:i * 160 + 400] * s.J for i in range(n)]), 512)) @ s.M + 1e-3)
        return rede(np.stack([L[i:i + 96] for i in range(0, max(1, n - 95), 12)])[:, None], s.W).max(0)
def le(p): x, sr = sf.read(p); return (x if x.ndim == 1 else x.mean(1)), sr
if __name__ == '__main__':
    O = Ouvido(); a = sys.argv[1:]
    if len(a) > 2 and a[1].replace('.', '', 1).isdigit():
        x, sr = le(a[0])
        for i, f in zip(a[1::2], a[2::2]): y = O.notas(x[int(float(i) * sr):int(float(f) * sr)], sr); print(f'{float(i):6.2f} a {float(f):6.2f} s:', ', '.join(f'{O.nomes[k]} {y[k]:.2f}' for k in np.argsort(-y)[:7]), f'| pum {y[O.nomes.index("Fart")]:.3f}')
        sys.exit()
    RUINS = {n: v for n, v in RUINS.items() if n in O.nomes}; ruim = 0
    for p in a or ['work/sfx.wav', 'work/master.wav']:
        x, sr = le(p); A, pum = [], (0.0, 0.0)
        for t in np.arange(0, len(x) / sr - .5, .35):
            q = x[int(t * sr):int((t + .97) * sr)]
            if np.abs(q).max() < .01: continue
            y = O.notas(q, sr); pum = max(pum, (float(y[O.nomes.index('Fart')]), t))
            for n, lim in RUINS.items():
                v = float(y[O.nomes.index(n)])
                if v < lim: continue
                g = next((k for k in A if k[0] == n and t - k[2] < 1), None)
                if g: g[2] = t; g[3] = max(g[3], v)
                else: A.append([n, t, t, v])
        ruim += len(A); print(f'{p}: maior nota de pum {pum[0]:.3f}, em {pum[1]:.1f} s' + ('' if A else ' | nenhum som parecido com o que não deve'))
        for n, t, f, v in A: print(f'  AVISO {t:6.2f} a {f + .97:6.2f} s (quadro {round(t * 30)}): soa como "{n}" (nota {v:.2f})')
    print('OK' if not ruim else f'{ruim} aviso(s): troque o timbre (nada de pulsos regulares entre 35 e 170 por segundo em som grave) e rode de novo')
