#!/usr/bin/env python3
"""Procura planos parecidos demais com os de vídeos do v2 já entregues (produção em série sem cara de repetição).

uso:
  python3 tools/dup_scenes.py add  <nome> [pasta_de_quadros]              guarda os planos deste vídeo na biblioteca
  python3 tools/dup_scenes.py check [pasta_de_quadros] [--limit 0.35]     compara este vídeo com a biblioteca

Biblioteca: $SCENE_LIB ou ~/shorts-v2/_cenas/<nome>.npz (os vídeos já finalizados vêm no kit, em kit/cenas/). O próprio vídeo é
pulado, pelo nome da pasta. Cada plano é descrito por dois quadros (50% e 85%): detalhe em cinza (a imagem menos o borrão dela, para a cor geral não pesar) e uma grade grossa de cor. Distância 0 = igual. Abaixo do limite, mude o
cenário, o ângulo ou a luz do plano novo. Reaproveitar peça do banco é certo; repetir o enquadramento, não.
"""
import sys, os, re, glob
import numpy as np, cv2
from _planos import planos

LIB = os.environ.get("SCENE_LIB", os.path.expanduser("~/shorts-v2/_cenas"))
mini = lambda v: np.clip(np.round(v * 20), -127, 127).astype(np.int8)   # guardado em 1 byte por valor
cheio = lambda v: v.astype(np.float32) / 20 if v.dtype == np.int8 else v
argv = sys.argv[1:]
limit = 0.35
if "--limit" in argv:
    k = argv.index("--limit"); limit = float(argv[k + 1]); del argv[k:k + 2]
args = argv
shots = lambda: [(p['a'], p['b']) for p in planos()[1]]

def desc(path):
    im = cv2.imread(path)
    if im is None: return None
    g = cv2.cvtColor(cv2.resize(im, (72, 128), interpolation=cv2.INTER_AREA), cv2.COLOR_BGR2GRAY).astype(np.float32)
    det = g - cv2.GaussianBlur(g, (0, 0), 6)
    col = cv2.resize(im, (6, 10), interpolation=cv2.INTER_AREA).astype(np.float32).ravel() / 255
    v = np.concatenate([det.ravel() / (det.std() + 1e-6), col * 8])
    return (v - v.mean()) / (v.std() + 1e-6)

def describe(fr):
    out = []
    for i, (a, b) in enumerate(shots()):
        ds = [desc(os.path.join(fr, f"f{int(a + (b - a) * q):04d}.jpg")) for q in (0.5, 0.85)]
        ds = [d for d in ds if d is not None]
        if ds: out.append((i, a, b, np.stack(ds)))
    return out

cmd = args[0] if args else "check"
if cmd == "add":
    name = args[1]; fr = args[2] if len(args) > 2 else "frames"
    os.makedirs(LIB, exist_ok=True); d = describe(fr)
    np.savez_compressed(os.path.join(LIB, name + ".npz"), meta=np.array([[i, a, b] for i, a, b, _ in d]),
                        desc=mini(np.stack([x[3][0] for x in d])), desc2=mini(np.stack([x[3][-1] for x in d])))
    print(f"{name}: {len(d)} planos guardados em {LIB}")
else:
    fr = args[1] if len(args) > 1 else "frames"
    mine = describe(fr); hits = []
    for f in glob.glob(os.path.join(LIB, "*.npz")):
        z = np.load(f); name = os.path.basename(f)[:-4]
        if name == os.path.basename(os.getcwd()): continue
        Z = {k: cheio(z[k]) for k in ("desc", "desc2")}
        for (i, a, b, D) in mine:
            for k, (j, ja, jb) in enumerate(z["meta"]):
                dist = min(1 - float(np.dot(D[x], Z[key][k]) / len(D[x])) for x in range(len(D)) for key in ("desc", "desc2"))
                hits.append((dist, i, a, b, name, int(j)))
    hits.sort(); bad = [h for h in hits if h[0] <= limit]
    for dist, i, a, b, name, j in (bad or hits[:3]):
        print(f"{'REPETIDO' if dist <= limit else 'mais parecido'}: plano {i} ({a} a {b}) ~ {name}, plano {j}: distância {dist:.3f}")
    print(f"{len(bad)} plano(s) repetido(s) (limite {limit}; o mesmo plano = 0; vídeos diferentes costumam passar de 0,6)" if hits else "biblioteca vazia: nada para comparar ainda")
