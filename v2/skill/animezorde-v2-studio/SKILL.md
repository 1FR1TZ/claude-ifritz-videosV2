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

## Referências (ler quando a etapa pedir)
| Arquivo | Quando ler |
|---|---|
| `references/instrucoes-do-projeto.md` | **Antes de começar**, se as instruções do Project não estiverem na conversa |
| `references/padrao-de-qualidade.md` | **Antes de começar** (Partes 1 e 2) e a cada trava. Tem todos os valores: não copie números para outros lugares, aponte para lá |
| `references/roteiro.md` | Etapas 1 a 3: ideias, gancho, blocos, pontes e a entrega em 7 itens |
| `references/banco-de-pecas.md` | Etapas 2 a 5: o que já existe para montar a cena, e o que é peça nova |
| `references/modelo-aprovado/` | **Antes de começar** e na conferência: os quadros e o elenco do vídeo aprovado |
| `references/motor.md` | Etapas 3 a 7: API do motor, boneco, câmera, cartões, regravação |
| `references/audio.md` | Etapa 8: trilha, efeitos e mixagem |
| `references/entrega.md` | Etapa 10: capas, texto do post e pastas |
| `references/referencias-estudadas.md` | Ao planejar ritmo e estrutura: o resumo do dossiê e as licenças do código |

## Regras fixas
- **O modelo aprovado não se altera sem pedido.** Ideia de mudança vira amostra curta para o usuário aprovar.
- **Originalidade:** a obra se reconhece por indícios (cenário, objeto genérico, cor, contexto da fala), nunca por personagem protegido, símbolo ou objeto-assinatura. A tabela está no
  padrão, 1.5. Pessoa real com nome nunca é desenhada.
- **Verdade:** fato conferido antes do roteiro; cânone, adaptação, teoria, lenda e opinião ditos como o que são; `[VERIFICAR]` no que falta confirmar e `[AVISO DE SPOILER]` antes da revelação.
- **Voz:** gerada fora daqui, no Google AI Studio. Nunca cortada nem acelerada sem pedido: a imagem segue a voz. Música e efeitos são sintetizados em código.
- **Travas:** nenhuma etapa cara começa sem a anterior aprovada pelo usuário (Parte 2 do padrão). **Nunca fazer o render completo sem a Trava 3 aprovada**, e nunca mandar um vídeo sem a
  Trava 4 sem vermelho.
- **Peças prontas antes de peças novas.** O que faltar é criado na biblioteca e na folha de aprovação, não solto no vídeo.
- **Perguntas:** no máximo 1 ou 2, curtas; ou uma premissa dita com clareza, e o trabalho segue. Métrica do perfil nunca é inventada, e duração ou formato nunca é garantia de monetização.
- **GitHub:** nada é enviado sem a autorização do usuário.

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
     - senão, `bash kit/setup.sh ~/shorts-v2/<slug>`: ele nasce como o vídeo aprovado.

     Confira o ambiente com 3 quadros: `SCALE=0.5 node render.mjs stills/ver "30,700,1010"`.
   - **Peça nova** (roupa, cabelo, objeto, pose, expressão) é criada agora, antes das cenas (Parte 4 do padrão).
   - **Folha de personagens:** acrescente o elenco com `Object.assign(E, { … })` no arquivo de cartões da história, descreva a folha em `work/elenco.json` (frente, 3/4, perfil, costas, expressões e
     pose-chave de cada um) e rode `node tools/prova.mjs work/elenco.json stills/elenco.jpg 1600 540 --mod <cartões>.js`. Compare com `references/modelo-aprovado/elenco.jpg` e mande junto com o
     `work/FRASES.md` preenchido.
   - O usuário grava enquanto confere. Se ele quiser ver uma prévia antes, faça a voz-guia (`python3 tools/voz_guia.py roteiro.txt`), que já grava os tempos, e siga para a etapa 5.
4. **Áudio recebido → tempo.** Narração em `voice.wav`, texto final em `script.txt`:
   `python3 timing.py voice.wav script.txt --out work` → `python3 tools/beats.py`. Confira os inícios de frase pelas pausas reais (família E) e se o vídeo dá de 70 a 90 s.
5. **Plano de cenas** (`work/PLAN.md`), a partir do `work/FRASES.md`:
   - uma linha por plano, com quadros, frase, ação visível, cenário, luz, câmera, personagens, efeito, som e corte (fusão ou seco);
   - a micro-virada de cada bloco marcada, e o trecho do clímax em quadros;
   - antes de criar cenário, olhar o catálogo dos aprovados (`python3 tools/catalogo_cenarios.py`).
6. **Mundo, elenco e história** em `web/world.js`, no arquivo de cartões da história e em `web/story.js` (`references/motor.md`).
   - Personagem é sempre `fig()`; multidão é `cache: true`. `world.js` exporta `CHAO` e `FOGO`.
   - `N` = (fim da última palavra + 0,1 s + 0,15 s) × 30. `CLIMAX` em quadros. `PISCADA = PISCA`. Sem títulos.
   - Pose-chave primeiro, sustentada de 0,6 a 1,2 s; depois o movimento, com 1 ou 2 partes por vez.
   - **Trava 2,5 (cena piloto)**, se houver roupa, pose, efeito ou modelo novo: monte primeiro a cena mais difícil, gere `bash tools/piloto.sh <início_s> <fim_s>` e
     `bash tools/piloto.sh estilo q1,q2,q3` e mande antes de montar o resto.
7. **Conferência → Trava 3** (tudo corrigido ou justificado antes de mandar):
   - ritmo: `node tools/ritmo.mjs`; layout: `node tools/qa_layout.mjs 3`;
   - frase × imagem: `python3 tools/frase_sheet.py frames` → `node render.mjs stills/frases "<lista>"` → `python3 tools/frase_sheet.py sheet`;
   - prévia por plano: `python3 tools/triptych.py frames` → `node render.mjs stills/trip "<lista>"` → `python3 tools/triptych.py sheet`;
   - imagem: `python3 tools/lookmatch.py stills/frases --every 1`; cenas repetidas: `python3 tools/dup_scenes.py check`;
   - móveis: `node tools/bbox.mjs`; cotovelos: `node tools/cotovelos.mjs`; câmera: `node tools/camera_check.mjs`;
   - rosto dos personagens principais em 1080×1920, ao lado dos `detalhe-*.jpg`; as 9 perguntas da Parte 2 do padrão.

   Mande a folha frase × imagem e a prévia por plano, com uma linha por plano e o resultado das checagens. **Espere a aprovação.**
8. **Som.** `audio.py` (trilha e efeitos pela curva da animação) → `python3 captions.py` → `python3 mix.py voice.wav work/music.wav work/sfx.wav`. Leia os trechos mais cobertos.
9. **Render e acabamento.**
   - `nohup bash render_tudo.sh --limpo > work/render.log 2>&1 &`: duas metades ao mesmo tempo (de 20 a 26 min). Se cair, `bash render_tudo.sh` continua de onde parou.
   - **Só depois de `DONE` com N quadros:** `python3 tools/saltos.py` → `python3 tools/dissolve.py` → `bash finish.sh "<Título>" "<Título>"`.
   - Confira `out/qa_sheet.jpg` e `python3 tools/frase_sheet.py mp4 "out/<Título>.mp4"`.
   - **Trava 4:** `python3 tools/revisao.py "out/<Título>.mp4" --layout`. Corrija todo vermelho, olhe `stills/revisao/frase_sheet.jpg` e `stills/revisao/celular.jpg` e responda às perguntas em
     `out/revisao.md`.
   - Entregue o MP4 com SendUserFile, com os amarelos que sobraram em uma linha.
10. **"finalizar".** Capas, texto do post, pastas, peças novas de volta ao kit e pacote desta skill (`references/entrega.md`).
11. **Depois de publicado.** Se o usuário mandar a curva de retenção: `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"`. A causa de cada queda vira regra.

Mantenha o usuário informado com a lista de tarefas.

## Retorno do usuário
Cada correção vira regra **geral**, pela Parte 5 do padrão: família pela causa, regra, teste que pega o erro e uma linha no Histórico. Se mudou o que ele vê no vídeo, atualize também
`claude/PADRAO_DE_VIDEO.md` no Project. Depois mande o pacote novo (`animezorde-v2-studio.skill`), porque a cópia instalada só muda quando o usuário salva.
