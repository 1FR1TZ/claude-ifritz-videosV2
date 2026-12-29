#!/usr/bin/env python3
"""Vídeos finalizados do v2, cada um num arquivo só (kit/videos/<vídeo>/projeto.json.xz, um JSON comprimido), porque uma skill salva aceita no máximo 200 arquivos e 30 MB.

uso:
  python3 kit/video.py lista [vídeo]                  vídeos guardados, ou os arquivos de um deles
  python3 kit/video.py le <vídeo> web/story.js        mostra um arquivo guardado, sem abrir o projeto
  python3 kit/video.py abre <vídeo> <pasta>           escreve os arquivos do vídeo na pasta (é o que o abre_video.sh usa)
  python3 kit/video.py guarda <projeto> <vídeo> [--imagens]   guarda um projeto finalizado: só o que é dele e não está igual no kit.
                                                      Imagens ficam de fora (um script de work/ costuma refazê-las), menos as de web/cartas e web/quadro; --imagens leva junto

A voz (voice.wav) entra no projeto em ogg. Ao lado dele ficam, soltos, elenco.jpg e cenarios.jpg; o que é cada arquivo de cada vídeo está em kit/videos/LEIA-ME.md.
"""
import base64, filecmp, glob, json, lzma, os, subprocess, sys

KIT = os.path.dirname(os.path.abspath(__file__)); V = os.path.join(KIT, 'videos'); TEXTO = ('.js', '.mjs', '.json', '.md', '.txt', '.py', '.sh', '.html')
WORK = ('PLAN.md', 'FRASES.md', 'atraso.txt', 'voz.json', 'phrases.json', 'legenda_fixa.json', 'legenda_numeros.json', 'legenda_nomes.json', 'elenco.json', 'elenco_final.json', 'elenco_nomes.json', 'telas_tv.mjs', 'foto.mjs')
ANTES = ('dez-mil-socos', 'cinco-minutos', 'corrida-area51', 'copo-nen', 'tres-regras', 'jogo-de-cartas', 'kamehameha', 'chidori')   # feitos com o boneco de antes do corpo que gira (29/12/2026): reabrem com o motor deles, iguais ao publicado
abre_xz = lambda p: json.load(lzma.open(p, 'rt', encoding='utf-8'))
le = lambda v: abre_xz(os.path.join(V, v, 'projeto.json.xz'))


def bruto(c): return c['texto'].encode('utf-8') if 'texto' in c else base64.b64decode(c['base64'])


def guarda(caminhos, v):
    """caminhos = {nome dentro do vídeo: arquivo no disco}"""
    J = {}
    for nome, arq in sorted(caminhos.items()):
        b = open(arq, 'rb').read(); J[nome] = {'texto': b.decode('utf-8')} if nome.endswith(TEXTO) else {'base64': base64.b64encode(b).decode()}
    os.makedirs(os.path.join(V, v), exist_ok=True); open(os.path.join(V, v, 'projeto.json.xz'), 'wb').write(lzma.compress(json.dumps(J, ensure_ascii=False, indent=0).encode('utf-8'), preset=9 | lzma.PRESET_EXTREME))
    print(f'{v}: {len(J)} arquivos em kit/videos/{v}/projeto.json.xz'); print('\n'.join('  ' + k for k in J))


def do_projeto(P, imagens=False):
    """o que é do vídeo: diferente do kit, ou que o kit não tem"""
    C = {}
    for arq in glob.glob(os.path.join(P, 'web', '**', '*'), recursive=True):
        r = os.path.relpath(arq, P)
        if not os.path.isfile(arq) or r.split(os.sep)[1] in ('vendor', 'assets', 'fontes', '_antes') or r.endswith(('.jpg', '.png')) and not ('cartas' in r or 'quadro' in r or imagens and 'imagens' in r): continue
        k = os.path.join(KIT, r)
        if not os.path.exists(k) or not filecmp.cmp(arq, k, shallow=False): C[r] = arq
    for n in WORK: C['work/' + n] = os.path.join(P, 'work', n)
    for n in ('audio.py', 'roteiro.txt'): C[n] = os.path.join(P, n)
    for arq in glob.glob(os.path.join(P, 'tools', '*')):
        if os.path.isfile(arq) and not os.path.exists(os.path.join(KIT, 'tools', os.path.basename(arq))): C['tools/' + os.path.basename(arq)] = arq
    for arq in glob.glob(os.path.join(P, 'vozes', '*.ogg')):   # vozerio novo: sem ele o audio.py do vídeo não roda ao reabrir
        if not os.path.exists(os.path.join(KIT, 'vozes', os.path.basename(arq))): C['vozes/' + os.path.basename(arq)] = arq
    voz = os.path.join(P, 'voice.wav')
    if os.path.exists(voz): C['narracao.ogg'] = os.path.join(P, 'work', 'narracao.ogg'); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-i', voz, '-c:a', 'libvorbis', '-q:a', '4', C['narracao.ogg']], check=True)
    return {k: a for k, a in C.items() if os.path.exists(a)}


def main(a):
    if a[:1] == ['lista'] and len(a) == 1: print('\n'.join(sorted(v for v in os.listdir(V) if os.path.isdir(os.path.join(V, v)))))
    elif a[:1] == ['lista']: print('\n'.join(f"{len(bruto(c)):>8}  {n}" for n, c in le(a[1]).items()))
    elif a[:1] == ['le'] and len(a) == 3: sys.stdout.buffer.write(bruto(le(a[1])[a[2]]))
    elif a[:1] == ['abre'] and len(a) == 3:
        motor = abre_xz(os.path.join(V, 'motor-ate-28-12.json.xz')) if a[1] in ANTES else {}
        for n, c in {**motor, **le(a[1])}.items():
            p = os.path.join(a[2], n); os.makedirs(os.path.dirname(p) or '.', exist_ok=True); open(p, 'wb').write(bruto(c))
    elif a[:1] == ['guarda'] and len(a) >= 3: guarda(do_projeto(a[1], '--imagens' in a), a[2])
    else: sys.exit(__doc__)


if __name__ == '__main__': main(sys.argv[1:])
