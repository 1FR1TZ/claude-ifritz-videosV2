"""Planos do vídeo, lidos do web/story.js. Usado pelas outras ferramentas (rodar sempre de dentro da pasta do projeto).

N, L, climax = planos()     L = [{'a': primeiro quadro, 'b': último, 'id': nome, 'seco': corte seco na entrada}, ...]
climax = (primeiro, último) quadro do clímax, de `export const CLIMAX = [a, b]`, ou None
"""
import json, os, re, subprocess

ABERTURA = 90   # quadros: 0 a 3 s, onde o corte seco e o movimento rápido são livres


def _nomes(e, pasta):
    """SHOTS = [[0, 'abertura'], [LA, 'lago'], …] com os quadros de troca exportados pelas cenas (export const LA = q(4, 'Ainda') - 5): acha cada nome nos arquivos do web/ e faz a conta"""
    web = pasta or '.'; tp = json.loads(re.search(r'TEMPOS = (\[.*?\]);', open(f'{web}/tempos.js', encoding='utf-8').read(), re.S).group(1)); lim = lambda w: re.sub(r'[^a-zà-ú]', '', w.lower())
    q = lambda n, p, fim=False: next((c if fim else b) for w, b, c in tp[n - 1] if lim(w) == lim(p)); TX = {f: open(f'{web}/{f}', encoding='utf-8').read() for f in sorted(os.listdir(web)) if f.endswith('.js')}; EX = r"((?:q\(\d+, '[^']+'(?:, true)?\)|[\w.+\-* ])+)"
    def vale(n, f=None, d=0):
        for g, t in ([(f, TX[f])] if f else []) + [(g, t) for g, t in TX.items() if g != f and re.search(rf'export const [^;]*\b{n} = ', t)]:   # no próprio arquivo; se for importado, em quem exporta
            m = re.search(rf'\b{n} = {EX}', t)
            if m and d < 9: return eval(re.sub(r"\b(?!q\b|True\b)[A-Z_]\w*\b(?![^(]*')", lambda k: str(vale(k.group(0), g, d + 1)), m.group(1).replace('true', 'True')), {'q': q})
        raise SystemExit(f'não achei o quadro de troca {n} nos arquivos do web/')
    P = re.findall(r"\[\s*(\w+)\s*,\s*'([^']+)'\s*\]", e); return [{'a': int(a) if a.isdigit() else vale(a), 'id': i, 'seco': False} for a, i in P]


def _pela_fala(s, pasta):
    """SHOTS escrito com q(frase, 'palavra') ou montado com .map(): o node resolve, com o web/tempos.js do vídeo"""
    e = s[re.search(r'\bSHOTS\s*=\s*', s).end():]; e = e[: re.search(r';\s*(?:\n|$)', e).start()]
    if 'q(' not in e and '.map(' not in e: return None
    cod = f"import {{ q }} from './tempos.js'; const SHOTS = {e}; console.log(JSON.stringify(SHOTS.map(({{ a, id, seco }}) => ({{ a, id: id ?? '', seco: !!seco }}))));"
    r = subprocess.run(['node', '--input-type=module', '-e', cod], capture_output=True, text=True, cwd=pasta or '.')
    if r.returncode and (L := _nomes(e, pasta)): return L
    if r.returncode: raise SystemExit('não consegui ler a lista de planos do story.js: ' + (r.stderr.strip().splitlines() or ['?'])[-1])
    return json.loads(r.stdout)


def planos(story='web/story.js'):
    s = open(story, encoding='utf-8').read(); N = int(re.search(r'export const N\s*=\s*(\d+)', s).group(1)); L = _pela_fala(s, os.path.dirname(story))
    if L is None:
        b = s[re.search(r'\bSHOTS\s*=\s*\[', s).end():]; b = b[: b.index('];')]
        L = [{'a': int(m.group(1)), 'id': (re.search(r"\bid:\s*'([^']+)'", m.group(0)) or ['', ''])[1], 'seco': bool(re.search(r'\bseco:\s*true', m.group(0)))} for m in re.finditer(r'\{[^{}]*?\ba:\s*(\d+)[^{}]*\}', b)]
    if not L: raise SystemExit('nenhum plano lido do story.js: confira o SHOTS (zero medido é erro)')
    for i, p in enumerate(L): p['b'] = (L[i + 1]['a'] if i + 1 < len(L) else N) - 1
    m = re.search(r'export const CLIMAX\s*=\s*\[\s*(\d+)\s*,\s*(\d+)\s*\]', s)
    return N, L, ((int(m.group(1)), int(m.group(2))) if m else None)


def corte_limpo(story='web/story.js'):
    """a história usa troca limpa em todos os planos (export const CORTE_LIMPO = true)?"""
    return bool(re.search(r'export const CORTE_LIMPO\s*=\s*true', open(story, encoding='utf-8').read()))


def camera_viaja(story='web/story.js'):
    """a câmera atravessa os cenários (export const CAMERA_VIAJA = true)? Aí vale a régua de movimento, e não a conta de planos e de poses paradas"""
    return bool(re.search(r'\bCAMERA_VIAJA\s*=\s*true', open(story, encoding='utf-8').read()))


def corte_livre(f, climax):
    """vale corte seco no quadro f? Sempre, se a história usa troca limpa; senão, só na abertura (0 a 3 s) e no clímax"""
    return corte_limpo() or f <= ABERTURA or bool(climax and climax[0] <= f <= climax[1])
