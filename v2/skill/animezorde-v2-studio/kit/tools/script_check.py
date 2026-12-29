#!/usr/bin/env python3
"""Confere a fala limpa do vídeo (Trava 1), pelas instruções do projeto ANIMEZORDE V2.

uso: python3 tools/script_check.py roteiro.txt [--plano work/FRASES.md]

roteiro.txt = só o que a voz diz, pronto para colar no TTS externo (Google AI Studio): um parágrafo por bloco, separados por linha em
branco, sem marcação nenhuma. Ênfase, pausa, [VERIFICAR] e [AVISO DE SPOILER] ficam fora dele.
Mostra:
  - palavras, frases e duração estimada na voz do canal (Puck, medida nas gravações do v2): 0,32 s por palavra mais 0,65 s de pausa por frase. Frase
    curta custa pausa: dois roteiros com o mesmo número de palavras podem dar tempos bem diferentes; alvo de 200 a 225 palavras em até 26 frases;
  - os blocos com o tempo de cada um: a cada 8 a 12 s tem de haver uma micro-virada, e o contexto termina por volta dos 15 s;
  - marcações, algarismos, ênfase em caixa alta, frases longas, abertura genérica e pedido de "comenta aí";
  - o gancho (a primeira frase fecha em ~5 s) e o fim (gancho para comentário, debate ou parte 2), lado a lado, para ver se emendam;
  - cada passagem entre blocos, para ler uma por uma (nenhuma passagem seca);
  - os riscos por frase, pelas famílias do padrão de qualidade.
--plano escreve o roteiro de produção: por bloco, com a FALA (OFF) separada de VISUAL / CENA e de SFX, e as peças do banco a usar.
"""
import os, re, sys

SEG_PAL, SEG_FRASE = 0.32, 0.65   # voz do canal: segundos por palavra e de pausa por frase
ALVO_MIN, ALVO_MAX, FRASES_MAX = 200, 225, 26
PAL_MIN, PAL_MAX, SEG_MIN, SEG_MAX, BLOCO_MAX, CONTEXTO = 170, 240, 70, 90, 12.5, 16
# começos que já ligam o bloco ao anterior (conectivo, retomada ou pergunta); a lista só ajuda: leia todas as passagens
PONTES = ('e ', 'e,', 'mas ', 'só que', 'então', 'aí ', 'e aí', 'por isso', 'porque', 'pra ', 'para ', 'depois', 'quando', 'foi aí', 'foi então', 'foi ',
          'isso', 'esse ', 'essa ', 'esses ', 'essas ', 'nesse', 'nessa', 'naquele', 'naquela', 'desde', 'enquanto', 'até ', 'ainda', 'mesmo', 'também',
          'assim', 'logo', 'agora', 'no fim', 'no final', 'resultado', 'ou seja', 'quer dizer', 'aliás', 'afinal', 'porém', 'só ', 'tem mais', 'e tem',
          'o motivo', 'o detalhe', 'o problema', 'a diferença', 'o segredo', 'a resposta', 'qual ', 'quem ', 'por que', 'como ', 'sabe ', 'imagina', 'olha',
          'dito isso', 'mais do que', 'antes ', 'ele ', 'ela ', 'eles ', 'elas ')
TEMPO = re.compile(r'^([\wÀ-ú]+ ){1,4}(antes|depois)\b', re.I)   # "dez minutos antes", "noventa e dois anos depois"
GENERICA = re.compile(r'^(fala,? |e aí,? (galera|pessoal|gente)|oi\b|ol[áa]\b|salve\b|voc[êe] sabia|hoje (eu |a gente )?(vou|vamos)|nesse v[íi]deo|neste v[íi]deo)', re.I)
DESPEDIDA = re.compile(r'comenta a[ií]|comente a[ií]|inscrev|se gostou|segue a[ií]|me segue|deixa o like|curte e', re.I)
CONTINUA = re.compile(r'parte (dois|duas|tr[êe]s|\d)|pr[óo]xim[oa] (v[íi]deo|epis[óo]dio|parte)|continua', re.I)

RISCOS = [  # (regex, famílias, rótulo)
    (r'\bm[ãa]os?\b|palma|dedo|bra[çc]o|segur|junt(a|ou|am) as m|selo|soco|chute|empurr|pose', 'C', 'mãos/pose'),
    (r'explo|arremess|\bjog(a|ou|am)\b|\bca(i|iu|íram)\b|queda|\bvo(a|ou|am)\b|\bbat(e|eu|em|ia|endo)\b|atravess|destr[oó]|desmoron|derrub|quebr', 'B,F', 'física/impacto'),
    (r'energia|chakra|\bki\b|raio|fogo|inc[êe]ndio|fuma[çc]a|aura|brilh|transform|magia|explos', 'F', 'efeito'),
    (r'pra entender|para entender|funciona|o segredo|o motivo|por que|a ideia|explica|ou seja', 'A,F', 'explicação'),
    (r'\bmesa\b|cadeira|sof[aá]|cama|\bsenta|\bdeita|carro|castelo|pr[ée]dio|casa\b', 'B', 'cenário/objeto'),
]
VERBOS = r'\b(explode\w*|apag\w*|junta\b|juntou|juntam|gir\w*|grit\w*|sai\b|saiu|ca[iu]\b|quebr\w*|corr\w*|pul\w*|voa\w*|acend\w*|some\b|sumiu|aparec\w*|cresc\w*|desmoron\w*|escrev\w*|desenh\w*|arremess\w*|dispar\w*|bate\b|bateu|abr(e|iu)\b|fech(a|ou)\b|chor\w*|ri\b|riu|segur\w*|empurr\w*|lan[çc]\w*|estour\w*|copi\w*|transform\w*|vir[ao]u?\b)'
NUMS = r'\b(\d+|dez|onze|doze|treze|catorze|quinze|dezesseis|dezessete|dezoito|dezenove|vinte|trinta|quarenta|cinquenta|sessenta|setenta|oitenta|noventa|cem|cento|duzentos|trezentos|quatrocentos|quinhentos|seiscentos|setecentos|oitocentos|novecentos|mil|milh[õo]es|bilh[õo]es|meio s[ée]culo)\b'
conta = lambda s: len(re.findall(r"[\wÀ-ú'-]+", s))
v = lambda x, d=1: f'{x:.{d}f}'.replace('.', ',')


def riscos(frase):
    """famílias de risco, verbos de ação e nomes próprios de uma frase"""
    f = frase.lower(); fam, rot = set(), []
    for rx, fs, r in RISCOS:
        if re.search(rx, f): fam |= set(fs.split(',')); rot.append(r)
    verbos = sorted({m.group(1) for m in re.finditer(VERBOS, f)})
    if verbos: fam.add('E')
    if re.search(NUMS, f): fam.add('A'); rot.append('número')
    nomes = sorted({w for i, w in enumerate(re.findall(r'[\wÀ-ú]+', frase)) if i > 0 and w[:1].isupper() and w.lower() not in ('é', 'e', 'o', 'a', 'os', 'as', 'eu')})
    if nomes: fam.add('D')
    return sorted(fam), rot, verbos, nomes


def tempo(t): return conta(t) * SEG_PAL + len(frases(t)) * SEG_FRASE


def frases(t): return [p.strip() for p in re.split(r'(?<=[.!?…])\s+', t.strip()) if p.strip()]


def blocos(bruto):
    """[(texto, início, fim), ...] com o tempo estimado na velocidade média da voz"""
    out, t = [], 0.1
    for p in [re.sub(r'\s+', ' ', p).strip() for p in re.split(r'\n\s*\n', bruto.strip()) if p.strip()]:
        a = t; t += tempo(p); out.append((p, a, t))
    return out


def main():
    if len(sys.argv) < 2: sys.exit(__doc__)
    bruto = open(sys.argv[1], encoding='utf-8').read().strip(); B = blocos(bruto); n = conta(bruto); nf = sum(len(frases(b[0])) for b in B); med = B[-1][2] - SEG_FRASE + 0.15; probs = 0

    def aviso(t):
        nonlocal probs; probs += 1; print('  CONFERIR: ' + t)
    print(f'palavras: {n}  |  frases: {nf}  |  duração estimada: {med * 0.96:.0f} a {med * 1.04:.0f} s (média de {med:.0f} s)  |  alvo: {ALVO_MIN} a {ALVO_MAX} palavras, {SEG_MIN} a {SEG_MAX} s')
    if n > PAL_MAX: aviso(f'passa da faixa das instruções: cortar cerca de {n - ALVO_MAX} palavras')
    elif n > ALVO_MAX: aviso(f'acima do alvo: na voz do canal deve dar {med:.0f} s; cortar cerca de {n - ALVO_MAX} palavras')
    elif n < PAL_MIN: aviso(f'abaixo da faixa: na voz do canal deve dar só {med:.0f} s')
    elif n < ALVO_MIN: aviso(f'abaixo do alvo: na voz do canal deve dar {med:.0f} s; somar cerca de {ALVO_MIN - n} palavras')
    if n <= ALVO_MAX and med > SEG_MAX - 2: aviso(f'perto do limite: {med:.0f} s com {nf} frases; juntar ou cortar frases (cada uma custa {v(SEG_FRASE, 2)} s de pausa; alvo de até {FRASES_MAX})')

    print('\nFALA LIMPA')
    marcas = sorted(set(re.findall(r'\[[^\]]*\]|\{[^}]*\}|<[^>]*>|\([^)]*\)|[*_#|~]+', bruto)))
    if marcas: aviso('marcação dentro da fala (vai para o bloco separado): ' + ' '.join(marcas[:8]))
    if re.search(r'\[?VERIFICAR\]?', bruto): aviso('há [VERIFICAR] na fala: confirmar o fato antes de gravar')
    alg = sorted(set(re.findall(r'\d+', bruto)))
    if alg: aviso('algarismos (o TTS lê melhor por extenso): ' + ', '.join(alg))
    alta = sorted(set(re.findall(r'\b[A-ZÁÉÍÓÚÂÊÔÃÕÇ]{4,}\b', bruto)))
    if alta: aviso('caixa alta (ênfase vai no bloco separado; sigla escreva como se fala): ' + ', '.join(alta))
    for p, _, _ in B:
        for s in frases(p):
            if conta(s) > 20: aviso(f'frase longa ({conta(s)} palavras): {s[:90]}…')
    if not probs: print('  sem marcações, algarismos nem frases longas')

    print('\nBLOCOS (um parágrafo = um bloco que se encaixa no seguinte; cada um traz a sua micro-virada)')
    for i, (p, a, b) in enumerate(B):
        d = b - a; print(f'  {i + 1:2d}  {v(a):>4} a {v(b):>4} s  ({v(d)} s)  {p[:78]}{"…" if len(p) > 78 else ""}')
        if d > BLOCO_MAX: aviso(f'o bloco {i + 1} dura {v(d)} s: ponha uma virada no meio ou divida em dois (a cada 8 a 12 s algo muda)')
    if len(B) < 6: aviso(f'só {len(B)} blocos: um vídeo de {SEG_MIN} a {SEG_MAX} s pede de 7 a 11')
    elif B[1][2] > CONTEXTO: aviso(f'o contexto vai até {v(B[1][2])} s: o mínimo para entender o jogo cabe em cerca de 15 s')

    primeira, ultima = frases(B[0][0])[0], frases(B[-1][0])[-1]; seg = SEG_PAL * conta(primeira)
    print(f'\nGANCHO E FIM\n  última: "{ultima}"\n  primeira: "{primeira}"\n  (a última convida a responder, debater ou ver a parte 2? emenda na primeira?)')
    if seg > 6.5: aviso(f'a primeira frase leva cerca de {v(seg)} s: a ação e a consequência fecham em ~5 s')
    if GENERICA.search(primeira): aviso('abertura genérica: comece pela ação, sem saudação nem "você sabia"')
    if DESPEDIDA.search(ultima): aviso('pedido direto no fim: o fechamento é seco, e o convite vai na legenda do post')
    elif not ultima.endswith('?') and not CONTINUA.search(ultima): aviso('o fim não é pergunta nem gancho para a parte 2')

    print('\nPASSAGENS ENTRE BLOCOS (o começo se liga ao fim do anterior?)')
    for i in range(1, len(B)):
        ant, cur = frases(B[i - 1][0])[-1], frases(B[i][0])[0]; ok = cur.lower().startswith(PONTES) or bool(TEMPO.match(cur))
        probs += not ok; print(f"  {i} → {i + 1} {'' if ok else '[CONFERIR A PONTE]'}\n     …{ant[-110:]}\n     → {cur[:110]}")

    print('\nRISCOS POR FRASE (famílias do padrão de qualidade)'); tot = {}
    for p, _, _ in B:
        for s in frases(p):
            fam, rot, verbos, nomes = riscos(s)
            for x in fam: tot[x] = tot.get(x, 0) + 1
            det = (['ação na palavra: ' + ', '.join(verbos)] if verbos else []) + (['nomes: ' + ', '.join(nomes)] if nomes else []) + ([', '.join(dict.fromkeys(rot))] if rot else [])
            if fam: print(f"  [{','.join(fam)}] {s[:70]}{'…' if len(s) > 70 else ''}  ({'; '.join(det)})")
    if tot: print('  total por família: ' + ' · '.join(f'{k} {q}' for k, q in sorted(tot.items())))

    if '--plano' in sys.argv:
        out = sys.argv[sys.argv.index('--plano') + 1]; k = 0
        L = ['# Roteiro de produção', '', 'A fala limpa, para colar no TTS externo, é o `roteiro.txt`. Aqui ficam a imagem, o som, as marcas de corte e as peças do banco (`references/banco-de-pecas.md`).',
             'Cada frase tem uma ação visível, e o verbo de ação acontece no quadro da palavra. Marcas: `[AVISO DE SPOILER]` antes da revelação; `[VERIFICAR]` enquanto o fato não estiver confirmado.', '']
        for i, (p, a, b) in enumerate(B):
            parte = 'ABERTURA (movimento rápido permitido até 3 s)' if i == 0 else 'ENCERRAMENTO (fechamento seco, com gancho)' if i == len(B) - 1 else 'CONTEXTO MÍNIMO' if b <= CONTEXTO and i == 1 else 'DESENVOLVIMENTO (marcar aqui qual bloco é a VIRADA / CLÍMAX)'
            L += [f'## Bloco {i + 1} · {v(a)} a {v(b)} s · {parte}', '', '- **Micro-virada:** ', f"- **Entrada:** {'primeiro quadro já em ação' if i == 0 else 'corte limpo, na palavra'}", '', '| # | FALA (OFF) | VISUAL / CENA | SFX | Peças do banco | Riscos |', '|---|---|---|---|---|---|']
            for s in frases(p):
                k += 1; fam, _, verbos, _ = riscos(s); L.append(f"| {k} | {s.replace('|', '/')} |  |  |  | {','.join(fam)}{' (' + ', '.join(verbos) + ')' if verbos else ''} |")
            L.append('')
        L += ['## Direção da voz (não colar no TTS)', '', '| Trecho | Ênfase ou pausa |', '|---|---|', '|  |  |', '']
        if os.path.dirname(out): os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, 'w', encoding='utf-8').write('\n'.join(L)); print(f'\nroteiro de produção: {out} ({len(B)} blocos, {k} frases)')
    print(f'\n{probs} ponto(s) para conferir')


if __name__ == '__main__': main()
