#!/usr/bin/env python3
"""Legenda do modelo aprovado (22/12/2026): 1 ou 2 palavras por vez (3 só quando curtas), brancas, contorno preto,
Libre Franklin Black, centro sempre em y = 1351, sem salto, sem cor de destaque e sem caixa alta.

uso: python3 captions.py            -> work/subs.ass (e work/legenda.json, com os blocos e tempos)

De onde vêm os tempos:
  work/voz.json       tempo exato de cada palavra (voz-guia feita por tools/voz_guia.py). Tem preferência.
  work/phrases.json   tempo de cada frase da narração gravada (timing.py); as palavras são repartidas pelas sílabas.
  (narração nova: apague o work/voz.json da voz-guia, senão a legenda segue a voz antiga; o timing.py já faz isso)
A voz entra 0,1 s depois da imagem (mix.py), e a legenda acompanha.
Números: por extenso na fala, em algarismos na tela a partir de 10 ("noventa e dois" -> 92, "duzentos e vinte milhões" -> 220 milhões).
Ajustes à mão, só quando a quebra automática ficar ruim: work/legenda_fixa.json = { "começo da frase": [palavras por bloco, ...] }.
Nome ou número que sai errado na tela: work/legenda_numeros.json = [["forma falada", "forma na tela"], ...].
"""
import json, os, re

DELAY, FPS, SIZE, CENTRO, CONTORNO = (float(open('work/atraso.txt').read()) if os.path.exists('work/atraso.txt') else 0.1), 30, 108, 1351, 7   # 108 no libass = corpo de 76 px (ele mede pela altura da linha)
N = int(re.search(r'export const N\s*=\s*(\d+)', open('web/story.js', encoding='utf-8').read()).group(1))
FRACAS = set('o a os as e é de do da dos das na no um uma que pra pro em se num ele por'.split())   # não fecham bloco
NUM = [tuple(x) for x in json.load(open('work/legenda_numeros.json', encoding='utf-8'))] if os.path.exists('work/legenda_numeros.json') else []   # exceções deste vídeo: [["forma falada", "forma na tela"], ...], ex.: ["uns seis reais", "≈ R$ 6"], ["mil dias", "1.000 dias"]
JUNTAS = {('akira', 'slide'), ('tartarugas', 'ninja'), ('star', 'wars'), ('demon', 'slayer'), ('estúdio', 'ghibli'), ('dragon', 'ball'), ('one', 'piece'), ('solo', 'leveling'), ('death', 'note'), ('jujutsu', 'kaisen'), ('chainsaw', 'man'), ('black', 'clover'), ('sailor', 'moon'), ('pretty', 'cure'), ('blue', 'lock'), ('spy', 'family')}   # nomes que não se partem

# ---------- números falados -> algarismos ----------
_U = {'zero': 0, 'um': 1, 'uma': 1, 'dois': 2, 'duas': 2, 'três': 3, 'tres': 3, 'quatro': 4, 'cinco': 5, 'seis': 6, 'sete': 7, 'oito': 8,
      'nove': 9, 'dez': 10, 'onze': 11, 'doze': 12, 'treze': 13, 'catorze': 14, 'quatorze': 14, 'quinze': 15, 'dezesseis': 16,
      'dezessete': 17, 'dezoito': 18, 'dezenove': 19, 'vinte': 20, 'trinta': 30, 'quarenta': 40, 'cinquenta': 50, 'sessenta': 60,
      'setenta': 70, 'oitenta': 80, 'noventa': 90, 'cem': 100, 'cento': 100}
for _p, _v in (('duzent', 200), ('trezent', 300), ('quatrocent', 400), ('quinhent', 500), ('seiscent', 600), ('setecent', 700), ('oitocent', 800), ('novecent', 900)):
    _U[_p + 'os'] = _U[_p + 'as'] = _v
_BIG = {'milhão', 'milhões', 'bilhão', 'bilhões'}
limpa = lambda w: w.lower().strip('.,;:!?…"“”')
fecha = lambda w: w[-1:] in '.,;:!?…'
e_num = lambda w: w in _U or w == 'mil' or w in _BIG


def valor(ws):
    tot, cur, big = 0, 0, None
    for w in ws:
        if w == 'e': continue
        if w == 'mil': tot += (cur or 1) * 1000; cur = 0
        elif w in _BIG: big = w
        else: cur += _U[w]
    v = tot + cur
    return v, (f'{v} {big}' if big else str(v) if v < 10000 else f'{v:,}'.replace(',', '.'))


def junta_numeros(t):
    """t = [[palavra, ini, fim], ...] -> [[texto na tela, ini, fim, termina em pontuação], ...]"""
    u, i = [], 0
    while i < len(t):
        for fala, tela in NUM:
            k = len(fala.split())
            if [limpa(x[0]) for x in t[i:i + k]] == fala.lower().split(): u.append([tela, t[i][1], t[i + k - 1][2], fecha(t[i + k - 1][0])]); i += k; break
        else:
            j = i
            if e_num(limpa(t[i][0])):
                while j + 1 < len(t) and not fecha(t[j][0]):
                    w = limpa(t[j + 1][0])
                    if e_num(w): j += 1
                    elif w == 'e' and j + 2 < len(t) and e_num(limpa(t[j + 2][0])): j += 2
                    else: break
                v, tela = valor([limpa(x[0]) for x in t[i:j + 1]])
                if v >= 10 or any(limpa(x[0]) in _BIG for x in t[i:j + 1]):
                    fim = re.search(r'[!?]+$', t[j][0]); u.append([tela + (fim.group(0) if fim else ''), t[i][1], t[j][2], fecha(t[j][0])]); i = j + 1; continue
            p = t[i][0]; u.append([re.sub(r'[.,:;…]', '', p), t[i][1], t[i][2], fecha(p)]); i += 1
    return u


# ---------- frases com o tempo de cada palavra ----------
def frases():
    if os.path.exists('work/voz.json'):
        for w in json.load(open('work/voz.json', encoding='utf-8')): yield w['texto'], [[p, a, b] for p, (_, a, b) in zip(w['texto'].split(), w['fala'])]
        return
    V = 'aeiouáéíóúâêôãõàüy'; sil = lambda w: max(1, len(re.findall(f'[{V}]+', w.lower()))); txt, t = [], []
    P = json.load(open('work/phrases.json', encoding='utf-8'))['phrases']
    for i, p in enumerate(P):
        ws = p['text'].split(); tot = sum(map(sil, ws)); ac = 0
        for w in ws: a = p['start'] + (p['end'] - p['start']) * ac / tot; ac += sil(w); t.append([w, a, p['start'] + (p['end'] - p['start']) * ac / tot])
        txt.append(p['text'])
        if p['text'].rstrip()[-1:] in '.?!…' or i == len(P) - 1: yield ' '.join(txt), t; txt, t = [], []


# ---------- quebra em blocos: a mais barata de todas as possíveis ----------
FIXAS = json.load(open('work/legenda_fixa.json', encoding='utf-8')) if os.path.exists('work/legenda_fixa.json') else {}
blocos = []   # [texto, início, fim]
for texto, t in frases():
    u = junta_numeros(t); n = len(u); fixa = next((v for k, v in FIXAS.items() if texto.startswith(k)), None)
    if fixa and sum(fixa) == n: cortes, a = [], 0; [cortes.append((sum(fixa[:i]), sum(fixa[:i + 1]))) for i in range(len(fixa))]
    else:
        if fixa: print(f'aviso: legenda_fixa de "{texto[:30]}" soma {sum(fixa)}, mas a frase tem {n} palavras; usei a quebra automática')
        INF = 1e9; best = [0] + [INF] * n; de = [0] * (n + 1)
        for a in range(n):
            for k in (1, 2, 3):
                b = a + k
                if b > n: break
                g = u[a:b]; s = ' '.join(x[0] for x in g); d = g[-1][2] - g[0][1]; c = 0
                if any(x[3] for x in g[:-1]): c += 60                                    # nunca atravessa vírgula ou ponto
                if k == 3: c += 4 if len(s) <= 13 else 60                                # três palavras só se forem curtas
                if len(s) > 14 and k > 1: c += (len(s) - 14) * 6
                if re.fullmatch(r'\d+', g[-1][0]) and b < n: c += 12                     # número fica com o que ele conta
                if g[-1][0].lower() in FRACAS and b < n: c += 9                          # artigo e preposição não fecham bloco
                if b < n and (limpa(g[-1][0]), limpa(u[b][0])) in JUNTAS: c += 60
                c += 14 if d < 0.2 else 4 if d < 0.3 else 0                              # bloco rápido demais
                c += (3 if k == 1 and d < 0.4 else 0) + 6 * max(0, d - 0.95)
                if best[a] + c + 1 < best[b]: best[b] = best[a] + c + 1; de[b] = a
        cortes, b = [], n
        while b: cortes.append((de[b], b)); b = de[b]
        cortes.reverse()
    for a, b in cortes: blocos.append([' '.join(x[0] for x in u[a:b]), u[a][1] + DELAY, u[b - 1][2] + DELAY])

NOMES = json.load(open('work/legenda_nomes.json', encoding='utf-8')) if os.path.exists('work/legenda_nomes.json') else {}   # só neste vídeo: nome de personagem na cor do tipo
ts = lambda x: f'{int(x // 3600)}:{int(x % 3600 // 60):02d}:{x % 60:05.2f}'
ev = []
for i, (s, a, b) in enumerate(blocos):
    a = max(0, a - 0.03); prox = blocos[i + 1][1] - 0.03 if i + 1 < len(blocos) else N / FPS; fim = prox if prox - b < 0.34 else b + 0.16
    s = s.replace('Não Não Olhe', 'Não! Não Olhe!')
    for nome, c in NOMES.items(): s = re.sub(rf'\b{nome}\b', lambda m: f'{{\\c&H{c[5:7]}{c[3:5]}{c[1:3]}&}}{m.group(0)}{{\\c&HFFFFFF&}}', s)
    ev.append(f'Dialogue: 0,{ts(a)},{ts(min(fim, N / FPS))},Cap,,0,0,0,,{{\\an5\\pos(540,{CENTRO})}}{s}')
open('work/subs.ass', 'w', encoding='utf-8').write(f"""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Libre Franklin Black,{SIZE},&H00FFFFFF,&H00FFFFFF,&H00000000,&H00000000,0,0,0,0,100,100,0,0,1,{CONTORNO},0,5,40,40,0,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + '\n'.join(ev) + '\n')
json.dump(blocos, open('work/legenda.json', 'w', encoding='utf-8'), ensure_ascii=False)
q = [len(b[0].split()) for b in blocos]; d = sorted(blocos[i + 1][1] - blocos[i][1] for i in range(len(blocos) - 1)) or [0]
print(len(blocos), 'blocos;', ', '.join(f'{q.count(k)} de {k}' for k in sorted(set(q))), f'; menor {d[0]:.2f} s; mediana {d[len(d) // 2]:.2f} s'); print(' | '.join(b[0] for b in blocos))
