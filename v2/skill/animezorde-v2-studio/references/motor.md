# O motor (three.js no Chromium sem tela): guia de uso

Cada vídeo é uma página web (`web/index.html`) que desenha **um quadro por chamada** de `window.renderFrame(f)`. Tudo é função pura do número do
quadro, então qualquer quadro pode ser renderizado sozinho (prévias, retomadas). São 30 quadros por segundo em 1080×1920. Os valores de imagem,
ritmo e zonas ficam em `padrao-de-qualidade.md`; o que já existe pronto, em `banco-de-pecas.md`; aqui fica só a API.

## De onde nasce um vídeo
- **Do último vídeo finalizado do v2:** `bash kit/new_from.sh ~/shorts-v2/<último_finalizado> ~/shorts-v2/<slug>`. Copia tudo, menos quadros, saídas,
  `work/` e áudios, e roda o `kit/update_tools.sh`, que traz o motor e as ferramentas atuais sem mexer no que é do vídeo.
- **Do kit:** `bash kit/setup.sh ~/shorts-v2/<slug>`. O projeto que ele cria **já é o vídeo aprovado**, completo (cenas, voz-guia, trilha, legenda): dá
  para renderizar qualquer quadro e comparar com `modelo-aprovado/`. Para o vídeo novo, trocam-se `story.js`, `world.js`, `arroz.js` (cartões da
  história), `audio.py` e `roteiro.txt`, e apagam-se `work/voz.json`, `work/phrases.json` e `work/legenda_fixa.json`.
- Os projetos do v2 moram em `~/shorts-v2/`. O `new_from.sh` e o `update_tools.sh` recusam projeto do modelo antigo.

## Arquivos
| Arquivo | O que faz | Muda por vídeo? |
|---|---|---|
| `web/engine.js` | Renderizador, materiais, contorno por distância, `LOOKS` (luzes prontas), céu, cartões iluminados pela cena, **luz do boneco 2.5D**, **sombra projetada e de contato**, pós-processamento (tone map, gamma, pretos quentes, vinheta, clarão, brilho, desfoque de lente e de movimento). | não |
| `web/boneco.js` | **O boneco modular 2.5D:** `boneco()`, tipos `CORPO`, elenco `E`, objetos de mão `OBJ`, canetas `PenC` (cor) e `PenR` (relevo). | só para criar roupa, cabelo, objeto ou pose nova |
| `web/figura.js` | `fig()` (o cartão do personagem pronto), `maoDe()` e `noMundo()` (onde a mão está). | não |
| `web/camera.js` | `shotCam` (deslizes, voo com `via`, aproximação `push`, tremor), `blinkAt` com `PISCA`, `gest`. | não |
| `web/toonbase.js` | Base de desenho: `Pen`, contornos, expressões (`FACE`) e bocas. | só para criar expressão nova |
| `web/kit.js` | Modelos 3D Kenney com o material do vídeo: `loadKit`, `place`. | não |
| `web/main.js` | Liga o estado do quadro à câmera, luz, mundo e atores. Lê do `world.js`, se existirem, `FOGO` e `CHAO`. | não |
| `web/base.js` | Peças de cenário do vídeo aprovado: `pincel`, `ceu`, `casa`, `barco`, `torii`, `mar`, `onda`… | reaproveitar e acrescentar |
| `web/world.js` | Cenários 3D (`updateWorld(set, w, f)`), um por `set`. Exporta `FOGO` e `CHAO`. | **sim** |
| `web/arroz.js` | Cartões da história aprovada. Num vídeo novo, um arquivo com o nome da história faz esse papel. | **sim** |
| `web/story.js` | `N`, `LIGHTS`, `SHOTS`, `CLIMAX`, `state(f)`: o que aparece em cada quadro. | **sim** |
| `web/fx.js`, `web/anim.js`, `web/imagens.js` | Efeitos, reforço de movimento e imagem pronta como cartão. | não |
| `web/prova.html`, `prova.js`, `efeitos.html` | Folhas de personagens e de efeitos. | não |
| `render.mjs` | Playwright → `frames/fNNNN.jpg` (`RESUME`, `NOHUD`, `TESTSET`, `CAMOVR`, `CHROME`, `SCALE`, `LIGHTOVR`, `NOMB`). | não |

O Chrome é achado sozinho (`/usr/bin/google-chrome` ou o Chromium do Playwright); para forçar outro, exporte `CHROME`.

## story.js
- **`N`:** total de quadros = (fim da última palavra + 0,1 s de atraso + 0,15 s) × 30.
- **`SHOTS`:** `[{ a, id }, …]`, com o quadro inicial de cada plano; cada `id` é uma função em `CENAS`. `seco: true` faz o plano entrar em corte seco, sem
  fusão. Exportar também `SHOT_LIST = SHOTS`. As ferramentas leem os `a:` daqui.
- **`CLIMAX`:** `export const CLIMAX = [primeiro, último]`, em quadros. Só ali e nos 3 primeiros segundos valem corte seco e movimento rápido; o
  `ritmo.mjs`, o `dissolve.py` e o `revisao.py` conferem.
- **`LIGHTS`:** luzes a partir de `LOOKS` (`day`, `golden`, `night`, `interiorWarm`, `interiorNight`), ex.: `{ ...LOOKS.day, shadowSize: 12 }`. Use
  `noShadow: true` em cenário grande com sol baixo.
- **`state(f)`** devolve `{ set, light, world, actors, grade, cam, center, dof, cut }`:
  - **Câmera:** `st.cam = shotCam(CAM, Math.max(f, CAM[0].f), KICKS)`, com `CAM = [{ f, pos, look, fov, roll, dur, via, push }]`. `dur` de 20 a 60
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
  - **Cartão em tela cheia:** a 1,5 m ao longo da linha de visão, com escala pelo `tan(fov/2)`. Útil para close de mão e explicação.
  - **Texto de cena** (placa, número): cartão com `texto: true`, para o `qa_layout` conferir. Número que é a ação: `numero()` no `arroz.js`.
  - **Acabamento:** `st.dof = true` liga o desfoque sutil de fundo. `st.grade = { sat, vig, gam, expo, bloom, tint, tintAmt, flash, fade, impact, impactCol }`
    (padrões: sat 1,12 × 1,12, vig 0,22, bloom 0,5 só no que emite luz).
  - **Picos** (listas no fim do `story.js`, vazias no vídeo aprovado): `FLASHES = [quadros]` (clarão que some em 5 quadros), `IMPACTOS = [quadros]` (imagem em
    duas cores por 2 quadros) e `TELA = [{ f0, f1, card: (f) => velocidade(f / 30, { tipo: 'radial' }) }]` (efeito de tela inteira, entre a câmera e a cena).
    No máximo 3 clarões ou impactos por segundo, somados.

## O boneco modular 2.5D (`web/boneco.js` + `web/figura.js`)
```js
import { fig, maoDe, noMundo } from './figura.js'; import { E, OBJ } from './boneco.js'; import { blinkAt, PISCA } from './camera.js';
Object.assign(E, { pescador: { corpo: 'forte', roupa: '#2f8a86', gola: '#1c5a5c', faixa: '#f2e6cc', cab: 'curto', cor: '#2a2230', seed: 47, fita: '#fbf6ea' } });
push({ id: 'pe', x: 1.2, y: chao - 0.055, z: 4, ...fig('pescador', { expr: 'grin', facing: 0.5, R: [96, -150], objR: 'peixe', blink: blinkAt(f, 3, PISCA), res: 1.2 }) });
```
**Opções de `fig(chave, opções)`**
| Opção | O que faz |
|---|---|
| `expr` | expressão (lista no padrão, 1.5); `react`: `gota`, `veia`, `lagrimas` |
| `look` −1..1, `blink` 0..1 | direção do olhar e piscada |
| `facing` −1..1 | giro do corpo e da cabeça: 0 de frente, ±0,5 em 3/4, ±1 bem virado. O tronco mantém a altura |
| `costas: true` | de costas |
| `modo` | `'pe'` (padrão), `'corre'` (de frente ou de costas), `'lado'` (correndo ou andando de perfil, com `dir` ±1), `'sentado'` (ajoelhado) |
| `fase` 0..1 | ponto da passada em `corre` e `lado`: `(f * 0.075) % 1` correndo; `(f * 0.05) % 1` andando |
| `incl`, `cab` | inclinação do corpo e da cabeça, em graus |
| `R`, `L: [dx, dy]` | posição de cada mão a partir do ombro, em unidades do cartão (`dx` positivo = para fora, `dy` positivo = para baixo). Parado: `[20, 206]`; mão na altura do ombro: `[150, 0]`; braço para cima: `[90, -150]`. O cotovelo se resolve sozinho |
| `objR`, `objL`, `rotR`, `rotL` | objeto de `OBJ` na mão e o giro dele em graus |

**Elenco `E`:** `corpo` (tipo em `CORPO`), `roupa`, `gola`, `faixa`, `cab` (cabelo) e `cor`, `seed` (pequenas diferenças da cabeça), e se quiser `haori` + `barra`
(casaco longo), `fita` (faixa na testa), `listra`, `ponto` ou `ponto2` (estampa), `rem` (remendo), `barba`, `sobr`, `bigode`, `toalha`, `nu`.

**Medidas do cartão:** 900×1200 unidades, 1 unidade = 2,25 mm; centro em x = 450, sola em y = 1175 (por isso `y = chão − 0.055 × scale`).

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

**Pose nova** (golpe, defesa, sentado na cadeira): primeiro tentar com `modo`, `incl`, `cab`, `R` e `L`, misturando duas posições de mão com `gest` ou `golpeT`. Se
não bastar, criar um `modo` no `boneco.js`, mantendo a ordem de desenho, e conferir na folha de personagens e no `cotovelos.mjs`.

**Folha de personagens (Trava 2):** `node tools/prova.mjs work/elenco.json stills/elenco.jpg 1600 540 --mod <cartões>.js`, com
```json
[{ "L": [["velho", {"expr": "neutral"}], ["velho", {"facing": 0.6, "expr": "stern"}], ["velho", {"modo": "lado", "dir": 1, "facing": 1, "fase": 0.1}], ["velho", {"costas": true}]],
   "luz": "tardeF", "chao": "#c9b48a", "passo": 0.98 }]
```
(cada item é uma faixa; `luz` é um nome de `LIGHTS` do `story.js`, ou `look` um de `LOOKS`; `fogo: [x, y, z, força]` testa o clarão, com força perto de 20).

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
- `export const FOGO = [PointLight, …]`: as luzes de fogo da cena; o motor soma o clarão delas em cada boneco (`intensity` 0 desliga).
- `export const CHAO = { nome_do_cenário: (x, z) => altura }`: a sombra do boneco acompanha o terreno, e o `qa_layout` usa para achar quem flutua. Cenário fora da
  lista: a sombra fica no plano do pé.

## Regravação da narração (sem refazer o plano)
1. Rode `timing.py` na voz nova e alinhe as frases das duas vozes pelos fins de pausa.
2. Monte em `story.js` as listas `KO` (inícios de frase na voz antiga, em segundos) e `KN` (os mesmos na voz nova), e `toOld(s)`, linear por trechos.
3. Em `state(fNew)`, use `f = 30 * toOld(fNew / 30)` e reescreva os `a` de `SHOTS` e o `CLIMAX` em quadros novos.
4. No `audio.py`, use `fr(f) = np.interp(f / FPS, KO, KN)` para mover os efeitos.
5. Recalcule `N` pela última palavra; o `mix.py` completa a voz até o fim.
6. Prévia feita com a voz-guia: o `timing.py` guarda o `work/voz.json` antigo sozinho, para a legenda seguir a gravação.

## Atalhos de render
- `SCALE=0.35 node render.mjs stills/a "0,120,240"`: quadros soltos e rápidos; `python3 sheet.py stills/a stills/a.jpg` monta a folha. Quadro solto pode diferir um pouco
  do render em sequência nas chamas e faíscas.
- `bash render_tudo.sh` (`--limpo` recomeça): o filme inteiro em duas metades.
- `TESTSET=<set>` força um cenário; `CAMOVR='{"pos":[...],"look":[...],"fov":40}'` força a câmera; `RESUME=1` continua um render interrompido.
