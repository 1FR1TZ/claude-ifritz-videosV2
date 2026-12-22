# Ideias, roteiro e entrega em 7 itens

Os valores (duração, palavras, voz, limites) estão em `padrao-de-qualidade.md`, 1.1 e 1.2. Os erros de roteiro são a família H. A fonte
são as seções 5, 6 e 9 das instruções do projeto (`instrucoes-do-projeto.md`).

## Antes de escrever
- **Falta dado essencial** (obra, arco, recorte ou objetivo)? No máximo 1 ou 2 perguntas curtas, ou uma premissa dita com clareza e o rascunho
  segue.
- **Fatos primeiro:** confirmar eventos, personagens, poderes, datas e lançamentos. Tema atual pede busca. O que não se confirmou leva
  `[VERIFICAR]`. Boato viral não vira fato.
- **Classificar:** `fato da obra`, `teoria`, `opinião`, `relato controverso` ou `lenda`.
- **Recorte próprio:** leitura de tema, causa e efeito, comparação entre mangá e anime ou subtexto. Nunca copiar roteiro ou sequência de outro
  criador.

## Ideias: 10 opções numeradas (ou a quantidade que o usuário pedir)
Cada uma traz:
- **Título** de 5 a 8 palavras.
- **Gancho falado:** a abertura para os 2 primeiros segundos.
- **Fechamento:** a promessa cumprida ou a reviravolta final.
- **Direção visual:** 2 ou 3 momentos fortes, dizendo quais peças do banco servem (`banco-de-pecas.md`) e o que teria de ser criado.
- **Classificação.**

**Variedade:** alternar personagens, poderes, transformações, rivalidades, bastidores, mistérios, mangá × anime, rankings e lançamentos, com
tensão crescente e recompensa clara. No fim, convidar o usuário a escolher pelo número ou pedir variações.

**O que faz uma ideia render neste formato:**
- **Dá para mostrar:** causa e efeito físico, um conflito que cresce e uma virada.
- **Azarão com mecanismo escondido** (o molde do vídeo aprovado): alguém faz uma coisa absurda, todo mundo é contra, e um mecanismo simples, que se
  explica com algo de casa, prova que ele estava certo.
- **Outros moldes das referências:** "você" no lugar do herói, e passo a passo.
- **Perto do público:** comparação com coisas do dia a dia brasileiro em vez de número abstrato.
- **Pergunta final forte:** existe uma pergunta que divide os fãs ou puxa a parte 2? Se a primeira frase do vídeo responde essa pergunta, melhor
  ainda.

## Entrega de cada vídeo: 7 itens, nesta ordem
É a Trava 1. Vai no chat, pronta para copiar.

```
1. TÍTULO INTERNO
   <tema, de forma objetiva> · <classificação>

2. GANCHOS (2 primeiros segundos)
   A) …
   B) …   ← escolhido, porque …
   C) …

3. CAPA (até 5 palavras)
   Principal: …
   Centralizada: …            (quando couber no padrão do canal)

4. ROTEIRO COMPLETO
   4.1 Fala limpa, para colar no Google AI Studio (https://aistudio.google.com/generate-speech), voz Puck
       <só o que a voz diz: um parágrafo por bloco, linha em branco entre eles>
       Instrução de estilo: Narrador brasileiro empolgado, …
   4.2 Direção da voz (não colar no TTS)
       | Trecho | Ênfase ou pausa |
   4.3 Imagem e edição, bloco a bloco
       | Bloco e tempo | FALA (OFF), começo | VISUAL / CENA | SFX | Peças do banco | Corte |
       Trava: [ANATOMY LOCK - 2.5D MODULAR] · [OVERLAP & LAYER LOCK - Z-ORDER] · [PACING]
   4.4 Duração estimada e palavras
       <n> palavras · cerca de <s> s na voz Puck

5. LEGENDA DO POST
   <1 ou 2 linhas, com pergunta aberta e convite>

6. HASHTAGS
   <3 a 6, entre amplas e de nicho>

7. PUBLICAÇÃO E CONTINUIDADE
   Janela: <com base em dados do perfil; sem dados, "hipótese para testar: …, horário de Brasília">
   Próximo: <gancho do próximo episódio ou da série>
```

- **Blocos que se encaixam:** cada bloco funciona como peça: entra por um corte, traz a sua micro-virada e pode trocar de lugar ou voltar em outro vídeo.
  A coluna **Corte** diz como ele entra (`fusão`, ou `corte seco` na abertura e no clímax), e **Peças do banco**, o que é reaproveitado.
- **Cena possível:** escrever o visual com o que existe no banco. Peça nova é apontada como nova.
- **Marcas:** `[AVISO DE SPOILER]` antes de revelação crítica e `[VERIFICAR]` em fato não confirmado aparecem em 4.3, nunca em 4.1.
- **Sem falar do próprio roteiro:** nada de "neste roteiro", "como você pediu" ou introdução genérica dentro da fala.

`python3 tools/script_check.py roteiro.txt --plano work/FRASES.md` confere a fala limpa e monta a tabela 4.3, já com o tempo de cada bloco.

## O molde do vídeo aprovado
A fala inteira, como exemplo de fala limpa (202 palavras, 9 blocos, cerca de 71 s na voz Puck):

```
Ele queimou um ano inteiro de arroz de propósito, e agora a vila toda corre pra cima dele.

Dez minutos antes, está todo mundo na praia, montando uma festa. O chão treme, e ninguém liga.

Só que, do morro, ele vê o mar indo embora. Os barcos encalham, e todo mundo corre pra olhar.

Ele grita lá de cima. Ninguém escuta. Então põe fogo na única coisa que dá pra ver da praia. O neto se desespera: vô, é tudo que a gente tem!

Aí o sino toca, e quatrocentas pessoas sobem gritando: apaga isso! Mas ele não deixa. Está contando cabeças. Quando a última avó chega, ele aponta pro mar.

Ele sabia: tsunami é o oceano inteiro balançando, feito água na banheira. Se a parte baixa chega primeiro, a praia seca. Logo atrás vem a alta.

Quando eles se viram, o mar voltou, mais alto que os telhados. Leva tudo, e não tem ninguém em casa.

Essa é a lenda. Na vida real, estava escuro, e o fogo mostrou o caminho. Depois, ele gastou a fortuna num muro gigante. Noventa e dois anos depois do fogo, o mar voltou, e o muro segurou.

E o homem que pagou por esse muro?
```

| Bloco | Parte | O que faz | Micro-virada |
|---|---|---|---|
| 1 | Abertura | ação absurda e concreta, e a consequência no presente. Sem data, nome, saudação ou "você sabia". O porquê fica escondido | a vila corre pra cima dele |
| 2 | Contexto mínimo | volta curta no tempo e a calmaria | o chão treme, e ninguém liga |
| 3 | Desenvolvimento | o protagonista vê o que ninguém viu | o mar vai embora |
| 4 | Desenvolvimento | avisa, perde e age; perto dos 22 s, a história vira contra ele | a fala do neto |
| 5 | Desenvolvimento | a oposição no auge, e ele segura a informação com um gesto estranho | "está contando cabeças" |
| 6 | Desenvolvimento | o mecanismo, com uma comparação de casa. Começa com a expressão da casa, "Ele sabia:", uma vez por vídeo | a parte alta vem logo atrás |
| 7 | Virada | a prova: o perigo chega e não acha ninguém | "não tem ninguém em casa" |
| 8 | Encerramento | lenda e fato separados com todas as letras, e o dado final mais forte | "na vida real, estava escuro" |
| 9 | Encerramento | a pergunta que a primeira frase responde | volta ao começo |

Em tema de anime, o molde é o mesmo: o contexto mínimo diz a obra e o arco em uma frase, e o bloco 8 separa cânone, adaptação e teoria.

**Piada de retorno:** um objeto do começo volta no fim (a xícara de chá que ninguém derrama no tremor aparece boiando inteira na casa inundada). Só na
imagem, sem a narração explicar.

## Pontes entre blocos (o erro que mais voltou)
| Seco (evitar) | Com ponte |
|---|---|
| "…aconteceu com o golpe mais famoso do anime." → "A criança era o Goku." | → "E a criança dessa história é ninguém menos que o Goku." |
| "…como esse golpe funciona." → "O mestre junta o ki nas mãos." | → "Tudo começa nas mãos: o mestre junta o ki…" |
| "Ele mudou o nome." → "Kamehameha era um rei." | → "E o nome escolhido tem história: Kamehameha foi um rei de verdade." |

O 2º bloco retoma o gancho antes de trazer o dado novo; explicação entra anunciada; personagem novo entra pela relação com o que já foi dito. O
`script_check.py` marca as passagens que não começam com ponte: ler todas, inclusive as não marcadas.

## Escrita
- **Drama vem do tamanho da frase, não do silêncio:** misturar frases de 2 a 5 palavras com outras mais longas.
- **Conectivo no começo:** "Mas", "Só que", "Aí", "Então", "Dez minutos antes". É o que mantém a história andando.
- **De 1 a 3 falas curtas de personagem** dentro da narração.
- **Nada de descrever o que a imagem já mostra.**
- **Contexto de quem não viu a obra:** uma frase basta. Quem conhece não pode se sentir explicado.

## Depois de aprovado
O usuário gera a narração no Google AI Studio e manda o áudio (e o texto final, se alguma palavra mudou). Enquanto ela não chega, a prévia pode usar a
voz-guia: `python3 tools/voz_guia.py roteiro.txt` (provisória, nunca publicada).
