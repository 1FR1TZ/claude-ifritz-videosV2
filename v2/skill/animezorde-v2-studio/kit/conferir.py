#!/usr/bin/env python3
"""Confere a skill do v2 antes de gerar o pacote ou mandar para o repositório.

uso: python3 kit/conferir.py       (de qualquer lugar; olha a pasta da skill e, se estiver dentro do repositório, a pasta v2/ inteira)

  - todo arquivo e comando citado nos documentos existe;
  - nada do modelo antigo (v1) voltou para o código ou para os documentos;
  - tudo que o banco de peças promete existe no código, contando os vídeos guardados em kit/videos/<vídeo>/projeto.json.xz;
  - as cópias das instruções do projeto são iguais; nome e descrição da skill são válidos; os scripts têm sintaxe correta.
"""
import glob, json, lzma, os, re, subprocess, sys, tempfile

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); KIT = os.path.join(RAIZ, 'kit'); erros = []
le = lambda p: open(p, encoding='utf-8').read(); rel = lambda p: os.path.relpath(p, RAIZ)
V2 = os.path.dirname(os.path.dirname(RAIZ)); NO_REPO = os.path.exists(os.path.join(V2, 'PROMPT_MESTRE.md'))
docs = [os.path.join(RAIZ, 'SKILL.md')] + sorted(glob.glob(RAIZ + '/references/**/*.md', recursive=True)) + sorted(glob.glob(KIT + '/*.md')) + (sorted(glob.glob(V2 + '/*.md')) if NO_REPO else [])
codigo = [p for p in glob.glob(KIT + '/**/*', recursive=True) if re.search(r'\.(js|mjs|py|sh|html)$', p) and '/vendor/' not in p and p != os.path.abspath(__file__)]

# arquivos guardados dentro dos vídeos finalizados: {'transformacao/web/magia.js': texto}
guardados = {f'{os.path.basename(os.path.dirname(j))}/{n}': c.get('texto', '') for j in sorted(glob.glob(KIT + '/videos/*/projeto.json.xz')) for n, c in json.load(lzma.open(j, 'rt', encoding='utf-8')).items()}
nomes_guardados = {k.split('/', 1)[1] for k in guardados} | {os.path.basename(k) for k in guardados}

# 1. arquivos e comandos citados (o que só nasce num projeto, em work/, out/, stills/ e final/, fica de fora)
BASES = [RAIZ, KIT, KIT + '/web', KIT + '/tools', RAIZ + '/references', RAIZ + '/references/modelo-aprovado'] + ([V2, os.path.dirname(V2)] if NO_REPO else []); GERADO = re.compile(r'^(work|out|stills|final|frames|node_modules)/|[<>*{}…]|^~|^claude/|^v2/|^https?:|NNNN')
NASCEM = {'voice.wav', 'script.txt', 'roteiro.txt', 'animezorde-v2-studio.skill', 'cenarios.jpg', 'License.txt', 'celular.jpg', 'PADRAO_DE_VIDEO.md'}
for d in docs:
    t = le(d)
    for c in set(re.findall(r'`([\w./~<>*{}…-]+\.(?:py|mjs|js|sh|html|md|jpg|json|wav|txt|skill|ogg|ttf))`', t)) | set(re.findall(r'(?:python3|node|bash) ((?:tools/|kit/)?[\w./-]+\.(?:py|mjs|sh))', t)):
        if GERADO.search(c) or os.path.basename(c) in NASCEM: continue
        if c not in nomes_guardados and not any(os.path.exists(os.path.join(b, c)) for b in BASES): erros.append(f'{rel(d)} cita {c}, que não existe')

# 2. restos do modelo antigo
CODIGO_V1 = re.compile(r"\bperson\(|cast\.js|acao\.js|hands\.js|\bexFig\b|cardcheck|pose_check|elenco\.html|demo_golpe|bodyFront|bodySide|poeBlob")
VALOR_V1 = re.compile(r'62 a 75|190 a 215|195 a 220|70 a 80 s|−6 dB|-6 dB|Poppins Bold (?:em|na) legenda|boneco antigo|estilo antigo|estilo anterior')
for p in codigo + docs:
    corpo = le(p)
    if p in docs: corpo = corpo.split('\n## Histórico')[0]
    for i, l in enumerate(corpo.split('\n'), 1):
        if CODIGO_V1.search(l) and not (p.endswith('new_from.sh') and 'person' in l): erros.append(f'{rel(p)}:{i} tem código do modelo antigo: {l.strip()[:90]}')
        if VALOR_V1.search(l): erros.append(f'{rel(p)}:{i} tem valor ou nome do modelo antigo: {l.strip()[:90]}')
for k, corpo in guardados.items():
    if CODIGO_V1.search(corpo) and k.endswith(('.js', '.mjs', '.py')): erros.append(f'{k} (vídeo guardado) tem código do modelo antigo')
for p in docs:
    if 'animated-short-studio' in le(p) and os.path.basename(p) not in ('SKILL.md', 'README.md', 'PADRAO_DE_VIDEO.md'): erros.append(f'{rel(p)} cita a skill do modelo antigo')

# 3. o banco de peças existe no código
banco = le(RAIZ + '/references/banco-de-pecas.md').split('**Falta para')[0] + le(RAIZ + '/references/banco-de-pecas.md').split('## Cenário', 1)[1]; fonte = '\n'.join([le(p) for p in codigo] + [c for k, c in guardados.items() if k.endswith(('.js', '.mjs', '.py'))])
for n in sorted(set(re.findall(r'`([a-zA-Z]\w*)`', banco))):
    if not re.search(rf"(?:const|def|let|function) {n}\b|\b{n}\s*[:=(]|'{n}'|\b{n}\b(?=[^\n]*\}} = )|, {n} = |\"{n}\"|  {n}\(\)", fonte): erros.append(f'banco-de-pecas.md promete `{n}`, que não achei no código')

# 4. instruções iguais, nome, descrição e sintaxe
if NO_REPO:
    a, b = le(RAIZ + '/references/instrucoes-do-projeto.md').split('# PROMPT MESTRE', 1)[1].strip(), le(V2 + '/PROMPT_MESTRE.md').split('# PROMPT MESTRE', 1)[1].strip()
    if a != b: erros.append('PROMPT_MESTRE.md e references/instrucoes-do-projeto.md estão diferentes')
fm = le(RAIZ + '/SKILL.md').split('---')[1]; nome = re.search(r'name: "?([^"\n]+)', fm).group(1); desc = re.search(r'description: (.*)', fm).group(1)
if nome != os.path.basename(RAIZ) or not re.fullmatch(r'[a-z0-9-]{1,64}', nome): erros.append(f'nome da skill ({nome}) diferente da pasta ou inválido')
if len(desc) > 1024 or re.search('[<>]', desc): erros.append('descrição da skill longa demais ou com < >')
for p in codigo:
    if p.endswith('.html'): continue
    r = subprocess.run(['bash', '-n', p] if p.endswith('.sh') else [sys.executable, '-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())', p] if p.endswith('.py') else ['node', '--check', p], capture_output=True, text=True)
    if r.returncode: erros.append(f'{rel(p)}: erro de sintaxe: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:120])
with tempfile.TemporaryDirectory() as tmp:   # sintaxe do que está guardado nos vídeos
    for k, corpo in guardados.items():
        if not k.endswith(('.js', '.mjs', '.py')): continue
        p = os.path.join(tmp, 'x.py' if k.endswith('.py') else 'x.mjs'); open(p, 'w', encoding='utf-8').write(corpo)
        r = subprocess.run([sys.executable, '-c', 'import ast,sys; ast.parse(open(sys.argv[1], encoding="utf-8").read())', p] if k.endswith('.py') else ['node', '--check', p], capture_output=True, text=True)
        if r.returncode: erros.append(f'{k} (vídeo guardado): erro de sintaxe: ' + (r.stderr.strip().splitlines() or ['?'])[-1][:120])
# 5. tamanho: uma skill salva aceita até 200 arquivos e 30 MB, contados sem compressão
todos = [p for p in glob.glob(RAIZ + '/**/*', recursive=True) if os.path.isfile(p)]; mb = sum(os.path.getsize(p) for p in todos) / 1e6
if len(todos) > 200: erros.append(f'{len(todos)} arquivos: o limite é 200')
if mb > 29.5: erros.append(f'{mb:.1f} MB sem compressão: o limite é 30')

print('\n'.join(erros) or 'tudo certo', f'\n{len(docs)} documentos e {len(codigo)} arquivos de código, mais {len(guardados)} guardados nos vídeos, conferidos; pacote com {len(todos)} arquivos e {mb:.1f} MB, {len(erros)} problema(s)'); sys.exit(1 if erros else 0)
