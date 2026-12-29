#!/usr/bin/env python3
"""Lista de quadros de cada plano, para o render.mjs.

uso: node render.mjs stills/ver "$(python3 tools/quadros.py 0.1,0.5,0.9 [plano inicial] [plano final])"
"""
import sys
from _planos import planos

if len(sys.argv) < 2: sys.exit(__doc__)
N, L, _ = planos(); fr = [float(x) for x in sys.argv[1].split(',')]; ids = [p['id'] for p in L]
i = ids.index(sys.argv[2]) if len(sys.argv) > 2 else 0; j = ids.index(sys.argv[3]) if len(sys.argv) > 3 else len(L) - 1
print(','.join(str(round(p['a'] + f * (p['b'] - p['a']))) for p in L[i:j + 1] for f in fr))
