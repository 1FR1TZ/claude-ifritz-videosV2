---
name: "animezorde-v2-studio"
description: Produz os vídeos do TikTok @animezorde no modelo v2 (projeto ANIMEZORDE V2), do tema ao MP4 final. São histórias, teorias e curiosidades de anime e mangá em 70 a 90 s, com boneco modular 2.5D num mundo 3D, narração, trilha e efeitos sintetizados, legenda, capa e texto do post. Use para ideias, roteiros, prévias, vídeos e o comando "finalizar" desse canal. O v2 substitui o modelo anterior da conta, então use no lugar de animated-short-studio e cartoon-audio-short.
---

# Animezorde V2 Studio

Linha de produção dos vídeos do canal **@animezorde** no modelo **v2**. Ele substitui o modelo anterior da conta (v1: as skills `animated-short-studio` e
`cartoon-audio-short` e o repositório `claude-ifritz-videos`). **Nada do v1 entra num vídeo novo:** nem boneco, nem cenário, nem título na tela, nem ritmo, tom ou formato
de entrega.

## O que vale, em ordem
1. O que o usuário disser na conversa.
2. **As instruções do Project ANIMEZORDE V2.** Fora do Project, leia a cópia: `references/instrucoes-do-projeto.md`.
3. `claude/PADRAO_DE_VIDEO.md` (as travas e o vídeo aprovado) e tudo o que o usuário acrescentar ao Project.
4. `claude/SHORT_AI_BLUEPRINT.md` (o dossiê das referências: ritmo, corte, retenção).
5. Esta skill.

Entre duas regras, vale a mais recente. Em dúvida de ritmo, corte, retenção ou anatomia, valem o dossiê e as travas, e não uma regra geral de estilo.

**Vídeo aprovado (22/12/2026): "O velho que queimou a colheita".** É o modelo de imagem, boneco, luz, câmera, legenda, som e ritmo. Mudam a história, o elenco, o cenário, a fala
e a duração (70 a 90 s). Antes de qualquer vídeo, olhe `references/modelo-aprovado/quadros.jpg` e `elenco.jpg`. O projeto que o `kit/setup.sh` cria já é esse vídeo montado: compare
com ele, não com a memória.

**O que mudou depois dele:** corte limpo em toda troca (sem fusão), cenário nítido (sem desfoque), sol baixo de trás e de lado (23/12/2026), e **câmera que atravessa o cenário** no lugar de quadro parado
trocado por corte (24/12/2026, depois de "tá mt estatico e parece q é só 2d"). E, desde 29/12/2026, **o corpo gira de verdade** (tronco com espessura, cabelo que dá a volta na cabeça; "pode adotar como padrão") e **mulher tem corpo de mulher** (`moca`): leia "Corpo que gira de verdade" no `motor.md`. O exemplo desse visual, e o ponto de partida do próximo vídeo, é `kit/videos/akira-slide/` (veículos em 3D com gente montada, abertura em sequência, avenida à noite, telhado, bambuzal, castelo, rancho, cinema e mesa gigante); para dúvida como gancho, telhado, estúdio, cidade em miniatura e arena, `transformacao`; para raio, corrida de ninja e lago, `chidori`; para montanha que explode, espelho e sombra, `kamehameha`; para multidão e coisas aos montes, `jogo-de-cartas`; para uma sala só que a câmera atravessa, `tres-regras`; para muitos lugares pequenos, `copo-nen`. Olhe o `elenco.jpg` e o
`cenarios.jpg` de cada um.

**Vídeos finalizados no v2**, guardados inteiros em `kit/videos/` (cenas, voz, trilha, legenda; o que há em cada um está no `kit/videos/LEIA-ME.md`): "Akira Slide: a freada que todo mundo copiou" (`akira-slide`, Akira, curiosidade e história real, 29/12/2026), "Por que o vilão espera a transformação" (`transformacao`, várias obras, bastidor e teoria, 29/12/2026), "Chidori: o golpe que cortou um raio" (`chidori`, Naruto, origem do golpe e lenda, 28/12/2026), "Kamehameha: o golpe que todo mundo copia" (`kamehameha`, Dragon Ball, origem do golpe, 28/12/2026), "O jogo que ia sumir em dois capítulos" (`jogo-de-cartas`, Yu-Gi-Oh!, história real do mangá, 26/12/2026), "Três regras para sair vivo daqui" (`tres-regras`, Solo Leveling, história, 25/12/2026), "O teste do copo" (`copo-nen`, Hunter x Hunter, como funciona, 25/12/2026), "A corrida que quase invadiu a Área 51" (`corrida-area51`, Naruto, história real, 24/12/2026), "Os cinco
minutos que duraram dois meses" (`cinco-minutos`, Dragon Ball, bastidor) e "Dez mil socos por dia" (`dez-mil-socos`, Hunter x Hunter). Reabrir: `bash kit/abre_video.sh copo-nen ~/shorts-v2/<pasta>`.
Ler um arquivo só: `python3 kit/video.py le corrida-area51 web/story.js` (nos guias, aparece como `corrida-area51: web/story.js`).

## Referências (ler quando a etapa pedir)
| Arquivo | Quando ler |
|---|---|
| `references/instrucoes-do-projeto.md` | **Antes de começar**, se as instruções do Project não estiverem na conversa |
| `references/padrao-de-qualidade.md` | **Antes de começar** (Partes 1 e 2) e a cada trava. Tem todos os valores: não copie números para outros lugares, aponte para lá |
| `references/roteiro.md` | Etapas 1 a 3: ideias, gancho, blocos, pontes e a entrega em 7 itens |
| `references/banco-de-pecas.md` | Etapas 2 a 5: o que já existe para montar a cena, e o que é peça nova |
| `references/modelo-aprovado/` | **Antes de começar** e na conferência: os quadros e o elenco do vídeo aprovado |
| `kit/videos/<vídeo>/elenco.jpg` e `cenarios.jpg` | Etapas 2 a 5: como ficam na tela as peças dos vídeos já feitos |
| `references/motor.md` | Etapas 3 a 7: API do motor, boneco, câmera, cartões, regravação |
| `references/audio.md` | Etapa 8: trilha, efeitos e mixagem |
| `references/entrega.md` | Etapa 10: capas, texto do post e a pasta do vídeo |
| `references/referencias-estudadas.md` | Ao planejar ritmo e estrutura: o resumo do dossiê e as licenças do código |

## Regras fixas
- **O modelo aprovado não se altera sem pedido.** Ideia de mudança vira amostra curta para o usuário aprovar.
- **Originalidade:** a obra se reconhece por indícios (cenário, objeto genérico, cor, contexto da fala), nunca por personagem protegido, símbolo ou objeto-assinatura. A tabela está no
  padrão, 1.5. Pessoa real com nome nunca é desenhada.
- **Verdade:** fato conferido antes do roteiro; cânone, adaptação, teoria, lenda e opinião ditos como o que são; `[VERIFICAR]` no que falta confirmar e `[AVISO DE SPOILER]` antes da revelação.
- **Pedido de personagem "igual" ou "parecido" com o da obra:** não, dito uma vez, e no lugar opções nossas numeradas. Imagem de personagem original mandada pelo usuário: redesenhar no nosso boneco,
  seguindo a imagem de perto desde a primeira versão (padrão, 1.5).
- **Voz:** gerada fora daqui, no Google AI Studio. Nunca cortada nem acelerada sem pedido: a imagem segue a voz. Música e efeitos são sintetizados em código.
- **Travas:** nenhuma etapa cara começa sem a anterior aprovada pelo usuário (Parte 2 do padrão). **A Trava 3 é a prévia inteira**, com som
  e legenda (720×1280 basta). Vídeo final, capas e texto só depois dela aprovada, e nenhum vídeo final sai com vermelho na Trava 4.
- **Peças prontas antes de peças novas.** O que faltar é criado na biblioteca e na folha de aprovação, não solto no vídeo.
- **Perguntas:** no máximo 1 ou 2, curtas; ou uma premissa dita com clareza, e o trabalho segue. Métrica do perfil nunca é inventada, e duração ou formato nunca é garantia de monetização.
- **GitHub:** ao terminar um vídeo ou uma análise, o `v2/PADRAO_DE_VIDEO.md` é atualizado junto com o documento do Project (`references/entrega.md`, 6). Qualquer outro arquivo, só com a
  autorização do usuário.

## Etapas
1. **Pedido.** Obra, arco, recorte e objetivo. Se o usuário só tem o tema, vá para as ideias.
2. **Ideias.** 10 opções numeradas, ou a quantidade pedida, no formato de `references/roteiro.md`. No fim, convide a escolher pelo número ou pedir variações.
3. **Roteiro → Trava 1 e Trava 2.**
   - Confira os fatos (busca, se o tema for atual).
   - Escreva a fala limpa em blocos e salve em `roteiro.txt`. Rode `python3 tools/script_check.py roteiro.txt --plano work/FRASES.md` e corrija até ficar na faixa, sem marcação dentro da fala e com
     todas as passagens lidas. Leia os **riscos por frase**: são os pontos a planejar com cuidado.
   - **Mande os 7 itens, na ordem:** título interno, 3 ganchos com o escolhido, capa, roteiro completo, legenda, hashtags, publicação e continuidade.
   - **Crie o projeto:**
     - do último vídeo finalizado do v2: `bash kit/new_from.sh ~/shorts-v2/<último_finalizado> ~/shorts-v2/<slug>`;
     - sem esse projeto na máquina, `bash kit/abre_video.sh akira-slide ~/shorts-v2/<slug>`: traz o último vídeo finalizado, com o corpo que gira, a câmera que viaja e os veículos (`transformacao` também abre com o boneco de hoje). Os oito de antes reabrem com o boneco daquela época, iguais ao que foi publicado (para começar um vídeo novo a partir deles, rode `bash kit/update_tools.sh <pasta>`): `chidori` (tempestade, lago, bambuzal, museu), `kamehameha` (praia, montanha, estádio), `jogo-de-cartas` (multidão, mesa gigante), `tres-regras` (uma sala grande), `copo-nen` (muitos lugares) ou `corrida-area51` (deserto, base, cidadezinha, torre, sofás, estúdio).
       Para sala, planeta e guerreiros, `cinco-minutos`; para dojô, montanha e lutas, `dez-mil-socos`;
     - para partir do modelo, `bash kit/setup.sh ~/shorts-v2/<slug>`: ele nasce como o vídeo aprovado.

     Confira o ambiente com 3 quadros: `SCALE=0.5 node render.mjs stills/ver "30,700,1010"`.
   - **Peça nova** (roupa, cabelo, objeto, pose, expressão) é criada agora, antes das cenas (Parte 4 do padrão).
   - **Folha de personagens, com o elenco inteiro** (secundários também): acrescente o elenco com `Object.assign(E, { … })` no arquivo de cartões da história, descreva a folha em `work/elenco.json` (a volta completa, com `giro` 0, 45, 90, 140 e 180, expressões e
     pose-chave de cada um) e rode `node tools/prova.mjs work/elenco.json stills/elenco.jpg 1600 540 --mod <cartões>.js`. Compare com `references/modelo-aprovado/elenco.jpg` e mande junto com o
     `work/FRASES.md` preenchido.
   - **Amostra dos 10 primeiros segundos, antes da narração:** voz-guia (`python3 tools/voz_guia.py roteiro.txt` → `python3 tools/palavras_da_voz.py` → `python3 tools/tempos.py`), as cenas da abertura, som e
     legenda. O usuário costuma pedir, e é ali que o gancho se acerta sem custar uma gravação. Se ele preferir gravar logo, siga.
4. **Áudio recebido → tempo.** Narração em `voice.wav`, texto final em `script.txt`:
   `python3 timing.py voice.wav script.txt --out work` → `python3 tools/alinha_voz.py voice.wav script.txt` (tempo de cada palavra) → `python3 tools/tempos.py` (o
   `web/tempos.js`, que dá o quadro de cada palavra para as cenas) → `python3 tools/beats.py`. Olhe **todas** as frases no desenho do som (`--espectro stills/voz.png`), e não só as linhas
   "conferir": se uma frase saiu espremida, alinhe-a sozinha, no trecho entre as duas pausas dela. Veja se o vídeo dá de 70 a 90 s. A voz-guia costuma sair mais rápida que a gravação: passou de 90 s, avise e ofereça encurtar as pausas.
   **Só um trecho regravado?** `python3 tools/emenda_voz.py work/emenda.json`: entram só as frases novas, com o volume das vizinhas; depois a imagem segue os tempos novos.
5. **Plano de cenas** (`work/PLAN.md`), a partir do `work/FRASES.md`:
   - de 10 a 12 lugares, cada um um cenário 3D inteiro; uma linha por lugar, com quadros, frase, ação visível, luz, personagens, efeito e som, e **as paradas da câmera**: onde começa, por onde passa,
     onde termina. Dentro do lugar a câmera viaja; corte limpo, na palavra, só para mudar de lugar;
   - a micro-virada de cada bloco marcada, e o trecho do clímax em quadros;
   - antes de criar cenário, olhar o `cenarios.jpg` de cada vídeo em `kit/videos/` e o catálogo dos aprovados nesta máquina (`python3 tools/catalogo_cenarios.py`).
6. **Mundo, elenco e história** em `web/world.js`, no arquivo de cartões da história e em `web/story.js` (`references/motor.md`).
   - Personagem é sempre `fig()`; multidão é `cache: true`. `world.js` exporta `CHAO` e `FOGO`.
   - `N` = (fim da última palavra + 0,1 s + 0,15 s) × 30. `CORTE_LIMPO = true`, `CAMERA_VIAJA = true`. `CLIMAX` em quadros. Sem títulos.
   - Câmera com `camera(rota, chaves)` do `palco.js` (`motor.md`, "Câmera que viaja"), luz a partir das do `corrida-area51` (sol baixo, de trás e de lado), `st.dof` desligado, efeito em 3D (`fx3.js`),
     gente no sofá com `sentado` ou `noSofa`, pernas cruzadas com `modo: 'lotus'`.
   - Pose-chave primeiro, sustentada de 0,6 a 1,2 s; depois o movimento, com 1 ou 2 partes por vez.
   - **Trava 2,5 (cena piloto)**, se houver roupa, pose, efeito ou modelo novo: monte primeiro a cena mais difícil, gere `bash tools/piloto.sh <início_s> <fim_s>` e
     `bash tools/piloto.sh estilo q1,q2,q3` e mande antes de montar o resto.
7. **Conferência → Trava 3** (tudo corrigido ou justificado antes de mandar):
   - **o filme inteiro pequeno primeiro:** `SCALE=0.3 node render.mjs baixa "0-<N-1>"`, em dois pedaços ao mesmo tempo (uns 25 min) → ffmpeg → `python3 tools/movimento.py` (a régua) e folhas de 6 em 6
     quadros, para achar trecho parado, texto cortado, salto, quadro vazio e defeito no fundo (céu cortado, parede com buraco) antes do render cheio;
   - cabeças cortadas ou tapadas: `node tools/cabecas.mjs`; ritmo: `node tools/ritmo.mjs`; layout: `node tools/qa_layout.mjs 3`;
   - frase × imagem: `python3 tools/frase_sheet.py frames` → `node render.mjs stills/frases "<lista>"` → `python3 tools/frase_sheet.py sheet`;
   - prévia por plano: `python3 tools/triptych.py frames` → `node render.mjs stills/trip "<lista>"` → `python3 tools/triptych.py sheet`;
   - imagem: `python3 tools/lookmatch.py stills/frases --every 1`; cenas repetidas: `python3 tools/dup_scenes.py check`;
   - móveis: `node tools/bbox.mjs`; cotovelos: `node tools/cotovelos.mjs`; câmera: `node tools/camera_check.mjs`;
   - compasso: `python3 tools/compasso.py` (cada corte na sua palavra, e nenhuma palavra marcada no silêncio); legenda sobre rosto: `node tools/rosto_legenda.mjs`; gente andando ao contrário: `node tools/sentido.mjs`; quem muda de lado num quadro só: `node tools/estalos.mjs`; rosto tapado pelo que voa: `node tools/rosto_livre.mjs 3`;
   - **nada entra em nada:** `node tools/cruza.mjs`, com as peças soltas do vídeo (carta, livro, papel, objeto na mão, tudo o que vem aos montes) e o corpo das pessoas descritos em `web/cruza.js`, escrito para este vídeo. Meta: zero, antes de mandar qualquer prévia;
   - rosto dos personagens principais em 1080×1920, ao lado dos `detalhe-*.jpg`; três quadros ao lado de um vídeo aprovado, para ver se há profundidade; pé, assento e mão ampliados;
   - as 9 perguntas da Parte 2 do padrão.

   Tudo limpo, faça o som (etapa 8), renderize o filme inteiro (etapa 9, até o `finish.sh`) e **mande a prévia em vídeo** (1080×1920, ou 720×1280 com `SCALE=0.6667`, uns 15 min), com o resultado das checagens em uma linha. **Espere a aprovação.**
8. **Som.** `audio.py` (trilha e efeitos pela curva da animação) → `python3 captions.py` → `python3 mix.py voice.wav work/music.wav work/sfx.wav`. Leia os trechos mais cobertos: folga perto de
   0 dB costuma ser legenda marcada onde não há voz. Depois, `python3 tools/ouvido.py`: diz se algum efeito soa como o que não deve (pum, arroto, tiro).
9. **Render e acabamento** (da prévia e, com ela aprovada, do vídeo final).
   - **Antes do render final:** um quadro de cada lugar com `SCALE=1`, ampliado em roda, pé, base de prédio, placa e porta. É onde aparecem fresta, letra na moldura e coisa enterrada.
   - `nohup bash render_tudo.sh --limpo > work/render.log 2>&1 &`: em pedaços de 160 quadros, dois ao mesmo tempo (de 25 a 50 min). Se cair, `bash render_tudo.sh` continua de onde parou.
   - **Só depois de `DONE` com N quadros:** `python3 tools/saltos.py` → `bash finish.sh "<Título>" "<Título>"`.
   - Correção depois da prévia: apague só os quadros dos trechos que mudaram e rode `RESUME=1 node render.mjs frames "a-b,c-d"`. O vídeo final sai em minutos.
   - Confira `out/qa_sheet.jpg` e `python3 tools/frase_sheet.py mp4 "out/<Título>.mp4"`.
   - **Trava 4:** `python3 tools/revisao.py "out/<Título>.mp4" --layout`. Corrija todo vermelho, olhe `stills/revisao/frase_sheet.jpg`, `celular.jpg` e as `denso_*.jpg` (o vídeo inteiro, um quadro a cada 8: ali se vê o fundo) e responda às perguntas em
     `out/revisao.md`.
   - Entregue o MP4 com SendUserFile, com os amarelos que sobraram em uma linha.
10. **"finalizar".** Vídeo e capas no OneDrive, texto do post na conversa, peças novas de volta ao kit, padrão de vídeo (Project e GitHub) e pacote desta skill (`references/entrega.md`).
11. **Depois de publicado.** Se o usuário mandar a curva de retenção: `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"`. A causa de cada queda vira regra.

Mantenha o usuário informado com a lista de tarefas.

## Retorno do usuário
Cada correção vira regra **geral**, pela Parte 5 do padrão: família pela causa, regra, teste que pega o erro e uma linha no Histórico. No fim do vídeo, o que
virou regra entra no `PADRAO_DE_VIDEO.md`, igual no Project e no GitHub. Depois mande o pacote novo (`animezorde-v2-studio.skill`), porque a cópia instalada só muda quando o usuário salva.
