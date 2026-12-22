"""Planos do vídeo, lidos do web/story.js. Usado pelas outras ferramentas (rodar sempre de dentro da pasta do projeto).

N, L, climax = planos()     L = [{'a': primeiro quadro, 'b': último, 'id': nome, 'seco': corte seco na entrada}, ...]
climax = (primeiro, último) quadro do clímax, de `export const CLIMAX = [a, b]`, ou None
"""
import re

ABERTURA = 90   # quadros: 0 a 3 s, onde o corte seco e o movimento rápido são livres


def planos(story='web/story.js'):
    s = open(story, encoding='utf-8').read(); N = int(re.search(r'export const N\s*=\s*(\d+)', s).group(1))
    b = s[re.search(r'\bSHOTS\s*=\s*\[', s).end():]; b = b[: b.index('];')]
    L = [{'a': int(m.group(1)), 'id': (re.search(r"\bid:\s*'([^']+)'", m.group(0)) or ['', ''])[1], 'seco': bool(re.search(r'\bseco:\s*true', m.group(0)))} for m in re.finditer(r'\{[^{}]*?\ba:\s*(\d+)[^{}]*\}', b)]
    for i, p in enumerate(L): p['b'] = (L[i + 1]['a'] if i + 1 < len(L) else N) - 1
    m = re.search(r'export const CLIMAX\s*=\s*\[\s*(\d+)\s*,\s*(\d+)\s*\]', s)
    return N, L, ((int(m.group(1)), int(m.group(2))) if m else None)


def corte_livre(f, climax):
    """o quadro f está na abertura (0 a 3 s) ou no clímax?"""
    return f <= ABERTURA or bool(climax and climax[0] <= f <= climax[1])
