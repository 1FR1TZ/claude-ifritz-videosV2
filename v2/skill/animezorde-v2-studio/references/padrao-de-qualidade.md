# Padrão de qualidade do ANIMEZORDE V2

Documento-mestre das regras de produção: os valores, as travas de aprovação, o mapa de erros e os limites do motor. Os outros documentos
da skill apontam para cá em vez de repetir valores. Quando um valor mudar, ele muda aqui.

**De onde vem cada regra, na ordem em que vale:**
1. o que o usuário disser na conversa;
2. as instruções do Project ANIMEZORDE V2 (cópia em `instrucoes-do-projeto.md`);
3. o vídeo aprovado em 22/12/2026, "O velho que queimou a colheita", e as travas do usuário (1.5);
4. o dossiê das referências (`claude/SHORT_AI_BLUEPRINT.md`, no Project);
5. o resto deste documento.

Em dúvida de ritmo, corte, retenção ou anatomia, valem o dossiê e as travas, e não uma regra geral de estilo. Entre duas regras, vale a
mais recente. Nada do modelo anterior da conta (v1) entra: nem boneco, nem cenário, nem título na tela, nem tom.

**O que mudou depois do vídeo aprovado:** corte limpo no lugar da fusão, cenário nítido no lugar do desfoque, sol baixo de trás e de lado (23/12/2026) e **câmera que atravessa o cenário** no
lugar de plano parado trocado por corte (24/12/2026); **corpo que gira de verdade** no lugar do desenho de frente espremido, e **corpo próprio para as mulheres** (29/12/2026). O exemplo mais novo é `kit/videos/akira-slide/`; antes dele, `transformacao/`,
`chidori/`, `kamehameha/`, `tres-regras/` e `copo-nen/`.

**Como usar**
- **Antes de cada vídeo:** Parte 1 (valores), Parte 2 (travas) e as imagens de `modelo-aprovado/`.
- **Durante a montagem:** a Parte 3 diz como cada família de erro aparece, a causa e o teste que a pega. A Parte 4 lista o que o motor
  ainda não faz.
- **Quando o usuário corrigir algo:** registrar pela Parte 5.

---

## Parte 1: Valores fixos

### 1.1 Formato
| Item | Valor |
|---|---|
| Quadro | 1080×1920, 30 fps, render com `SCALE=1` |
| Duração | **De 70 a 90 s**, contando o vídeo editado inteiro. Com 1 minuto ou menos ele fica fora do programa de recompensas do TikTok (conferir a regra vigente); duração e formato nunca garantem monetização. |
| Tamanho da fala | **Alvo de 200 a 225 palavras, em até 26 frases** (as instruções aceitam de 170 a 240 palavras). A conta da voz Puck, medida nas gravações do v2: **0,32 s por palavra mais 0,65 s de pausa por frase** (o `script_check.py` faz). Frase curta custa pausa: 224 palavras em 29 frases deram os mesmos 91,5 s que 234. |
| Fim | Corta na última palavra: `N` = (fim da última palavra + 0,1 s de atraso + 0,15 s) × 30. |
| Blocos | De 7 a 11, um por parágrafo da fala, com uma **micro-virada a cada 8 a 12 s**. |
| Estilo | Boneco modular 2.5D (1.5) num mundo 3D em cel-shading, com contorno de nanquim, cores vivas e câmera que nunca para. |
| Tempo de render | De 25 a 50 min para 70 a 90 s, conforme o cenário: pedaços de 160 quadros, dois ao mesmo tempo (`render_tudo.sh`). |

O vídeo aprovado tem 68 s com a voz-guia. Ele é o modelo de imagem, luz, câmera, legenda, som e ritmo; a duração dos próximos é a da
tabela.

### 1.2 Roteiro e narração
**As cinco partes** (instruções, seção 6), com os tempos de um vídeo de 80 s:

| Parte | Tempo | O que acontece | No vídeo aprovado (68 s) |
|---|---|---|---|
| 1. Abertura | 0 a 3 s | o gancho e a quebra de padrão visual: ação absurda já acontecendo, completa até ~2,3 s; a consequência fecha a frase até ~5 s | 0 a 5 s: põe fogo na colheita, e a vila corre pra cima dele |
| 2. Contexto mínimo | até ~15 s | só o que falta para quem não lembra do arco entender o jogo; o primeiro sinal é ignorado | 5 a 11 s: "Dez minutos antes", a festa e o tremor |
| 3. Desenvolvimento | ~15 a ~58 s | blocos de 8 a 12 s, cada um com a sua micro-virada; a história vira contra o protagonista perto dos 22 s; a explicação só entra depois de ~55% | 11 a 47 s: vê o mar, avisa, queima, segura a multidão, explica |
| 4. Virada ou clímax | ~58 a ~70 s | o ponto que justifica assistir até o fim | 47 a 54 s: a onda leva tudo, e não tem ninguém |
| 5. Encerramento | até o fim | o que é fato, teoria ou lenda, o dado final e um **gancho para comentário, debate ou parte 2** | 54 a 68 s: a lenda, a vida real e a pergunta |

- **Micro-virada:** troca de pose, reação no rosto, aproximação da câmera, corte de cena ou contraste na história. Um bloco que passa de
  12 s ganha uma virada no meio ou vira dois.
- **Fim seco:** a última frase convida a responder, debater ou ver a parte 2, sem "segue a página" nem resumo; depois da pergunta cabe só um "Comenta aí!". Quando couber,
  ela também emenda na primeira frase do vídeo (laço), como no aprovado. O convite direto vai na legenda do post (1.9).
- **Gancho de uma frase, e segunda frase que apresenta** (26/12/2026): o gancho para na ação absurda; o motivo fica para depois do nome do anime, na fala e na imagem. As regras inteiras estão em
  `roteiro.md`, "Gancho e passagens".
- **Pontes entre blocos (família H):** nenhuma passagem abrupta. Cada parágrafo começa pela última ideia do anterior, e um fio só vai do gancho ao fim. Vale para gancho → 2º bloco e para a entrada de
  explicação, personagem ou informação nova.
- **Escrita:** linguagem de fã, gíria otaku na medida, energia alta no gancho, frases curtas (de 8 a 15 palavras, misturadas com outras de 2
  a 5). Números por extenso na fala. Nome estrangeiro escrito como se fala ("Sáske", "Toriiáma"), com a grafia certa na legenda.
- **Camadas de verdade:** fato canônico, mangá, anime, adaptação, teoria, rumor ou lenda e opinião são ditos como o que são. O que não foi
  confirmado leva `[VERIFICAR]` no roteiro e não vai para a gravação assim. Revelação crítica pede `[AVISO DE SPOILER]`: a marca fica no
  roteiro, e o aviso chega ao público numa frase curta ou numa placa da cena, antes da revelação.
- **Limites:** nada de isca enganosa, promessa vazia, ataque a pessoa real, política fora do tema, violência gráfica gratuita, discurso de
  ódio ou sexualização de personagem menor ou com aparência de menor.
- **Fala limpa para o TTS externo:** só o que a voz diz, um parágrafo por bloco, sem colchete, asterisco nem caixa alta. Ênfase e pausa vão
  num bloco separado. O usuário cola no Google AI Studio (`https://aistudio.google.com/generate-speech`), voz **Puck**, com a instrução:
  `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final`
- **Gravação:** exportar sem música. Se alguma palavra mudar, o usuário manda o texto final junto, porque é ele que sincroniza tudo.
- **Prévia com voz-guia:** enquanto a narração não chega, a prévia pode sair com a voz sintética provisória (`tools/voz_guia.py`). Ela nunca
  vai para o vídeo publicado: quando a gravação chega, os tempos são refeitos por ela ("Regravação" em `motor.md`).
- **Trecho regravado:** entram só as frases novas; frase já aprovada continua a mesma, porque aí o tom muda menos na emenda. Emenda na pausa entre frases (0,35 a
  1,1 s, parecida com as vizinhas), nunca dentro de uma, e volume da frase nova até 1,5 dB das vizinhas (`tools/emenda_voz.py`). Cada gesto da cena vai para a palavra
  dele na gravação nova.
- **Voz intocada:** nunca cortada nem acelerada sem pedido; a imagem é que segue a voz. Na mixagem, a voz entra 0,1 s depois da imagem
  (`mix.py`), e a legenda acompanha (`captions.py`).

### 1.3 Ritmo, câmera e transições
**Trava de ritmo** (instruções, seção 7; medida com `node tools/ritmo.mjs`):

| Regra | Meta | No vídeo aprovado |
|---|---|---|
| Velocidade base | de 25% a 35% mais contida que a de um vídeo frenético: movimento que parecer apressado tem a duração multiplicada por 1,3 | aprovada pelo usuário |
| Pose-chave sustentada | de 0,6 a 1,2 s (18 a 36 quadros), enquanto a câmera anda | 1,0 s no meio da lista |
| Partes do corpo em movimento | 1 ou 2 por vez, em pelo menos 85% do tempo | 91% |
| Entrada e saída do movimento | longas: gesto de 10 a 14 quadros, viagem de câmera de 15 a 45 | deslize de 40 no meio da lista |
| Vida parada | respiração lenta (0,8 cm e 0,5°) e piscada esparsa, de 2 a 5 s (`PISCA`) | piscada de 0,5 a 2,3 s; a regra nova é mais calma |
| Explosão rápida | só nos picos: abertura, golpe, susto, clímax (gesto de 6 a 8 quadros) | tambor, sino, multidão, onda |

**Câmera que viaja** (pedido do usuário em 24/12/2026: "trabalhar mais a movimentação no cenário"; `export const CAMERA_VIAJA = true` no `story.js`; a API está em `motor.md`):
- **Lugares:** de 10 a 12 por vídeo, cada um um cenário 3D inteiro, com chão, céu e coisas até o horizonte. A câmera anda por dentro dele.
- **Todo plano começa num enquadramento e termina em outro:** 1,6 vez maior ou menor, ou 40° de giro.
- **Uma viagem a cada 1,5 a 5 s**, de 0,5 a 1 s cada (meia-volta: 1,4 s ou mais), que arranca e freia macio, com rastro de movimento. Entre duas, a câmera continua andando devagar (`deriva`). Pausa da voz
  com mais de 0,7 s pede recuo ou passo de lado.
- **O caminho passa rente** a gente e objetos, por baixo de placa, por porta e por janela. No susto, a câmera recua enquanto a lente fecha.
- **O boneco troca de vista** (frente, 3/4, perfil, costas) conforme a câmera dá a volta nele. Multidão se mexe e vai até o horizonte.
- **Régua** (`python3 tools/movimento.py`, em % da largura por segundo): câmera 25, aproximação 22 e profundidade 25 ou mais, e até 8% do tempo parado. "A corrida": 51, 26, 91 e 2,8%. O vídeo anterior,
  de plano parado, tinha câmera 10; as referências, de 15 a 41.

- **Passagem:** corte limpo para mudar de lugar ou na piada (`export const CORTE_LIMPO = true` no `story.js`), na palavra. Sem fusão: dois quadros cheios de gente, um por cima do outro,
  parecem defeito. Sem véu, sem tela branca de passagem, sem outra transição. O clímax fica em `export const CLIMAX = [primeiro, último]`, para o `ritmo.mjs` saber onde o
  movimento rápido vale.
- **Abertura:** o primeiro quadro já mostra o personagem fazendo a ação do gancho. Sem título.
- **Cenário de explicação:** mecanismo, número ou bastidor vai para uma cena própria (corte em camadas com rótulos, raio-X, interior de
  máquina, a comparação de casa em close) e volta para a cena principal no clímax.
- **Cenários:** cenário novo só quando a história muda de lugar ou de tempo. No mesmo cenário, a câmera vai de uma distância e um ângulo a outro: geral → médio →
  rosto → objeto citado → reação. Ângulo baixo ou inclinado nos momentos de tensão.
- **Sem tranco:** a câmera é contínua, com inclinação de 4 a 8° nos momentos fortes; nunca solavanco de 3 quadros nem câmera na mão. Um pouco alta quando há chão ou assento para mostrar.
- **Cena curta de um assunto só** pode usar o giro lento em volta dele (`orb`): de 11 a 28° para um lado e de 3 a 9° por segundo.
- **Efeitos de câmera:** tremor de 7 quadros, alternando o lado, só em impacto forte; clarão branco só na virada principal; quadro de impacto
  (imagem em duas cores por 2 quadros, `IMPACTOS`) só no golpe que acerta.
- **Fotossensibilidade:** no máximo 3 clarões ou quadros de impacto por segundo, somados (o `revisao.py` confere).
- **Entradas:** objeto entra em ~0,5 s; fundo animado gira devagar; desfoque de movimento automático, nunca através de um corte.

### 1.4 Luz, cor e acabamento
- **Luz por atos:** dia na apresentação; fim de tarde quando algo dá errado; noite azul no clímax; luz quente na explicação ou na recompensa.
  A troca acontece na virada, nunca no meio de uma frase.
- **Sol baixo, de trás e de lado:** cada objeto tem uma face clara e outra escura, e a sombra comprida vem na direção da câmera. É o que dá volume. Partir das luzes de
  `corrida-area51: web/story.js` (`tarde`, `dia`, `noite`, `hangarL`, `estudioL`…). Nunca luz de frente sobre parede chapada.
- **Presets e fundo:** `LOOKS` do motor (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), por exemplo
  `{ ...LOOKS.day, shadowSize: 12 }`. Todo plano tem cenário, céu ou parede pintada; nunca fundo preto vazio.
- **Metas de imagem (`tools/lookmatch.py`):** brilho médio de 0,36 a 0,54, fora da faixa da legenda (aprovado: 0,48); contraste de 0,17 a 0,29
  (0,18); ponto de preto de 0,03 a 0,14 (0,13) e de branco de 0,82 a 1,0 (0,83); saturação mediana de 0,38 a 0,65 (0,61). Pretos levemente
  quentes, nunca azulados. Brilho se ajusta com `gam`, não com exposição.
- **Cores:** saturadas e variadas. Peça de kit é tingida com a paleta da cena, nunca cinza puro.
- **Brilho (bloom):** só o que emite luz (`glow()` no mundo, `glow: true` no cartão): fogo, magia, explosão, lâmpada, sol, lua, tela. Papel,
  parede e roupa, nunca.
- **Sem desfoque de fundo** (`st.dof` desligado): ele apaga o contorno e o volume do cenário, e a cena fica com cara de 2D. Quem separa o personagem do fundo é a luz, a sombra,
  a névoa e a câmera em ângulo.
- **Efeito é matéria:** energia, poeira, fumaça e explosão são formas 3D sólidas (`fx3.js`), que somem encolhendo. O brilho não lava o personagem nem o chão.
- **Facho de luz** (holofote, lanterna): estreito na lâmpada, largo no chão, e some a menos de uns 18 m da câmera, senão vira um véu no céu.
- **Primeiro plano:** a viagem passa rente a um objeto ou pessoa do cenário, numa borda, sem cobrir rosto nem legenda.
- **Contorno e névoa:** contorno do mundo quase preto, com ~5 px perto e ~3 px longe; personagem não recebe esse contorno, tem o dele; névoa
  na cor do horizonte.

### 1.5 Personagens
**Travas do usuário (22/12/2026, texto dele; valem para todo vídeo):**

> **[ANATOMY LOCK - 2.5D MODULAR]**
> - Silhueta adulta de stickman proporcionada, cabeça branca sólida e arredondada, olhos ovais pretos verticais e mãos em luva/mitene simplificadas (sem dedos separados nem articulações expostas).
> - Respeite rigorosamente as proporções e o design dos personagens (ex.: O Aprendiz, O Mestre e O Inventor) e mantenha a altura do tronco estável em giros 3/4 e perfil.
>
> **[VOLUME, SOMBRA & PROFUNDIDADE]**
> - Troque o acabamento chapado por cel-shading 2.5D com volume: rim light sutil, sombras projetadas suaves e gradientes contidos nos membros e na cabeça.
> - Aplique oclusão de contato no chão e entre partes sobrepostas para ancorar os bonecos no cenário 3D.
>
> **[OVERLAP & LAYER LOCK - Z-ORDER]**
> - Separe rigorosamente as camadas (fundo 3D -> sombras de contato -> tronco/cabeça -> braços/mãos/acessórios -> VFX) para evitar clipping, atravessamento de membros ou troca incorreta de oclusão.
>
> **[PACING LOCK]**
> - Preserve a cadência atual: velocidade global moderada (sem acelerar gratuitamente), poses-chave firmes e movimentos rápidos apenas nos picos dramáticos.
>
> Proibido: converter os personagens em 3D realista/escultórico, alterar o cenário, adicionar detalhes faciais extras ou quebrar a identidade visual das referências.

Os três nomes citados são exemplos dos vídeos de referência: deles vêm só a proporção e a construção do boneco. O elenco é sempre nosso.

- **Fidelidade à obra sem quebrar o boneco:** o anime ou mangá se reconhece por indícios, e a anatomia e as camadas não mudam.

  | Pode | Não pode |
  |---|---|
  | dizer o nome da obra e do personagem na fala e na legenda | desenhar o personagem protegido, nem disfarçado |
  | cenário do mesmo tipo (vila ninja, estádio, escola, navio) com desenho nosso | copiar um cenário ou enquadramento da obra |
  | objeto genérico do tema (kunai, bola, caderno, espada comum) | objeto-assinatura, símbolo, brasão ou logo |
  | cor forte e corte de cabelo comuns, que juntos não formem o personagem da obra | silhueta, uniforme icônico, ou o cabelo e a cor de cabelo que fazem reconhecer o personagem |
  | situação narrativa contada do nosso jeito | cena quadro a quadro, fala literal ou página de mangá |

- **Pessoa real com nome** (autor, editor, dublador) nunca é desenhada: aparece em placa ou texto.
- **O boneco (`web/boneco.js`, cartão `fig()`), em relação à largura da cabeça (100%):**

  | Tipo (`corpo`) | Ombros | Tronco | Quadril ao chão | Barra da roupa | Altura total |
  |---|---|---|---|---|---|
  | `adulto` | 66% | 105% | 129% | 84% | 3,5 cabeças |
  | `forte` | 79% | 103% | 118% | 96% | 3,3 cabeças |
  | `moca` (mulher adulta, desde 29/12/2026) | 58%, com cintura de 44% | 97% | 131% | 92% | 3,4 cabeças |
  | `mulher` (a de antes: só no elenco do vídeo aprovado) | 63% | 102% | 127% | 94% | 3,4 cabeças |
  | `velho` | 67% | 100% | 106% | 92% | 3,2 cabeças |
  | `menino` | 57% | 77% | 85% | 74% | 2,7 cabeças |
  | `avo` | 66% | 71% | 62% | 89% | 2,4 cabeças |

  - **Cabeça** branca pura (#ffffff), quase redonda (altura = 95% da largura), contorno grosso.
  - **Rosto:** olhos ovais pretos em pé, sobrancelha em traço e boca pequena. Nada além disso (na `moca`, dois cílios no canto de fora de cada olho e a
    sobrancelha mais fina, a pedido do usuário). No giro, cada olho, sobrancelha e a boca andam pela bola da cabeça e somem atrás dela.
  - **Tronco** em cápsula com espessura, com a **mesma altura** em qualquer ângulo. De lado aparece o lado: a gola, a faixa, o nó e a estampa dão a volta, o braço de trás passa por trás e os pés apontam para onde o corpo olha.
    Nunca o desenho de frente espremido (família D).
  - **Braços e pernas** em tubo escuro (#3b2a35) de 7% da cabeça, já com o contorno, com curva macia no lugar da junta.
  - **Mãos** em luva escura (#4a3642), com um polegar discreto que some quando a mão pende ou segura algo. Nunca dedos.
  - **Pés:** tubo curto deitado, sem sapato. Cabelo e barba brancos em cinza bem claro (#d8d6e2), para não sumirem na cabeça.
- **Luz do boneco (automática):** dois tons com passagem macia, vindos do lado do sol; a sombra puxa a cor do céu; fio de luz só na borda de
  onde vem o sol; clarão laranja perto do fogo (`FOGO` no `world.js`).
- **Sombra no chão (automática):** a silhueta do boneco projetada para o lado oposto ao sol, firme no pé e macia na ponta, e uma mancha de
  contato sob os pés. As duas seguem o terreno (`CHAO` no `world.js`).
- **Sombra entre peças:** queixo no tronco, faixa na roupa, braço no corpo, franja na testa.
- **Camadas, sempre nesta ordem:** cenário 3D → sombras no chão → pernas e pés → saia → tronco, gola, faixa e casaco → cabeça, cabelo e rosto →
  braços, mãos e objetos → efeitos. De perfil, o braço de trás é a primeira camada, atrás do tronco. Pose nova não muda a ordem.
- **O papel se lê pela roupa e pelo tipo (família D):** cor forte e diferente para cada personagem e um acessório que se lê de longe. Roupa nova
  entra com `Object.assign(E, { … })` no arquivo de cartões do vídeo.
- **Moça** (pedido do usuário, 29/12/2026: "deixar o modelo das meninas mais femininos"): corpo `moca`, cílios, saia rodada com calça por baixo e laço na roupa de luta, e um penteado de moça para cada uma. Corpo de homem com outro
  cabelo, e cabelo curto espetado, foram trocados. Adulta, vestida, sem pose sensual.
- **Rapaz:** cabelo repicado, com franja e pontas (`ventania`, `anime`, `camadas`). O topete liso parecia boina e foi trocado.
- **Golpes em sequência alternam os braços** (pedido do usuário, 22/12/2026): direita, esquerda, direita; enquanto um volta, o outro já vai, e o tronco gira junto
  (`dupla()` no `story.js` do vídeo "Dez mil socos", `cruzL` no boneco).
- **O que rasga, quebra ou se perde continua assim** nas cenas seguintes, até o fim (pedido do usuário, 23/12/2026). Vale também para cena da abertura que mostra o futuro.
- **Cabelo e barba brancos desde o começo:** mechas no alto (`tufo`), linha macia por dentro (`macio`) e um acessório de cor forte (faixa na testa), senão a barba
  branca parece touca.
- **Personagem ou roupa "igual" ou "mais parecida" com a da obra:** dizer não uma vez, com o nome do personagem, sem descrever como ele é e sem mandar versão disfarçada. No lugar, de 3 a 4
  opções nossas do mesmo tema, numeradas, numa folha.
- **O usuário mandou a imagem de um personagem original:** redesenhar no nosso boneco seguindo a imagem de perto desde a primeira versão (contorno, cabelo, roupa e cor), e mandar ao lado dela.
  Trocar as cores para as de um personagem protegido é a mesma cópia: não.
- **O elenco combina com a obra:** o papel (general, lutador, mestre) é o mesmo da história contada. Um rei no lugar de um general espacial não serve. Roupa e cabelo têm cara de anime daquele gênero: em história de
  ninja, roupa de ninja, uma cor para cada um. Quimono de época, coque, barba cheia e bigode parecem figurante e foram reprovados (28/12/2026). O mesmo personagem tem o mesmo cabelo do começo ao fim.
- **Gestos:** com preparo, chegando de 0 a 3 quadros antes da palavra. Golpe na sílaba forte do verbo (em "soca", no fim do "s"). Corrida com ciclo de 9 a 17 quadros. Multidão em cartões guardados
  (`cache: true`), com fase, tamanho e expressão diferentes.
- **Expressões que existem:** `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`,
  `relief_open`, `dazed`, `pained`, `lick`, `proud`, `angry`, `sad`, `determined`, `confiante` (foco com meio sorriso), `cry`, `scared`, `grito`, `bufa`, `zen` (meditando), `sopra`
  (soltando o ar). Outro nome para o render com uma mensagem de erro.
- **Reações sobre o rosto** (`react`): só `gota`, `veia` e `lagrimas`, e só quando a cena pede.

### 1.6 Textos na tela
**O único texto fixo é a legenda.** Sem título de abertura, sem palavra gigante, sem "COMENTA AÍ". Outro texto só entra como parte da cena:
placa, calendário, rolo, rótulo, ou um número que é a própria ação (a contagem de cabeças do aprovado, em Anton amarela com contorno, sobre a
cabeça contada).

**Mapa de zonas** (de cima para baixo, em 1080×1920):

| Faixa | Uso |
|---|---|
| 0 a 12% | livre (barra do TikTok): só céu e cenário |
| 12 a 66% | assunto, rostos e efeitos grandes; rosto nunca abaixo de 66% |
| 67 a 74% | legenda; daqui para baixo, só corpo, chão e cenário |
| bordas laterais | nada importante a menos de 5% da borda; figurante pode entrar e sair cortado; o assunto, só por um instante |

**Legenda** (`captions.py`)
- Uma ou duas palavras por vez; três só quando são curtas ("pra cima dele"). O aprovado tem 105 blocos em 68 s.
- **Libre Franklin Black** branca, corpo de 76 px, contorno preto de 7 px, sem caixa, sem sombra, sem salto e sem palavra colorida. Centro fixo
  em y = 1351 (70% da altura).
- Maiúscula só no começo da frase; sem vírgula nem ponto final na tela, mas com "?" e "!".
- Nunca cobre rosto: `node tools/rosto_legenda.mjs`. Se cobrir, move-se a câmera ou o personagem.
- Entra na palavra falada, pelo tempo exato de cada uma (`tools/alinha_voz.py`), e não pela divisão da frase em sílabas.
- Nunca junta palavras dos dois lados de uma vírgula ou ponto; artigo e preposição não fecham bloco.
- Números em algarismos a partir de 10 (10, 92, 400, 220 milhões). Nome composto não se parte (lista `JUNTAS`). Quebra ruim se corrige em
  `work/legenda_fixa.json`; nome ou número que sai errado na tela, em `work/legenda_numeros.json`.

### 1.7 Som
- **Origem:** tudo sintetizado em código (`audio.py` e `tools/sons.py`), sem banco de sons nem direitos autorais.
- **Trilha:** uma música contínua, com andamento fixo de 96 a 104 BPM (acima de ~110 cansa) e poucas notas por compasso; camadas que se
  sobrepõem, nunca deixando buraco; escala maior para leveza, menor para drama.
- **Níveis (`mix.py`), medidos no aprovado em relação à voz:** trilha a cerca de −20 dB (−20,6); efeitos a cerca de −12 dB (−11,7), comprimidos,
  para um impacto não engolir uma palavra; os dois abaixam mais um pouco enquanto alguém fala; volume final perto de −14,5 LUFS. A voz não é
  comprimida.
- **Espaço para a voz:** o `mix.py` lista os trechos mais cobertos (o aprovado chega a 1,6 dB de folga). Menos que isso, abaixar o efeito daquele
  instante. Até ~4 ataques por segundo de trilha sob a narração.
- **Rampas:** toda mudança de volume da trilha leva pelo menos 1,5 s; queda de até ~35%; fade de pelo menos 20 ms em todo som.
- **Virada principal:** a trilha troca de camada (entram os graves) ou cai para um drone, e volta com rampa longa.
- **Efeitos:** um por ação, e cada repetição sai diferente (`tools/sfx_vary.py`); o quadro de cada som segue a curva da animação e começa no
  próprio quadro da ação; o impacto cai no quadro em que o movimento chega. O celular quase não toca abaixo de ~200 Hz: o peso do golpe vem do estalo
  e dos médios (`impacto3` já é assim).
- **Sem chiado:** nada de whoosh chiado nem vento ou multidão de ruído contínuo. Usar um swell tonal suave, ou nada.
- **Sem som em pulsos graves** (pedido do usuário, 22/12/2026: a porta "parecia um peido"): de 35 a 170 pulsos por segundo, qualquer rangido, zumbido ou pano rasgando
  soa como pum. Porta é tranca, folha pesada e batente (`portao()`); celular é zumbido liso. `python3 tools/ouvido.py` depois de cada mixagem.
- **Sem estalo seco repetido:** passo na areia é macio (`passo_areia`) e poeira é sopro que cresce e some (`nuvem_som`); com ataque seco, soam como tiro.
- **Final:** o som segue vivo até o corte, na última palavra (rampa de 50 ms só para não estalar), para emendar no começo.

### 1.8 Cenários, peças e licenças
- **Banco de peças primeiro:** `banco-de-pecas.md` lista o que já existe (corpos, roupas, poses, objetos, cenários, efeitos, sons). O roteiro
  prefere essas peças; o que faltar é criado na biblioteca e aprovado, não improvisado na cena.
- **Cenários aprovados:** `python3 tools/catalogo_cenarios.py` → `~/shorts-v2/_catalogo/cenarios.jpg`. Reaproveita-se o código do `world.js`, não a
  cena: o enquadramento muda (`dup_scenes.py` confere).
- **Estilo do cenário:** textura com pincelada visível (`pincel`), contorno de nanquim e pouca repetição.
- **Kits 3D Kenney (CC0):** no repositório, em `v2/assets/kenney/`, ligados como `web/assets`. Carregam-se com `await` antes do primeiro quadro, senão
  a superfície sai preta.

  | Kit | Uso e ajustes |
  |---|---|
  | Nature (`kenney-nature`) | árvores (inclusive palmeiras), pedras, plantas e cercas. São as únicas árvores permitidas: planos recortados destoam. |
  | Retro Fantasy (`kenney-retro`) | muralhas, casas, barris; textura com `bright` 1,25 |
  | City Commercial (`kenney-city`) | prédios em escala 5 a 7, com `{ nearest: true, bright: 1.05 }` |
  | City Suburban e Roads (`kenney-sub`, `kenney-roads`) | casas de bairro e ruas (a pista tem 8 cm de altura) |
  | Castle (`kenney-castle`) | torres, portões, bandeiras; algumas peças correm no eixo z |
  | Furniture (`kenney-furn`) | móveis em escala ~2,2, com a origem no canto |
  | Food (`kenney-food`) | comida e louça |
- **Encaixe:** todo modelo é posicionado pela caixa medida e conferido com `node tools/bbox.mjs`. Estrutura gigante é um bloco grande com textura, e
  as peças do kit entram só no acabamento. Peça de kit que fica perto da câmera por muito tempo é refeita com caixas, senão o contorno treme.
- **Natureza:** chão com margem de grama sob as árvores, nada plantado na água; objetos grandes longe e pequenos perto.
- **Imagem pronta** (placa, página, wallpaper ou quadro de abertura como fundo de transição): `web/imagens.js`, só com imagem do usuário ou de
  licença livre. "Manga Wallpapers" e "Todo dia uma opening de anime diferente" entram só como série pontual, fundo de transição ou variação de
  capa.
- **Licenças:** código ou modelo de terceiros só com MIT, CC0, OFL, Apache 2.0 ou equivalente, porque o canal é monetizado. Ler a licença antes.
- **GitHub:** só o `v2/PADRAO_DE_VIDEO.md` entra na rotina do "finalizar" (Parte 5). Qualquer outro arquivo, só com autorização.

### 1.9 Publicação ("finalizar")
- **Antes:** a revisão pré-publicação (Trava 4) sem nenhum vermelho.
- **Capa** em 1080×1920, com até 5 palavras: cena própria nos cenários do vídeo (`web/capas.js`), com o assunto na metade de baixo e o topo livre; etiqueta vermelha e
  título em Anton branco, com o número ou a palavra de impacto em amarelo (`tools/cover_lib.py`; `centro=True` centraliza). Tudo o que importa entre 250 e 1670 px: a
  grade do perfil mostra a capa em 3:4. A principal é a mais chamativa; a
  alternativa traz outro ângulo do tema ou a versão centralizada.
- **Legenda do post:** 1 ou 2 linhas, com pergunta aberta e convite. **Hashtags:** 5, entre amplas e de nicho. As
  instruções aceitam de 3 a 6, mas o app do TikTok só aproveita 5 por post desde 2025 (conferir a regra vigente).
- **Rótulo de IA do TikTok:** pela regra vigente em setembro de 2026, desenho e narração sintetizada comum (voz que não imita ninguém conhecido) não precisam. Conferir antes de
  mudar de estilo ou de voz. O arquivo entregue leva um selo de origem (Content Credentials), que o TikTok pode ler e usar para pôr o rótulo sozinho (visto em 24/12/2026): avisar o usuário, sem mexer no selo.
- **Janela de publicação:** com base em dados reais do perfil. Sem dados, uma hipótese para testar, no horário de Brasília, dita como hipótese.
  Nunca inventar métrica.
- **Onde salvar:** o vídeo final e as duas capas, no OneDrive (`Animezorde`, pastas `Vídeos` e `Capas`), como `<Título>.mp4`, `Capa principal - <Título>.png` e `Capa alternativa - <Título>.png`, com o título exatamente como o usuário escreve (decidido por ele em 24/12/2026). Mandado mais de um
  vídeo na conversa, o certo termina em ` - definitivo`. O texto do post fica na conversa, e nada vai para o Google Drive. Antes de salvar, listar a pasta: não
  duplicar nem sobrescrever sem pedir.
- **Depois de publicado** (2 a 3 dias): se o usuário mandar a curva de retenção, `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"` mostra
  a queda no gancho e as quatro maiores quedas, com o plano e a frase de cada uma. A causa vira regra pela Parte 5.

---

## Parte 2: Travas de aprovação e conferência

Nenhuma etapa cara começa sem a anterior aprovada. Cada trava existe para o erro aparecer enquanto corrigir ainda custa pouco.

| Trava | Quando | O que vai para o usuário | Como gerar |
|---|---|---|---|
| **1. Roteiro** | antes da gravação | a entrega em 7 itens (`roteiro.md`) | `python3 tools/script_check.py roteiro.txt` limpo, com as passagens lidas uma a uma e os riscos por frase conferidos |
| **2. Personagens e plano** | junto com a Trava 1: o usuário confere enquanto grava | folha de personagens na luz da cena (**a volta completa**: `giro` 0, 45, 90, 140 e 180; expressões e pose-chave) + roteiro de produção | `node tools/prova.mjs work/elenco.json stills/elenco.jpg` e `script_check.py --plano work/FRASES.md` preenchido |
| **2,5. Cena piloto** | depois do áudio, quando houver pose, roupa, efeito ou modelo novo | a cena mais difícil completa, com som e legenda (~3 a 6 s) + 3 quadros de estilo | `bash tools/piloto.sh <início_s> <fim_s>` → `out/piloto.mp4`; `bash tools/piloto.sh estilo q1,q2,q3` → `stills/estilo.jpg` |
| **3. Prévia** | depois do áudio (e da piloto), antes do vídeo final, das capas e do texto | **o vídeo inteiro** (720×1280 basta: `SCALE=0.6667`), com a voz, o som e a legenda, e o resultado das checagens em uma linha (folha só de quadros não mostra movimento nem som) | as folhas (`frase_sheet.py`, `triptych.py`) e as checagens abaixo primeiro; depois `render_tudo.sh`, `saltos.py` e `finish.sh` |
| **4. Revisão pré-publicação** | com o MP4 pronto, antes de mandar e antes do "finalizar" | `out/revisao.md` (semáforo por família) + teste de celular | `python3 tools/revisao.py "out/<Título>.mp4" --layout` (no "finalizar", `--entrega final` confere capas e texto) |

**Conferência antes da Trava 3** (tudo corrigido ou justificado antes de gastar o render da prévia). Toda ferramenta diz quantas coisas mediu: **zero medido é erro**, e não "tudo certo".

0. **O filme inteiro pequeno** (`SCALE=0.3`) e `python3 tools/movimento.py` nele: a régua de 1.3. Olhar as folhas de 6 em 6 quadros e o primeiro e o último quadro de cada parada da câmera.
1. `node tools/cabecas.mjs`: cabeça cortada na borda ou tapada por outra. Só pode sobrar quem entra ou sai de cena. E `node tools/qa_layout.mjs 3`: CORTE, TEXTO, TEXTxROSTO, LADO (família A) e FLUTUA (família B). Figurante cortado na borda é aceito; o aprovado tem
   15 casos de LADO, 1 de FLUTUA e 1 de CORTE, todos por um instante.
2. `node tools/ritmo.mjs`: a trava de ritmo de 1.3. Plano que aparece na lista tem de ser pico. Com `CAMERA_VIAJA`, ele mede gestos e partes do corpo; planos e poses paradas ficam com a régua.
3. Folha frase × imagem: um quadro no meio de cada frase, com o texto embaixo (família E).
4. Prévia por plano: começo, meio e fim de cada um (famílias A e B).
5. Cenas repetidas: `python3 tools/dup_scenes.py check`, contra os vídeos do v2 já entregues.
6. Imagem: `python3 tools/lookmatch.py stills/frases --every 1`. Fora da meta, corrigir a maior diferença e anotar em `work/RODADAS.md`.
7. `node tools/bbox.mjs` quando houver móveis; `node tools/cotovelos.mjs` (cotovelo que salta: em "A corrida", 12 em quase 50 mil braços medidos, em gesto rápido ou troca de vista);
   `node tools/camera_check.mjs` (trancos: só os tremores pedidos).
8. Compasso: `python3 tools/compasso.py` (corte na palavra; nenhuma palavra marcada onde não há voz) e `node tools/rosto_legenda.mjs` (legenda sobre rosto). Sentido: `node tools/sentido.mjs` (ninguém anda de costas nem parece correr de ré) e `node tools/estalos.mjs`
   (ninguém muda de lado de um quadro para o outro; só pode sobrar corte e rodopio). Rosto tapado pelo que voa: `node tools/rosto_livre.mjs 3` (até 4%).
   **Nada entra em nada:** `node tools/cruza.mjs`, com as peças soltas do vídeo em `web/cruza.js` (carta, livro, papel, objeto na mão). Meta zero; ele mede o contorno inteiro da cabeça, com o cabelo.
9. **Profundidade e apoio:** três quadros ao lado de um vídeo aprovado (sombra comprida, face escura, cenário nítido) e, ampliados, pé no chão, quadril no assento e mão no objeto.
   Efeitos principais em tamanho grande (família F) e o rosto de cada personagem principal em 1080×1920, ao lado de `modelo-aprovado/`.
10. **Revisão por família**, olhando as folhas, com atenção à continuidade: roupa, ferimento e objeto iguais de uma cena para a outra.

| | Pergunta |
|---|---|
| A | Algum texto, rosto ou assunto cortado, sobreposto, na borda ou escondido em algum momento do plano? |
| B | Tudo está apoiado, com sombra projetada e mancha de contato? O pé inteiro no chão, e quem senta com perna na frente do móvel? Algo atravessa móvel, parede ou chão? Os objetos segurados estão na mão? As trajetórias passam por caminho livre? |
| C | As poses são as da ação real? Braço em tubo com curva macia, luva sem dedos, cotovelo sem saltar, joelho para a frente? As camadas seguem sempre a mesma ordem? |
| D | Cabeça branca redonda, olhos ovais em pé, tronco com a mesma altura em todos os giros? De lado, aparece o lado do corpo, e não o desenho de frente espremido? Mulher com corpo de mulher? A obra se reconhece pelos indícios, sem copiar ninguém? Cada personagem se lê de longe? |
| E | Cada frase tem sua ação na tela, no momento da palavra? As frases que relembram mostram cada item? |
| F | Cada efeito tem camadas e movimento? A ação é real, e não um objeto solto? O golpe encosta no corpo, e quem está em volta reage? Pose firme no corpo do vídeo e explosão só nos picos? |
| G | Render com `DONE` e N quadros? Sem pisca-pisca nem quadro congelado? A cena tem fundo, ou parece 2D? O fundo está inteiro em todo quadro (céu sem emenda, parede sem buraco)? Nada aprovado mudou sem pedido? |
| H | De 70 a 90 s, com micro-virada a cada 8 a 12 s, pontes, pronúncia escrita como se fala e fim que puxa comentário, debate ou parte 2? Fato, teoria e opinião separados, com aviso antes do spoiler? |
| I | Trilha a −20 dB, efeitos a −12 dB e no quadro certo, rampas longas e corte seco na última palavra? |
| Celular | Na folha do celular, legenda, rosto e a ação principal se leem sem ampliar? (só na Trava 4) |

**Entrega**
- Vídeo final, capas e texto só depois da prévia aprovada. Os quadros da prévia já são os finais: apagar só os `frames/fNNNN.jpg` dos trechos que mudaram e refazer com `RESUME=1` (`motor.md`,
  atalhos). Mudou luz, câmera ou personagem no filme todo: `bash render_tudo.sh --limpo`.
- Esperar `DONE` e N quadros, conferir com `python3 tools/saltos.py` (cada pulo olhado: só pode sobrar ação de propósito) e rodar `bash finish.sh`.
- Conferir `out/qa_sheet.jpg` e a folha frase × imagem do MP4 (`tools/frase_sheet.py mp4 …`): sem quadro congelado nem preto, volume entre −14 e
  −15 LUFS. Rodar `python3 tools/ouvido.py` na trilha pronta.
- Trava 4 sem vermelho e com as perguntas respondidas. Só então mandar o vídeo, com os amarelos que sobraram ditos em uma linha.

---

## Parte 3: Mapa de erros (famílias A a I)

Cada família tem: **como aparece**, **causa**, **regras** e **teste que pega**.

### A. Enquadramento e sobreposição
**Como aparece:** texto cortado ou colado na borda; texto sobre texto ou sobre rosto; gente empilhada, um na frente do outro; assunto cortado, na borda ou escondido atrás de objeto; "?", "!" e
balões fora da cabeça; cartão explicativo solto no meio da cena.

**Causa:** elementos posicionados por número, um de cada vez, sem medir o que a câmera vê no começo, no meio e no fim do plano.

**Regras**
- **Enquadrar pela conta:** a meia-largura visível é d·tan(fov/2)·0,5625, em que d é a distância até a câmera. Afastar até o assunto caber com 5% de
  margem. Em close pode cortar o corpo, nunca a cabeça.
- **Zonas:** seguir 1.6. Nada importante atrás da legenda; se colidir, move-se a câmera ou o cenário, nunca a legenda.
- **Linha da câmera:** o assunto fica pelo menos 0,3 m à frente de qualquer objeto; nada passa na frente de rosto ou de texto sendo lido.
- **Dentro do cartão:** o que sai do corpo (capa, arma, efeito) cabe dentro do cartão.
- **Grupos:** aparecem inteiros ou ficam fora do quadro, e a câmera vai até eles. Cada cabeça inteira e livre: sobrou gente, sai do quadro ou senta em outro lugar.
- **Nada translúcido por cima da cena:** véu, fusão e brilho que cobre rosto são lidos como defeito de camada.
- **Sinais na cabeça:** "?" e "!" centrados logo acima do topo da cabeça medido; balão com o conteúdo no centro e 10% de margem.
- **Explicação** (conta, lista): numa superfície da cena (parede, quadro, mesa), e a câmera vai até ela.
- **Texto do cenário:** sempre como cartão com `texto: true`, para a checagem enxergar. Na placa, a frase mais comprida ("ANO 50", e não "ANO 1") é que define o tamanho da letra: sobra uns 8% de cada lado.
- **Placa, tela e livro inteiros do começo ao fim da parada:** a câmera continua andando depois que chega, e corta o texto no último quadro. Deixar folga para o lado da deriva.
- **Quem passa ao fundo tem faixa própria,** longe do rosto, do braço e da mão do principal. Fileira de gente atrás dele fica desencontrada, para nenhuma cabeça nascer da dele.
- **A câmera não atravessa nada:** gente, árvore, chama, moldura, vidro. Um quadro só já aparece como piscada.
- **Nada solto colado na câmera:** floco, folha ou pétala a menos de 1,5 m da câmera vira um borrão na tela inteira; encolhe e some (`longe()` no `world.js`, com a posição da
  câmera que o `main.js` passa para o `updateWorld`).

**Teste:** `node tools/cabecas.mjs`, `node tools/qa_layout.mjs 3`, `python3 tools/pisca.py <pasta de quadros>` (câmera que atravessou algo) e a prévia por plano.

### B. Física e contato com o cenário
**Como aparece:** personagem ou objeto flutuando; pé ou quadril afundado no chão ou no sofá; pano que atravessa as pernas; objeto que descola da mão; cartão cortando móvel; câmera atravessando objeto; projétil que some atrás do
morro.

**Causa:** o cartão e os modelos não "sabem" onde estão o chão, o móvel e o caminho; a posição é chutada para caber no enquadramento.

**Regras**
- **Apoio:** todo personagem e objeto tem apoio visível, ou é claramente um efeito. Para enquadrar, move-se a câmera, nunca o objeto.
- **Objeto na mão:** desenhado dentro do cartão do personagem (`objR`, `objL`), nunca como cartão solto. Chama ou efeito que nasce do objeto usa o ponto da
  mão no mundo (`maoDe` + `noMundo`).
- **Sombra:** todo personagem em pé tem silhueta projetada e mancha sob os pés. Cenário com relevo exporta `CHAO`; sem isso a sombra fica no plano do pé.
- **Pé no chão:** a base do cartão é a altura do chão mais a `FOLGA` do motor, e o personagem conta como mais perto que o chão (`pe`), para o pé aparecer inteiro.
- **Sentado em móvel:** `noSofa` (`motor.md`): quadril na altura medida do assento, joelho na beirada, canela na frente. A altura é medida no modelo, não no olho.
- **Deitado:** o cartão sobe meia altura de corpo e a sombra continua no chão.
- **Nada entra em nada** (reprovado duas vezes em 26/12/2026): cada peça fica inteira na frente ou inteira atrás da outra. Objeto erguido fica todo acima do cabelo, com as mãos nos cantos de baixo; abraçado, todo na frente do
  corpo e abaixo do queixo; ninguém do fundo aparece cortado por ele. O que vem aos montes tem lugar próprio (fileira, faixa, camada, telhado, cinta), nunca posição sorteada. Como fazer: `motor.md`, "Coisas aos montes".
- **Gente e bicho também têm caminho:** quem anda não passa por dentro de móvel, placa, carro nem bicho. O caminho é desenhado no chão antes (uma curva que contorna), e o `web/cruza.js` do vídeo mede o corpo de cada
  pessoa contra as peças. O arquivo é escrito para cada vídeo: o do vídeo anterior mede as coisas erradas.
- **Ninguém aparece do nada:** quem entra em cena vem de fora do quadro ou por uma porta já aberta (a folha da porta precisa ter saído do caminho).
- **Sem pano solto em cima ou em volta de gente** (manta, cachecol comprido): foi reprovado duas vezes, mesmo em 3D e com dobra.
- **Nada do fundo termina no ar:** pilha, torre e poste nascem do chão ou de nuvem opaca.
- **Cartão e 3D:** folga de 0,15 m entre cartão e superfície; câmera a pelo menos 1,5 m de qualquer objeto durante todo o movimento.
- **Modelos 3D:** posicionados pela caixa medida; objeto sobre uma superfície usa a altura medida dela.
- **O que abre** (livro, porta, tampa) abre sem recuo de preparo (`cl(gest(…))`), senão a capa atravessa a página.
- **Trajetória grande** (arremesso, voo, queda): passa por um corredor livre, bate visivelmente num obstáculo ou explode inteira à vista; o atingido reage
  no lugar alguns quadros antes de sair.

**Teste:** `node tools/cruza.mjs`, `node tools/bbox.mjs`, o aviso FLUTUA do `qa_layout` e um quadro ampliado de cada contato: pé, assento, mão e cabeça.

### C. Mãos, braços e poses
**Como aparece:** golpe de duas mãos feito com uma; braço que parece fio; mão com dedos; cotovelo que salta de lado; braço passando na frente do rosto; junta
invertida; braço que encolhe no meio do movimento; gestos forçados.

**Causa:** uma pose pronta no lugar da pose real da ação, ou juntas posicionadas pose a pose, sem regra fixa.

**Regras**
- **Pose real:** a pose é a da fala e da obra. Antes de desenhar um golpe ou gesto conhecido, descrever a referência em palavras (onde as mãos começam, por
  onde passam, onde terminam, para onde o corpo gira) e mandar a descrição junto da folha, na Trava 2. Se o motor não tiver a pose, ela é criada antes das
  cenas (Parte 4); nunca se troca por uma parecida.
- **Correção pela referência:** a folha leva a referência ao lado da nossa pose, e cada parte (pernas, tronco, mãos, cabeça) é conferida.
- **Camadas fixas:** a ordem de 1.5 não muda com a pose. De perfil (`modo: 'lado'`), o braço de trás vem antes das pernas e do tronco.
- **Anatomia das juntas:** cotovelo dobra para trás e para baixo; joelho, para a frente; de frente, o cotovelo aponta para fora, nunca para o meio do corpo;
  nada estica além do reto nem encolhe de um quadro para o outro. No boneco modular a mão vai ao ponto pedido (`R`, `L`) e o cotovelo se resolve sozinho,
  com alcance de 206 a 270 unidades.
- **Mão levantada** passa por fora do rosto. Mão de golpe é em concha simples.
- **Todo objeto tem frente** (reprovado em 28/12/2026): o punho da luva vai na frente do golpe, o fio da lâmina encontra o alvo, a cabeça do martelo bate, e quem voa vai de bico para a frente. Conferir cada um ampliado, no
  quadro do contato.
- **Coisa segurada com as duas mãos** (bola de energia, volante, caixa) fica **entre** elas, com as duas inteiras à vista, uma em cima e outra embaixo, e cada braço saindo do seu ombro. No disparo, os pulsos se
  encostam e o raio nasce entre as palmas: opção `par`, `CARGA` e `SOLTA` (`motor.md`).
- **Close de mão:** a mesma luva do boneco, em silhueta única com o polegar (modelo: `maoMoedas` no `arroz.js`).
- **Ação a dois:** close das mãos, com rótulo curto se precisar. **Explicar:** o personagem fica ao lado do quadro e aponta para ele, nunca para a lente.
- **Sentado de pernas cruzadas:** os joelhos saem para os lados, um pouco acima do chão; as canelas voltam e cruzam na frente; aparece um pé de cada lado; as mãos descansam nos joelhos. Duas
  pernas deitadas, uma em cima da outra, parecem uma almofada.
- **Pose de repouso também é conferida de perto:** a folha leva cada pose que o vídeo usa, sentada inclusive, em tamanho grande.
- **Preferir poses em pé** para reações; deitado só quando a fala exigir.
- **Braço repetido** (leque de socos, borrão de golpe) não leva sombra nem manga: as sombras se somam e mancham o peito.
- **Mãos que se juntam:** vêm devagar e fecham de uma vez no quadro da palavra; a pose separada termina no mesmo ponto da pose junta, senão dá um pulo.

**Teste:** `node tools/sentido.mjs` (ninguém anda de ré), `node tools/cotovelos.mjs` no filme inteiro (só pancada rápida pode sobrar) e `node tools/prova.mjs` com a pose-chave de cada personagem, olhada em
tamanho grande.

### D. Desenho de personagem
**Como aparece:** cabeça que não é branca e redonda; detalhe facial a mais; boneco chapado, sem sombra; personagem que vira de lado e fica fino como papel; papel que não se lê de
longe; personagem próximo demais do original protegido.

**Causa:** um boneco base para todos os papéis e nenhuma folha aprovada antes da montagem.

**Regras**
- **Proporção e construção:** as de 1.5, sem exceção. Personagem novo escolhe um tipo de `CORPO` e ganha roupa, cabelo e acessório em `E`.
- **Todo mundo dá a volta:** nenhum personagem entra em cena sem a folha com `giro` 0, 45, 90, 140 e 180. Penteado sem volta (lista no `motor.md`) só serve de frente.
- **Sinais de longe:** feminina: tipo `moca`, cílios, cintura, saia e cabelo comprido ou preso com enfeite; idoso: `velho` ou `avo`, cabelo claro e sobrancelha grossa; criança:
  `menino`; trabalhador ou lutador: `forte`; estudante, médico, soldado e outros: a peça que define o papel (gola, jaleco, chapéu), criada como roupa nova.
- **Roupa de outra época ou tema:** o boneco nasceu com quimono, casaco longo e toalha. O que ainda não existe (uniforme, jaleco, terno) é criado no
  `boneco.js` com a mesma construção (cápsula, contorno, relevo, sombra entre peças), antes das cenas, e passam pela Trava 2.
- **Versões do mesmo personagem:** cada uma muda algo visível de longe, e o detalhe citado na fala aparece com clareza.
- **Continuidade:** mudança de estado (roupa rasgada, machucado, cabelo crescido) vale para todas as cenas seguintes. Conferir a folha frase × imagem da mudança até o fim.
- **Semelhança com a obra:** pela tabela de indícios de 1.5. Pedido de cópia e imagem mandada pelo usuário: também em 1.5.
- **Criatura ou mascote:** desenho nosso; a base coincide com a base do cartão, e ela é conferida sozinha: no chão, numa mesa e num degrau.
- **Rosto livre:** barba, cabelo e acessórios não cobrem olhos nem boca.

**Teste:** folha de personagens (`tools/prova.mjs`) aprovada na Trava 2, ao lado de `modelo-aprovado/elenco.jpg`, **com o elenco inteiro**: secundário que só aparece na prévia inteira volta para a prancheta com tudo pronto.

### E. Imagem fora da fala
**Como aparece:** frase inteira com personagem parado ou imagem genérica; ação citada que não acontece na palavra; legenda ou efeito fora do tempo; vídeo que
sobra depois da última palavra.

**Causa:** plano montado por cenário e por estimativa, não frase por frase pelas pausas reais da voz.

**Regras**
- **Antes do código:** preencher o roteiro de produção (`work/FRASES.md`). Nenhuma frase fica sem ação própria. Verbo de ação na fala = a ação na tela, no quadro
  da palavra. Frase que relembra várias coisas mostra um flash de cada uma.
- **Tempo:** o início de cada frase vem das pausas reais (`timing.py`); a troca de cena cai no começo da frase, e o efeito, na palavra.
- **Frase espremida pelo alinhador:** ele erra a frase inteira, em geral no começo da gravação. Olhar todas no desenho do som e alinhar a errada sozinha, entre as duas pausas dela.
- **Narração regravada:** não refazer o plano; mapear os tempos antigos para os novos ("Regravação" em `motor.md`).
- **Pausa que o texto não mostra** ("acorda | e começa de novo"): engana quem divide a frase por sílabas, e a legenda aparece antes da voz. O `alinha_voz.py` acha a pausa; o
  `compasso.py` acusa palavra marcada no silêncio, e o `revisao.py` dá vermelho para legenda adiantada; no `mix.py`, uma palavra com folga perto de 0 dB é o mesmo sintoma.
- **Final:** corta 0,15 s depois da última palavra, com a imagem e o som ainda vivos. O último plano prepara o primeiro.

**Teste:** `tools/frase_sheet.py` (Trava 3 e conferência final), lendo frase por frase.

### F. Encenação fraca
**Como aparece:** efeito de forma geométrica parada; objeto-chave tosco; ação genérica; ideia mostrada como objeto solto; detalhe que se lê errado; ritmo
frenético, com tudo se mexendo junto.

**Causa:** mostrar um objeto no lugar da ação real, ou animar sem escolher a pose que conta a história.

**Regras**
- **Efeito** (`web/fx.js`): camadas (borda escura, meio, brilho claro), movimento próprio a cada quadro, partículas e reação do cenário. Se sai do personagem,
  vai na diagonal e deixa o rosto livre. Efeito novo entra na biblioteca e na folha `web/efeitos.html`.
- **Falha:** mostrada em movimento (o efeito se forma, treme e se desfaz), nunca pela metade.
- **Enfeite que a fala não pede** sai na primeira reclamação. Conserto que não convence de primeira não ganha uma segunda versão: tira-se o objeto.
- **Objeto central:** desenho caprichado e firme na cena; movimento só quando conta algo.
- **Ação real:** o personagem faz a ação do tema, com expressão e reação, e os objetos respondem. Ideia abstrata vira metáfora visual ou piada.
- **Desenho dentro da cena** (página, tela, quadro): com cor, fundo e detalhes, no nosso traço.
- **Dinheiro:** valor grande vira gráfico ou saco com cifrão; moeda, só para pouco.
- **Leitura:** todo detalhe é legível no tamanho real; mão vazia é melhor que objeto ambíguo.
- **Golpe completo:** preparação (`golpeT` negativo) → disparo com exagero → estrela de impacto e linhas de velocidade no mesmo quadro → achatar e esticar
  (`achata`); o som segue as mesmas marcas (`carga`, `swell`, `impacto3`, `disparo`).
- **Ritmo:** pose firme primeiro, movimento depois (1.3).

**Teste:** cada efeito principal olhado em tamanho grande na Trava 3, e `node tools/ritmo.mjs`.

### G. Render, técnica e processo
**Como aparece:** pisca-pisca de superfícies, contorno tremendo, quadro congelado; cena com cara de 2D; olho dobrado em quem corre; contorno do fundo por cima do que está na frente; face escura riscada;
cartão que não mostra o estado novo; quadro velho no meio dos novos; correção que estraga o que já estava aprovado; checagem que aprova sem ter medido.

**Causa:** atalhos no processo (rodar antes de terminar, mexer além do pedido, apostar sem amostra) e detalhes técnicos do motor.

**Regras**
- **Cara de 2D** (o usuário apontou três vezes): vem de câmera quase parada num cenário raso, luz de frente, parede chapada atrás, desfoque ou gente empilhada. Corrige-se com a câmera que atravessa o cenário,
  o sol de trás e de lado, o cenário nítido e o efeito em 3D (1.3 e 1.4). Passar a régua e comparar três quadros com um vídeo aprovado antes de mandar.
- **Quem a câmera acompanha fica nítido:** o rastro de movimento é só do cenário. O personagem, a tela ou o objeto que anda junto com ela entra em `ST.moveis`; sem isso o rosto borra e o olho sai dobrado.
- **O que está na frente tapa também o contorno de trás:** balão, poeira e peça sem contorno próprio levam o material `nd` (`motor.md`); sem ele, parecem vidro rachado.
- **Cena igual em todo render:** o filme é feito em pedaços, e o que for sorteado sem semente, ou depender da ordem em que os modelos carregam, muda de lugar na emenda. Usar `rn(i)`, nunca `Math.random()`.
  Teste: o mesmo quadro em dois renders separados tem de sair idêntico.
- **Memória:** render longo cai no meio. Pedaços de 160 quadros, dois ao mesmo tempo (`render_tudo.sh`).
- **Face escura riscada** com o sol por trás: `material.shadowSide = THREE.FrontSide`. Aumentar a folga da sombra abre uma linha de luz embaixo do objeto.
- **Personagem sem sombra perto de luz forte** (bola de energia, aura): baixar a luz do efeito e usar `luz: 0..1` no ator.
- **Defeito achado numa cena** é procurado em todas as cenas com a mesma peça, antes de mandar.
- **Pintura que dá a volta** (céu, tambor, parede redonda): o traço que passa da ponta continua do outro lado, senão aparece um corte reto quando a câmera gira. O `ceu()` do `base.js` já faz isso; pintura nova em volta do
  cenário segue o mesmo modo. O fundo se confere no vídeo inteiro: folhas densas do `revisao.py` (`stills/revisao/denso_*.jpg`, um quadro a cada 8), de preferência já na prévia inteira.
- **Tirou um efeito que escondia** (desfoque, névoa, véu)? Rever o filme inteiro: aparecem pontas soltas que ele cobria.
- **Superfícies:** nenhuma coplanar (folga de pelo menos 0,02 m); `noShadow: true` só em cenário enorme com sol baixo.
- **Quadro congelado:** todo plano termina em aproximação lenta. `push: 0` só se algo na cena se mexe. Cena de silêncio ou tempo parado também avança (0,0015 por quadro):
  mais de 0,4 s de imagem idêntica parece travamento.
- **Chave do cartão:** inclui todo estado que muda o desenho, com o tempo arredondado. Conferir o último quadro de cada animação de cartão.
- **Ordem do acabamento:** esperar `DONE` e N quadros antes do `finish.sh`. Em re-render parcial, apagar antes os quadros do trecho.
- **Corrigir só o que foi pedido:** "só o visual" não mexe na animação: guardar `web/` antes e conferir com `node tools/igual.mjs web_antes web`. Se uma
  checagem pedir mudança em algo aprovado, afrouxa-se a checagem, não o desenho.
- **Mudança grande** (traço, câmera, som, resolução): amostra de ~10 s aprovada antes.
- **Ponto de partida:** o último vídeo finalizado do v2, ou o kit. `new_from.sh` recusa projeto do modelo antigo.
- **Chave de elenco repetida:** dois arquivos com `menino` ou `mestre`, e o último importado troca o personagem até em cena pronta. Nome novo leva a letra da história (`kMenino`). Depois de importar um cenário de
  outro vídeo, refazer a folha das cenas que já estavam prontas.
- **Tela preta sem erro no log:** quase sempre é conta negativa numa luz ou opacidade (`Math.max(0, …)`), ou comentário `//` no meio de uma linha comprida, que apaga o resto dela.
- **Kit atualizado:** no "finalizar", as melhorias genéricas do motor voltam para o kit da skill.

**Teste:** `python3 tools/movimento.py`, `python3 tools/saltos.py`, o rosto de quem corre em tamanho cheio, o `finish.sh` (congelado ou preto) e o log do render com `DONE N`.

### H. Roteiro e narração
**Como aparece:** passagem seca entre blocos; informação jogada; roteiro que passa de 90 s ou não chega a 70; bloco comprido sem virada; abertura que explica em vez
de mostrar; teoria dita como fato; spoiler sem aviso; nome estrangeiro lido pela grafia.

**Causa:** roteiro escrito como lista de fatos e medido sem a velocidade real da voz.

**Regras:** as de 1.2.
- **Pontes:** consequência, pergunta, "e foi aí que", "só que", "por isso", "pra entender isso". Personagem novo entra pela relação com o que já foi dito.
- **Tamanho:** acima de 225 palavras ou de 26 frases, cortar ou juntar antes de mandar; abaixo de 200, conferir se a voz chega aos 70 s. Lista de ações ("respira, junta as mãos, agradece e soca") conta uns 6 s.
- **Velocidade da voz:** a cada gravação, comparar o tempo real com a conta (0,32 s por palavra mais 0,65 s por frase) e corrigir os dois números em 1.1 e no `script_check.py` se errar mais de 3 s.
- **Fio só:** escrever em cinco palavras a curiosidade do gancho e riscar toda frase que não serve a ela. Roteiro que se aprofunda num assunto do lado foi recusado inteiro e arquivado (26/12/2026).
- **Pergunta final viva:** "E aí, …? Fala a verdade!", que qualquer um responde. Pergunta de prova foi recusada.
- **O gancho se acerta na amostra:** os 10 primeiros segundos com voz-guia vão antes da narração. No Kamehameha, ele mudou três vezes ali, sem custar nenhuma gravação.
- **Fim:** ler a última frase e a primeira em sequência antes de mandar.

**Teste:** `python3 tools/script_check.py roteiro.txt`: palavras, duração, tempo de cada bloco, marcações, algarismos, frases longas, gancho, fim e cada passagem.

### I. Som
**Como aparece:** trilha com buracos ou volume mudando de repente; whoosh chiado; passo ou poeira que parece tiro; efeito antes da animação; trilha que disputa com a voz; efeito que engole uma
palavra.

**Causa:** camadas sem sobreposição, rampas curtas e sons marcados em espaçamento fixo, em vez da curva da animação.

**Regras:** as de 1.7. Som de ação sai da biblioteca `tools/sons.py`; som novo entra nela e na amostra. Pancada forte cai no fim da palavra (gesto e som juntos), nunca em cima dela.

**Teste:** as linhas do `mix.py` (níveis e trechos mais cobertos), o `finish.sh` (−14 a −15 LUFS), o `revisao.py` e ouvir a emenda do fim com o começo.

---

## Parte 4: O que o motor ainda não faz

| O que falta | Consequência | O que fazer |
|---|---|---|
| O boneco tem quimono (inclusive de luta e rasgado), casaco longo, manto, peito nu, moletom, camiseta, bermuda, macacão, capa, armadura de escamas e toalha, e agora farda, macacão, terno, vestido e roupa de ninja comum (`banco-de-pecas.md`); faltam uniforme escolar e jaleco | esses temas ficam sem roupa | criar a peça no `boneco.js` com a mesma construção (`peca`, `pecaV`, `contorno`, `oclTraco`), antes das cenas, e mandar na Trava 2 |
| Alguns cabelos, chapéus e a barba cheia ainda não dão a volta com a cabeça (lista no `motor.md`, "Corpo que gira de verdade") | de lado, o rosto fica quase de frente num corpo de perfil | registrar o penteado com `registra` (`penteados.js`, `chapeus.js`) antes de usar em cena que gira |
| Boné não existe | o tema fica sem ele | criar em `chapeus.js` |
| Chute, defesa e esquiva (existem o soco: `modo: 'base'`, `retoR`, `cruzL`, `leque`; e o golpe de energia: `par`, com o `raio.js`) | golpe fica genérico | compor com `modo: 'base'` ou `'lado'`, `incl`, `R`, `L` e `golpeT`; se não bastar, criar a pose e aprovar na Trava 2 |
| Sentado em móvel (`sofa`) foi feito para câmera de frente ou até uns 30° para o lado | de perfil, a coxa fica curta | enquadrar dentro desse ângulo, ou criar a pose de perfil |
| A sombra desenhada do boneco não sobe em móvel nem parede | a silhueta continua no chão, por baixo da mesa | `proj: true` no ator: a silhueta também faz sombra na parede e nos móveis (quem senta em móvel leva ainda `sombra: false`) |
| Cartão visto muito de cima (câmera acima de ~45°) | o boneco parece tombado para trás | plano alto só com gente pequena no quadro |
| Destruição animada de construções | o prédio some de um quadro para o outro | montar a construção em peças, animar a queda com poeira e manter os destroços à vista |

---

## Parte 5: Como registrar um erro novo
1. **Descrever de forma geral:** o erro tem de valer para qualquer vídeo, sem nome de vídeo.
2. **Achar a família pela causa, não pela aparência**, e escrever a regra nela. Causa nova, família nova (J, K…).
3. **Escrever o teste que pega o erro.** Regra sem teste tende a voltar. Teste novo só vale depois de acusar a versão reprovada: em 26/12/2026, um que media só o centro do rosto disse "tudo certo" com a carta dentro da cabeça.
4. **Valor novo** muda só na Parte 1. **Limite do motor** ganha uma linha na Parte 4.
5. **Registrar o pedido** no Histórico, com a data, o vídeo, o pedido e a família.
6. **Espalhar** (rotina pedida pelo usuário em 23/12/2026, ao terminar um vídeo ou uma análise): cada erro do processo vira uma linha na seção 8 do
   `PADRAO_DE_VIDEO.md`, sai o que ficou repetido ou velho, e o mesmo texto vai para o Project e para o GitHub. O passo a passo está em `entrega.md`, 6.
7. **Entregar:** mandar o pacote novo desta skill (a cópia instalada só muda quando o usuário salva) e, com autorização, atualizar a pasta `v2/` do
   repositório.

---

## Histórico
- **22/12/2026: vídeo aprovado.** A partir de 5 vídeos de referência, saiu a prévia de "O velho que queimou a colheita". A 1ª versão tinha animação, ritmo e
  cenário aprovados, mas o boneco chapado. O usuário pediu o boneco modular 2.5D (travas em 1.5) e aprovou a 2ª: "ficou perfeito. esse é o modelo de vídeo
  q vamos usar como padrao".
- **22/12/2026: o v2 substitui o modelo anterior da conta.** O usuário escreveu as instruções do Project e pediu para aplicar só o padrão novo, com a versão
  isolada em `v2/` no repositório `claude-ifritz-videosV2`. O que mudou aqui:

  | Assunto | Antes (na prévia aprovada) | Agora (instruções do projeto) |
  |---|---|---|
  | Duração e fala | 62 a 75 s, 190 a 215 palavras | 70 a 90 s, 170 a 240 palavras |
  | Estrutura | esqueleto do vídeo aprovado | cinco partes, em blocos com micro-virada a cada 8 a 12 s |
  | Trocas de plano | só fusão | fusão, e corte seco na abertura e no clímax |
  | Ritmo | "poses firmes" | poses de 0,6 a 1,2 s, 1 ou 2 partes por vez, medido pelo `ritmo.mjs` |
  | Piscada | a cada 0,5 a 2,3 s | esparsa, de 2 a 5 s |
  | Fim | pergunta que emenda no começo | gancho para comentário, debate ou parte 2, que emenda no começo quando couber |
  | Entrega do roteiro | texto da voz e folhas | 7 itens, na ordem das instruções |

  O motor ficou só com o boneco modular: o desenho do vídeo aprovado saiu idêntico, quadro a quadro.
- **22 e 23/12/2026: primeiro vídeo de anime do v2, "Dez mil socos por dia"** (Hunter x Hunter, `fato da obra`, 91,5 s, 234 palavras), finalizado em 23/12. Guardado inteiro em
  `kit/videos/dez-mil-socos/`. O que o usuário corrigiu e virou regra:

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "alterne os braços entre os socos" | C | golpes em sequência alternam os braços (1.5) |
  | cabelo branco desde o início | D | mechas, linha macia e faixa de cor, para não parecer touca (1.5) |
  | "o barulho da porta parece um peido" | I | nada em 35 a 170 pulsos por segundo (1.7) → `tools/ouvido.py` |
  | roupa mais parecida com a do personagem | D | folha com 4 opções nossas; a original não é copiada (1.5) |
  | treino mais parecido com uma cena do anime | D | a cena protegida não é refeita: a meditação e o agradecimento entraram em cena própria, com texto novo |
  | "a roupa tem que permanecer rasgada" | D | o que muda de estado continua assim até o fim (1.5) |
  | "atenção ao integrar os áudios pra não ficar descompassado" | E, I | só as frases novas entram; emenda na pausa; volume igualado (1.2) → `emenda_voz.py`, `compasso.py` |
  | "qual dos dois é o definitivo?" | processo | a versão para postar leva ` - definitivo` no nome quando há mais de um arquivo (1.9) |
  | atualizar o documento e o GitHub ao terminar cada vídeo | processo | rotina em `entrega.md`, 6; o mesmo texto nos dois lugares |

  O que a conferência pegou sozinha: legenda sobre rosto (→ `rosto_legenda.mjs`), pétala gigante na câmera, sombra somada no leque de socos, quadro parado no silêncio. E o que ela
  deixou passar até o fim: "e começa de novo" com a legenda 0,36 s antes da voz, por uma pausa sem vírgula (→ `alinha_voz.py`, `compasso.py` e um item vermelho novo no `revisao.py`). E os
  91,5 s: a conferência previa no máximo 86 s, porque usava a velocidade dos vídeos antigos (→ alvo de 200 a 225 palavras em 1.1 e no `script_check.py`).
- **23/12/2026: segundo vídeo de anime, "Os cinco minutos que duraram dois meses"** (Dragon Ball, bastidor, 91,5 s, 224 palavras em 29 frases), finalizado no mesmo dia. Guardado inteiro em
  `kit/videos/cinco-minutos/`. O que o usuário corrigiu e virou regra:

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | deixar os dois lutadores "mais fiéis aos originais" | D | não se copia nem se disfarça; opções nossas numeradas (1.5) |
  | "ele ser um rei não tem nada a ver com o anime" | D | o elenco combina com a obra (1.5) |
  | mandou imagens de um general réptil e de um lutador de verde | D | seguir a imagem de perto desde a primeira versão (1.5); o cabelo precisou de uma segunda rodada |
  | "muitas sobreposições de camadas" | A | corte limpo, nada translúcido, cada cabeça livre (1.3, A) → `cabecas.mjs` |
  | "muito 2D, parece que regredimos" e, no fim, "faltou a pegada 3D dos últimos" | G | sol baixo de trás e de lado, câmera que gira, efeito em 3D; sem desfoque (1.3, 1.4, G) |
  | "estão afundando no cenário, tanto em pé quanto sentados" | B | pé inteiro no chão; pose de sofá com altura medida (B) → quadro ampliado de cada contato |
  | "o lençol está bugado e sobrepondo" | B | pano 3D com `adianta`; o mesmo defeito estava no cachecol, em cinco cenas (B, G) |
  | 24/12, com o vídeo pronto: "quero que retire esse pano estranho que está com a família" | B, F | manta e cachecol saíram de todas as cenas; enfeite que a fala não pede não ganha segunda versão (B, F) |
  | 24/12: "corrija a postura de pernas cruzadas, tá estranho" | C | pose refeita como o corpo faz de verdade; toda pose usada, sentada inclusive, vai grande na folha (C) |

  O que a conferência pegou sozinha, depois de tirar o desfoque: pedra riscada na face escura, pilhas de mangá terminando no ar, cronômetro encostado no rosto, calendário cortado, general sem
  sombra perto da bola de luz. E a lição do desfoque: ele tinha entrado como remédio para a cara de 2D, e era ele que apagava o contorno e o volume.
- **24/12/2026: terceiro vídeo de anime, "A corrida que quase invadiu a Área 51"** (Naruto, história real, 84,8 s, 219 palavras em 26 frases), prévia aprovada sem nenhuma correção. Guardado inteiro em
  `kit/videos/corrida-area51/`.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "trabalhar mais a movimentação no cenário, tá muito estático e parece que é só 2D" (sobre o vídeo anterior) | G | a câmera atravessa o cenário no lugar de plano parado trocado por corte (1.3) → `viagem.js`, `movimento.py` |
  | "pode voltar com as capas pro OneDrive, elas vão ser úteis pros shorts" | processo | vídeo e as duas capas vão para o OneDrive, sem perguntar (1.9) |

  O que a conferência pegou sozinha: olhos dobrados em quem corria (→ `ST.moveis`), contorno do fundo por cima de balão e poeira (→ `nd`), facho de luz invertido e perto demais, sombra de poste por cima da
  placa, placa cortada no fim da parada, capa do livro atravessando a página, passos com som de tiro, primeiras frases espremidas pelo alinhador, render sem memória em duas metades (→ pedaços de 160
  quadros). E a pior: duas checagens diziam "tudo certo" sem ter medido nenhum personagem (→ zero medido é erro).
- **25/12/2026: quarto vídeo de anime, "O teste do copo"** (Hunter x Hunter, como funciona, 89,5 s, 27 frases). Guardado inteiro em `kit/videos/copo-nen/`.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "deixe com um gancho que puxe até quem não conhece o anime" | roteiro | começa por uma ação que se entende sozinha; o nome da obra vem depois dela |
  | "os braços ficaram desproporcionalmente longos" | C | braço em 3D tem o tamanho do braço do desenho (cerca de 1,2 cabeça); quem chega perto é o personagem, e o móvel encolhe |
  | "o cabelo tá muito grande, faça mais curto" e depois "preto" | C | cabelo novo vai em folha, com tamanho e cor, antes das cenas; cor escura é conferida na luz da cena, porque o motor clareia mecha escura (`p.esc`) |
  | pedido de roupas e cores iguais às dos personagens | originalidade | não se faz, nem só pela cor. O que se fez: mesmo sexo e papel do personagem citado, e o nome dele na cor do grupo (`work/legenda_nomes.json`) |

  O que a conferência pegou sozinha: frase desalinhada depois de "Às vezes, gente." (→ `alinha_voz.py`), cortes 15 quadros antes da palavra, piscada no meio do susto (→ `palco.js`), facho de luz
  na frente da câmera, varal na frente do prédio, picolés cobrindo o vendedor, letreiro cortado e legenda em cima do rosto (→ `rosto_legenda.mjs`).
- **25/12/2026: quinto vídeo de anime, "Três regras para sair vivo daqui"** (Solo Leveling, história com spoiler, 85,8 s, 25 frases). Guardado inteiro em `kit/videos/tres-regras/`.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "deixar as estátuas como se fossem estátuas mesmo", depois "mais quadradas" | cenário | estátua é objeto 3D de pedra talhada em blocos, com pedestal, rachadura e musgo; nunca o boneco pintado de cinza |
  | "o caçador mais fraco tá correndo ao contrário" | câmera | a câmera girava na frente dele e o fundo passava no sentido do rosto; ela acompanha de lado ou fica para trás. Ele também deslizava de costas até a estátua. Teste: `node tools/sentido.mjs` (roda em círculo e empurrão aparecem na lista e podem ficar) |
  | "o gigante de fone tá sobrepondo a plataforma" | camadas | personagem atrás de móvel fica inteiro depois da borda; a borda cobre a parte de baixo |

  O que a conferência pegou sozinha: gente vista de cima virando tira fina (→ câmera até 55°), estátua entre a câmera e o personagem na volta, poeira colada na lente, clarão na frente do rosto, chama cobrindo o
  protagonista, porta fechando fora do quadro, primeira chave da câmera fora do quadro inicial da cena (→ `f` da primeira chave = começo da cena) e som de pedra com cara de pum (→ `ouvido.py`).
- **26/12/2026: sexto vídeo de anime, "O jogo que ia sumir em dois capítulos"** (Yu-Gi-Oh!, história real do mangá, 87,1 s, 22 frases). Guardado inteiro em `kit/videos/jogo-de-cartas/`.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "vamos deixar essa chamada mais apelativa pra reter o público" | roteiro | entre dois fatos verdadeiros, abre o de maior consequência (polícia na rua, gente no hospital); um segundo mistério, aberto antes dos 30 s, só se resolve depois da metade |
  | "dá pra usar outra coisa sem ser o cacto boxeador? algo parecido com os dragões ou os magos" | D | a criatura inventada é do mesmo gênero da obra, com desenho nosso, e vai na folha antes das cenas |
  | "as cartas e os mangás tão sobrepondo elementos várias vezes" | B | posição sorteada faz uma carta entrar na outra, na mesa e na gaveta: lugar próprio para cada peça. Teste: `node tools/cruza.mjs` |
  | "as cartas tão dentro da cabeça das pessoas", depois "pode manter em cima, só corrija pra ficar acima da cabeça ou na frente do rosto como o você" | A | objeto erguido fica todo acima do cabelo; abraçado, todo na frente. O teste mede o contorno da cabeça, e não só o centro do rosto |

  O que a conferência pegou sozinha: carta deitada com o giro no eixo errado, cortada pela página; policiais deslizando de costas; legenda em cima do nome da carta na abertura; carta tapando o número do placar;
  personagem trocado por outro de mesmo nome (`amigo`); multidão sem gente perto do portão; sirene piscando seca (→ virada macia, abaixo de três clarões por segundo);
  fresta de luz em volta do portão e triângulo escuro na parede, vistos só no tamanho cheio (→ um quadro de cada lugar em 1080×1920 antes do render completo);
  topete do VOCÊ encostando na carta erguida, porque o teste supunha cabelo redondo (→ o `cruza.mjs` mede o contorno do desenho, e contorno vazio é erro);
  e seis ferramentas que liam a lista de cenas escrita com `q(frase, 'palavra')` como um plano só (→ `_planos.py` resolve com o node, e zero plano é erro).
- **26 a 28/12/2026: sétimo vídeo de anime, "Kamehameha: o golpe que todo mundo copia"** (Dragon Ball, `fato da obra` e bastidor, 89,4 s, 224 palavras em 24 frases), prévia inteira aprovada sem correção.
  Guardado inteiro em `kit/videos/kamehameha/`. Antes dele, o roteiro de um casal de animais foi refeito várias vezes e arquivado: aprofundava um assunto do lado, e a pergunta final não tinha vida.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "achei a posição das mãos no Kamehameha meio bugada" | C | coisa segurada com as duas mãos fica entre elas, e no disparo os pulsos se encostam → `par`, na folha com a pose-chave |
  | "tenta algo como o homem explodiu toda uma montanha tentando ajudar", "não precisa dessa parte do incêndio no gancho, explique depois", "deixe só até tentando ajudar" | H | o gancho é uma frase só; o motivo fica para depois do nome do anime, na fala e na imagem |
  | "não gostei do que vem depois; bote algo como: essa é a história de introdução de um dos maiores golpes dos animes" | H | a segunda frase apresenta a história e o anime |
  | "não curti a transição pra segunda fala", "ficou muito sem vida" (no roteiro arquivado) | H | cada parágrafo começa pela última ideia do anterior; pergunta final em tom de conversa |

  O que a conferência pegou sozinha: câmera atravessando uma chama, uma árvore e a moldura do espelho (→ `pisca.py`); personagem trocado por outro de mesma chave; facho de luz com conta negativa (tela
  preta); linha escura no mar e atrás da porta de papel; pancada em cima de três palavras; três placas embaixo da legenda; cinco trechos parados demais; multidão nascendo da cabeça do principal; "de | Dragon
  Ball" partido na legenda. E, só no tamanho cheio, depois da prévia aprovada: o velho andando por dentro da tartaruga no espelho e a tartaruga surgindo do nada (o `cruza.js` era o do vídeo anterior), a torre do
  castelo furando a laje, "ANO 50" encostado na moldura e a roda do carro enterrada no chão. Foram 456 quadros refeitos (→ um quadro de cada lugar em 1080×1920 antes do render final).
- **28/12/2026: oitavo vídeo de anime, "Chidori: o golpe que cortou um raio"** (Naruto, `fato da obra` e lenda, 80,5 s, 223 palavras). Prévia inteira reprovada uma vez, por causa do elenco e dos objetos virados; a segunda foi aprovada.
  Guardado inteiro em `kit/videos/chidori/`. Foi o ponto de partida do seguinte.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "não gostei da segunda frase" | H | a segunda frase é a de apresentação, igual à do Kamehameha |
  | "queria que o personagem pulasse e cortasse ele no meio do ar e não ficasse parado" | F | a ação do gancho acontece em movimento, com o corpo todo |
  | "queria que o chidori envolvesse a mão dele" | C | a energia envolve a mão inteira → `envolve`, na amostra |
  | "não gostei do modelo da maioria dos personagens", "tire esse coque esquisito" | D | elenco inteiro na folha, com cara de anime e roupa do gênero |
  | "o rasengan ficou ruim e a corrida também" | F | bola com correntes, vento e miolo (`esfera.js`); corrida de ninja com a câmera ao lado → `sentido.mjs` |
  | "tem alguns objetos ao contrário, como a luva que acerta o kakashi e a utilização da katana" | C | todo objeto tem frente → cada um ampliado, no quadro do contato |
  | "torne o cabelo do mestre loiro", "branco no kakashi" | D | dito não uma vez: com a cor, vira o personagem da obra. Trocar o cabelo entre os nossos, sim |

  O que a conferência pegou sozinha: legenda em cima do rosto nos quatro primeiros quadros; bola de energia passando na frente do rosto; faísca do martelo longe do martelo; chifres do guerreiro do quadro parecendo coroa na cabeça
  de um visitante; cabelo preto lavado pelo raio (→ máscara da casca no `engine.js`) e marrom perto da luz dourada; quem corria saindo do quadro no giro da câmera. E, só no tamanho cheio: o raio entrando no telhado
  do portão e uma gota de chuva riscando o rosto do menino. Foram 580 quadros refeitos: vale olhar um quadro de cada lugar em 1080×1920 **antes** do render final.
- **29/12/2026: nono vídeo de anime, "Por que o vilão espera a transformação"** (várias obras, `bastidores` + `teoria` + `fato da obra`, 77 s, 216 palavras). Guardado inteiro em `kit/videos/transformacao/`. Foi o ponto de partida do seguinte.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "só quero que você levante uma dúvida, tipo: você já se perguntou por quê…" | H | gancho que levanta uma dúvida que todo mundo já teve; a pergunta volta no fim |
  | "não precisa especificar que é em Sailor Moon no primeiro quadro, mas nos animes em geral" | H | o primeiro quadro também não diz a obra, nem em placa |
  | "queria que ele acertasse o personagem e não a animação em si, e todos ficassem confusos" | C, F | o golpe encosta no corpo, e quem está em volta reage |
  | "a personagem levanta muito rápido depois do soco" | F | quem cai fica no chão até a piada ser lida |
  | "só de ver ela deitada dá pra ver que a anatomia tá toda bugada" | C | deitado é pose própria (`caido`, `deita`), nunca o boneco em pé girado; o cabelo se espalha no chão |
  | "quando eles viram de lado fica muito estranho, sem profundidade nenhuma" | D | **corpo que gira de verdade** → folha com a volta completa e `estalos.mjs` |
  | "ficou muito bom esse modelo de corpo, pode adotar como padrão, porque ele deixa os cenários 3D fazendo mais sentido" | D | padrão de todos os vídeos |
  | "pode mudar o modelo do cabelo do 17 e deixar o modelo das meninas mais femininos" | D | corpo `moca` com cílios, cintura, saia e penteado próprio; cabelo de rapaz repicado, com franja |

  O que a conferência pegou sozinha: caco de luz em cima do olho do robô (→ `rosto_livre.mjs`); quem trocava de lado num quadro só (→ `estalos.mjs` e `virada`); a borda da coluna riscando quem entrava nela; a nuca do professor cruzando o rosto;
  dois sons que pareciam tiro; três palavras cobertas por efeito; o cabelo da caída cortado reto no chão; e, depois da troca de penteado, a folha atravessando o rabo de cavalo da desenhista.
  Só com o vídeo já entregue: o céu da arena terminando num corte reto, na emenda da pintura (→ `ceu()` sem emenda e folhas densas no `revisao.py`). Quatro trechos refeitos, e a versão certa saiu com ` - definitivo`.
- **29/12/2026: décimo vídeo de anime, "Akira Slide: a freada que todo mundo copiou"** (Akira, `fato da obra` + `curiosidade`, 79 s, 222 palavras). Guardado inteiro em `kit/videos/akira-slide/`. É o ponto de partida do próximo.

  | Pedido | Família | Regra e teste |
  |---|---|---|
  | "queria que fosse uma criança no velotrol e todo mundo olhasse pra ela confuso, depois desse risada" | F | a piada fecha a sequência, e a reação tem dois tempos: confusão, depois riso, um de cada vez |
  | "bem pequenininha, uns 4 a 5 anos" | D | corpo `pitico`, bem menor que o `menino` |
  | "viesse mais rápido, levantando poeira e tirando onda" | F | poeira que nasce na roda e fica para trás, empinada e giro antes de parar |
  | "imagens parecidas pra cada personagem: pro Robin, herói de capa; pra Marceline, uma vampira" | D | mesmo tipo, sexo e papel, com desenho nosso, e o nome só na fala e na legenda |
  | "a cena inicial pode demorar mais, pra galera entender melhor tudo derrapando e ficando certinho" | F | em sequência, cada um vira cedo, desliza inteiro e fica uns 10 quadros parado antes do próximo |
  | "o áudio tem que vir mais cedo no início e depois cortar e voltar com a criancinha" | E, I | voz em 0,2 s; pausa aberta entre duas frases, efeitos 6 dB acima nela, e a voz volta no quadro da piada |

  O que a conferência pegou sozinha: cinco veículos saindo um de dentro do outro atrás da porteira (esperavam todos no mesmo ponto → fila); a moto neon atravessando a borracha da mesa (→ entra por cima e pousa); o velotrol
  roçando a tartaruga no final; luva 3D longe do braço (→ guidão mais perto); roda afundando quando o veículo tomba (→ `MEIA`). O `cruza.js` só foi escrito no fim, e 315 quadros foram refeitos: escrever junto com as cenas.
