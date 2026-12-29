#!/usr/bin/env python3
"""work/voz.json -> web/tempos.js: o quadro em que cada palavra começa e termina (30 fps, voz ATRASO segundos depois da imagem).
Refaz também o work/phrases.json (tempo de cada frase), que a revisão, a folha de frases e a retenção leem: tudo sai da mesma marcação.

uso: python3 tools/tempos.py      (depois do alinha_voz.py; rode de novo se a narração mudar)
No story.js: import { q } from './tempos.js';  q(4, 'explode') = quadro em que a palavra começa na 4ª frase; q(4, 'explode', true) = quadro em que termina.
Palavra repetida na mesma frase: vale a primeira.
"""
import json, os, wave

V = json.load(open('work/voz.json', encoding='utf-8')); ATRASO = float(open('work/atraso.txt').read()) if os.path.exists('work/atraso.txt') else 0.1; q = lambda t: round((t + ATRASO) * 30)   # work/atraso.txt: segundos de imagem antes de a voz entrar (sem o arquivo, 0,1)
F = [[[w, q(a), q(b)] for w, a, b in v['fala']] for v in V]
js = '// gerado por tools/tempos.py a partir de work/voz.json: [palavra, primeiro quadro, último quadro]\nexport const TEMPOS = ' + json.dumps(F, ensure_ascii=False) + ';\n'
js += "const lim = (s) => s.toLowerCase().replace(/[^a-zà-ú]/g, '');\n/** quadro em que a palavra começa (ou termina, com fim = true) na frase n (a primeira é a 1) */\nexport const q = (n, p, fim = false) => { const r = TEMPOS[n - 1].find(([w]) => lim(w) === lim(p)); if (!r) throw new Error(`palavra ${p} não está na frase ${n}`); return r[fim ? 2 : 1]; };\n"
open('web/tempos.js', 'w', encoding='utf-8').write(js)
fr = lambda t: round(t * 30); P = [{'i': i, 'text': v['texto'], 'start': v['fala'][0][1], 'end': v['fala'][-1][2], 'f0': fr(v['fala'][0][1]), 'f1': fr(v['fala'][-1][2])} for i, v in enumerate(V)]
dur = P[-1]['end']
if os.path.exists('voice.wav'):
    try:
        with wave.open('voice.wav') as w: dur = w.getnframes() / w.getframerate()
    except wave.Error: pass
json.dump({'duration': dur, 'frames': fr(dur), 'phrases': P}, open('work/phrases.json', 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print(len(F), 'frases;', 'última palavra termina no quadro', F[-1][-1][2], '-> N =', F[-1][-1][2] + 5)
