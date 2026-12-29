# O motor (three.js no Chromium sem tela): guia de uso

Cada vídeo é uma página web (`web/index.html`) que desenha **um quadro por chamada** de `window.renderFrame(f)`. Tudo é função pura do número do
quadro, então qualquer quadro pode ser renderizado sozinho (prévias, retomadas). São 30 quadros por segundo em 1080×1920. Os valores de imagem,
ritmo e zonas ficam em `padrao-de-qualidade.md`; o que já existe pronto, em `banco-de-pecas.md`; aqui fica só a API.

**Arquivo de vídeo guardado:** `cinco-minutos: web/casa.js` quer dizer o `web/casa.js` do vídeo `cinco-minutos`. Cada vídeo mora num arquivo só, `kit/videos/<vídeo>/projeto.json.xz`: leia um arquivo com
`python3 kit/video.py le cinco-minutos web/casa.js`, ou abra o projeto inteiro com `bash kit/abre_video.sh`.

## De onde nasce um vídeo
- **Do último vídeo finalizado do v2:** `bash kit/new_from.sh ~/shorts-v2/<último_finalizado> ~/shorts-v2/<slug>`. Copia tudo, menos quadros, saídas,
  `work/` e áudios, e roda o `kit/update_tools.sh`, que traz o motor e as ferramentas atuais sem mexer no que é do vídeo.
- **Do kit:** `bash kit/setup.sh ~/shorts-v2/<slug>`. O projeto que ele cria **já é o vídeo aprovado**, completo (cenas, voz-guia, trilha, legenda): dá
  para renderizar qualquer quadro e comparar com `modelo-aprovado/`. Para o vídeo novo, trocam-se `story.js`, `world.js`, `arroz.js` (cartões da
  história), `audio.py` e `roteiro.txt`, e apagam-se `work/voz.json`, `work/phrases.json` e `work/legenda_fixa.json`.
- **De um vídeo guardado:** `bash kit/abre_video.sh akira-slide ~/shorts-v2/<pasta>` (o mais novo: veículos com gente montada, avenida, mesa gigante, cinema e seis mundos pequenos). `transformacao` também abre com o corpo que gira (telhado, estúdio de anime, aula, cidade em miniatura, arena). Os de antes reabrem com o boneco daquela época, iguais ao publicado: `chidori` (tempestade com portão, lago, bambuzal, museu, corredor comprido, raio e corrida de ninja), `kamehameha` (montanha que explode, praia, ilhas, porta com sombra, quarto com espelho, estádio), `jogo-de-cartas` (estádio com multidão, mesa gigante, arena, montanha de cartas, Terra), `tres-regras` (sala com estátuas, fogo e porta), `copo-nen` (muitos lugares pequenos), `corrida-area51` (deserto, multidão), `cinco-minutos` (sala, planeta) ou `dez-mil-socos` (dojô e montanha). Reabre o vídeo finalizado
  inteiro (cenas, cenários, voz, trilha e legenda), para refazer um trecho ou começar outro a partir dele. É o melhor ponto de partida para tema de anime.
- Os projetos do v2 moram em `~/shorts-v2/`. O `new_from.sh` e o `update_tools.sh` recusam projeto do modelo antigo.

## Arquivos
| Arquivo | O que faz | Muda por vídeo? |
|---|---|---|
| `web/engine.js` | Renderizador, materiais, contorno por distância, `LOOKS` (luzes prontas), céu, cartões iluminados pela cena, **luz do boneco 2.5D**, **sombra projetada e de contato**, pós-processamento (tone map, gamma, pretos quentes, vinheta, clarão, brilho, desfoque de lente e de movimento). | não |
| `web/boneco.js` | **O boneco modular 2.5D:** `boneco()`, tipos `CORPO`, elenco `E`, objetos de mão `OBJ`, canetas `PenC` (cor) e `PenR` (relevo). | só para criar roupa, cabelo, objeto ou pose nova |
| `web/volta.js`, `web/penteados.js`, `web/chapeus.js`, `web/moca.js` | **O corpo que gira de verdade** (padrão desde 29/12/2026): cabelo que dá a volta na cabeça, penteados novos, elmos e chapéus, e o corpo de moça. O `boneco.js` já chama. Ver "Corpo que gira de verdade", abaixo. | acrescentar penteado e chapéu |
| `web/figura.js` | `fig()` (o cartão do personagem pronto), `maoDe()` e `noMundo()` (onde a mão está). | não |
| `web/camera.js` | `shotCam` (deslizes, voo com `via`, aproximação `push`, tremor), `blinkAt` com `PISCA`, `gest`. | não |
| `web/toonbase.js` | Base de desenho: `Pen`, contornos, expressões (`FACE`) e bocas. | só para criar expressão nova |
| `web/viagem.js` | **A câmera que viaja:** `viagem` (chaves em cima de uma rota), `curva` (posição de quem corre), `vista` (frente, 3/4, perfil ou costas, conforme a câmera), `treme`. | não |
| `web/multidao.js` | Milhares de pessoas numa malha só: `folhaMultidao`, `espalha`, `criaMultidao` (correndo), `folhaPoses` (paradas ou sentadas). | não |
| `web/quartel.js`, `web/verao.js` | Peças de roupa: farda, quepe, óculos, antenas, capuz de ET, chapéu de alumínio e de vaqueiro; terno, vestido, viseira, mochila, fones, boia, chapéu de palha. O `boneco.js` já chama. | reaproveitar e acrescentar |
| `web/kit.js` | Modelos 3D Kenney com o material do vídeo: `loadKit`, `place`. | não |
| `web/main.js` | Liga o estado do quadro à câmera, luz, mundo e atores. Lê do `world.js`, se existirem, `FOGO` e `CHAO`. | não |
| `web/marrenta.js` | Jaqueta de couro (`jaqueta`), pirulito, capacete de antena (`capaceteE`) e presas de vampira. O `boneco.js` e o `quartel.js` já chamam. | reaproveitar e acrescentar |
| `web/reptil.js`, `web/lutador.js` | Peças de roupa e corpo do general réptil (elmo, cauda, couraça de escamas, garras) e do lutador (cabelo solto, munhequeira). O `boneco.js` já chama. | reaproveitar e acrescentar |
| `web/fx3.js`, `web/relogio3.js`, `web/pano.js` | Efeitos e relógios em 3D de verdade; tira de papel. | reaproveitar e acrescentar |
| `web/peca3.js`, `web/raio.js`, `web/luzes.js`, `web/tartaruga.js`, `web/capacete.js`, `web/bichos.js` (com `bicharada.js`) | Peças comuns dos cenários em viagem (rota `MUNDO`, placa, tela, piso, parede com vão, facho de luz); raio de energia; luz pela hora do dia; tartaruga; capacete e bichos (o `boneco.js` já chama). | reaproveitar e acrescentar |
| `web/base.js` | Peças de cenário do vídeo aprovado: `pincel`, `ceu`, `casa`, `barco`, `torii`, `mar`, `onda`… | reaproveitar e acrescentar |
| `web/world.js` | Cenários 3D (`updateWorld(set, w, f)`), um por `set`. Exporta `FOGO` e `CHAO`. | **sim** |
| `web/arroz.js` | Cartões da história aprovada. Num vídeo novo, um arquivo com o nome da história faz esse papel. | **sim** |
| `web/socos.js` | Cartões e elenco de "Dez mil socos": socos, ar empurrado, neve, luz dourada, roupa que rasga. Importe só o que usar. | reaproveitar e acrescentar |
| `web/dojo.js`, `web/hoje.js`, `web/telas.js`, `web/pecas.js` | Dojô; sala e quarto de hoje; telas de celular; peças repetidas (`inst`, `pico`). | reaproveitar e acrescentar |
| `web/story.js` | `N`, `LIGHTS`, `SHOTS`, `CLIMAX`, `state(f)`: o que aparece em cada quadro. | **sim** |
| `web/cruza.js` | O que o `tools/cruza.mjs` mede: `pecas(estado)` devolve as peças soltas e as fixas do quadro; `paradas`, as pilhas que não mudam; `atras: true` na placa que fica de pé atrás de gente; `atras: 0.12` (folga em metros) na coisa erguida pelas duas mãos logo atrás do cabelo; `soCabeca: true` na energia (só conta se cobrir o rosto); `vidro: true` na vitrine; `com: ['nome']` na peça apoiada ou guardada em outra. **Escrito para cada vídeo.** Modelos: `transformacao: web/cruza.js` (folha erguida, torres de papel, tiro, placar), `chidori: web/cruza.js` (energia, vidro, peça apoiada e o corpo que se inclina), `kamehameha: web/cruza.js` (corpo das pessoas, bicho, carro e placas) e `jogo-de-cartas: web/cruza.js` (cartas aos montes). | **sim**, quando há peça solta |
| `web/fx.js`, `web/anim.js`, `web/imagens.js` | Efeitos, reforço de movimento e imagem pronta como cartão. | não |
| `web/prova.html`, `prova.js`, `efeitos.html` | Folhas de personagens e de efeitos. | não |
| `render.mjs` | Playwright → `frames/fNNNN.jpg` (`RESUME`, `NOHUD`, `TESTSET`, `CAMOVR`, `CHROME`, `SCALE`, `LIGHTOVR`, `NOMB`). | não |

O Chrome é achado sozinho (`/usr/bin/google-chrome` ou o Chromium do Playwright); para forçar outro, exporte `CHROME`.

## story.js
- **`N`:** total de quadros = (fim da última palavra + 0,1 s de atraso + 0,15 s) × 30.
- **`SHOTS`:** `[{ a, id }, …]`, com o quadro inicial de cada plano; cada `id` é uma função em `CENAS`. Exportar também `SHOT_LIST = SHOTS`. As ferramentas leem os `a:` daqui.
- **`export const CORTE_LIMPO = true`:** obrigatório em vídeo novo. Toda troca é corte limpo, sem fusão, e as ferramentas passam a conferir assim. Sem essa linha, elas tratam o vídeo
  como os antigos (fusão com `dissolve.py`, `seco: true` só na abertura e no clímax).
- **`CAMERA_VIAJA = true`:** a câmera atravessa os cenários. O `ritmo.mjs` e o `revisao.py` deixam de contar planos e poses paradas e passam a cobrar a régua de movimento.
- **Cena deslocada:** `{ a, id, d }`: `d` diz quantos quadros a cena andou em relação aos números escritos dentro dela. O `state(f)` faz `F = f - (S.d ?? 0)`, e a cena continua
  igual em outro ponto do vídeo. É assim que uma regravação ou uma cena nova no meio não obriga a reescrever as outras (exemplo: `dez-mil-socos: web/story.js`).
- **Tempo da palavra:** nada de número solto. `q(frase, 'palavra')`, do `tempos.js`, devolve o quadro da palavra na gravação. O arquivo é gerado por
  `python3 tools/tempos.py`: mudou a voz, roda de novo, e a cena anda sozinha.
- **`CLIMAX`:** `export const CLIMAX = [primeiro, último]`, em quadros. Só ali e nos 3 primeiros segundos vale movimento rápido; o `ritmo.mjs` e o `revisao.py` conferem.
- **`LIGHTS`:** o campo `light` aceita o nome de uma luz ou a própria luz (para misturar duas, na passagem do dia). Luzes a partir de `LOOKS` (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), ex.: `{ ...LOOKS.day, shadowSize: 12 }`. 
  **Sol baixo, de trás e de lado:** a base é `plan`, `tenso`, `pon` e `sala*` em `cinco-minutos: web/story.js` (`el` de 12 a 27, `rim` de 0,4 a 0,7). `shadowSize` é a meia-largura da
  sombra em metros: quanto menor, mais nítida (5,5 numa sala, 11 num campo). `nb` e `bs` ajustam a folga da sombra; quase nunca é preciso. `noShadow: true` só em cenário enorme.
- **`state(f)`** devolve `{ set, light, world, actors, grade, cam, center, dof, cut }`:
  - **Câmera que viaja (a padrão desde 24/12/2026):** seção própria, logo abaixo.
  - **Câmera que gira em volta do assunto:** `orb([{ f, look, dist, ang, alt, gira, push, fov, dur }])`, no `story.js` de `cinco-minutos`. `ang` de 11 a 28° para um lado ou para o outro, `alt` de 1 a
    22° (mais alto para mostrar assento e chão; negativo para deixar alguém ameaçador), `gira` de 3 a 9° por segundo. É o que mostra que a cena tem fundo.
  - **Câmera por posições:** `st.cam = shotCam(CAM, Math.max(f, CAM[0].f), KICKS)`, com `CAM = [{ f, pos, look, fov, roll, dur, via, push }]`. `dur` de 20 a 60
    quadros no corpo do vídeo. O `push` é proporcional à distância até o `look`: olhe para um ponto a menos de ~10 m, senão a câmera "anda" metros
    durante o plano.
  - **Atores** (atalhos do vídeo aprovado; `F` é o quadro atual):
    - `P(id, chave, opções, x, z, extra)` = personagem do elenco `E` com o pé no terreno, respiração e balanço mínimos;
    - `G(id, chave, opções, x, z, extra)` = figurante de multidão (`cache: true`, `res` 0,6): cartão guardado e repetido, muito mais leve. Use poucas
      fases e expressões por figurante;
    - `C(id, cartão, x, y, z, escala, extra)` = objeto ou efeito desenhado;
    - `pop(f, a)` = entrada com leve exagero (14 quadros).
  - **Piscada:** `PISCADA`, no começo do `story.js`. O vídeo aprovado pisca mais; **em vídeo novo, `const PISCADA = PISCA`** (de 2 a 5 s).
  - **Campos de um personagem:** `{ id, x, y, z, scale, roll, ...fig(chave, opções) }`. Também: `res` (1 a 1,4; até 2 em close), `chaoFixo: true` (a sombra
    fica no plano do pé, para quem está sobre uma plataforma), `sombra: false`, `larg` (largura da mancha de contato), `color` (tinge, para silhueta
    noturna), `order` (desempate entre cartões), `stretch: [sx, sy]`.
  - **Campos que resolvem encaixe e luz:** `pe` (quantos metros o personagem conta como mais perto; já nasce em 0,3, para o chão nunca cobrir o pé), `luz` 0..1 (luz forte colada nele, como
    bola de energia ou aura: some a sombra do sol e aprofunda a do pé), `contatos: [[x, y, z, meia largura, meia fundura, força]]` (manchas de contato no assento ou no chão), `proj: true`
    (a silhueta também faz sombra na parede e nos móveis).
  - **Cartão em tela cheia:** a 1,5 m ao longo da linha de visão, com escala pelo `tan(fov/2)`. Útil para close de mão e explicação.
  - **Texto de cena** (placa, número): cartão com `texto: true`, para o `qa_layout` conferir. Número que é a ação: `numero()` no `arroz.js`.
  - **Acabamento:** `st.dof` fica desligado: o desfoque apaga o contorno e o volume do cenário. `st.grade = { sat, vig, gam, expo, bloom, tint, tintAmt, flash, fade, impact, impactCol }`
    (padrões: sat 1,12 × 1,12, vig 0,22, bloom 0,5 só no que emite luz).
  - **Picos** (listas no fim do `story.js`, vazias no vídeo aprovado): `FLASHES = [quadros]` (clarão que some em 5 quadros), `IMPACTOS = [quadros]` (imagem em
    duas cores por 2 quadros) e `TELA = [{ f0, f1, card: (f) => velocidade(f / 30, { tipo: 'radial' }) }]` (efeito de tela inteira, entre a câmera e a cena).
    No máximo 3 clarões ou impactos por segundo, somados.

## Câmera que viaja (`web/viagem.js`) e palco (`corrida-area51: web/palco.js`)
Cada lugar é uma função de cena (`cenas_*.js`) que preenche `X.ST`. O `palco.js` tem os atalhos:
```js
import { X, cena, camera, gente, ninja, cartao, cl, lerp, sm, rn } from './palco.js'; import { q } from './tempos.js';
const K = [ // posições em [frente, lado, altura] da rota; em `MUNDO` (peca3.js), em [x, y, z] do mundo
  { f: 0, em: 'lider', pos: [0.7, 4.0, 0.5], look: [0.2, 0, 1.2], fov: 46, deriva: [1.2, -0.7, 0.05] },          // anda junto com 'lider'
  { f: q(1, 'pessoas') - 6, dur: 31, via: [7, 9, 2], pos: [11, 11.5, 7.4], look: [-44, -8, 0.6], fov: 58, abre: 4, tomba: 0.05 } ];
export const abertura = () => { cena('deserto', 'tarde', { mbPerto: 0.05, mbMax: 34, salto: 9 }); camera(RETA, K, { lider: { s, l } }); … };
```
- **Chave:** `f` e `dur` (15 a 45 quadros de viagem), `via` (ponto por onde passa: rente a gente, placa, porta), `mira` (quem fica no quadro enquanto ela dá a volta), `volta: ±1` (meia-volta: vira o rosto por esse lado),
  `adianta` (o olhar chega antes), `abre` (lente mais aberta no meio), `tomba` (inclina no meio), `deriva` e `derivaL` (por segundo, entre duas viagens), `zoom` e `gira`. Susto: recuar e fechar a lente na mesma
  chave (`fov` de 62 para 25), e o fundo cresce atrás de quem fica do mesmo tamanho.
- **Pessoas:** `gente(id, chave, [x, y, z], ângulo, opções)` em pé e `ninja(id, chave, s, l, fase, opções)` correndo com os braços para trás (`tras: 1`). As duas escolhem a vista pela câmera.
- **Quem a câmera acompanha entra em `ST.moveis`** (até 4 caixas): `[{ id, m: [x, y, z, giro], c: centro, h: meia caixa }]`. Sem isso o rastro cai em cima dele, e o olho sai dobrado. Vale para o contador, o
  carro e o objeto que andam junto com ela.
- **Rastro:** `mbPerto` (a partir de quantos metros borra), `mbMax` (em pixels) e `salto` (metros por quadro que a câmera pode andar sem o motor achar que foi corte).
- **Mergulho numa tela ou foto:** `work/foto.mjs <quadro> web/imagens/<nome>.jpg` fotografa o primeiro quadro do lugar seguinte; a foto entra na tela, a câmera chega até ela, e o corte não aparece. Mudou o
  lugar seguinte, fotografar de novo.
- **Multidão:** `folhaMultidao(elenco)` + `espalha(n)` + `criaMultidao(...)`; no quadro, `M.corre(gente, { frente, f, cam, rota, dentro })` devolve quem está perto, para virar personagem de verdade. `dentro` abre
  espaço em volta do principal e da câmera.
- **Volta completa, queda e perseguição:** `camLivre(pos, look, fov, giro, tremor)` (`copo-nen: web/palco.js`): a posição sai de uma conta por quadro, em vez de chaves.
- **Conferir:** `python3 tools/movimento.py` num vídeo pequeno, e o primeiro e o último quadro de cada parada.

## O boneco modular 2.5D (`web/boneco.js` + `web/figura.js`)
```js
import { fig, maoDe, noMundo } from './figura.js'; import { E, OBJ } from './boneco.js'; import { blinkAt, PISCA } from './camera.js';
Object.assign(E, { pescador: { corpo: 'forte', roupa: '#2f8a86', gola: '#1c5a5c', faixa: '#f2e6cc', cab: 'curto', cor: '#2a2230', seed: 47, fita: '#fbf6ea' } });
push({ id: 'pe', x: 1.2, y: chao + FOLGA - 0.055, z: 4, ...fig('pescador', { expr: 'grin', facing: 0.5, R: [96, -150], objR: 'peixe', blink: blinkAt(f, 3, PISCA), res: 1.2 }) });
```
**Opções de `fig(chave, opções)`**
| Opção | O que faz |
|---|---|
| `expr` | expressão (lista no padrão, 1.5); `react`: `gota`, `veia`, `lagrimas` |
| `look` −1..1, `blink` 0..1 | direção do olhar e piscada |
| **`giro`** (graus) | para onde o corpo olha, no chão: 0 de frente, 90 para a direita da tela, 180 de costas, −90 para a esquerda. Vale em pé (`modo: 'pe'`). Virada no lugar: `virada(f, quadro, 10, de, para)`, do `palco.js` |
| `rodopio: 1` | junto com `giro`, para quem roda sem parar: os braços também dão a volta |
| `facing` −1..1, `costas: true` | o jeito antigo, que continua valendo: `facing` 1 = 75°, e de costas parte de 180°. As contas de câmera (`vista`, `gente`) usam estes |
| `modo` | `'pe'` (padrão), **`'sofa'`** (sentado em móvel, com coxa, joelho e canela; ver abaixo), `'corre'` (de frente ou de costas), `'lado'` (correndo ou andando de perfil, com `dir` ±1), `'sentado'` (ajoelhado), `'base'` (base de luta: `desce`, `abre`, e `dir` ±1 para perfil), `'lotus'` (pernas cruzadas: joelhos para os lados, canelas cruzando na frente, um pé de cada lado; sem `R` e `L`, as mãos descansam nos joelhos) |
| `maos` | `'juntas'` (palmas no peito; `altM` = altura) ou `'colo'` (no colo, para o lótus) |
| `punho` | `'R'`, `'L'` ou `'RL'`: mão fechada; `escR`, `escL` aumentam a mão que vem para a câmera |
| `retoR`, `retoL` 0..1 | braço esticado de verdade (soco) |
| `cruzL`, `cruzR` 0..1 | soco cruzado: a mão sai do ponto pedido e atravessa na frente do peito até `alvo` |
| `leque` | braços a mais no mesmo golpe (`leque(n, fase)` no `socos.js`); sem sombra nem manga |
| `olha` −1..1 | vira só a cabeça |
| `resp`, `mesura` 0..1 | peito cheio de ar; reverência de frente |
| `vento` −1..1, `onda` 0..1 | para onde e em que ponto balançam faixa, cachecol e barra |
| `moleR`, `moleL`, `balanca` | braço pendurado, sem força |
| `muda: { … }` | troca qualquer campo do elenco só naquele quadro (barba crescendo, roupa rasgando) |
| `tras` 0..1 | corrida de ninja: tronco para a frente e os dois braços esticados para trás, em qualquer vista |
| `fase` 0..1 | ponto da passada em `corre` e `lado`: `(f * 0.075) % 1` correndo; `(f * 0.05) % 1` andando |
| `incl`, `cab` | inclinação do corpo e da cabeça, em graus |
| `R`, `L: [dx, dy]` | posição de cada mão a partir do ombro, em unidades do cartão (`dx` positivo = para fora, `dy` positivo = para baixo). Parado: `[20, 206]`; mão na altura do ombro: `[150, 0]`; braço para cima: `[90, -150]`. O cotovelo se resolve sozinho |
| `objR`, `objL`, `rotR`, `rotL` | objeto de `OBJ` na mão e o giro dele em graus |
| **`par`** | duas mãos em concha em volta de uma coisa: `{ c: [dx, dy] centro, r: raio, R e L: [ângulo do pulso, ângulo da ponta], k: 0..1 quanto fechou, obj, luz, frente }`. As duas mãos ficam inteiras, uma em cima e outra embaixo, com o objeto no meio. Prontas em `kamehameha: web/cenas_a.js`: `CARGA(lado, k, q)` e `SOLTA(lado, t, q)` (q: 1 adulto, 0,75 menino, 0,72 avó); `maos(ator)` dá o ponto entre elas no mundo |
| `omR`, `omL` | `[dx, dy]`: de onde o braço sai, quando o ombro padrão não serve |

**Elenco `E`:** `corpo` (tipo em `CORPO`; mulher adulta é `'moca'`), `roupa`, `gola`, `faixa`, `cab` (cabelo) e `cor`, `seed` (pequenas diferenças da cabeça), e se quiser `haori` + `barra`
(casaco longo), `fita` (faixa na testa), `listra`, `ponto` ou `ponto2` (estampa), `rem` (remendo), `barba`, `sobr`, `bigode`, `toalha`, `nu`.
- **Moça:** `corpo: 'moca'` com `cilios: true` (dois cílios e sobrancelha fina). Na roupa de luta, `saia: true` (saia rodada; `comp` 0,33, `barraS` a barra, `saiaW` a abertura), `calcaL: 21` (calça justa por baixo), `bota` e `laco: true` (laço no
  lugar do nó). `cab`: `'ondas'`, `'rabao'` (rabo alto; `elastico` é a cor do laço), `'cachos'` (comprido e ondulado; `florCab`), `'trancas'` ou `'longo'`. Mecha clara em `ondas` e `ventania`: `mecha: cor`.
- **Cabelo e barba:** `cab: 'longo'` (`cabL`), `'rabo'` (`elastico`), `tufo` (mechas espetadas), `macio` (linha interna clara, para cabelo branco), `nuca`, `barbaF: 'cheia'` (`barbaL` 0..1),
  `bigodeF: 'cheio'`, `fitaL` (ponta da faixa).
- **Roupa de luta:** `manga: { k, w0, w1, cor, barra }` (comprimento e largura), `calca` + `calcaL` (calça larga presa na canela), `comp` (barra curta), `no` (nó da faixa; `noL`, `faixaP`),
  `golaW`, `atadura` (faixas nos punhos e canelas), `manto`, `contas`, `palha`, `cachecol` (`cachL`), `cordao`.
- **Desgaste:** `rasgo` 0..1 (barra e manga em farrapo), `rems`, `remsS` e `remsC` (remendos no tronco, na saia e na calça), `capacete: cor` (bombeiro), `sombra: cor` (a pessoa inteira vira silhueta), `peito: true` + `nu: true` (sem camisa) e `resto` (o que sobrou da roupa,
  preso na faixa).
- **Hoje em dia:** `traje: 'moletom'` ou `'camiseta'`, com `estampa`, `calca` e `calcaC` (comprimento: abaixo de 0,6 vira bermuda), `macacao`, `capa` (`capaB`, `capaL`).
- **Guerreiro:** `couraca: 'escama'` com `placa`, `metalB`, `pedra`, `saiote`, `ombreiraM`, `bracal`, `bota`, `luvaC` e `luvaK`; `elmo: { lagarto: true, cor, cor2, vela, membrana }`; `garra` (pé de garra);
  `cab: 'solto'` (mechas longas ao vento, com `fita`), `munheq`, `sol` (sol no peito), `camisa` (gola por baixo), `barraS`. Exemplos prontos: `vil4` e `lut4`, em `cinco.js`.
- **Cauda:** `cauda` no elenco escolhe a pose (nomes em `CAUDA`, no `reptil.js`); no quadro, `cauda: [de, para, 0..1]` mistura duas, `caudaO` 0..1 balança, `caudaA` muda a abertura e `caudaL` o lado.

**Sentado em móvel:** não chute a altura. `noSofa(id, chave, opções, x, { z, pula })`, no `story.js` de `cinco-minutos`, usa a altura medida do assento e a câmera para achar `quad` (quadril), `joe`
(joelho) e `vies` (joelho para o lado), e já põe as manchas de contato. Vale de frente e em ângulo de até uns 30°.

**Pernas cruzadas em cima de uma almofada:** `naAlmofada(opções, extra)`, no `story.js` de `cinco-minutos`, põe o cartão na linha dos pés, perto da beirada da frente. No centro da almofada, a pessoa parece
empoleirada.

### Corpo que gira de verdade (29/12/2026)
Pedido: "quando eles viram de lado fica muito estranho, sem profundidade nenhuma"; aprovado como padrão: "deixa os cenários 3D fazendo mais sentido". Antes, quem girava era o desenho de frente ficando estreito, como um cartão de papel.
- **Tronco:** a largura vem do seno e do cosseno do giro, e a estampa, a gola e o nó andam em volta dele. O lado que virou para a câmera ganha um plano mais escuro. O braço de trás é desenhado antes do tronco, e os pés apontam para onde o corpo olha.
- **Cabeça:** uma bola. Olhos, sobrancelhas e boca andam por ela, afinam na borda e somem atrás (`rostoBola`). A cabeça segura um pouco o olhar na câmera, como bailarina (`etaDe`).
- **Cabelo:** um laço em volta da cabeça (`volta.js`): a janela da franja, da esquerda para a direita, em `(u, v)` do desenho de frente; e a borda de trás, em `[graus, v, raio]`, da têmpora à nuca. A metade de trás é desenhada antes da cabeça. Medidas em
  raios da cabeça: v −1 é o alto, 1 é o queixo.
- **Penteado novo:** `registra('nome', { perfil, laco: laco(janela, costa), espinhos, fios, fiosC, mechas, extra })`. `espinhos` são tufos no espaço `[graus, v e raio da base, raio e v da ponta, largura, giro da ponta, curva]`; `mechas`, rabo e trança
  (`P: [[graus, v, raio], …]`, `w`, `tranca: 6`, `laco`); `comprido: true` passa por trás do tronco. Liso ou preso sai pronto da `calota({ y, ate, abre, arco, nuca, justo })`. Modelos: `penteados.js`.
- **Elmo e chapéu:** `registra(nome, { tras, frente })`, com `P3(m)` para achar qualquer ponto no espaço da cabeça (`chapeus.js`).
- **Já dão a volta:** `anime`, `solto`, `ondas`, `rabo`, `rabao`, `cachos`, `trancas`, `camadas`, `repicado`, `longo`, `ventania`, `curto`, `coquinho`, `coque`, `tigela`, `mulher`, `avo`, `alto`, `lenco`, `chapeu`, `careca`, `chifrinhos`, `topete`, `juba`, `chifres`,
  `robo`, `bruxa` e `profe`. **Ainda não** (só de frente ou em 3/4 leve): `capuz`, `cacho`, `elmo` de lagarto, `capacete`, quepe, viseira, fones, antenas, e do Chidori `lisoC`, `arrepiado`, `curtoB`, `moicano`, `tranca`, `coqueR`, `coqueF`, `elmoSam`. Barba cheia
  também não gira. Quem precisar de um deles em cena que gira registra antes.
- **Deitado:** o cabelo se espalha rente ao chão sozinho (`piso`, no `volta.js`).
- **Conferir:** a volta completa de cada um na folha (`giro` 0, 45, 90, 140, 180, −45, −90) e `node tools/estalos.mjs`, que acha quem muda de lado de um quadro para o outro. `node tools/viradas.mjs` lista onde alguém aparece de lado.
- **Mudou cabelo ou roupa de quem já está em cena:** rodar de novo `cruza.mjs` e olhar tudo que passa perto da cabeça. O rabo de cavalo novo atravessou a folha que passava por cima da desenhista.

**Medidas do cartão:** 900×1200 unidades, 1 unidade = 2,25 mm; centro em x = 450, sola em y = 1175. Por isso `y = chão + (FOLGA − 0.055) × scale`, com a `FOLGA` do `engine.js`, que sobe
o cartão o bastante para o pé inteiro aparecer (o `P` do `story.js` já faz).

**Efeito preso à mão:** `noMundo(ator, câmera.pos, maoDe(chave, opções, 'R'), 0.12)` devolve o ponto no mundo; passe as mesmas opções do `fig`, sem `res`.

**Como a luz funciona:** cada boneco é desenhado duas vezes, com a mesma função: uma em cor (`PenC`) e outra em relevo (`PenR`: para onde a superfície aponta e
de que matéria é). O `engine.js` cruza o relevo com o sol, o céu e o fogo da cena. Por isso toda peça nova usa os métodos das duas canetas, e nunca pinta
sombra na cor:
- `p.peca(pontos, cor, forma)`: peça fechada; forma `'tronco'`, `'esfera'` ou vazio (cilindro);
- `p.pecaV(pontos, cor)`: peça comprida que escurece para baixo (saia, casaco);
- `p.contorno(pontos, largura)`: a tinta em volta, depois do miolo; `p.risco(pontos, largura)`: tinta uniforme (cabelo);
- `p.tubos([[pontos, largura], …], cor)` e `p.bolas([[x, y, rx, ry, giro], …], cor)`: membros e luvas, com a tinta junto;
- `p.oclTraco(pontos, largura, força, dx, dy)` e `p.oclElipse(x, y, rx, ry, força)`: sombra de contato **antes** de desenhar a peça de cima;
- `p.det(pontos, () => …)`: estampa e costura presas dentro da peça (só na cor);
- `p.prega(linha, largura, cor)`: dobra de tecido; `p.esc = true` antes de peça escura (cabelo preto, luva);
- `suave(pontos)` = curva fechada que passa pelos pontos.

**Ordem de desenho (não mudar):** braço de trás (só de perfil) → pernas → saia → tronco e casaco → cabeça → braços, mãos e objetos.

**Pose nova** (golpe, defesa, chute): primeiro tentar com `modo`, `incl`, `cab`, `R` e `L`, misturando duas posições de mão com `gest` ou `golpeT`. Se
não bastar, criar um `modo` no `boneco.js`, mantendo a ordem de desenho, e conferir na folha de personagens e no `cotovelos.mjs`.

**Folha de personagens (Trava 2):** `node tools/prova.mjs work/elenco.json stills/elenco.jpg 1600 540 --mod <cartões>.js`, com
```json
[{ "L": [["velho", {"expr": "neutral"}], ["velho", {"facing": 0.6, "expr": "stern"}], ["velho", {"modo": "lado", "dir": 1, "facing": 1, "fase": 0.1}], ["velho", {"costas": true}]],
   "luz": "tardeF", "chao": "#c9b48a", "passo": 0.98 }]
```
(cada item é uma faixa; `luz` é um nome de `LIGHTS` do `story.js`, ou `look` um de `LOOKS`; `fogo: [x, y, z, força]` testa o clarão, com força perto de 20).

Nomes por baixo de cada personagem: `python3 tools/legenda_elenco.py`. Quadros de estilo com legenda: `python3 tools/folha_estilo.py`.

**Só mudou o visual?** `cp -r web web_antes` antes de mexer e `node tools/igual.mjs web_antes web` depois.

## Reforço de movimento (`web/anim.js`): só nos picos
| Função | Devolve | Uso |
|---|---|---|
| `golpeT(f, a, dur, prep, recuo, exagero)` | progresso com preparação (negativo antes de `a`) e exagero (passa de 1) | misturar guarda e golpe: `R: lv(guarda, soco, golpeT(f, a, 14))` |
| `achata(f, f0, forca)` | `[sx, sy]` que achata no impacto e assenta | campo `stretch` do ator |
| `balanco(f, f0, forca)` | −1 a 1, oscilação que some | somar a `incl` ou ao giro do objeto (`rotR`) |
| `tremor(f, f0, dur, amp)` | `[dx, dy]` em metros | ator atingido (não a câmera) |
| `entra(f, a, dur)` | escala 0 → 1 com exagero | entrada de objeto |

No corpo do vídeo, o gesto é `gest(f, t0, d)` do `camera.js`, com `d` de 10 a 14.

## Efeitos (`web/fx.js`)
- Contínuos, com `s` em segundos (`f / 30`): `energia(s, forca, { cor, suga })`, `raio(s, comprimento, { cor, some })`, `relampago(s, { cor, de, ate })`,
  `fogo(s, forca, { cores })`, `fumaca(s, forca, { cor })`, `aura(s, { cor, forca })` (atrás do personagem, mesma posição e escala), `brilhos(s, { cor, n })`,
  `velocidade(s, { tipo: 'radial' | 'reto', cor, forca, centro, dir })`.
- De uma vez, com `pr` de 0 a 1: `explosao(pr)` (~30 quadros), `poeira(pr)`, `impacto(pr, { cor, semente })` (~12 quadros), `onda(pr)`.
- Posição: `noPonto(cartao, ANCORA.<efeito>, [x, y, z], escala, posição_da_câmera)` devolve `{ x, y, z, scale }` para o ponto-âncora do efeito cair no ponto do
  mundo. `glow: true` só nos que emitem luz.
- **Efeito em 3D (`web/fx3.js`), o preferido:** `const fx = montaFx3(SETS.x, { nuv: 60, energia: true })` no mundo e `fx.por(w, f, camp)` a cada quadro. A cena preenche `w.nuv` (tufos de poeira e fumaça:
  `[[x, y, z, [raios], cor], …]`; atalhos `po3` e `fumo`), `w.pancada` (`{ x, y, z, pr, s }`), `w.aura` (`{ x, z, k, h }`) e `w.bola` (`[x, y, z, raio]`). Tudo é opaco e some encolhendo: nada de véu
  transparente por cima de gente. `planetaParte` explode uma esfera em pedaços. `TUFO` com `ndTufo` faz nuvem parada de cenário.
- Folha: `node tools/cardshot.mjs "efeitos.html" stills/efeitos.png` (`e=` escolhe, `cor=` testa outra cor).

## Cartões desenhados (objetos, efeitos, closes)
- Formato: `({ key, dw, dh, res, draw: (pen, ctx) => … })`.
- **A `key` muda quando, e só quando, o desenho muda.** Inclua todo estado visível e arredonde o tempo (`Math.round(t * 24)`), senão o canvas é redesenhado a cada
  quadro ou o estado final não aparece (família G).
- Desenho com `Pen`: `p.ol` (espessura do contorno), `p.poly`, `p.ell`, `p.line`, `p.stroke`, `p.arc`, `p.band`. Contorno escuro `INK`.
- `lit: true, relevo: true` dá ao cartão a luz do boneco 2.5D (o desenho usa os métodos de relevo acima; ver `maoMoedas`). `glow: true` faz brilhar.

## world.js e kits 3D
- `tbox(w, h, d, material)`, `add(...)` e texturas pintadas em canvas (`pincel`) para chão, paredes, madeira e pedra.
- Kits Kenney (CC0): `const K = await loadKit([...nomes], './assets/kenney-<kit>/', opt)` e `place(grupo, K, nome, x, y, z, escala, rotY)`. Escalas e ajustes de cada kit
  estão no padrão (1.8).
- Cenário por `set` em `SETS`, com objetos que mudam em `dyn`.
- **Face escura riscada** em pedra, madeira ou tijolo com o sol por trás: `material.shadowSide = THREE.FrontSide`. Não aumente a folga da sombra (`nb`, `bs`): ela abre uma linha de luz embaixo do
  objeto.
- **Objeto 3D que passa por cima de um personagem:** `adianta(malha, metros)`, do `engine.js`: conta como mais perto, e o cartão nunca atravessa. Manta e cachecol comprido não entram mais (padrão, B).
- **Folha solta, papel, moldura:** o contorno acha o degrau sozinho. `userData.noInk = true` tira a tinta de uma peça que some no meio de outras (folhas de uma pilha).
- **O que passa na frente tapa também o contorno de trás:** peça com `userData.noInk` ou malha instanciada precisa de um `userData.nd` próprio, que escreve a distância (`ndNuvem`, no `fx3.js`; com recorte de imagem, o dos
  balões de `corrida-area51: web/sofas.js`). Sem isso, o traço do fundo aparece por cima, como vidro rachado.
- **Contorno tracejado** em barra de janela, friso e portão: vista quase de frente, a lateral da caixa tem menos de 1 px, e o contorno só pega em parte dela. Use um plano (`PlaneGeometry`) 1 ou 2 cm à frente, sem lateral.
- **Placa fina contra o sol:** `receiveShadow = false`, senão o poste de trás aparece por cima dela. Placa à noite: `emissiveMap` igual ao `map`.
- **Facho de luz** (`facho`, no `peca3.js`): estreito na lâmpada, largo no chão, e some a menos de uns 18 m da câmera, senão vira um véu no céu.
- **Objeto que abre** (livro, porta, tampa): `cl(gest(…))`. O preparo do gesto é negativo e faria a capa atravessar a página.
- **`toon()` reaproveita o material da mesma cor:** luz própria (`emissive`) numa peça vaza para todas as outras; clonar antes.
- **Base de tudo que é alto** (pilha, torre, poste) nasce do chão ou de nuvem opaca: sem desfoque, dá para ver onde ela acaba.
- `updateWorld(set, w, f, camp)`: `camp` é a posição da câmera, passada pelo `main.js`. Use em tudo o que cai ou voa, para sumir com o que passar a menos de 1,5 m dela.
- `export const FOGO = [PointLight, …]`: as luzes de fogo da cena; o motor soma o clarão delas em cada boneco (`intensity` 0 desliga).
- `export const CHAO = { nome_do_cenário: (x, z) => altura }`: a sombra do boneco acompanha o terreno, e o `qa_layout` usa para achar quem flutua. Cenário fora da
  lista: a sombra fica no plano do pé.

## Trecho novo ou regravado no meio do vídeo (o caso mais comum)
1. `python3 tools/alinha_voz.py nova.wav trecho.txt --saida work/trecho.json --espectro stills/voz.png` e olhar as linhas "conferir".
2. `python3 tools/emenda_voz.py work/emenda.json`: junta só as frases novas à gravação aprovada, com pausa e volume das vizinhas.
3. No `story.js`, as cenas de depois ganham `d` (quadros que andaram) e as cenas do trecho usam as constantes `T`; o `audio.py` lê o `d` e leva cada som junto.
4. `python3 tools/compasso.py --antes <story antigo> <voz antiga>`: cada corte à mesma distância da palavra dele que na versão aprovada. Depois, `captions.py`, `audio.py` e `mix.py`.

## Regravação da narração inteira (sem refazer o plano)
1. Rode `timing.py` na voz nova e alinhe as frases das duas vozes pelos fins de pausa.
2. Monte em `story.js` as listas `KO` (inícios de frase na voz antiga, em segundos) e `KN` (os mesmos na voz nova), e `toOld(s)`, linear por trechos.
3. Em `state(fNew)`, use `f = 30 * toOld(fNew / 30)` e reescreva os `a` de `SHOTS` e o `CLIMAX` em quadros novos.
4. No `audio.py`, use `fr(f) = np.interp(f / FPS, KO, KN)` para mover os efeitos.
5. Recalcule `N` pela última palavra; o `mix.py` completa a voz até o fim.
6. Prévia feita com a voz-guia: o `timing.py` guarda o `work/voz.json` antigo sozinho, para a legenda seguir a gravação.

## Atalhos de render
- `SCALE=0.35 node render.mjs stills/a "0,120,240"`: quadros soltos e rápidos; `python3 sheet.py stills/a stills/a.jpg` monta a folha. Quadro solto pode diferir um pouco
  do render em sequência nas chamas e faíscas.
- `bash render_tudo.sh` (`--limpo` recomeça): o filme inteiro, em pedaços de 160 quadros, dois ao mesmo tempo (`PEDACO` e `JUNTOS` mudam). Processo longo acumula memória e cai.
- **Refazer só um trecho:** apague os `frames/fNNNN.jpg` dele e rode `RESUME=1 node render.mjs frames "a-b,c-d"` (em dois processos, metade para cada).
- `INIT='{"NOME":"valor"}'` define qualquer variável de `window` antes de o vídeo carregar: `INIT='{"CAPA":"capa1"}'` mostra uma cena do `web/capas.js`, `{"VIL":"vil5"}` troca o
  vilão.
- `TESTSET=<set>` força um cenário; `CAMOVR='{"pos":[...],"look":[...],"fov":40}'` força a câmera; `RESUME=1` continua um render interrompido.

## Coisas aos montes e objeto na mão (26/12/2026)
Lições de "O jogo que ia sumir em dois capítulos", reprovado duas vezes porque as cartas entravam umas nas outras e na cabeça de quem segurava. O teste é `node tools/cruza.mjs`.
- **Lugar próprio, nunca sorteado.** Pilha: camadas deitadas, cada uma com a grade um pouco girada (`pilhaEnv`). Encosta: telhado, a fileira de cima apoiada na de baixo (`naEncosta`). Voo: faixas, com a mesma
  virada para todas e profundidades diferentes. Volta num planeta: cintas paralelas, com espaço certo entre uma e outra. Arco: ângulos iguais atrás do objeto principal.
- **Deitar uma peça:** `inst()` e `poe()` giram na ordem XYZ. Deitada é `[x, y, z, esc, 0, -PI / 2, giro]`: o giro vai no último número. Com o giro no `ry`, ela tomba e atravessa a mesa. Para virar e depois inclinar, use
  `vira()` (`jogo-de-cartas: web/baralho.js`).
- **Gaveta e caixa:** a peça sobe, passa por cima da borda, desce e anda junto quando a gaveta fecha (`naGaveta`).
- **Livro na beira da mesa:** gira em volta da quina, e não do próprio centro, senão a mesa corta ele.
- **Objeto erguido:** pose `ERGUE` (duas mãos, `retoR` e `retoL` = 1) e `segura()`, que põe a borda de baixo acima do cabelo. Ela supõe cabelo redondo: com topete, coque ou chapéu, aumente a `folga` (0,085 no VOCÊ). O `cruza.mjs` mede o contorno do desenho e acusa se faltar. **No peito:** `PEITO` e `noPeito()`, abaixo do queixo. `atras()` tira a multidão
  de trás do objeto. Os três estão em `jogo-de-cartas: web/cenas_a.js`.
- **Frestas só aparecem em tamanho cheio.** Antes do render completo, gerar em 1080×1920 um quadro de cada lugar (`SCALE=1`) e ampliar portas, quinas e paredes. A parede de trás de um portão sobra uns 3 m de cada lado
  do vão e fica mais baixa que a moldura, senão a luz risca a porta e aparece o que está atrás. Parede de fundo onde cai só um pedaço de sombra: `receiveShadow = false`.
- **Elenco com nome repetido:** `Object.assign(E, …)` de outro arquivo pode trocar a roupa de quem tem a mesma chave. Use chave nova (`amiD`) e importe o elenco no `povo.js` e nos cenários que desenham gente, para ele
  existir antes da folha da multidão.

## Golpe de energia, espelho e sombra (28/12/2026)
Lições de "Kamehameha: o golpe que todo mundo copia".
- **Coisa segurada com as duas mãos fica entre elas** (opção `par`). A bola na frente das duas mãos, ou as duas do mesmo lado, parece defeito. No disparo, os pulsos se encostam, e o raio nasce entre as palmas (`maos(ator)`).
- **Montanha que explode:** a montanha é feita das mesmas rochas que voam. Assim ela também se monta de novo, de trás para a frente. A poeira nasce toda atrás do personagem.
- **Espelho:** um vão na parede, o quarto montado virado do outro lado e um segundo ator em `-z`, com a pose trocada de lado. A câmera nunca passa do plano do espelho (o vidro clareia a imagem) nem encosta na moldura.
- **Sombra atrás de papel:** cartão com `sombra: cor` e `flat: { ry: 0 }`. Sem o `flat`, o cartão gira com a câmera e entra no papel. O papel fica no passe de tinta, senão aparece a linha do que está atrás.
- **Água:** a areia que acaba embaixo d'água deixa uma linha no mar: tirar a areia do passe de tinta.
- **Luz de palco:** só a parede de trás do cone (`BackSide`); a da frente lava as cores. Conta que pode ficar negativa dentro de luz ou opacidade leva `Math.max(0, …)`: a tela sai preta sem aviso.
- **Nome de elenco com a letra da história** (`kMenino`, `kVelho`): dois arquivos com a mesma chave, e o último importado troca o personagem, até em cena que já estava pronta.
- **Comentário no meio de linha comprida** (`//`) apaga o resto do código dela. Usar `/* … */`.
- **`python3 tools/pisca.py <pasta de quadros>` em toda prévia:** acusa o quadro solto (a câmera atravessou uma árvore, uma chama ou a moldura). Escuro e clarão de propósito também aparecem na lista.
- **Quem passa perto de outro contorna:** o caminho é uma curva (Bézier de três pontos: saída, ponto por trás do obstáculo, chegada), e o rumo do corpo sai da derivada dela. Exemplo: o velho e a tartaruga em
  `final`, na `kamehameha: web/cenas_f.js`.
- **Carro no chão:** a roda do modelo desce uns 2 cm abaixo do zero; subir o carro (`y = 0.024`) e, junto, quem está em cima dele.
- **O fim volta ao começo:** o último quadro tem o mesmo enquadramento e a mesma pose do primeiro.

## Raio, corrida e objeto com frente (28/12/2026)
Lições de "Chidori: o golpe que cortou um raio". Os arquivos citados são do vídeo: `python3 kit/video.py le chidori web/<arquivo>`.
- **Raio em 3D** (`fulgor.js`): `fio(a, b, pontos, abertura, grossura, grossura no fim, semente)` faz o ziguezague. Apontado para a câmera, ele vira um borrão: o caminho fica de lado ou quase em pé. Em volta da mão,
  `naMao(W, ator, cam, tamanho, força, f)`, do `cenas_a.js`.
- **O que brilha não leva `noInk`:** ele some do passe de tinta, e a linha do que está atrás aparece por dentro dele. Use `material.userData.glow = true`. A casca desenhada só por trás (`BackSide`) tem máscara própria no
  `engine.js`: antes, a frente dela lavava o cabelo preto de quem estava na frente do raio.
- **Cabelo preto:** `fosco: 1` no elenco. Luz quente na altura do rosto deixa o cabelo marrom: ponha a luz fraca e abaixo do queixo.
- **Corrida de ninja:** `corre(id, elenco, ponto, rumo, fase, opções, { nin: 1 })`: corpo inclinado, braços para trás. O caminho é reto, e a câmera corre a uns 3 m, um pouco à frente, ficando para o lado. A fase anda de 0,088 a
  0,098 por quadro; cada pisada cai a `0.5 / 0.088` quadros da outra, e o som usa a mesma conta. `node tools/sentido.mjs` antes de toda prévia.
- **Todo objeto tem frente:** no quadro do contato, o punho da luva vai na frente, e o fio da lâmina encontra o alvo. Em `espadaJ`, o fio fica em −x com a ponta para cima: serve para corte que sobe para a direita (o saque) ou desce
  para a esquerda. Para o contrário, espelhe.
- **Saque de espada** (`museu.js`, `pintaLenda`): `estado(e)` dá mão, giro e ponta em cada instante, e o rastro é a área entre as pontas de dois instantes. A mão alcança uns 150 px a partir do ombro: guarda acima da cabeça não dá.
- **Trilho da câmera** (`trilho.js`): `trilho('nome', [[quadro, posição, alvo, lente, giro], …], tremor)`, uma curva suave por todas as chaves. Quando alguém passa rente, uma chave a cada 4 ou 5 quadros, com o alvo em cima dele.
- **Chuva** (`chuva.js`): gota perto da lente vira uma lança branca. Ela some a menos de 2,6 m da câmera e na frente dos rostos passados em `rosto` (um, ou uma lista com todos em cena).
- **Vista de quem corre** (`cenas_c.js`, `tunel`): o braço na base do quadro, as bordas escuras (`vig`) e o alvo que cresce.
- **Quadro do próprio vídeo na parede:** `web/quadro/portao.jpg` é o quadro 1842. Mudou o personagem, gerar de novo.
- **Refazer só uns trechos:** `bash tools/_troca.sh <pasta> <escala> "a-b" "c-d"`. Prévia inteira em 720p, uns 20 min: `bash tools/_baixa.sh stills/previa 0.6667 0 <N-1>`.

## Coluna de luz, soco e telas dentro da cena (29/12/2026)
Lições de "Por que o vilão espera a transformação". Os arquivos citados são do vídeo: `python3 kit/video.py le transformacao web/<arquivo>`.
- **Coluna de luz da transformação** (`magia.js`): `criaMagia(cena).por({ p, k, t, circ, gira, quebra, rostos, … }, f, camp)`: coluna, círculo no chão, fitas que giram e estrelas; com `quebra` (segundos), racha, estilhaça feito vidro e tudo despenca. Nada
  passa na frente de quem está em `rostos` (`livre`). A coluna fica 45 cm atrás do próprio centro na conta de profundidade, senão risca quem entra nela.
- **Soco que encosta:** o alvo é a bochecha, achada com `maoDe(k, o, 'C')` (centro da cabeça), e no quadro do contato a luva fica inteira na frente do rosto. Quem apanha estica para trás, cai e fica no chão até a piada ser lida (`deita`, no `palco.js`).
- **Tela que mostra uma cena do vídeo:** a imagem sai do próprio motor, em 4:3 e sem acabamento (`INIT='{"TAM":[2560,1920],"CRU":1}'`), porque o acabamento entra quando a TV é filmada. `tools/telas_da_tv.sh` refaz todas: rodar de novo sempre que mudar a cena
  ou a roupa, senão a passagem para dentro da TV dá um pulo.
- **Abertura sem voz:** `work/atraso.txt` guarda quantos segundos a voz espera (1,3 s neste vídeo). Legenda, tempos, mixagem e revisão leem dali, e a pancada do gancho ganha volume até a voz entrar.
- **Coisa que voa perto de gente:** `node tools/rosto_livre.mjs 3` mede quanto de cada rosto fica tapado, quadro a quadro. Limite: 4%.
- **Reação em 3D** (`simbolos.js`): interrogação, estrelinhas de tontura e brilho de quatro pontas. Expressão nova: `hein` (uma sobrancelha sobe, a outra desce, boca torta).

## Gente em veículo e abertura em sequência (29/12/2026)
Lições de "Akira Slide". Os arquivos citados são do vídeo: `python3 kit/video.py le akira-slide web/<arquivo>`.
- **Veículo 3D** (`veiculos.js`): a frente aponta para +x. Cada um diz onde se senta (`quadril`), onde ficam os punhos (`mao`) e as rodas (`eixos`). A `frota.js` cuida de todos, com marca de pneu, poeira, faísca e símbolos, em qualquer cenário:
  `w.veic = { moto: { p, psi, tomba, pitch, roda } }`.
- **Gente montada** (`pilota.js`, `monta`): o cartão da pessoa vai sem as pernas (`semPernas: 1`), e as pernas e as luvas são 3D, presas no veículo. `max` limita o braço: 178, menino 150, criança pequena 128. O rosto nunca fica de perfil total.
- **Derrapada** (`desliza` e `rastro`): vem de frente, joga a traseira e para de lado, com a poeira nascendo nas rodas. Tombado, o veículo sobe pela meia bitola (`MEIA`), senão a roda entra no chão.
- **Abertura em sequência** (`cenas_a.js`): cada um vira em 10% a 46% do tempo dele, desliza de lado o resto e fica uns 10 quadros parado. A câmera corre a fila sem cortar.
- **Pausa na voz:** silêncio inserido no `voice.wav` entre duas frases, com o `work/voz.json` empurrado o mesmo tanto, e os efeitos mais altos só ali (fim do `audio.py`). A gravação não é cortada.
- **Medida automática** (`cruza.js`): lê a caixa de cada veículo e de cada peça do cenário no próprio 3D. Serve a qualquer vídeo que use a frota.
- **Imagem dentro da cena** (tela do cinema, página, mural): são quadros do próprio vídeo; `work/telas_tv.mjs` põe no lugar, a partir de `web/quadro/`.
