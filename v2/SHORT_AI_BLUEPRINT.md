# SHORT_AI_BLUEPRINT

> Dossiê das referências do v2, escrito pelo Claude a pedido do dono do canal em 22/12/2026. Neste texto, "eu" é o Claude. Quem está chegando agora pode ler antes o [guia](guia/1-comece-aqui.md).

**Base:** 5 vídeos de referência em inglês, analisados do arquivo original. Aqui eles se chamam Esferas, Óleo, Castigo, Trilho e Jarro.

**Como medi:** imagem quadro a quadro (30 por segundo) e a onda do áudio original. As palavras vieram da legenda que já está gravada na imagem. Não usei transcrição automática nem tradução.

**Limite:** eu meço o som, não escuto como uma pessoa. Tempo, pausa, velocidade, altura da voz e volume são medidas. O que digo sobre timbre e gênero da trilha é dedução e está marcado.

**Campos em branco:** o pedido veio sem tema, ferramentas e duração. Usei uma curiosidade histórica japonesa, prompts que servem em qualquer gerador e 65 s.

**Como este dossiê é usado no v2:** ele é a análise das referências e vale em dúvida de ritmo, corte, retenção e anatomia. A duração (70 a 90 s), as palavras (170 a 240), a estrutura em cinco partes e a entrega em 7 itens são as das instruções do projeto. Boneco, luz, legenda e som são os do `PADRAO_DE_VIDEO.md`.

---

### 1. DNA do Vídeo Curto

**Subgênero / Formato:** curiosidade real contada como história de azarão. Alguém faz uma coisa absurda, todo mundo zomba, e um mecanismo escondido prova que ele estava certo. Óleo, Trilho e Jarro seguem isso à risca. Castigo troca o herói por "você". Esferas é um passo a passo, também em "você".

**Duração & Ritmo:**

| Vídeo | Views | Duração | Palavras | Palavras/min | Planos | Média por plano |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Esferas (dormir segurando esferas de aço) | 16 mi | 39,1 s | 145 | 223 | 10 | 3,9 s |
| Óleo (cozinheiro joga óleo no mar) | 17 mi | 64,6 s | 246 | 229 | 15 | 4,3 s |
| Castigo (sala para quem não pode ser demitido) | 19 mi | 60,5 s | 224 | 222 | 19 | 3,2 s |
| Trilho (vãos serrados na ferrovia) | 33 mi | 65,2 s | 218 | 201 | 13 | 5,0 s |
| Jarro (dragões que avisam terremoto) | 36 mi | 64,8 s | 235 | 217 | 20 | 3,2 s |

Views: números anotados pelo dono do canal em dezembro de 2026.

- **Troca de plano:** 77 planos em 294 s, um a cada 3,8 s.
- **Mudança na tela:** a câmera continua andando dentro do plano. Contando plano novo e movimento forte de câmera, algo muda a cada 1,9 s em média, e 97% dos intervalos têm até 4 s.
- **Duração que paga:** quatro dos cinco passam de 60 s. O [Creator Rewards do TikTok](https://newsroom.tiktok.com/introducing-the-new-creator-rewards-program?lang=en) só paga vídeo original com mais de 1 minuto. No v2, fique entre 70 e 90 s; com 30 ou 45 s o vídeo fica de fora. Confira a regra vigente antes de publicar: duração sozinha não garante monetização.

**As três regras que se repetem:**

1. **A ação absurda termina até 2,3 s**, nos cinco vídeos. O perigo ou a consequência fecha a frase entre 3,3 e 5,5 s.
2. **A história vira contra o protagonista por volta dos 22 s.** Isso acontece aos 21,5, 21,6, 22,2 e 22,3 s em quatro vídeos. Só Esferas, que é mais curto, não tem essa batida.
3. **A explicação demora.** Ela só começa entre 59% e 81% do vídeo, e o golpe final fica nos últimos 2 a 6 s.

**Regra de Consistência Visual (Style Seed)**, para colar no fim de todos os prompts:

```text
2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

A seed descreve o boneco aprovado em 22/12/2026: cabeça branca redonda, olhos ovais em pé, tronco em cápsula, braços e pernas em tubo escuro e luvas sem dedos, com sombra em dois tons e um fio de luz na borda. Da referência vem só a construção; elenco, roupas, objetos e cenários são seus.

O `--ar 9:16` é lido pelo Midjourney. Nas outras ferramentas, apague esse trecho e escolha 9:16 na configuração.

**Cor por ato.** As referências trocam a luz quando a história vira. Coloque a luz do ato antes da seed:

| Ato | Referência medida | Cores dominantes |
| :--- | :--- | :--- |
| Começo | Dia claro ou ambiente quente | `#52acf9` `#bd4118` `#efeddf` |
| Algo dá errado | Pôr do sol | `#fecc9a` `#e1797a` `#2e1127` |
| Crise | Noite azul | `#1a53c6` `#3a478c` `#232c57` |
| Explicação | Luz quente que quebra o azul | `#f2be8e` `#d7834a` `#7e3413` |

---

### 2. Decupagem Segundo a Segundo (Mapa de Retenção)

#### Mapa-mestre para 65 s

Os tempos seguem a média das batidas de Óleo, Trilho e Jarro, arredondada para 65 s.

**Para usar no v2 (70 a 90 s):** o gancho fica igual, e o resto estica. Cada bloco de 8 a 12 s junta duas ou três cenas do mapa e traz uma micro-virada. Os tempos de cada parte estão no `PADRAO_DE_VIDEO.md`, seção 4.

| Parte do roteiro v2 | Cenas do mapa |
| :--- | :--- |
| 1. Abertura | 01 e 02 |
| 2. Contexto mínimo | 03 e 04 |
| 3. Desenvolvimento em blocos | 05 a 15 |
| 4. Virada ou clímax | 16 e 17 |
| 5. Encerramento | Final, mais o que é fato, teoria ou lenda e o gancho para comentário, debate ou parte 2 |

| Cena | Tempo | Função | Fórmula da Fala (no ritmo original) | Prompt Visual (Inglês) | Movimento / Edição / SFX |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 01 | 0,0–1,9 s | **Hook Visual + Verbal:** a ação absurda, completa | `He [past verb] [concrete object] [in the wrong place]` · 6 a 9 palavras | `Extreme close-up of [hero]'s hands doing [absurd action] with [object], caught mid-motion, danger blurred behind + Style Seed` | Câmera andando já no 1º segundo. Voz entra em até 0,15 s. Som do objeto no 1º segundo |
| 02 | 1,9–4,6 s | **Hook:** o perigo | `...and [threat] is so close that [what he hears, sees or feels]` · 8 a 13 palavras | `Same space, [threat] revealed behind [hero], faces reacting, [object] still in the foreground + Style Seed` | Sem cortar: a câmera voa do objeto até a ameaça |
| 03 | 4,6–8,5 s | **Zombaria 1** | `[Authority] [physical gesture] and goes, [sarcastic question]?` · uma fala direta | `Medium two-shot, [authority] shouting, [hero] perfectly calm + Style Seed` | Fusão de 6 quadros. Aproxima no rosto calmo |
| 04 | 8,5–12,5 s | **Contexto / Promessa:** o que está em jogo | `[Marker], [who] is [doing what], and whoever [loses] loses [everything].` | `Wide establishing shot of [place], the prize visible as a physical object, [hero] tiny in frame + Style Seed` | Voo longo ou órbita pelo cenário |
| 05 | 12,5–16,0 s | **Enigma:** ele não explica | `But he won't [obvious reaction]. He just [small strange gesture].` · duas frases curtas | `Close-up of [hero]'s [small strange gesture], everyone else out of focus + Style Seed` | Aproxima e segura 1 s |
| 06 | 16,0–19,0 s | **Pressão** | `But then [physical danger arrives].` · 6 a 10 palavras | `[Physical danger] flying toward the camera, [hero] small in the background + Style Seed` | A câmera viaja junto com o objeto. Impacto na chegada |
| 07 | 19,0–22,0 s | **Decisão** | `So he does it anyway, with [everyone] watching.` | `Hero low angle, [hero] committing to [action], crowd behind + Style Seed` | Aproxima de baixo para cima |
| 08 | 22,0–25,5 s | **Derrota falsa** | `Meanwhile, [rival] is winning. [One mocking question]?` | `[Rival] celebrating in the brightest set of the video + Style Seed` | Entra pela janela, porta ou bandeira do rival |
| 09 | 25,5–29,0 s | **Zombaria 2:** o apelido | `[Everyone] starts calling it [humiliating nickname], and [they leave].` | `A newspaper, sign or crowd showing the humiliation, [hero] ignored + Style Seed` | Aproxima no objeto, gira e mostra o lugar vazio |
| 10 | 29,0–32,0 s | **Custo pessoal** | `So he [carries on alone], [somewhere far and small].` | `Tiny silhouette of [hero] with [object] against a huge sunset + Style Seed` | Quase parado. Muda a luz do ato |
| 11 | 32,0–35,0 s | **Pista escondida** | `He's still [doing the odd action], [one precise detail].` | `Detail shot of [object] leaving a visible trace + Style Seed` | Abre até a vista aérea e revela o rastro |
| 12 | 35,0–38,5 s | **Virada** | `Then [time marker], and [one small wrong thing] happens.` | `Same set as scene 01 with one element out of place, night light + Style Seed` | A trilha troca de camada (grave entra) |
| 13 | 38,5–42,5 s | **Micro-clímax intermediário:** pico sem resposta | `[Short]. [Shorter]. And [the biggest version of the threat] is right there.` | `Extreme wide shot, [threat] ten times bigger than [hero] + Style Seed` | Aproxima devagar. Troca de cenário no auge, sem resolver |
| 14 | 42,5–46,5 s | **Mecanismo:** o fato real | `[Marker], [people] really did this, and it had a name.` | `New warm set, [hero] presenting [tool or object] at a table + Style Seed` | Luz quente quebra o azul. Abre a partir de um detalhe |
| 15 | 46,5–51,5 s | **Mecanismo:** analogia do dia a dia | `Ever [everyday action]? [What you saw], because [one-line rule].` | `Top-down macro of [everyday object] showing the rule + Style Seed` | Mergulha no objeto até ele encher a tela |
| 16 | 51,5–56,0 s | **A regra na ameaça** | `And [threat] can't [destroy] if [same rule].` | `Same shape as the everyday object, now at full scale around [hero] + Style Seed` | Fusão casada: a forma do objeto vira a forma da ameaça |
| 17 | 56,0–60,5 s | **O truque funciona** | `So when [threat] finally reaches him, it just [calm verb].` | `Side view, [threat] passing harmlessly by [hero] + Style Seed` | Acompanha o movimento da ameaça |
| Final | 60,5–65,0 s | **Fechamento / Loop** | `And [distance or time] away, [rival] gets [impact on the last word]` ou pergunta que a frase 01 responde | `Wide shot, the full impact in frame, [hero] safe on the edge + Style Seed` | Maior som do vídeo. Corte até 0,15 s depois da última palavra, sem despedida |

`[Marker]` é a expressão que abre o contexto ou a explicação. As cinco referências usam "You see", uma única vez cada: em Esferas, Trilho e Jarro ela abre o contexto; em Óleo e Castigo, a explicação. Crie a sua e repita em todos os vídeos: "Here's what he knew", "Turns out" ou, em português, "Ele sabia".

#### Onde cada batida cai nas referências

Tempos em segundos.

| Batida | Esferas | Óleo | Castigo | Trilho | Jarro | Regra |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Ação absurda completa | 2,3 | 1,8 | 2,1 | 1,8 | 2,2 | até 2,3 s |
| Fim da primeira frase | 3,8 | 5,5 | 4,3 | 3,3 | 5,1 | 3,3 a 5,5 s |
| Primeira oposição | não tem | 5,5 | 13,5 | 13,5 | 5,1 | até 14 s |
| Tudo indica que ele errou | não tem | 22,3 | 21,5 | 21,6 | 22,2 | cerca de 22 s |
| Virada | 11,6 | 36,5 | 42,2 | 35,8 | 32,7 | 33 a 42 s |
| Explicação começa | 23,0 (59%) | 42,8 (66%) | 49,1 (81%) | 38,6 (59%) | 48,4 (75%) | depois de 59% |
| Golpe final começa | 36,0 | 60,3 | 58,3 | 59,2 | 60,2 | últimos 2 a 6 s |
| Silêncio depois da última palavra | 0,13 | nenhum | 0,08 | 0,14 | 0,05 | até 0,15 s |

**Loop infinito:** só Esferas fecha a imagem. O primeiro e o último quadro têm o mesmo homem, a mesma cadeira e a mesma lâmpada. Os outros quatro cortam em cima do golpe final e não têm frase que emende no começo. O roteiro da seção 5 resolve isso: a última frase é uma pergunta, e a primeira frase é a resposta. No v2, essa última frase também puxa comentário, debate ou parte 2.

**Transições:** das 72 trocas de plano, 68 são fusões curtas, de 4 a 8 quadros. Corte seco aparece duas vezes nos cinco vídeos: em Jarro aos 3,1 s e em Trilho aos 44,0 s, dentro do mesmo enquadramento.

#### As 5 referências, plano a plano


**Esferas** · 39,1 s, 10 planos

| Tempo | O que aparece | Câmera, transição e som |
| :--- | :--- | :--- |
| 0,0–3,8 | Homem dorme sentado com uma esfera em cada mão. As esferas caem nos pratos e ele acorda com cara de esperto | Abre do rosto até o quarto inteiro e volta ao rosto. Metal perto de 2,5 s |
| 3,8–10,5 | Passo a passo: põe os pratos no chão, senta, pega as esferas | Aproxima devagar. Cada objeto entra na sua palavra; pratos aos 4,9 e 5,6 s |
| 10,5–12,3 | Visão dele: as pálpebras fecham sobre as mãos | Foco borrado. A trilha ganha corpo |
| 12,3–18,6 | Raio-X de perfil: o cérebro sai da tomada, a mão solta, o som sobe e liga tudo de novo | Uma linha de scan transforma o corpo. Metal aos 16,2 s |
| 18,6–20,5 | Rosto contrariado olhando para a câmera | A linha de scan desfaz o raio-X. Aproxima |
| 20,5–23,9 | Um inventor famoso na mesma pose, piscando | Rosto casa com rosto. Abre |
| 23,9–28,5 | Mar do sono em corte, com régua de profundidade. Os olhos acendem | Abre até o gráfico e mergulha nos olhos |
| 28,5–31,4 | Mural com cartões e barbante: dois cartões viram uma ideia | Entra pela pupila. Carimbo aos 30,4 s |
| 31,4–36,3 | Elevador desce, passa do andar da ideia e apaga. O barulho puxa de volta | Luz azul, depois a cor volta. Batida aos 33,9 s |
| 36,3–39,1 | Acorda com o desenho na mão, esferas brilhando nos pratos | Abre no mesmo cenário do início e corta |

**Óleo** · 64,6 s, 15 planos

| Tempo | O que aparece | Câmera, transição e som |
| :--- | :--- | :--- |
| 0,0–6,0 | Cozinheiro vira a panela no mar. A câmera desce pelo óleo, vira para o navio pirata e chega na tripulação rindo | Um plano só, de 6 s |
| 6,0–12,8 | Capitão agarra o cozinheiro. Ele nem olha e aponta para a nuvem | Aproxima na calma dele, depois abre e mostra a tempestade |
| 12,8–16,4 | Capitão grita tanto que o chapéu do cozinheiro entorta | Aproxima. A piada é física |
| 16,4–18,8 | Cozinheiro sozinho, tranquilo | Aproxima e desce até o fio de óleo |
| 18,8–22,7 | Gancho voa de um navio ao outro. O capitão gira o leme | A câmera voa junto. Lançamento aos 19,4 s |
| 22,7–27,1 | Piratas brindam e o chefe debocha | Aproxima até passar por cima dele. Canecas aos 23,7 s |
| 27,1–29,8 | Tempestade: onda maior que o mastro | Quase parado. A escala faz o trabalho |
| 29,8–30,8 | Tripulação amarrada no convés | Plano mais curto do vídeo: 1 s |
| 30,8–36,7 | Cozinheiro continua derramando. De cima aparece a faixa de óleo | Abre até a vista aérea: é a pista |
| 36,7–39,0 | Piratas vêm balançando nas cordas | Aproxima |
| 39,0–42,8 | Onda gigante cresce atrás dos dois navios | Aproxima devagar, com relâmpago. Troca no auge |
| 42,8–49,8 | Cozinha quente, lata de óleo e tigela de sopa | Abre a partir da escotilha. A luz quente quebra o azul |
| 49,8–52,4 | Sopa vista de cima: ondinhas e manchas lisas | Mergulha na tigela |
| 52,4–56,0 | Mancha de óleo em volta do navio, igual à da sopa | Fusão casada da sopa para o mar |
| 56,0–64,6 | A onda ergue o navio e o devolve. Atrás, ela quebra nos piratas | Abre até caber tudo. Explosão perto de 63,2 s |

**Castigo** · 60,5 s, 19 planos

| Tempo | O que aparece | Câmera, transição e som |
| :--- | :--- | :--- |
| 0,0–2,5 | Uma mão aperta o botão vermelho. O funcionário é lançado ao teto e cai de volta | Entra no botão, abre no susto |
| 2,5–4,7 | Chefe sorri com a chave do depósito | O foco passa do botão para o rosto |
| 4,7–7,8 | Chefe leva você pelo escritório até uma porta com placa improvisada | Anda de lado com os dois e atravessa a porta |
| 7,8–9,4 | Mesa vazia, teia na bandeja de tarefas | Órbita curta e aproxima |
| 9,4–13,7 | Relógio na parede. Embaixo, um colega de pés na mesa | Abre do relógio até a sala. Você entra em cena |
| 13,7–16,1 | Chefe entrega uma caixa de presente vazia | Aproxima até a tampa abrir |
| 16,1–17,5 | Por cima do seu ombro, ele acena da porta | Aproxima devagar |
| 17,5–19,2 | Visão sua: o salário cai no celular | Mergulha na tela |
| 19,2–20,1 | Seu sorriso | Plano de 0,9 s |
| 20,1–21,4 | Visto de cima: óculos escuros e drinque no chão da sala | Gira devagar |
| 21,4–25,7 | Você anda entre colegas que encaram. Caixa de entrada vazia | Entra na tela até ficar tudo branco |
| 25,7–28,7 | Foto da família de outra pessoa na sua mesa | Sai de dentro da foto e abre |
| 28,7–33,3 | Calendário perde as folhas. O chefe enfia a cabeça na porta | Do calendário para a porta. Folhas aos 29,0 e 29,6 s |
| 33,3–36,4 | O colega satisfeito no canto | Arco em volta da mesa, depois abre |
| 36,4–39,6 | Janela acesa num prédio escuro | A janela casa com a sala. Abre aos 36,4 s |
| 39,6–42,5 | Vocês dois com os pés na mesa | Aproxima |
| 42,5–45,2 | Segunda-feira: sala fria e cadeira vazia | A câmera segue você até a mesa |
| 45,2–47,5 | Cadeira encostada, mesa limpa | Aproxima no tampo |
| 47,5–60,5 | Ninguém responde. A porta fecha, anoitece, o chefe desliga os disjuntores, senta e espera | 13 s sem sair do corredor, com uma fusão de dia para noite. Termina na janela da porta |

**Trilho** · 65,2 s, 13 planos

| Tempo | O que aparece | Câmera, transição e som |
| :--- | :--- | :--- |
| 0,0–11,6 | Rapaz serra o trilho com o trem vindo. A câmera voa por cânion, abismo e deserto até o prêmio na estação | Um voo de 11,6 s. O trem passa aos 3,0 s |
| 11,6–13,5 | Ele é o mais novo, sentado na viga com os veteranos | Aproxima pouco |
| 13,5–21,7 | Chefe mede o vão com o dedo e fica roxo. O rapaz não cede | Órbita em volta dos dois |
| 21,7–26,1 | A rival assenta trilho liso e termina antes | Desliza rente ao trilho. Martelada aos 25,7 s |
| 26,1–28,4 | Magnata toma chá num trem silencioso | Entra pela janela |
| 28,4–31,2 | Chefe sacode no trem barulhento | Aproxima no rosto. Trepidação em loop |
| 31,2–36,0 | Jornal com o apelido. O leitor vai embora e a estação fica vazia | Aproxima, gira e mostra o vazio |
| 36,0–47,9 | Calendário e termômetro. O trilho muda de cor e o vão fecha: moeda, depois papel. O chefe debocha | O calor vira cor: roxo, rosa, laranja, amarelo, branco. Corte seco aos 44,0 s |
| 47,9–54,4 | A ferrovia perfeita range e os pinos saltam | A trilha fica grave. Rangidos aos 51 e 53 s |
| 54,4–59,4 | Dia mais quente: trilho encosta em trilho | Macro no vão, depois abre |
| 59,4–63,0 | Ponte no fim da tarde. O trilho entorta com o trem vindo | Voa até o trilho. Estalo aos 61,9 s |
| 63,0–64,5 | Silhueta do trem caindo | Longe, contra a luz |
| 64,5–65,2 | Explosão. Chefe e rapaz assistem, o chapéu voa | 0,7 s e corta. Explosão aos 64,3 s |

**Jarro** · 64,8 s, 20 planos

| Tempo | O que aparece | Câmera, transição e som |
| :--- | :--- | :--- |
| 0,0–3,1 | Inventor põe a bola na boca do dragão. No fundo, o imperador | Mergulha no dragão, sobe e acha o trono |
| 3,1–7,4 | Ele avisa, sua e faz sinal de fuga. A corte gargalha | Corte seco aos 3,1 s. Chicote até o trono aos 5,3 s |
| 7,4–13,5 | Volta em torno do jarro: dragão em cima, sapo embaixo | Órbita |
| 13,5–17,8 | Imperador diante de um exército sem fim | Sobe até o exército e volta para a cara dele |
| 17,8–20,3 | A bola cai no sapo e nada acontece | Aproxima no sapo. Bola aos 19,1 s |
| 20,3–22,6 | Taça de vinho lisa, com o reflexo do imperador | Abre da taça até o trono |
| 22,6–24,0 | Banquete gargalhando | Quase parado |
| 24,0–26,8 | Imperador desdenha | Aproxima inclinando |
| 26,8–29,7 | Inventor é jogado para fora com jarro e tudo. O portão fecha | Abre devagar. Queda aos 27,7 s, portão aos 28,9 s |
| 29,7–31,9 | Silhueta puxando o jarro morro acima | Lateral lenta, pôr do sol |
| 31,9–33,0 | Acampamento solitário | Quase parado, 1,2 s |
| 33,0–37,2 | Noite: ele dorme. Cai uma bola, depois outra, depois todas | Abre a cada bola |
| 37,2–40,5 | Ele grita na grade do portão | Ele corre até a grade. Sons ritmados desde 37,2 s |
| 40,5–43,6 | Guardas debocham na muralha | Aproxima no guarda |
| 43,6–46,0 | Ele volta de cabeça baixa | Quase parado |
| 46,0–48,6 | Manhã: o palácio desaba ao fundo | Mergulha na fumaça. Desabamento de 46,5 a 48 s |
| 48,6–55,5 | Dentro do jarro: pêndulo e oito hastes | De cima, depois rente à haste. Toque aos 53,2 s |
| 55,5–58,3 | A haste abre a boca do dragão e a bola cai | Desce junto com a bola. Queda aos 57,4 s |
| 58,3–61,6 | Montanha longe desmorona. De volta ao jarro, caem as oito | Abre e volta |
| 61,6–64,8 | Rachadura no chão, depois o corte da terra com a falha acesa | Desce pelas camadas. Tremor de 61,8 a 63,9 s |

---

### 3. Guia de Voz Sintética (TTS)

**Perfil vocal:** a altura da voz fica em torno de 195 Hz e varia de cerca de 135 a 290 Hz, então a melodia sobe e desce bastante. Isso aponta para uma voz leve e animada, de conversa (dedução pela medida). Grave, sussurrada ou de trailer ela não é. O texto conta o absurdo como se fosse normal.

**Instrução de estilo** para a voz de IA. A primeira imita as referências, em inglês. A segunda é a do canal, para o Google AI Studio (voz Puck):

```text
Fast, playful storyteller talking to a friend. Deadpan about absurd facts. Sentences flow into each other with almost no gap. Punch the last word of each sentence. Never whisper, never sound like a movie trailer.
```

```text
Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final
```

**Ritmo e pontuação:**

| O que escrever | Pausa medida nas referências | Quando usar |
| :--- | :--- | :--- |
| Vírgula | 0,12 s | Ligar ação e consequência na mesma frase |
| Ponto final | 0,12 s | Fim de ideia |
| Linha em branco | 0,2 a 0,35 s, as mais longas entre frases | Troca de parágrafo |
| Pausa de destaque | 0,5 s, uma vez só, em Óleo | Antes da fala mais importante do vídeo |
| Reticências | não aparecem na legenda | Não use: arrastam a voz |

- **Drama vem do tamanho da frase, não do silêncio.** As cinco referências misturam frases de até 5 palavras com outras de mais de 20.
- **Comece com conectivo.** De 40% a 67% das frases abrem com conectivo ou marca de tempo: But, Then, So, Now, Weeks later.
- **Use fala direta.** Quatro dos cinco vídeos têm de duas a quatro falas curtas de personagem dentro da narração.
- **Escreva números por extenso.**

**Velocidade recomendada:**

- **Inglês:** gere sem acelerar, meça a duração e divida por 65. Se der até 1,15x, acelere. Se passar disso, corte palavras. O alvo é de 200 a 230 palavras por minuto.
- **Português:** use 1,0x, sem acelerar. As referências falam de 4,6 a 4,9 sílabas por segundo, e a voz do canal, a 170 palavras por minuto, já dá cerca de 4,7.

---

### 4. Direção de Edição & Legendas (9:16)

**Movimento de câmera**

A imagem inteira está em movimento em 81% a 94% das medições, e o maior trecho parado tem 2,4 s. A direção não alterna de forma mecânica: ela segue a emoção.

- **Aproxima** quando há tensão, segredo ou calma suspeita.
- **Abre** para revelar uma informação ou uma piada: a nuvem, o rastro de óleo, o colega embaixo do relógio.
- **Desliza ou voa** para mudar de lugar sem cortar.

Sequência exata para o roteiro da seção 5, sem repetir o movimento em cenas vizinhas:

> 1 abre → 2 avança por cima do ombro → 3 lateral → 4 treme e aproxima → 5 sobe e abre → 6 lateral correndo → 7 abre muito rápido → 8 aproxima de baixo → 9 arco inclinado → 10 abre do sino → 11 lateral pelos rostos → 12 aproxima e chicote → 13 desce → 14 lateral no corte → 15 inclina para cima → 16 aproxima → 17 sobe pela fila de fogo → 18 lateral acelerada → 19 recua pelo muro e treme → 20 aproxima e vira a cena 1

**Transição:** fusão de 8 quadros entre cenas. No v2, corte seco só na abertura (0 a 3 s) e no clímax. Use fusão casada quando a forma de um objeto combinar com a do próximo.

**Estilo das legendas** (idêntico nos cinco vídeos)

| Item | Valor medido em 1080×1920 |
| :--- | :--- |
| Posição | Centralizada, a 70% da altura (y = 1351) |
| Largura | Até 700 px, longe da coluna de ícones da direita |
| Palavras por bloco | 1 palavra em 70% a 80% dos blocos; 2 em quase todo o resto; 3 é raro |
| Tempo por bloco | 0,30 a 0,37 s (mediana) |
| Fonte | Aparência de Franklin Gothic Heavy; a grátis mais próxima que comparei é Libre Franklin Black, com cerca de 76 px |
| Cor | Branca, contorno preto de cerca de 7 px e sombra suave |
| Cor de destaque | Nenhuma |
| Animação | Nenhuma: troca seca, de um quadro para o outro |
| Escrita | Maiúscula só no começo da frase, com vírgula e ponto |

Nenhum vídeo usa título na tela. O texto extra fica dentro da cena: placa, calendário, jornal, rótulo de lata.

**Trilha & SFX**

- **Trilha:** começa no primeiro instante e vai até o corte. Pelo espectro, são notas curtas e leves; o gênero exato eu não consigo confirmar.
- **Volume:** quando a voz para, o que sobra de trilha e ambiente está cerca de 20 dB abaixo dela. O modelo aprovado usa esse nível.
- **Virada:** a trilha não para. Ela troca de camada. Entram graves e ambiente aos 10,5 e 24 s em Esferas, 12 e 26 s em Óleo, 34,7 s em Castigo e 48,3 s em Trilho.
- **Volume final:** -14 LUFS com pico de -2 dB em quatro vídeos; Esferas está em -15,7 LUFS.

| Efeito essencial | Onde aparece |
| :--- | :--- |
| Som do objeto no gancho | Quatro dos cinco têm efeito no primeiro segundo |
| Deslocamento de ar quando a câmera ou o objeto voa | Trem passando (3,0 s) e voo até a estação (9,9 s), em Trilho |
| Batida no momento do contato | Bola no sapo (19,1 s) e portão (28,9 s), em Jarro; carimbo (30,4 s), em Esferas |
| Ambiente contínuo por cenário | Tempestade em Óleo, trem trepidando em Trilho, fundo do mar em Esferas |
| Impacto grande na última frase | Onda nos piratas, explosão do trem, terremoto |

---

### 5. Roteiro e prompts prontos: a história que virou o vídeo aprovado

**Tema escolhido:** o velho que queimou a própria colheita. É a lenda japonesa do fogo de arroz, baseada em um caso real de 1854. Ela encaixa no molde: ação absurda, vila furiosa, mecanismo físico e uma virada verdadeira no fim. O herói não tem nome e é um personagem inventado, como na regra do canal de não desenhar pessoa real.

#### 5.1 Três opções de gancho

Não consigo testar retenção antes de publicar. Validei os três pela régua medida: objeto concreto, ação completa até 2,3 s e frase fechada até 5,5 s.

| Opção | Inglês | Português | Primeiro quadro | Última frase que fecha o loop |
| :--- | :--- | :--- | :--- | :--- |
| **A** (usado no roteiro) | He burned a whole year of rice on purpose, and now his entire village is running straight at him. (termina em 4,8 s) | Ele queimou um ano inteiro de arroz de propósito, e agora a vila toda corre pra cima dele. | Tocha encostando na pilha de arroz | `And the man who paid for it?` / E o homem que pagou por esse muro? |
| **B** (fala com você) | If the ocean ever runs away from you, don't go look. Run the other way. (termina em 3,9 s) | Se o mar fugir de você, não vai olhar. Corre pro outro lado. | Pés na areia, água sumindo | `So, one more time.` / Então, mais uma vez. |
| **C** (paradoxo) | Four hundred people ran uphill to stop one old man, and that's the only reason they lived. (termina em 4,4 s) | Quatrocentas pessoas subiram o morro pra parar um velho, e é só por isso que estão vivas. | Multidão correndo para a câmera | `And it all started when` / E tudo começou quando |

Com o gancho B, emende com `One old man knew that, and the whole village thought he'd lost it.` antes de "Everybody's down at the beach".

#### 5.2 Roteiro completo formatado para TTS

**Inglês:** 243 palavras, 65 s, 224 palavras por minuto. As pausas estão marcadas na pontuação: vírgula e ponto, 0,12 s; linha em branco, 0,3 s.

```text
He burned a whole year of rice on purpose, and now his entire village is running straight at him.

Ten minutes earlier, everybody's down at the beach, setting up a festival. The ground shakes, and nobody even spills their tea.

But from his house on the hill, he sees the ocean running away. Boats drop onto the sand, and the whole village runs out to look.

He screams, and nobody hears him. So he lights the only thing big enough to see from the beach. His grandson grabs his arm. Grandpa, that's everything we own!

The temple bell rings, and four hundred people charge up the hill yelling, put it out! But he won't let them touch the fire. He's too busy counting heads. And the second the very last grandmother reaches the top, he points at the water.

Here's what he knew. A tsunami is the whole ocean rocking, like water in a bathtub. If the low side gets to you first, the beach goes dry. And then comes the high side.

They turn around, and the ocean is back, taller than their roofs. It takes every house in the village, and there's nobody home.

That's the legend. In real life it was pitch dark, and the fire showed people the way up. Then he spent his own fortune on a seawall. Ninety-two years after the fire, the ocean came back, and the wall held.

And the man who paid for it?
```

Tempo de cada parágrafo, em segundos: 0,0–5,1 · 5,1–11,9 · 11,9–18,4 · 18,4–26,3 · 26,3–38,1 · 38,1–46,6 · 46,6–53,1 · 53,1–63,5 · 63,5–65,0.

**Português, para a voz do canal:** 202 palavras, cerca de 71 s a 170 palavras por minuto. As cenas e a ordem são as mesmas.

```text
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

**Como ele cumpre a régua:** ação completa em 2,0 s, primeira frase fechada em 4,8 s, desespero do neto aos 23,1 s, virada aos 33,7 s, explicação aos 38,1 s (59% do vídeo), segunda virada (lenda e vida real) aos 53,1 s e pergunta final aos 63,5 s.

**O que é lenda, o que é fato:**

| No roteiro | Situação | Fonte |
| :--- | :--- | :--- |
| Queimou o arroz, o mar recuou, a vila subiu para apagar, cerca de 400 salvos | Lenda literária de 1897 | [Lafcadio Hearn](https://sacred-texts.com/bud/gbf/gbf02.htm) |
| Os fogos foram acesos no escuro, para mostrar o caminho do morro | Documentado, 1854 | [Governo do Japão](https://www.gov-online.go.jp/pdf/hlj/20221101/hlj202211_24-25_Japans_Initiatives_to_Promote_Tsunami_Preparedness.pdf) |
| Pagou o muro do próprio bolso | Documentado, obra de 1855 a 1858 | [Hiromura Embankment](https://en.wikipedia.org/wiki/Hiromura_Embankment) |
| O mar voltou em 1946 e o muro segurou | Protegeu a maior parte da vila; a água entrou por um rio na ponta sem muro | [The Watchers](https://watchers.news/epicenter/a-soy-sauce-maker-used-fire-to-guide-villagers-through-japans-1854-tsunami-then-funded-a-seawall-that-protected-most-of-hiro-in-1946/) |
| O mar pode recuar antes do tsunami | Acontece às vezes, não sempre | [NOAA](https://noaa.gov/node/10982) |
| O chá, os baldes, os gritos, a fala do neto, "dez minutos antes" | Dramatização minha | |

Houve mortes nos dois tsunamis. Por isso o roteiro diz "o muro segurou", e não "ninguém morreu".

#### 5.3 Prompts de imagem e vídeo

Use estes prompts se for criar as cenas num gerador de imagem. No motor do canal eles não são necessários: o vídeo aprovado foi montado em código.

Gere primeiro a folha de personagens e use essa imagem como referência em todas as outras. Depois gere por cenário, não por ordem: 1, 2, 8 a 12 e 20 juntas; 3 a 7 juntas; 15 a 17 juntas. O traço varia menos assim.

O bloco é o prompt da imagem. A linha **Motion** é o prompt para animar.

**0 · Folha de personagens**

```text
Character reference sheet, each character shown front view, side view and with three expressions: (1) elderly farmer, white topknot, short white goatee that leaves the mouth visible, indigo haori over a sand-colored kimono, small plain tube feet; (2) small boy, bowl haircut, patched moss-green jinbei; (3) four villagers of different ages, men and women, rust, ochre and teal kimonos, white headbands; plain cream background, full bodies, even light, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**1 · 0,0–2,0 s** · "He burned a whole year of rice on purpose,"

```text
Extreme close-up of an elderly farmer with a white topknot, short white goatee and indigo haori pressing a burning torch into a rice stack taller than a house, flames bursting upward, straw sparks flying at the lens, his calm face lit orange behind the fire, a tiny seaside village far below, deep indigo dusk lit by orange firelight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Start tight on the torch and pull back fast as the flame climbs, sparks crossing the lens.`
**SFX:** fogo pegando no quadro 1.

**2 · 2,0–5,1 s** · "and now his entire village is running straight at him."

```text
Low angle over the shoulder of an elderly farmer with a white topknot, short white goatee and indigo haori, hundreds of furious villagers in rust, ochre and teal kimonos with white headbands charging uphill straight at the camera with wooden buckets, burning rice stacks framing the path on both sides, deep indigo dusk lit by orange firelight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Move forward over his shoulder toward the crowd until faces fill the frame.`
**SFX:** passos e vozerio crescendo.

**3 · 5,1–9,3 s** · "Ten minutes earlier, everybody's down at the beach, setting up a festival."

```text
Wide view of a small Japanese fishing village beach in the 1850s, villagers in rust, ochre and teal kimonos with white headbands hanging paper lanterns, a big drum on a wooden stage, kids chasing each other, wooden boats floating by a short pier, a lantern close to the lens on one side, warm golden-hour light, amber sky, teal sea, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Slow lateral track from left to right, passing the foreground lantern.`
**SFX:** tambor leve e mar calmo.

**4 · 9,3–11,9 s** · "The ground shakes, and nobody even spills their tea."

```text
Macro shot of a ceramic tea cup on a low wooden table, perfect round ripples on the tea, a bored villager's dark mitten hand resting beside it, his calm face blurred in the background, lanterns swaying, warm golden-hour light, amber sky, teal sea, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Hold with a soft one-second tremble, then a slow push-in on the ripples.`
**SFX:** tremor grave curto e louça tilintando.

**5 · 11,9–15,2 s** · "But from his house on the hill, he sees the ocean running away."

```text
Over-the-shoulder view from a farmhouse porch on a high hill, an elderly farmer with a white topknot, short white goatee and indigo haori seen from behind in the foreground, the sea pulling far away from the shore, dark wet sand and rocks exposed across the whole bay, tiny people on the beach, golden light turning cold near the horizon, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Crane up and pull out from his shoulder to reveal the empty bay.`
**SFX:** água sendo sugada; a trilha perde uma camada.

**6 · 15,2–18,4 s** · "Boats drop onto the sand, and the whole village runs out to look."

```text
Wooden fishing boats tipped over on empty wet sand, silver fish flopping in shallow puddles, dozens of curious villagers in rust, ochre and teal kimonos running out onto the bare seabed and pointing, long shadows, warm golden-hour light, amber sky, teal sea, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Lateral track running beside the villagers as one boat falls toward the camera.`
**SFX:** madeira caindo na areia.

**7 · 18,4–20,1 s** · "He screams, and nobody hears him."

```text
Extreme wide shot, an elderly farmer with a white topknot, short white goatee and indigo haori, tiny at the edge of a tall cliff with both arms up, shouting, an enormous empty bay below him with small dots of people, vast amber sky, low sun, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Very fast pull-out until he is a dot.`
**SFX:** grito abafado com eco.

**8 · 20,1–23,1 s** · "So he lights the only thing big enough to see from the beach."

```text
Hero low angle, an elderly farmer with a white topknot, short white goatee and indigo haori holding a torch in front of a long row of giant rice stacks in silhouette, the first stack catching fire, determined eyes, straw flying, sky shifting from amber to indigo, first orange flames, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Push in from his feet up to the torch as the first stack ignites.`
**SFX:** ignição forte na palavra 'lights'.

**9 · 23,1–26,3 s** · "His grandson grabs his arm. Grandpa, that's everything we own!"

```text
Medium two-shot tilted five degrees, a small boy with a bowl haircut and a patched moss-green jinbei pulling with both hands on the arm of an elderly farmer with a white topknot, short white goatee and indigo haori, the boy's eyes wide and wet, the farmer already reaching for the next stack without looking at him, deep indigo dusk lit by orange firelight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Short tilted arc around the two of them; the second stack ignites behind them on the last word.`
**SFX:** segunda ignição depois da fala do neto.

**10 · 26,3–30,3 s** · "The temple bell rings, and four hundred people charge up the hill yelling, put it out!"

```text
Huge bronze temple bell struck by a wooden beam in the foreground, sound rings drawn in the air, behind it a river of villagers in rust, ochre and teal kimonos with buckets and lanterns climbing a hill path toward a wall of fire, deep indigo dusk lit by orange firelight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Start tight on the bell impact and pull out to reveal the crowd.`
**SFX:** sino no quadro do contato.

**11 · 30,3–33,7 s** · "But he won't let them touch the fire. He's too busy counting heads."

```text
An elderly farmer with a white topknot, short white goatee and indigo haori, one arm stretched out blocking young men with buckets, his other hand raised as he counts heads, confused angry faces lit by the burning stacks behind him, deep indigo dusk lit by orange firelight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Lateral pan across the faces at the rhythm of his counting, stop on his face.`
**SFX:** um toque leve por cabeça contada.

**12 · 33,7–38,1 s** · "And the second the very last grandmother reaches the top, he points at the water."

```text
A young man carrying a tiny grandmother on his back takes the last step onto the hilltop, the crowd opens, an elderly farmer with a white topknot, short white goatee and indigo haori points past them at a black sea where a thin white line crosses the whole horizon, last violet light of dusk, orange fire at the edges, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Push in on the feet touching the ground, then whip-pan along his arm to the horizon and hold half a second.`
**SFX:** chicote suave; a trilha cai para um grave.

**13 · 38,1–42,7 s** · "Here's what he knew. A tsunami is the whole ocean rocking, like water in a bathtub."

```text
Top-down view of a round wooden Japanese bathtub full of water sloshing from side to side, one side clearly low and the other clearly high, a toy wooden boat floating, a tiny paper house on the rim, steam, bright warm cedar interior light, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Start top-down and descend to rim level as the water tilts.`
**SFX:** água de banheira.

**14 · 42,7–46,6 s** · "If the low side gets to you first, the beach goes dry. And then comes the high side."

```text
Museum-style cutaway of a coastline seen from the side, layered earth in rust, cream and teal, the sea shown as one long block of water with a deep trough at a dry beach and a giant crest right behind it, tiny boats lying on the sand, tiny houses on shore, clean soft daylight, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Lateral track from the dry beach through the trough up to the crest while the whole block of water slides toward the houses.`
**SFX:** grave subindo.

**15 · 46,6–49,7 s** · "They turn around, and the ocean is back, taller than their roofs."

```text
A row of villagers on a hilltop seen from behind, and beyond them a cliff of dark blue water taller than every thatched roof rising over the small village, foam line glowing, embers floating in the foreground, cobalt-blue night, moonlight, small orange fire accents, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Slow tilt up from the roofs to the top of the wave.`
**SFX:** quase silêncio, depois o rugido.

**16 · 49,7–53,1 s** · "It takes every house in the village, and there's nobody home."

```text
Inside an empty Japanese house under water, a low table floating sideways, a ceramic tea cup drifting upright with the tea still inside, moonlight through paper doors, no people, cobalt-blue water, muted light, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Push in on the tea cup until it fills the frame.`
**SFX:** tudo abafado e um tilintar.

**17 · 53,1–57,4 s** · "That's the legend. In real life it was pitch dark, and the fire showed people the way up."

```text
Aerial view of a winding line of burning rice stacks leading uphill like a chain of beacons, dark silhouettes of people following the fires toward a shrine gate on the hill, pitch-black sea below, cobalt-blue night, moonlight, small orange fire accents, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Rise along the line of fires from the bottom to the shrine gate.`
**SFX:** fogo e vento baixo.

**18 · 57,4–59,7 s** · "Then he spent his own fortune on a seawall."

```text
High view of workers with baskets of earth building a very long curved seawall along the coast, in the foreground a dark mitten hand placing coins into a worker's open mitten, green pines, clear morning light, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Accelerated lateral track following the wall as it grows from left to right.`
**SFX:** batidas ritmadas de obra.

**19 · 59,7–63,5 s** · "Ninety-two years after the fire, the ocean came back, and the wall held."

```text
A tall grassy seawall with old pine trees splitting the frame, on one side a towering wave smashing against it, on the other side a quiet 1940s Japanese village with power poles and dry streets, pale pink dawn light, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Pull back along the top of the wall, between water and village, with one hard shake on the impact.`
**SFX:** maior impacto do vídeo, na palavra 'held'.

**20 · 63,5–65,0 s** · "And the man who paid for it?"

```text
Close-up of an elderly farmer with a white topknot, short white goatee and indigo haori in the dark, calm eyes behind an unlit torch, the first spark about to touch it, a giant rice stack filling the background, deep indigo dusk, one small orange spark, 2.5D modular stick-figure characters inside a full 3D cel-shaded world, solid white round heads, two upright black oval eyes and no extra facial detail, capsule torsos in bright clothes, thin dark tube arms and legs with no visible joints, dark rounded mitten hands without fingers, bold black outline, soft two-tone cel shading with a thin rim light on the sun side, soft cast shadow and contact shadow on the ground, hand-inked contour lines on the scenery, painterly textures, saturated complementary colors, soft light shafts, wide 24mm lens look, main subject in the middle third, no text, no logo, no watermark --ar 9:16
```

**Motion:** `Push in toward the torch and cut exactly on the spark, so it becomes scene 1.`
**SFX:** faísca e corte seco.

A xícara das cenas 4 e 16 é a piada de retorno: ninguém derrama o chá no tremor, e a xícara atravessa a onda inteira.

---

### 6. Erros Fatais neste Modelo (Anti-Padrões)

1. **Abrir explicando.** Data, nome de pessoa, saudação ou "você sabia" na primeira frase. Nenhuma referência faz isso, e o objeto estranho aparece na tela até 0,5 s. Teste: tire o som. Se o primeiro segundo não mostra alguém fazendo algo errado, refaça.

2. **Boneco que muda de rosto.** Cabeça, contorno ou roupa variando entre cenas entrega a IA na hora. Teste: ponha todas as cenas lado a lado, em miniatura. Se o herói não parece a mesma pessoa em todas, gere de novo com a folha de personagens como referência.

3. **Foto com zoom.** O mesmo Ken Burns em todo plano, sem ninguém agir. Cada plano precisa de um verbo: acender, puxar, cair, apontar. Nada fica parado por mais de 2,4 s, e a câmera muda de direção quando a emoção muda.

4. **Voz de trailer.** Grave, lenta e cheia de reticências. As referências falam de 201 a 229 palavras por minuto, com pausa típica de 0,12 s. Se este roteiro em inglês passar de 72 s, a voz está mais lenta que a mais lenta das cinco.

5. **Tudo se mexendo junto.** Corpo, câmera e efeito acelerados ao mesmo tempo apagam a pose que conta a história. No v2, a pose-chave segura de 0,6 a 1,2 s, com 1 ou 2 partes em movimento por vez, e a explosão fica para os picos.
