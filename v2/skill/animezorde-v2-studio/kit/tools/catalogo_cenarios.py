#!/usr/bin/env python3
"""Catálogo visual dos cenários já aprovados nos vídeos do v2, para reaproveitar em vez de construir do zero.

uso: python3 tools/catalogo_cenarios.py [pasta_dos_projetos] [--saida pasta]      (padrão: ~/shorts-v2 → ~/shorts-v2/_catalogo)

Pergunta a cada projeto com quadros renderizados (frames/) qual é o cenário e a luz de cada plano, pega o quadro do meio do plano mais
longo de cada combinação e monta uma folha (uma linha por vídeo) e um índice com o projeto, o cenário, a luz e o quadro, para saber de
onde copiar o código do world.js.
"""
import glob, json, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFont

args = [a for a in sys.argv[1:] if not a.startswith('--')]; saida = None
if '--saida' in sys.argv: saida = os.path.expanduser(sys.argv[sys.argv.index('--saida') + 1]); args = [a for a in args if os.path.expanduser(a) != saida]
raiz = os.path.expanduser(args[0] if args else '~/shorts-v2'); saida = saida or os.path.join(raiz, '_catalogo')
PERGUNTA = """import { abre } from './tools/_pagina.mjs'; const { pg, fecha } = await abre('', { html: `<!doctype html><canvas id="c"></canvas><script type="module">window.S = await import('/web/story.js'); window.ready = true;</script>`, init: { SCALE: 0.1 } });
console.log('@@' + JSON.stringify(await pg.evaluate(() => (S.SHOT_LIST ?? S.SHOTS).map((s, i, L) => { const b = s.b ?? L[i + 1]?.a ?? S.N, m = (s.a + b) >> 1, q = S.state(m); return [[q.set, q.world?.est, q.world?.ceu].filter(Boolean).join(' '), typeof q.light === 'string' ? q.light : 'mistura', s.a, b, m]; })))); await fecha();"""


def fonte(t):
    for f in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, t)
    return ImageFont.load_default()


def titulo(p):
    mp4 = [m for m in glob.glob(os.path.join(raiz, p, 'out', '*.mp4')) if 'piloto' not in m]
    return os.path.splitext(os.path.basename(mp4[0]))[0] if mp4 else p


linhas, indice = [], ['# Catálogo de cenários aprovados (v2)', '', 'Gerado por `tools/catalogo_cenarios.py`. Para reaproveitar: copie do `web/world.js` do projeto o cenário (SETS) e a luz (LIGHTS) indicados, e mude o enquadramento.', '']
for proj in sorted(os.listdir(raiz)) if os.path.isdir(raiz) else []:
    d = os.path.join(raiz, proj)
    if proj.startswith(('_', '.')) or not os.path.isfile(os.path.join(d, 'web', 'story.js')) or not os.path.isdir(os.path.join(d, 'frames')): continue
    r = subprocess.run(['node', '--input-type=module', '-e', PERGUNTA], cwd=d, capture_output=True, text=True); l = next((x for x in r.stdout.splitlines() if x.startswith('@@')), None)
    if not l: print('aviso: não li os planos de', proj, (r.stderr.strip().splitlines() or [''])[-1][:160]); continue
    melhor = {}
    for s, luz, a, b, m in json.loads(l[2:]):
        if (s, luz) not in melhor or b - a > melhor[(s, luz)][0]: melhor[(s, luz)] = (b - a, m)
    cel = [(s, luz, m, os.path.join(d, 'frames', f'f{m:04d}.jpg')) for (s, luz), (_, m) in sorted(melhor.items())]; cel = [c for c in cel if os.path.exists(c[3])]
    if not cel: continue
    linhas.append((proj, titulo(proj), cel)); indice += [f'## {titulo(proj)} (`{proj}`)', ''] + [f'- **{s}** · luz `{luz}` · quadro {m}' for s, luz, m, _ in cel] + ['']

if not linhas: sys.exit('nenhum projeto com quadros renderizados em ' + raiz)
os.makedirs(saida, exist_ok=True); TW, TH, ROT, LAB = 216, 384, 330, 44; cols = max(len(c) for _, _, c in linhas)
folha = Image.new('RGB', (ROT + cols * (TW + 16), len(linhas) * (TH + LAB + 16)), (236, 230, 216)); dr = ImageDraw.Draw(folha); F1, F2 = fonte(22), fonte(17)
for r, (proj, tit, cel) in enumerate(linhas):
    y0 = r * (TH + LAB + 16) + 8; lin, txt = '', []
    for w in tit.split():
        if len(lin + ' ' + w) > 24: txt.append(lin); lin = w
        else: lin = (lin + ' ' + w).strip()
    txt.append(lin)
    for i, t in enumerate(txt[:5]): dr.text((12, y0 + 10 + i * 28), t, fill=(42, 26, 20), font=F1)
    dr.text((12, y0 + 10 + min(5, len(txt)) * 28 + 6), f'({proj})', fill=(110, 90, 80), font=F2)
    for c, (s, luz, m, img) in enumerate(cel):
        x0 = ROT + c * (TW + 16); folha.paste(Image.open(img).convert('RGB').resize((TW, TH)), (x0, y0))
        dr.text((x0 + 4, y0 + TH + 4), s, fill=(42, 26, 20), font=F1); dr.text((x0 + 4, y0 + TH + 26), f'{luz} · q{m}', fill=(110, 90, 80), font=F2)
folha.save(os.path.join(saida, 'cenarios.jpg'), quality=86); open(os.path.join(saida, 'cenarios.md'), 'w', encoding='utf-8').write('\n'.join(indice))
print(f'{sum(len(c) for _, _, c in linhas)} cenários de {len(linhas)} vídeo(s) → {saida}/cenarios.jpg e cenarios.md')
