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
| Tamanho da fala | **De 170 a 240 palavras.** A voz Puck fala cerca de 170 palavras por minuto (medido em 11 narrações: de 163 a 186), então 70 s pedem umas 200. Alvo prático: 200 a 240. |
| Fim | Corta na última palavra: `N` = (fim da última palavra + 0,1 s de atraso + 0,15 s) × 30. |
| Blocos | De 7 a 11, um por parágrafo da fala, com uma **micro-virada a cada 8 a 12 s**. |
| Estilo | Boneco modular 2.5D (1.5) num mundo 3D em cel-shading, com contorno de nanquim, cores vivas e câmera que nunca para. |
| Tempo de render | Cerca de 1 s por quadro em cada uma das duas metades feitas ao mesmo tempo (`render_tudo.sh`): de 20 a 26 min para 70 a 90 s. |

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
- **Fim seco:** a última frase convida a responder, debater ou ver a parte 2, sem "comenta aí", "segue a página" nem resumo. Quando couber,
  ela também emenda na primeira frase do vídeo (laço), como no aprovado. O convite direto vai na legenda do post (1.9).
- **Pontes entre blocos (família H):** nenhuma passagem abrupta. Vale para gancho → 2º bloco e para a entrada de explicação, personagem ou
  informação nova.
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
- **Voz intocada:** nunca cortada nem acelerada sem pedido; a imagem é que segue a voz. Na mixagem, a voz entra 0,1 s depois da imagem
  (`mix.py`), e a legenda acompanha (`captions.py`).

### 1.3 Ritmo, câmera e transições
**Trava de ritmo** (instruções, seção 7; medida com `node tools/ritmo.mjs`):

| Regra | Meta | No vídeo aprovado |
|---|---|---|
| Velocidade base | de 25% a 35% mais contida que a de um vídeo frenético: movimento que parecer apressado tem a duração multiplicada por 1,3 | aprovada pelo usuário |
| Pose-chave sustentada | de 0,6 a 1,2 s (18 a 36 quadros) | 1,0 s no meio da lista |
| Partes do corpo em movimento | 1 ou 2 por vez, em pelo menos 85% do tempo | 91% |
| Entrada e saída do movimento | longas: gesto de 10 a 14 quadros, deslize de câmera de 20 a 60 | deslize de 40 no meio da lista |
| Vida parada | respiração lenta (0,8 cm e 0,5°) e piscada esparsa, de 2 a 5 s (`PISCA`) | piscada de 0,5 a 2,3 s; a regra nova é mais calma |
| Explosão rápida | só nos picos: abertura, golpe, susto, clímax (gesto de 6 a 8 quadros) | tambor, sino, multidão, onda |

- **Trocas de plano:** um plano a cada 1,5 a 2 s, em média (o aprovado: 39 planos em 68 s, média de 1,75 s, o menor com 0,7 s e o maior com
  3,5 s). Em 70 a 90 s, de 38 a 52 planos.
- **Passagem:** fusão de 8 quadros (~0,27 s, `dissolve.py`) em toda troca. **Corte seco** só na abertura (0 a 3 s) e no clímax: `seco: true`
  no plano, com `export const CLIMAX = [primeiro, último]` no `story.js`. Sem outras transições.
- **Abertura:** o primeiro quadro já mostra o personagem fazendo a ação do gancho. Sem título.
- **Cenário de explicação:** mecanismo, número ou bastidor vai para uma cena própria (corte em camadas com rótulos, raio-X, interior de
  máquina, a comparação de casa em close) e volta para a cena principal no clímax.
- **Cenários:** cenário novo só quando a história muda de lugar ou de tempo. No mesmo cenário, varia-se distância e ângulo: geral → médio →
  rosto → objeto citado → reação. Ângulo baixo ou inclinado nos momentos de tensão.
- **Câmera sempre em movimento** (no aprovado, 99% dos quadros):
  - contínua: o empurrão do plano nunca volta a zero quando começa um deslize (`shotCam`);
  - no plano parado, aproximação de 0,0015 a 0,0035 por quadro (`push`; padrão 0,0025); em palavra de impacto, ~0,006 por ~35 quadros;
  - inclinação de 4 a 8° nos momentos fortes; nunca solavanco de 3 quadros nem câmera na mão;
  - mudança de lugar como voo contínuo (`via`) ou plano novo com fusão.
- **Efeitos de câmera:** tremor de 7 quadros, alternando o lado, só em impacto forte; clarão branco só na virada principal; quadro de impacto
  (imagem em duas cores por 2 quadros, `IMPACTOS`) só no golpe que acerta.
- **Fotossensibilidade:** no máximo 3 clarões ou quadros de impacto por segundo, somados (o `revisao.py` confere).
- **Entradas:** objeto entra em ~0,5 s; fundo animado gira devagar; desfoque de movimento automático, nunca através de um corte.

### 1.4 Luz, cor e acabamento
- **Luz por atos:** dia na apresentação; fim de tarde quando algo dá errado; noite azul no clímax; luz quente na explicação ou na recompensa.
  A troca acontece na virada, nunca no meio de uma frase.
- **Presets e fundo:** `LOOKS` do motor (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), por exemplo
  `{ ...LOOKS.day, shadowSize: 12 }`. Todo plano tem cenário, céu ou parede pintada; nunca fundo preto vazio.
- **Metas de imagem (`tools/lookmatch.py`):** brilho médio de 0,36 a 0,54, fora da faixa da legenda (aprovado: 0,48); contraste de 0,17 a 0,29
  (0,18); ponto de preto de 0,03 a 0,14 (0,13) e de branco de 0,82 a 1,0 (0,83); saturação mediana de 0,38 a 0,65 (0,61). Pretos levemente
  quentes, nunca azulados. Brilho se ajusta com `gam`, não com exposição.
- **Cores:** saturadas e variadas. Peça de kit é tingida com a paleta da cena, nunca cinza puro.
- **Brilho (bloom):** só o que emite luz (`glow()` no mundo, `glow: true` no cartão): fogo, magia, explosão, lâmpada, sol, lua, tela. Papel,
  parede e roupa, nunca.
- **Desfoque de fundo:** sutil, em cerca de um terço do vídeo (planos médios e fechados), com `st.dof = true`. O fundo continua reconhecível e o
  personagem principal, sempre nítido.
- **Primeiro plano:** em cerca de 20% das cenas, um objeto do cenário passa perto da câmera numa borda, sem cobrir rosto nem legenda.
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
  | cor dominante parecida e arquétipo de cabelo comum, quando o usuário pedir | silhueta, cabelo marcante ou uniforme icônico |
  | situação narrativa contada do nosso jeito | cena quadro a quadro, fala literal ou página de mangá |

- **Pessoa real com nome** (autor, editor, dublador) nunca é desenhada: aparece em placa ou texto.
- **O boneco (`web/boneco.js`, cartão `fig()`), em relação à largura da cabeça (100%):**

  | Tipo (`corpo`) | Ombros | Tronco | Quadril ao chão | Barra da roupa | Altura total |
  |---|---|---|---|---|---|
  | `adulto` | 66% | 105% | 129% | 84% | 3,5 cabeças |
  | `forte` | 79% | 103% | 118% | 96% | 3,3 cabeças |
  | `mulher` | 63% | 102% | 127% | 94% | 3,4 cabeças |
  | `velho` | 67% | 100% | 106% | 92% | 3,2 cabeças |
  | `menino` | 57% | 77% | 85% | 74% | 2,7 cabeças |
  | `avo` | 66% | 71% | 62% | 89% | 2,4 cabeças |

  - **Cabeça** branca pura (#ffffff), quase redonda (altura = 95% da largura), contorno grosso.
  - **Rosto:** olhos ovais pretos em pé, sobrancelha em traço e boca pequena. Nada além disso. No giro, o rosto desliza 10,5% (3/4) ou 16%
    (perfil).
  - **Tronco** em cápsula, com a **mesma altura** de frente, em 3/4 e de perfil: o que gira é a gola, a faixa e a estampa.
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
- **Gestos:** com preparo, chegando de 0 a 3 quadros antes da palavra. Corrida com ciclo de 9 a 17 quadros. Multidão em cartões guardados
  (`cache: true`), com fase, tamanho e expressão diferentes.
- **Expressões que existem:** `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`,
  `relief_open`, `dazed`, `pained`, `lick`, `proud`, `angry`, `sad`, `determined`, `cry`, `scared`, `grito`, `bufa`. Outro nome para o render com
  uma mensagem de erro.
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
- Nunca junta palavras dos dois lados de uma vírgula ou ponto; artigo e preposição não fecham bloco.
- Números em algarismos a partir de 10 (10, 92, 400, 220 milhões). Nome composto não se parte (lista `JUNTAS`). Quebra ruim se corrige em
  `work/legenda_fixa.json`.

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
- **Efeitos:** um por ação, e cada repetição sai diferente (`tools/sfx_vary.py`); o quadro de cada som segue a curva da animação e começa depois da
  fusão (~8 quadros); o impacto cai no quadro em que o movimento chega. O celular quase não toca abaixo de ~200 Hz: o peso do golpe vem do estalo
  e dos médios (`impacto3` já é assim).
- **Sem chiado:** nada de whoosh chiado nem vento ou multidão de ruído contínuo. Usar um swell tonal suave, ou nada.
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
- **Nada vai para o GitHub sem autorização.**

### 1.9 Publicação ("finalizar")
- **Antes:** a revisão pré-publicação (Trava 4) sem nenhum vermelho.
- **Capa** em 1080×1920, com até 5 palavras: quadro do próprio vídeo ao fundo, com o assunto na metade de baixo e o topo livre; etiqueta vermelha e
  título em Anton branco, com a palavra de impacto em amarelo (`tools/cover_lib.py`; `centro=True` centraliza). A principal é a mais chamativa; a
  alternativa traz outro ângulo do tema ou a versão centralizada.
- **Legenda do post:** 1 ou 2 linhas, com pergunta aberta e convite. **Hashtags:** de 3 a 6, entre amplas e de nicho.
- **Janela de publicação:** com base em dados reais do perfil. Sem dados, uma hipótese para testar, no horário de Brasília, dita como hipótese.
  Nunca inventar métrica.
- **Onde salvar:**

  | Pasta | Arquivo | OneDrive | Google Drive |
  |---|---|---|---|
  | `Vídeos` | `<Título>.mp4` (só a versão final) | sim | não |
  | `Áudios` | `Áudio - <Título>.wav` (a narração enviada) | sim | sim |
  | `Capas` | `Capa principal - <Título>.png` e `Capa alternativa - <Título>.png` | sim | sim |
  | `Hashtags e Títulos` | `Hashtags e Títulos - <Título>.txt` | sim | sim |

  São as pastas que o canal já usa (`Animezorde` no OneDrive; `ANIMEZORDE › Vídeos Animados` no Google Drive). **No primeiro "finalizar" do v2,
  perguntar se os vídeos novos vão para elas ou para pastas só do v2.** `<Título>` exatamente como o usuário escreve. Antes de salvar, listar a
  pasta: não duplicar nem sobrescrever sem pedir.
- **Depois de publicado** (2 a 3 dias): se o usuário mandar a curva de retenção, `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"` mostra
  a queda no gancho e as quatro maiores quedas, com o plano e a frase de cada uma. A causa vira regra pela Parte 5.

---

## Parte 2: Travas de aprovação e conferência

Nenhuma etapa cara começa sem a anterior aprovada. Cada trava existe para o erro aparecer enquanto corrigir ainda custa pouco.

| Trava | Quando | O que vai para o usuário | Como gerar |
|---|---|---|---|
| **1. Roteiro** | antes da gravação | a entrega em 7 itens (`roteiro.md`) | `python3 tools/script_check.py roteiro.txt` limpo, com as passagens lidas uma a uma e os riscos por frase conferidos |
| **2. Personagens e plano** | junto com a Trava 1: o usuário confere enquanto grava | folha de personagens na luz da cena (frente, 3/4, perfil, costas, expressões e pose-chave) + roteiro de produção | `node tools/prova.mjs work/elenco.json stills/elenco.jpg` e `script_check.py --plano work/FRASES.md` preenchido |
| **2,5. Cena piloto** | depois do áudio, quando houver pose, roupa, efeito ou modelo novo | a cena mais difícil completa, com som e legenda (~3 a 6 s) + 3 quadros de estilo | `bash tools/piloto.sh <início_s> <fim_s>` → `out/piloto.mp4`; `bash tools/piloto.sh estilo q1,q2,q3` → `stills/estilo.jpg` |
| **3. Prévia** | depois do áudio (e da piloto), antes do render completo | folha frase × imagem + prévia por plano + resumo das checagens | `frase_sheet.py`, `triptych.py`, `qa_layout.mjs`, `ritmo.mjs`, `dup_scenes.py`, `lookmatch.py` |
| **4. Revisão pré-publicação** | com o MP4 pronto, antes de mandar e antes do "finalizar" | `out/revisao.md` (semáforo por família) + teste de celular | `python3 tools/revisao.py "out/<Título>.mp4" --layout` (no "finalizar", `--entrega final` confere capas e texto) |

**Conferência antes da Trava 3** (tudo corrigido ou justificado antes de mandar):
1. `node tools/qa_layout.mjs 3`: CORTE, TEXTO, TEXTxROSTO, LADO (família A) e FLUTUA (família B). Figurante cortado na borda é aceito; o aprovado tem
   15 casos de LADO, 1 de FLUTUA e 1 de CORTE, todos por um instante.
2. `node tools/ritmo.mjs`: a trava de ritmo de 1.3. Plano que aparece na lista tem de ser pico.
3. Folha frase × imagem: um quadro no meio de cada frase, com o texto embaixo (família E).
4. Prévia por plano: começo, meio e fim de cada um (famílias A e B).
5. Cenas repetidas: `python3 tools/dup_scenes.py check`, contra os vídeos do v2 já entregues.
6. Imagem: `python3 tools/lookmatch.py stills/frases --every 1`. Fora da meta, corrigir a maior diferença e anotar em `work/RODADAS.md`.
7. `node tools/bbox.mjs` quando houver móveis; `node tools/cotovelos.mjs` (cotovelo que salta: no aprovado sobram 11, na batida do tambor e num susto);
   `node tools/camera_check.mjs` (trancos: no aprovado sobram 27, dos tremores pedidos).
8. Efeitos principais em tamanho grande (família F) e o rosto de cada personagem principal em 1080×1920, ao lado de `modelo-aprovado/`.
9. **Revisão por família**, olhando as folhas:

| | Pergunta |
|---|---|
| A | Algum texto, rosto ou assunto cortado, sobreposto, na borda ou escondido em algum momento do plano? |
| B | Tudo está apoiado, com sombra projetada e mancha de contato? Algo atravessa móvel, parede ou chão? Os objetos segurados estão na mão? As trajetórias passam por caminho livre? |
| C | As poses são as da ação real? Braço em tubo com curva macia, luva sem dedos, cotovelo sem saltar, joelho para a frente? As camadas seguem sempre a mesma ordem? |
| D | Cabeça branca redonda, olhos ovais em pé, tronco com a mesma altura em todos os giros? A obra se reconhece pelos indícios, sem copiar ninguém? Cada personagem se lê de longe? |
| E | Cada frase tem sua ação na tela, no momento da palavra? As frases que relembram mostram cada item? |
| F | Cada efeito tem camadas e movimento? A ação é real, e não um objeto solto? Pose firme no corpo do vídeo e explosão só nos picos? |
| G | Render com `DONE` e N quadros? Sem pisca-pisca nem quadro congelado? Nada aprovado mudou sem pedido? |
| H | De 70 a 90 s, com micro-virada a cada 8 a 12 s, pontes, pronúncia escrita como se fala e fim que puxa comentário, debate ou parte 2? Fato, teoria e opinião separados, com aviso antes do spoiler? |
| I | Trilha a −20 dB, efeitos a −12 dB e no quadro certo, rampas longas e corte seco na última palavra? |
| Celular | Na folha do celular, legenda, rosto e a ação principal se leem sem ampliar? (só na Trava 4) |

**Entrega**
- Render completo (`bash render_tudo.sh`, em segundo plano) só depois da Trava 3 aprovada.
- Esperar `DONE` e N quadros, conferir com `python3 tools/saltos.py`, depois `python3 tools/dissolve.py` e `bash finish.sh`.
- Conferir `out/qa_sheet.jpg` e a folha frase × imagem do MP4 (`tools/frase_sheet.py mp4 …`): sem quadro congelado nem preto, volume entre −14 e
  −15 LUFS.
- Trava 4 sem vermelho e com as perguntas respondidas. Só então mandar o vídeo, com os amarelos que sobraram ditos em uma linha.

---

## Parte 3: Mapa de erros (famílias A a I)

Cada família tem: **como aparece**, **causa**, **regras** e **teste que pega**.

### A. Enquadramento e sobreposição
**Como aparece:** texto cortado ou colado na borda; texto sobre texto ou sobre rosto; assunto cortado, na borda ou escondido atrás de objeto; "?", "!" e
balões fora da cabeça; cartão explicativo solto no meio da cena.

**Causa:** elementos posicionados por número, um de cada vez, sem medir o que a câmera vê no começo, no meio e no fim do plano.

**Regras**
- **Enquadrar pela conta:** a meia-largura visível é d·tan(fov/2)·0,5625, em que d é a distância até a câmera. Afastar até o assunto caber com 5% de
  margem. Em close pode cortar o corpo, nunca a cabeça.
- **Zonas:** seguir 1.6. Nada importante atrás da legenda; se colidir, move-se a câmera ou o cenário, nunca a legenda.
- **Linha da câmera:** o assunto fica pelo menos 0,3 m à frente de qualquer objeto; nada passa na frente de rosto ou de texto sendo lido.
- **Dentro do cartão:** o que sai do corpo (capa, arma, efeito) cabe dentro do cartão.
- **Grupos:** aparecem inteiros ou ficam fora do quadro, e a câmera vai até eles.
- **Sinais na cabeça:** "?" e "!" centrados logo acima do topo da cabeça medido; balão com o conteúdo no centro e 10% de margem.
- **Explicação** (conta, lista): numa superfície da cena (parede, quadro, mesa), e a câmera vai até ela.
- **Texto do cenário:** sempre como cartão com `texto: true`, para a checagem enxergar.

**Teste:** `node tools/qa_layout.mjs 3` e a prévia por plano.

### B. Física e contato com o cenário
**Como aparece:** personagem ou objeto flutuando; objeto que descola da mão; cartão cortando móvel; câmera atravessando objeto; projétil que some atrás do
morro.

**Causa:** o cartão e os modelos não "sabem" onde estão o chão, o móvel e o caminho; a posição é chutada para caber no enquadramento.

**Regras**
- **Apoio:** todo personagem e objeto tem apoio visível, ou é claramente um efeito. Para enquadrar, move-se a câmera, nunca o objeto.
- **Objeto na mão:** desenhado dentro do cartão do personagem (`objR`, `objL`), nunca como cartão solto. Chama ou efeito que nasce do objeto usa o ponto da
  mão no mundo (`maoDe` + `noMundo`).
- **Sombra:** todo personagem em pé tem silhueta projetada e mancha sob os pés. Cenário com relevo exporta `CHAO`; sem isso a sombra fica no plano do pé.
- **Sentado ou deitado:** cartão na frente do assento; deitado, o cartão sobe meia altura de corpo e a sombra continua no chão.
- **Cartão e 3D:** folga de 0,15 m entre cartão e superfície; câmera a pelo menos 1,5 m de qualquer objeto durante todo o movimento.
- **Modelos 3D:** posicionados pela caixa medida; objeto sobre uma superfície usa a altura medida dela.
- **Trajetória grande** (arremesso, voo, queda): passa por um corredor livre, bate visivelmente num obstáculo ou explode inteira à vista; o atingido reage
  no lugar alguns quadros antes de sair.

**Teste:** `node tools/bbox.mjs`, o aviso FLUTUA do `qa_layout` e a prévia por plano nos planos com contato.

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
- **Close de mão:** a mesma luva do boneco, em silhueta única com o polegar (modelo: `maoMoedas` no `arroz.js`).
- **Ação a dois:** close das mãos, com rótulo curto se precisar. **Explicar:** o personagem fica ao lado do quadro e aponta para ele, nunca para a lente.
- **Preferir poses em pé** para reações; deitado só quando a fala exigir.

**Teste:** `node tools/cotovelos.mjs` no filme inteiro (só pancada rápida pode sobrar) e `node tools/prova.mjs` com a pose-chave de cada personagem, olhada em
tamanho grande.

### D. Desenho de personagem
**Como aparece:** cabeça que não é branca e redonda; detalhe facial a mais; boneco chapado, sem sombra; tronco que encolhe quando vira; papel que não se lê de
longe; personagem próximo demais do original protegido.

**Causa:** um boneco base para todos os papéis e nenhuma folha aprovada antes da montagem.

**Regras**
- **Proporção e construção:** as de 1.5, sem exceção. Personagem novo escolhe um tipo de `CORPO` e ganha roupa, cabelo e acessório em `E`.
- **Sinais de longe:** feminina: tipo `mulher`, barra longa e cabelo preso com enfeite; idoso: `velho` ou `avo`, cabelo claro e sobrancelha grossa; criança:
  `menino`; trabalhador ou lutador: `forte`; estudante, médico, soldado e outros: a peça que define o papel (gola, jaleco, chapéu), criada como roupa nova.
- **Roupa de outra época ou tema:** o boneco nasceu com quimono, casaco longo e toalha. Uniforme, camisa, calça, jaleco, armadura ou terno são criados no
  `boneco.js` com a mesma construção (cápsula, contorno, relevo, sombra entre peças), antes das cenas, e passam pela Trava 2.
- **Versões do mesmo personagem:** cada uma muda algo visível de longe, e o detalhe citado na fala aparece com clareza.
- **Semelhança com a obra:** pela tabela de indícios de 1.5.
- **Criatura ou mascote:** desenho nosso; a base coincide com a base do cartão, e ela é conferida sozinha: no chão, numa mesa e num degrau.
- **Rosto livre:** barba, cabelo e acessórios não cobrem olhos nem boca.

**Teste:** folha de personagens (`tools/prova.mjs`) aprovada na Trava 2, ao lado de `modelo-aprovado/elenco.jpg`.

### E. Imagem fora da fala
**Como aparece:** frase inteira com personagem parado ou imagem genérica; ação citada que não acontece na palavra; legenda ou efeito fora do tempo; vídeo que
sobra depois da última palavra.

**Causa:** plano montado por cenário e por estimativa, não frase por frase pelas pausas reais da voz.

**Regras**
- **Antes do código:** preencher o roteiro de produção (`work/FRASES.md`). Nenhuma frase fica sem ação própria. Verbo de ação na fala = a ação na tela, no quadro
  da palavra. Frase que relembra várias coisas mostra um flash de cada uma.
- **Tempo:** o início de cada frase vem das pausas reais (`timing.py`); a troca de cena cai no começo da frase, e o efeito, na palavra.
- **Narração regravada:** não refazer o plano; mapear os tempos antigos para os novos ("Regravação" em `motor.md`).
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
**Como aparece:** pisca-pisca de superfícies, contorno tremendo, quadro congelado; cartão que não mostra o estado novo; fusão feita sobre quadros velhos; correção
que estraga o que já estava aprovado.

**Causa:** atalhos no processo (rodar antes de terminar, mexer além do pedido, apostar sem amostra) e detalhes técnicos do motor.

**Regras**
- **Superfícies:** nenhuma coplanar (folga de pelo menos 0,02 m); em cenário grande com sol baixo, `noShadow: true`.
- **Quadro congelado:** todo plano termina em aproximação lenta. `push: 0` só se algo na cena se mexe.
- **Chave do cartão:** inclui todo estado que muda o desenho, com o tempo arredondado. Conferir o último quadro de cada animação de cartão.
- **Ordem do acabamento:** esperar `DONE` e N quadros antes de `dissolve.py` e `finish.sh`. Em re-render parcial, apagar antes os `frames/_orig` refeitos.
- **Corrigir só o que foi pedido:** "só o visual" não mexe na animação: guardar `web/` antes e conferir com `node tools/igual.mjs web_antes web`. Se uma
  checagem pedir mudança em algo aprovado, afrouxa-se a checagem, não o desenho.
- **Mudança grande** (traço, câmera, som, resolução): amostra de ~10 s aprovada antes.
- **Ponto de partida:** o último vídeo finalizado do v2, ou o kit. `new_from.sh` recusa projeto do modelo antigo.
- **Kit atualizado:** no "finalizar", as melhorias genéricas do motor voltam para o kit da skill.

**Teste:** `python3 tools/saltos.py`, o `finish.sh` (congelado ou preto) e o log do render com `DONE N`.

### H. Roteiro e narração
**Como aparece:** passagem seca entre blocos; informação jogada; roteiro que passa de 90 s ou não chega a 70; bloco comprido sem virada; abertura que explica em vez
de mostrar; teoria dita como fato; spoiler sem aviso; nome estrangeiro lido pela grafia.

**Causa:** roteiro escrito como lista de fatos e medido sem a velocidade real da voz.

**Regras:** as de 1.2.
- **Pontes:** consequência, pergunta, "e foi aí que", "só que", "por isso", "pra entender isso". Personagem novo entra pela relação com o que já foi dito.
- **Tamanho:** acima de 240 palavras, cortar antes de mandar; abaixo de 200, conferir se a voz chega aos 70 s.
- **Fim:** ler a última frase e a primeira em sequência antes de mandar.

**Teste:** `python3 tools/script_check.py roteiro.txt`: palavras, duração, tempo de cada bloco, marcações, algarismos, frases longas, gancho, fim e cada passagem.

### I. Som
**Como aparece:** trilha com buracos ou volume mudando de repente; whoosh chiado; efeito antes da animação; trilha que disputa com a voz; efeito que engole uma
palavra.

**Causa:** camadas sem sobreposição, rampas curtas e sons marcados em espaçamento fixo, em vez da curva da animação.

**Regras:** as de 1.7. Som de ação sai da biblioteca `tools/sons.py`; som novo entra nela e na amostra.

**Teste:** as linhas do `mix.py` (níveis e trechos mais cobertos), o `finish.sh` (−14 a −15 LUFS), o `revisao.py` e ouvir a emenda do fim com o começo.

---

## Parte 4: O que o motor ainda não faz

| O que falta | Consequência | O que fazer |
|---|---|---|
| O boneco só tem quimono, casaco longo (`haori`) e toalha | tema escolar, moderno, medieval ou de ficção fica sem roupa | criar a peça no `boneco.js` com a mesma construção (`peca`, `pecaV`, `contorno`, `oclTraco`), antes das cenas, e mandar na Trava 2 |
| Cabelos: `coque`, `coquinho`, `curto`, `tigela`, `mulher`, `avo`, `lenco`, `chapeu`, `careca` | cabelo comprido solto, boné e capacete não existem | criar como nova calota (`calota`) ou objeto por cima da cabeça |
| Poses de luta (carga, disparo, soco, chute, defesa) | golpe fica genérico | compor com `modo: 'lado'`, `incl`, `R`, `L` e `golpeT`; se não bastar, criar a pose e aprovar na Trava 2 |
| Sentado é sempre ajoelhado no chão | não encaixa em cadeira | criar a pose com as pernas dobradas |
| A sombra do boneco não sobe em móvel nem parede | a silhueta continua no chão, por baixo da mesa | enquadrar sem o encontro, ou `sombra: false` no ator |
| Cartão visto muito de cima (câmera acima de ~45°) | o boneco parece tombado para trás | plano alto só com gente pequena no quadro |
| Destruição animada de construções | o prédio some de um quadro para o outro | montar a construção em peças, animar a queda com poeira e manter os destroços à vista |

---

## Parte 5: Como registrar um erro novo
1. **Descrever de forma geral:** o erro tem de valer para qualquer vídeo, sem nome de vídeo.
2. **Achar a família pela causa, não pela aparência**, e escrever a regra nela. Causa nova, família nova (J, K…).
3. **Escrever o teste que pega o erro.** Regra sem teste tende a voltar.
4. **Valor novo** muda só na Parte 1. **Limite do motor** ganha uma linha na Parte 4.
5. **Registrar o pedido** no Histórico, com a data, o vídeo, o pedido e a família.
6. **Espalhar:** se mudou o que o usuário vê, atualizar `claude/PADRAO_DE_VIDEO.md` no Project.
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
