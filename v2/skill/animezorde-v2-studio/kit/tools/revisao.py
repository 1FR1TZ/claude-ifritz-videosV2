#!/usr/bin/env python3
"""Revisão pré-publicação (Trava 4): confere o vídeo pronto contra o padrão do ANIMEZORDE V2 antes de subir.

uso (na pasta do projeto):  python3 tools/revisao.py "out/<Título>.mp4" [--entrega final] [--layout] [--sem-look]

Parte automática (gera out/revisao.md, o laudo):
  duração do vídeo e corte na última palavra · volume (LUFS e pico) · quadros congelados ou pretos ·
  música e efeitos em relação à voz · legenda (números por extenso, palavras por bloco, atraso, fonte) · planos, cortes
  secos fora da abertura e do clímax, e push 0 no story.js · tamanho do roteiro e duração de cada bloco (micro-viradas a
  cada 8 a 12 s) · capas, texto do post e nomes de arquivo da entrega · imagem (lookmatch) · layout e trava de ritmo
  (--layout roda o qa_layout, o cruza, o sentido e o ritmo, leva ~1 a 3 min).
Parte visual (folhas em stills/revisao/ para olhar família por família):
  frase × imagem (um quadro no meio de cada frase), teste de celular (quadros no tamanho de uma tela de celular) e folhas densas (o vídeo inteiro, um quadro a cada 8).
O laudo termina com as 9 perguntas das famílias A a I para a revisão visual. Veredito: "pronto para subir" só sem
nenhum vermelho; amarelo é ponto de atenção, que o usuário decide.
"""
import glob, json, os, re, subprocess, sys, wave
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from _planos import camera_viaja, corte_limpo, corte_livre, planos

VERDE, AMARELO, VERMELHO = 'verde', 'amarelo', 'vermelho'
ICON = {VERDE: '🟢', AMARELO: '🟡', VERMELHO: '🔴'}
DELAY = float(open('work/atraso.txt').read()) if os.path.exists('work/atraso.txt') else 0.1
NUMEROS = {'DEZ', 'ONZE', 'DOZE', 'TREZE', 'CATORZE', 'QUATORZE', 'QUINZE', 'DEZESSEIS', 'DEZESSETE', 'DEZOITO',
           'DEZENOVE', 'VINTE', 'TRINTA', 'QUARENTA', 'CINQUENTA', 'SESSENTA', 'SETENTA', 'OITENTA', 'NOVENTA',
           'CEM', 'CENTO', 'DUZENTOS', 'TREZENTOS', 'QUATROCENTOS', 'QUINHENTOS', 'SEISCENTOS', 'SETECENTOS',
           'OITOCENTOS', 'NOVECENTOS', 'MIL'}

if not os.environ.get('CHROME'):
    cand = sorted(glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome'))
    if cand: os.environ['CHROME'] = cand[-1]
args = sys.argv[1:]
if not args or args[0].startswith('--'):
    print(__doc__); sys.exit(1)
MP4 = args[0]
ENTREGA = args[args.index('--entrega') + 1] if '--entrega' in args else ('final' if os.path.isdir('final') else 'entrega')
TITULO = re.sub(r' - definitiv[oa]$', '', os.path.splitext(os.path.basename(MP4))[0])   # capas e texto não levam o ' - definitivo' do vídeo
itens = []   # (família, item, estado, detalhe)


def add(fam, item, estado, detalhe):
    itens.append((fam, item, estado, detalhe))


def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)


def dur(p):
    try: return float(run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p]).stdout)
    except Exception: return None


def load(p, sr=48000):
    raw = subprocess.run(['ffmpeg', '-v', 'error', '-i', p, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True).stdout
    return np.frombuffer(raw, np.int16).astype(np.float64) / 32768


def grms(x, rel=-30):
    b = 2400; n = len(x) // b
    if n == 0: return 1e-9
    r = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12); top = np.percentile(r, 95); g = r[r > top * 10 ** (rel / 20)]
    return np.sqrt((g ** 2).mean())


db = lambda a: 20 * np.log10(a + 1e-12)
br = lambda x, d=1: f'{x:.{d}f}'.replace('.', ',')
T = dur(MP4)
if T is None:
    print('não achei o vídeo', MP4); sys.exit(1)
P = json.load(open('work/phrases.json', encoding='utf-8'))['phrases'] if os.path.exists('work/phrases.json') else []
story = open('web/story.js', encoding='utf-8').read() if os.path.exists('web/story.js') else ''
VIAJA = bool(story) and camera_viaja()   # a câmera atravessa os cenários: vale a régua de movimento, e não a conta de planos

# ---- duração e segurada (E, H) ----
if P:
    narr = P[-1]['end']; hold = T - (narr + DELAY)
    add('E', 'Corte na última palavra (laço)', VERDE if 0 <= hold <= 0.5 else (AMARELO if hold <= 1.5 else VERMELHO),
        f'{br(hold, 2)} s de sobra (modelo aprovado: 0,15 s; até 0,5 s)')
add('H', 'Duração do vídeo', VERMELHO if T <= 60 else (VERDE if 70 <= T <= 90.5 else AMARELO), f'{br(T)} s (instruções do projeto: 70 a 90 s, com pelo menos 1 minuto para o programa de recompensas)')
for cand in ('roteiro.txt', 'script.txt'):
    if os.path.exists(cand):
        w = len(re.findall(r"[\wÀ-ú'-]+", open(cand, encoding='utf-8').read()))
        add('H', 'Tamanho do roteiro', VERDE if 170 <= w <= 240 else AMARELO, f'{w} palavras em {cand} (faixa de 170 a 240)')
        # micro-viradas: cada parágrafo é um bloco; o tempo de cada um vem da voz, pela contagem de palavras
        if P:
            fim, tot = [], 0; pal = lambda s: len(re.findall(r"[\wÀ-ú'-]+", s))
            for p in P: tot += pal(p['text']); fim.append((tot, p['end']))
            ac, t0, longos = 0, 0.0, []
            for k, par in enumerate([x for x in re.split(r'\n\s*\n', open(cand, encoding='utf-8').read()) if x.strip()]):
                ac += pal(par); t1 = next((e for q, e in fim if q >= ac), fim[-1][1])
                if t1 - t0 > 12.5: longos.append(f'bloco {k + 1} ({br(t0)} a {br(t1)} s)')
                t0 = t1
            add('H', 'Micro-virada a cada 8 a 12 s', VERDE if not longos else AMARELO, 'nenhum bloco passa de 12 s' if not longos else 'conferir se há virada no meio: ' + ', '.join(longos))
        break

# ---- volume, congelado, preto (I, G) ----
log = run(['ffmpeg', '-hide_banner', '-i', MP4, '-af', 'ebur128=peak=true', '-f', 'null', '-']).stderr
I = re.findall(r'I:\s+(-?[\d.]+) LUFS', log); pk = re.findall(r'Peak:\s+(-?[\d.]+) dBFS', log)
if I:
    i = float(I[-1]); add('I', 'Volume final', VERDE if -15 <= i <= -13 else AMARELO, f'{br(i)} LUFS (alvo −14)')
if pk:
    p = float(pk[-1]); add('I', 'Pico', VERDE if p <= -0.8 else VERMELHO, f'{br(p)} dBFS (limite −1)')
log = run(['ffmpeg', '-hide_banner', '-i', MP4, '-vf', 'freezedetect=n=0.001:d=0.4,blackdetect=d=0.1:pix_th=0.10', '-an', '-f', 'null', '-']).stderr
fz = [float(x) for x in re.findall(r'freeze_start: ([\d.]+)', log)]
bk = [float(x) for x in re.findall(r'black_start:([\d.]+)', log) if float(x) < T - 0.8]
add('G', 'Quadros congelados', VERDE if not fz else VERMELHO, 'nenhum' if not fz else 'em ' + ', '.join(f'{br(x)} s' for x in fz))
add('G', 'Quadros pretos (fora do fade final)', VERDE if not bk else VERMELHO, 'nenhum' if not bk else 'em ' + ', '.join(f'{br(x)} s' for x in bk))

# ---- música e efeitos (I): níveis gravados pelo mix.py, mix atualizado e densidade de ataques da trilha
# (acima de ~4 por segundo, a trilha briga com a narração) ----
def ataques(x, sr=48000):
    b = 480; n = len(x) // b
    if n < 3: return 0.0
    e = np.sqrt((x[: n * b].reshape(n, b) ** 2).mean(1) + 1e-12); d = np.diff(np.log(e))
    thr = d.mean() + 2 * d.std(); pk = np.where((d[1:-1] > thr) & (d[1:-1] >= d[:-2]) & (d[1:-1] >= d[2:]))[0]
    return len(pk) / (len(x) / sr)
if os.path.exists('work/mix.wav'):
    fontes = [f for f in ['work/music.wav', 'work/sfx.wav'] + glob.glob('voice*.wav') if os.path.exists(f)]
    velho = [f for f in fontes if os.path.getmtime(f) > os.path.getmtime('work/mix.wav') + 1]
    add('I', 'Mixagem atualizada', VERDE if not velho else VERMELHO,
        'feita depois da trilha, dos efeitos e da voz' if not velho else 'mudaram depois do mix: ' + ', '.join(velho) + ' (rodar o mix.py de novo)')
else:
    add('I', 'Mixagem', AMARELO, 'work/mix.wav não encontrado')
if os.path.exists('work/mix.json'):
    m = json.load(open('work/mix.json')); ef, tr = m['efeitos_db'], m['trilha_db']
    add('I', 'Trilha em relação à voz', VERDE if -23 <= tr <= -18 else AMARELO, f'{br(tr)} dB (modelo aprovado: −20,6)')
    add('I', 'Efeitos em relação à voz', VERDE if -15 <= ef <= -9 else AMARELO, f'{br(ef)} dB (modelo aprovado: −11,7)')
if os.path.exists('work/music.wav'):
    a = ataques(load('work/music.wav'))
    add('I', 'Ataques da trilha por segundo', VERDE if a <= 4 else AMARELO, f'{br(a)} (máximo ~4 sob a narração)')

# ---- legenda (A, E) ----
if os.path.exists('work/subs.ass'):
    ev = []
    for l in open('work/subs.ass', encoding='utf-8'):
        if l.startswith('Dialogue:'):
            parts = l.rstrip('\n').split(',', 9); t0 = parts[1]
            h, mi, se = t0.split(':'); start = int(h) * 3600 + int(mi) * 60 + float(se)
            ev.append((start, re.sub(r'\{[^}]*\}', '', parts[9]).strip()))
    blocos = sorted(set(t for _, t in ev))
    palavras_num = sorted({w for t in blocos for w in re.findall(r'[A-ZÀ-Ú]+', t.upper()) if w in NUMEROS and w != 'MIL'})
    add('A', 'Números na legenda', VERDE if not palavras_num else VERMELHO,
        'em algarismos' if not palavras_num else 'por extenso: ' + ', '.join(palavras_num) + ' (regenere com o captions.py atual)')
    longos = [t for t in blocos if len(t.split()) > 3 or (len(t.split()) == 3 and len(t) > 15)]
    add('A', 'Palavras por bloco de legenda', VERDE if not longos else AMARELO,
        '1 ou 2, e 3 só curtas' if not longos else f'{len(longos)} bloco(s) longo(s), ex.: "{longos[0]}"')
    fonte = re.search(r'^Style: Cap,([^,]+),', open('work/subs.ass', encoding='utf-8').read(), re.M)
    add('A', 'Fonte da legenda', VERDE if fonte and fonte.group(1) == 'Libre Franklin Black' else VERMELHO, fonte.group(1) if fonte else 'estilo não encontrado')
    if P and ev:
        d = ev[0][0] - P[0]['start']
        add('E', 'Atraso da legenda em relação à fala', VERDE if abs(d - DELAY) <= 0.08 else AMARELO,
            f'{d:+.2f} s (padrão +0,07 s: entra um quadro antes da palavra)'.replace('.', ','))
    # bloco de legenda que entra onde não há voz: a palavra foi marcada na hora errada (em geral, uma pausa que o texto não mostra)
    if os.path.exists('work/legenda.json') and os.path.exists('voice.wav'):
        vz = load('voice.wav'); q = 240; en = 20 * np.log10(np.sqrt((vz[: len(vz) // q * q].reshape(-1, q) ** 2).mean(1)) + 1e-6); lim = max(-46, np.percentile(en, 90) - 30); mudos = []
        for t, a, b in json.load(open('work/legenda.json', encoding='utf-8')):
            c = en[int((a - DELAY) / .005):][:200] > lim; espera = int(np.argmax(c)) * .005 if c.any() else 1.0   # quanto a voz demora para entrar depois da legenda
            if espera > .15: mudos.append(f'"{t}" em {br(a)} s ({br(espera, 2)} s antes da voz)')
        add('E', 'Legenda na hora da voz', VERDE if not mudos else VERMELHO, 'todo bloco entra com a fala' if not mudos else 'adiantada: ' + ', '.join(mudos[:5]) + ' (alinha_voz.py, compasso.py)')

# ---- planos, cortes, títulos, motor (F, A, G) ----
if story:
    n, L_, climax = planos(); lens = np.array([p['b'] - p['a'] + 1 for p in L_]) / 30; secos = [p for p in L_[1:] if p['seco']]; fora = [p for p in secos if not corte_livre(p['a'], climax)]
    if VIAJA: add('F', 'Lugares', VERDE, f'{len(L_)} lugares, e a câmera viaja por dentro de cada um')
    else: add('F', 'Planos', VERDE if 1.3 <= lens.mean() <= 2.6 else AMARELO, f'{len(L_)} planos, média de {br(lens.mean(), 2)} s (vídeo aprovado: 39 planos, 1,75 s)')
    add('F', 'Cortes secos', VERDE if not fora else VERMELHO, (f'{len(L_) - 1} trocas de lugar, todas com corte limpo' if corte_limpo() else f'{len(secos)}, só na abertura e no clímax' if secos else 'nenhum: todas as trocas com fusão') if not fora else 'fora da abertura e do clímax: ' + ', '.join(f"{p['id']} ({br(p['a'] / 30)} s)" for p in fora))
    p0 = len(re.findall(r'push:\s*0(?![.\d])', story))
    add('G', '`push: 0` no story.js', VERDE if not p0 else AMARELO, 'nenhum' if not p0 else f'{p0} ocorrência(s): conferir se há movimento na cena')
    # fotossensibilidade: clarões (FLASHES) e quadros de impacto (IMPACTOS) somados, no máximo 3 em qualquer 1 s
    ev = []
    for nome in ('FLASHES', 'IMPACTOS'):
        m = re.search(nome + r'\s*=\s*\[([^\]]*)\]', story)
        if m: ev += [int(v) for v in re.findall(r'\d+', m.group(1))]
    ev += [int(v) for v in re.findall(r'g\.(?:flash|impact)\s*=\s*\(?\s*f\s*>=\s*(\d+)', story)]  # clarões escritos direto no plano
    ev.sort(); pior = max((sum(1 for e in ev if a <= e < a + 30) for a in ev), default=0)
    add('F', 'Clarões e quadros de impacto por segundo', VERDE if pior <= 3 else VERMELHO,
        f'{len(ev)} no vídeo, no máximo {pior} em 1 s (limite 3: fotossensibilidade)')
# ---- régua de movimento (F): quanto a câmera anda, se aproxima e mostra profundidade ----
if os.path.exists('tools/movimento.py'):
    import movimento as mv
    r = mv.mede(MP4); fora = [k for k, (m, s) in mv.META.items() if not mv.passa(r[k], m, s)]
    add('F', 'Régua de movimento', VERDE if not fora else AMARELO if len(fora) == 1 or not VIAJA else VERMELHO,
        f"câmera {br(r['câmera'])}, aproximação {br(r['aprox.'])}, profundidade {br(r['prof.'])}, parado {br(r['parado'])}%, uma viagem a cada {br(r['viagem a cada'])} s" + ('' if not fora else ' · fora da meta: ' + ', '.join(fora)))
# ---- entrega: capas, texto do post, nomes (publicação) ----
if os.path.isdir(ENTREGA):
    for nome in (f'Capa principal - {TITULO}.png', f'Capa alternativa - {TITULO}.png'):
        p = os.path.join(ENTREGA, nome)
        if os.path.exists(p):
            w, h = Image.open(p).size
            add('Pub', nome, VERDE if (w, h) == (1080, 1920) else VERMELHO, f'{w}×{h}')
        else:
            add('Pub', nome, AMARELO, 'não encontrada (gerada no "finalizar")')
    txt = os.path.join(ENTREGA, f'Hashtags e Títulos - {TITULO}.txt')
    if os.path.exists(txt):
        t = open(txt, encoding='utf-8').read(); linha = next((l for l in t.splitlines() if l.startswith('Capa:')), '')
        partes = dict(x.split(':', 1) for x in linha.split(' · ') if ':' in x)
        capa = partes.get('Capa', '').strip(); tags = re.findall(r'#\w+', partes.get('Hashtags', ''))
        add('Pub', 'Capa (texto)', VERDE if 0 < len(capa.split()) <= 5 else VERMELHO, f'"{capa}" ({len(capa.split())} palavras, máximo 5)')
        add('Pub', 'Hashtags', VERDE if 3 <= len(tags) <= 6 else VERMELHO, f'{len(tags)}: ' + ' '.join(tags))
        leg = partes.get('Legenda', '').strip()
        add('Pub', 'Legenda do post', VERDE if leg and '?' in leg else AMARELO, (leg[:90] + '…') if len(leg) > 90 else (leg or 'vazia'))
    else:
        add('Pub', 'Texto do post', AMARELO, 'não encontrado (gerado no "finalizar")')
    for f in os.listdir(ENTREGA):
        if os.path.isfile(os.path.join(ENTREGA, f)) and re.search(r"[&#'\"]", f):
            add('Pub', 'Nome de arquivo', VERMELHO, f'caractere proibido em "{f}"')

# ---- imagem (lookmatch) e layout ----
META = {'lum': ('brilho', 0.36, 0.54), 'lum_std': ('contraste', 0.17, 0.29), 'p2': ('ponto de preto', 0.03, 0.14),
        'p98': ('ponto de branco', 0.82, 1.0), 'sat': ('saturação', 0.38, 0.65), 'detail': ('detalhe', 0.041, 0.073),
        'moving': ('quadros em movimento', 0.60, 1.0), 'cuts_min': ('cortes por minuto', 5, 75 if os.path.exists('web/story.js') and corte_limpo() else 21)}
if '--sem-look' not in args and os.path.exists('tools/lookmatch.py'):
    run([sys.executable, 'tools/lookmatch.py', MP4, '--every', '30', '--json', 'out/lookmatch.json'])
    try:
        J = json.load(open('out/lookmatch.json')); ag = J.get('agg', {})
        if VIAJA: ag.pop('cuts_min', None)   # chicote de câmera parece corte para o medidor
        fora = [(k, v) for k, v in ag.items() if k in META and not (META[k][1] <= v <= META[k][2])]
        fmt = lambda v: f'{v:.2f}'.replace('.', ',') if v < 5 else f'{v:.0f}'
        det = '; '.join(f"{META[k][0]} {fmt(v)} (meta {fmt(META[k][1])}–{fmt(META[k][2])})" for k, v in fora)
        add('Look', 'Brilho, cor e detalhe (lookmatch)', VERDE if not fora else AMARELO, det or 'tudo dentro das metas')
        if 'cuts_min' in ag: add('F', 'Cortes por minuto (medidos)', VERDE if ag['cuts_min'] <= (75 if corte_limpo() else 15) else AMARELO, f"{br(ag['cuts_min'])} (máximo {75 if corte_limpo() else 15})")
        if 'moving' in ag: add('F', 'Quadros com câmera em movimento', VERDE if ag['moving'] >= 0.6 else AMARELO, f"{ag['moving'] * 100:.0f}% (meta: 60% ou mais)")
    except Exception as e:
        add('Look', 'Brilho, cor e detalhe (lookmatch)', AMARELO, f'não foi possível medir ({e})')
if '--layout' in args and os.path.exists('tools/qa_layout.mjs'):
    r = run(['node', 'tools/qa_layout.mjs', '6']); out = r.stdout + r.stderr
    m = re.search(r'(\d+) problemas a revisar', out)
    n = int(m.group(1)) if m else (0 if 'nenhum' in out.lower() or r.returncode == 0 else -1)
    if n < 0: add('A', 'Layout (qa_layout)', AMARELO, 'não rodou: ' + (out.strip().splitlines() or ['?'])[-1][:120])
    else: add('A', 'Layout (qa_layout)', VERDE if n == 0 else AMARELO, 'sem apontamentos' if n == 0 else f'{n} apontamento(s): ver a saída do qa_layout e justificar ou corrigir')
    open('out/qa_layout.txt', 'w', encoding='utf-8').write(out)
    if os.path.exists('tools/rosto_legenda.mjs') and os.path.exists('work/legenda.json'):
        o = run(['node', 'tools/rosto_legenda.mjs']).stdout; ls = [l.strip() for l in o.splitlines() if l.startswith('  ')]
        coberto = 'nenhum rosto coberto' not in o; add('A', 'Legenda sobre rosto', VERMELHO if 'ERRO' in o else AMARELO if 'rosto' not in o else VERMELHO if coberto else VERDE, 'nenhum rosto foi medido' if 'ERRO' in o else 'não rodou' if 'rosto' not in o else '; '.join(ls[:3]) if coberto else o.strip().splitlines()[-1])
    if os.path.exists('tools/cruza.mjs'):   # peça que entra em peça ou em cima de cabeça: reprovado duas vezes em 26/12/2026
        if not os.path.exists('web/cruza.js'): add('B', 'Nada entra em nada', VERMELHO, 'sem web/cruza.js: descreva as peças deste vídeo (corpo das pessoas, bicho, móvel, placa, papel, objeto na mão) e rode o tools/cruza.mjs')
        else:
            r = run(['node', 'tools/cruza.mjs']); ls = [l.strip() for l in r.stdout.splitlines() if l.strip()]; er = [l for l in ls if l.startswith('ERRO') or l.startswith('pilha parada')]
            add('B', 'Nada entra em nada (peças e cabeças)', VERDE if r.returncode == 0 and ls else VERMELHO, '; '.join(er[:3])[:260] or (ls[0] if ls else 'não rodou'))
    if os.path.exists('tools/sentido.mjs'):
        o = run(['node', 'tools/sentido.mjs']).stdout; ls = [l.strip() for l in o.splitlines() if l.strip()]
        add('B', 'Gente anda para onde olha', VERDE if 'ninguém anda ao contrário' in o else AMARELO, (ls[0] if 'ninguém' in o else '; '.join(ls[1:4])[:220]) if ls else 'não rodou')
    o = run(['node', 'tools/cotovelos.mjs']).stdout; m = re.search(r'(\d+) braços conferidos; (\d+) saltos', o)
    add('C', 'Cotovelos', AMARELO if not m else VERMELHO if m.group(1) == '0' else VERDE if m.group(2) == '0' else AMARELO, 'não rodou' if not m else f'{m.group(2)} saltos em {m.group(1)} braços medidos (só movimento rápido ou troca de vista pode aparecer)')
    r = run(['node', 'tools/ritmo.mjs']); ver = [l[4:] for l in r.stdout.splitlines() if l.startswith('VER ')]
    add('F', 'Trava de ritmo (poses e partes em movimento)', VERDE if r.returncode == 0 and not ver else AMARELO, ('até 2 partes do corpo por vez; o ritmo quem mede é a régua de movimento' if VIAJA else 'poses de 0,6 a 1,2 s e até 2 partes por vez') if not ver else '; '.join(ver)[:220])
    open('out/ritmo.txt', 'w', encoding='utf-8').write(r.stdout + r.stderr)

# ---- folhas visuais ----
os.makedirs('stills/revisao', exist_ok=True)
if P and os.path.exists('tools/frase_sheet.py'):
    run([sys.executable, 'tools/frase_sheet.py', 'mp4', MP4, 'stills/revisao/frase_sheet.jpg'])


def font(sz):
    for f in ('fonts/LibreFranklin-Black.ttf', 'fonts/Poppins-Bold.ttf', '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'):
        if os.path.exists(f): return ImageFont.truetype(f, sz)
    return ImageFont.load_default()


# teste de celular: 8 momentos no tamanho real de uma tela de celular (~390 px de largura)
tw, th = 390, 693
ts = [T * k / 9 for k in range(1, 9)]
sheet = Image.new('RGB', (4 * tw, 2 * (th + 30)), 'white'); dr = ImageDraw.Draw(sheet)
for k, t in enumerate(ts):
    pth = f'stills/revisao/cel_{k}.jpg'
    run(['ffmpeg', '-y', '-v', 'error', '-ss', f'{t:.2f}', '-i', MP4, '-frames:v', '1', '-vf', f'scale={tw}:{th}', pth])
    if os.path.exists(pth):
        x, y = (k % 4) * tw, (k // 4) * (th + 30); sheet.paste(Image.open(pth), (x, y + 30)); dr.text((x + 8, y + 6), f'{br(t)} s', fill='black', font=font(18))
sheet.save('stills/revisao/celular.jpg', quality=88)

# folhas densas: o vídeo inteiro, um quadro a cada 8, com o número. É onde se olha o fundo (emenda no céu, parede que falta, gente cortada no giro da câmera)
dw, dh, passo = 216, 384, 8
cru = subprocess.run(['ffmpeg', '-v', 'error', '-i', MP4, '-vf', f"select='not(mod(n,{passo}))',scale={dw}:{dh}", '-vsync', '0', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-'], capture_output=True).stdout
Q = np.frombuffer(cru, np.uint8).reshape(-1, dh, dw, 3)
for velho in glob.glob('stills/revisao/denso_*.jpg'): os.remove(velho)
for s in range(0, len(Q), 40):
    S = Image.new('RGB', (10 * dw, 4 * dh)); d2 = ImageDraw.Draw(S)
    for i, im in enumerate(Q[s:s + 40]):
        x, y = i % 10 * dw, i // 10 * dh; S.paste(Image.fromarray(im), (x, y)); d2.rectangle((x, y, x + 42, y + 17), fill='black'); d2.text((x + 4, y + 1), str((s + i) * passo), fill='white', font=font(13))
    S.save(f'stills/revisao/denso_{s // 40}.jpg', quality=86)

# ---- laudo ----
ordem = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'Look', 'Pub']
nomes = {'A': 'Enquadramento e sobreposição', 'B': 'Física e contato', 'C': 'Mãos, braços e poses', 'D': 'Desenho de personagem',
         'E': 'Imagem fora da fala', 'F': 'Encenação e ritmo', 'G': 'Render e técnica', 'H': 'Roteiro e narração', 'I': 'Som',
         'Look': 'Imagem (metas de cor)', 'Pub': 'Publicação (capas e texto)'}
verm = [x for x in itens if x[2] == VERMELHO]; amar = [x for x in itens if x[2] == AMARELO]
L = [f'# Revisão pré-publicação — {TITULO}', '',
     f'Vídeo: `{MP4}` · {br(T)} s', '',
     f'**Parte automática:** {len(itens)} itens · {len(verm)} vermelho(s) · {len(amar)} amarelo(s)', '',
     '| Família | Item | Estado | Detalhe |', '|---|---|---|---|']
for fam in ordem:
    for f2, item, est, det in itens:
        if f2 == fam: L.append(f'| {fam} | {item} | {ICON[est]} | {det} |')
L += ['', '**Folhas para a revisão visual:** `stills/revisao/frase_sheet.jpg` (frase × imagem), `stills/revisao/celular.jpg` (tamanho de celular) e `stills/revisao/denso_*.jpg` (o vídeo inteiro, um quadro a cada 8).', '',
      '## Revisão visual por família (preencher olhando as folhas)', '',
      '| | Pergunta | Estado | Onde (tempo) e o que corrigir |', '|---|---|---|---|',
      '| A | Algum texto, rosto ou assunto cortado, sobreposto, na borda ou escondido? |  |  |',
      '| B | Tudo apoiado, com sombra projetada e mancha de contato? Algo atravessa móvel, parede ou chão? Objetos na mão? Trajetórias livres? |  |  |',
      '| C | Poses da ação real? Braço em tubo com curva macia, luva sem dedos, cotovelo sem saltar? Camadas sempre na mesma ordem? |  |  |',
      '| D | Cabeça branca redonda, olhos ovais, tronco com a mesma altura nos giros? A obra se reconhece por cenário, objeto e contexto, sem copiar personagem? |  |  |',
      '| E | Cada frase tem sua ação na tela, no momento da palavra? |  |  |',
      '| F | Cada efeito tem camadas e movimento? A ação é real, e não um objeto solto? Pose firme no corpo do vídeo e explosão só nos picos? |  |  |',
      '| G | Nada aprovado mudou sem pedido? Sem pisca-pisca? Nas folhas densas, o fundo está inteiro em todo quadro (céu sem emenda, parede sem buraco)? |  |  |',
      '| H | A narração tem pontes, pronúncia certa e fim que puxa comentário, debate ou parte 2? Fato, teoria e opinião estão separados, com aviso antes do spoiler? |  |  |',
      '| I | O som acompanha a imagem, sem chiado, e corta junto com a última palavra? |  |  |',
      '| Celular | Legenda, rosto e ação principal se leem no tamanho de celular? |  |  |', '',
      '## Veredito', '',
      ('**Corrigir antes de subir:** ' + '; '.join(f'{i} ({d})' for _, i, _, d in verm)) if verm else
      '**Parte automática sem vermelho.** O veredito final sai depois da revisão visual.']
os.makedirs('out', exist_ok=True)
open('out/revisao.md', 'w', encoding='utf-8').write('\n'.join(L) + '\n')
print('\n'.join(L[:8 + len(itens)]))
print(f'\nlaudo: out/revisao.md · folhas: stills/revisao/frase_sheet.jpg, celular.jpg e denso_*.jpg')
