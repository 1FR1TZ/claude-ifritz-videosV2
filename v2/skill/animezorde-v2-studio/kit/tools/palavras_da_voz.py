#!/usr/bin/env python3
"""Troca os fonemas de work/voz.json pelas palavras do texto, para q(frase, 'palavra') funcionar com a voz-guia. Rodar depois do voz_guia.py e antes do tempos.py."""
import json, re
V = json.load(open('work/voz.json')); ruim = 0
for v in V:
    w = re.findall(r"[A-Za-zÀ-ú]+", v['texto'])
    if len(w) == len(v['fala']): v['fala'] = [[a, *b[1:]] for a, b in zip(w, v['fala'])]
    else: ruim += 1; print('conferir:', v['texto'], len(w), 'palavras,', len(v['fala']), 'tempos')
json.dump(V, open('work/voz.json', 'w'), ensure_ascii=False, indent=1); print(len(V), 'frases;', ruim, 'a conferir')
