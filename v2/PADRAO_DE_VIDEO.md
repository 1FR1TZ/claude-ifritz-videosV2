# Padrão de vídeo do ANIMEZORDE V2

Todo vídeo do @animezorde sai neste padrão. O texto é o mesmo no projeto do Claude e no GitHub (`v2/PADRAO_DE_VIDEO.md`).
Última revisão: 24/12/2026, com a regra da câmera que viaja (seção 4).

- **O que vale, em ordem:** a conversa com o dono do canal, as instruções do projeto (Prompt Mestre), este documento, o `SHORT_AI_BLUEPRINT.md` e a skill `animezorde-v2-studio`. Entre duas regras, vale a mais recente.
- **Modelo de imagem, luz, legenda, som e ritmo:** "O velho que queimou a colheita", aprovado em 22/12/2026.
- **Exemplo de tema de anime e ponto de partida do próximo:** "Os cinco minutos que duraram dois meses".
- **Nada do modelo antigo entra:** nem as skills `animated-short-studio` e `cartoon-audio-short`, nem o repositório `claude-ifritz-videos`.

## 1. O que está travado

- **As travas do dono do canal** estão nas seções 2, 3 e 4. O visual aprovado só muda se ele pedir.
- **Proibido:** 3D realista ou escultórico, detalhe facial a mais e o que quebrar a identidade das referências.
- **A obra se reconhece por indícios:** nome na fala e na legenda, cenário do mesmo tipo com desenho nosso, objeto genérico, cor parecida e situação contada do nosso jeito. Personagem protegido, roupa-assinatura, símbolo, fala e cena famosa não são copiados. Pessoa real com nome nunca é desenhada.
- **Pedido de personagem "igual" ou "parecido" com o da obra:** dizer não uma vez, sem versão disfarçada, e mandar opções nossas numeradas. Se o dono do canal manda a imagem de um personagem original, ele é redesenhado no nosso boneco, seguindo a imagem de perto desde a primeira versão: contorno, cabelo, roupa e cor.
- **O elenco combina com a obra:** o papel de cada personagem (general, lutador, mestre) é o mesmo da história contada.

## 2. O boneco

Trava: `[ANATOMY LOCK - 2.5D MODULAR]`

- **Silhueta adulta de stickman.** Altura em cabeças: adulto 3,5; forte 3,3; mulher 3,4; velho 3,2; menino 2,7; avó 2,4. As outras medidas estão na skill (`padrao-de-qualidade.md`, 1.5).
- **Cabeça:** branca sólida, quase redonda, com contorno grosso.
- **Rosto:** olhos ovais pretos em pé, sobrancelha em traço e boca pequena. Lágrima, suor ou marca de raiva, só quando a cena pede.
- **Tronco:** cápsula, com a mesma altura de frente, em 3/4 e de perfil.
- **Braços e pernas:** tubo escuro e fino, com curva macia no lugar da junta. Mãos em luva, sem dedos. Pés curtos.
- **Pose do corpo de verdade.** De pernas cruzadas, o joelho sai para o lado, as canelas se cruzam na frente, aparece um pé de cada lado e a mão descansa no joelho.
- **Roupa:** é o que diz quem é quem. Cada personagem tem uma cor forte e um acessório que se lê de longe.
- **Peça nova** segue a mesma construção, é aprovada na folha de personagens e fica no banco da skill (`banco-de-pecas.md`). Ainda não existem uniforme escolar, jaleco, chute e defesa.

## 3. Luz, sombra e camadas

Travas: `[VOLUME, SOMBRA & PROFUNDIDADE]` e `[OVERLAP & LAYER LOCK - Z-ORDER]`

- **Boneco:** cel-shading em dois tons, com passagem macia, um fio de luz na borda do lado do sol e sombra puxando a cor do céu. Entre as peças, sombra do queixo, da faixa, do braço e do cabelo.
- **Chão:** a silhueta do boneco projetada para o lado oposto ao sol e uma mancha de contato sob os pés.
- **Camadas, sempre nesta ordem:** cenário 3D → sombras no chão → pernas → roupa → tronco → cabeça e rosto → braços, mãos e objetos → efeitos. Nada atravessa nem troca de lugar. Única exceção: de frente e sentado, as pernas passam para a frente do tronco.
- **Mundo:** 3D em cel-shading, contorno de nanquim contínuo e cores vivas. Só brilha o que emite luz.
- **Profundidade em toda cena:** cenário nítido, do primeiro plano ao fundo, sem desfoque. Sol baixo, de trás e de lado: cada objeto tem uma face clara e outra escura, e a sombra comprida vem na direção da câmera. Câmera em ângulo e um pouco alta, para mostrar o chão e o assento. Nunca parede chapada com luz de frente.
- **Efeito é matéria:** energia, poeira, fumaça e explosão são formas 3D sólidas, que somem encolhendo. O brilho não lava o personagem nem o chão.
- **Tudo apoiado:** o pé pisa inteiro no chão, quem senta tem perna na frente do móvel, e a mão passa inteira na frente do que segura. Sem pano solto em cima ou em volta de gente. Nada do fundo termina no ar. A altura do móvel é medida no modelo, não no olho.
- **Luz por atos:** dia na apresentação, fim de tarde quando dá errado, noite no clímax, luz quente na explicação.

## 4. Duração, ritmo e câmera

Trava: `[PACING LOCK]`

| Item | Regra |
| :--- | :--- |
| Duração | 70 a 90 s, contando o vídeo editado inteiro |
| Fala | alvo de **200 a 225 palavras, em até 26 frases**. A conta da voz do canal: 0,32 s por palavra mais 0,65 s de pausa por frase |
| Blocos | de 8 a 12 s, cada um com uma micro-virada |
| Planos | um enquadramento novo a cada 1,5 a 2 s, em média, por viagem da câmera ou por corte |
| Passagem | no mesmo lugar, a câmera viaja. Corte limpo para mudar de lugar ou na piada. Sem fusão (vale também onde o dossiê fala em fusão) |
| Pose-chave | firme por 0,6 a 1,2 s, com 1 ou 2 partes em movimento por vez |
| Gesto | entrada e saída longas, de 10 a 14 quadros. Rápido só na abertura, no golpe, no susto e no clímax |
| Entre duas viagens | 1 a 1,5 s com respiração lenta, piscada a cada 2 a 5 s e a câmera andando devagar |
| Texto na tela | sem título. Além da legenda, só o que faz parte da cena (placa, tela de celular) |

**Câmera que viaja** (pedido do dono do canal em 24/12/2026, com números medidos nos cinco vídeos de referência). Vale para a câmera; os gestos continuam na trava acima.

- Cada lugar é um cenário 3D inteiro, com chão, céu e coisas até o horizonte, e a câmera anda por dentro dele.
- Todo plano começa num enquadramento e termina em outro: 1,6 vez maior ou menor, ou 40° de giro.
- Uma viagem a cada 2,5 a 5 s, de 0,5 a 1 s cada (meia-volta: 1,4 s ou mais). Arranca e freia macio, com rastro de movimento.
- O caminho passa rente a gente e objetos, por baixo de placa, por porta e por janela. No susto, a câmera recua enquanto a lente fecha, e o fundo cresce atrás do personagem.
- O boneco troca de vista (frente, 3/4, perfil e costas) conforme a câmera dá a volta nele. Multidão se mexe e vai até o horizonte.
- **Régua:** `movimento.py`, ferramenta que entra no próximo pacote do kit, mede o vídeo pronto. Metas: câmera 25, aproximação 22 e profundidade 25 ou mais (% da largura por segundo), e no máximo 8% do tempo parado.

**As cinco partes** são as das instruções do projeto. Num vídeo de 80 s:

- a ação absurda do gancho está no primeiro quadro, e a consequência fecha a frase até uns 5 s;
- perto dos 22 s, a história vira contra o protagonista;
- a explicação só entra depois de uns 55%, e o clímax vai de 58 a 70 s;
- o encerramento diz o que é fato, teoria ou lenda, dá o dado final e puxa comentário, debate ou parte 2.

**Fim seco:** corta na última palavra, com 0,15 s de respiro, sem "comenta aí". Quando couber, a última frase emenda na primeira.

## 5. Legenda

- Uma ou duas palavras por vez; três só quando são curtas. Números em algarismos.
- Libre Franklin Black branca, 76 px, contorno preto de 7 px, sem caixa, sem salto e sem palavra colorida.
- Centro em 1351 px do topo (70% da altura), sempre no mesmo lugar e nunca sobre um rosto.

## 6. Som

- Voz na frente: efeitos uns 12 dB abaixo dela e trilha uns 20 dB abaixo, os dois ainda mais baixos enquanto alguém fala. Volume final entre −14 e −15 LUFS.
- Trilha e efeitos criados em código, sem banco de sons, por causa dos direitos autorais.
- Um som por ação, no quadro em que ela acontece.

## 7. Voz

- Gerada fora do Claude, no Google AI Studio (`https://aistudio.google.com/generate-speech`), voz Puck, com esta instrução de estilo:
  `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final`
- Nunca cortada nem acelerada: a imagem segue a voz.
- **Mudou um trecho?** Regravar só ele. Entram apenas as frases novas, na pausa entre frases e com o volume das vizinhas, e cada gesto volta para a sua palavra.
- A voz-guia sintética serve só para a prévia e nunca é publicada.

## 8. Erros que não podem voltar

| O que deu errado | Regra | Conferir |
| :--- | :--- | :--- |
| A legenda apareceu antes da voz, numa pausa sem vírgula | o tempo de cada palavra é medido na gravação, nunca calculado pela frase | no vídeo pronto |
| O vídeo passou de 90 s, duas vezes | fazer a conta da seção 4 antes de mandar o roteiro; lista de ações ("respira, junta as mãos, agradece") gasta mais | no roteiro |
| A roupa rasgada voltou inteira | o que rasga, quebra ou se perde continua assim até o fim, inclusive na abertura que mostra o futuro | na prévia |
| Só um braço socava | golpes em sequência alternam os braços: enquanto um volta, o outro já vai | na prévia |
| A barba branca parecia touca | cabelo branco leva mechas e um acessório de cor forte | na folha de personagens |
| As mãos deram um pulo ao se juntar | cada gesto termina no ponto em que o próximo começa | na prévia |
| Uma pétala cobriu a tela inteira | nada solto no ar a menos de 1,5 m da câmera; gente e objeto passam rente, mas nunca na frente do rosto principal | na prévia |
| A cena de silêncio parecia travada | nenhuma imagem idêntica por mais de 0,4 s | na prévia |
| O vídeo ficou com cara de 2D, três vezes: luz de frente com cenas empilhadas, fundo desfocado e quadros de frente quase parados, trocados por corte | "Profundidade em toda cena" (seção 3) e "Câmera que viaja" (seção 4) | na prévia, com a régua e lado a lado com uma referência |
| Personagens afundaram no sofá, e o braço atravessou o despertador | "Tudo apoiado" (seção 3). Defeito achado numa cena é procurado em todas as cenas com a mesma peça | na prévia, ampliando pé, assento e mão |
| As pernas cruzadas pareciam uma almofada | "Pose do corpo de verdade" (seção 2). Toda pose usada vai grande na folha | na folha de personagens |
| O pano da família foi consertado e reprovado de novo | enfeite que a fala não pede sai na primeira reclamação | na prévia |
| O contorno do calendário piscava | objeto fino tem contorno contínuo, inclusive de longe | na prévia |
| A porta soava como pum | nada de rangido ou zumbido grave em pulsos | na prévia com som |
| Dois vídeos finais na conversa, sem saber qual postar | conferir tudo antes de mandar; havendo mais de um, o certo termina em "- definitivo" | na entrega |

## 9. Capa, post e pastas

- **Duas capas:** a principal com a ação, a alternativa com outro ângulo do tema. Número ou palavra de impacto enorme em amarelo, frase em branco e etiqueta vermelha com o nome da obra, tudo entre 250 e 1670 px (a grade do perfil corta o resto).
- **Hashtags:** 5, o limite do app do TikTok por post.
- **Rótulo de IA:** desenho e narração sintetizada comum não precisam. Esta regra e a das hashtags foram vistas em 23/12/2026.
- **Onde guardar:** o vídeo final e as duas capas (servem também para os Shorts), no OneDrive (`Animezorde`, pastas `Vídeos` e `Capas`), sem perguntar. O texto do post fica na conversa. Nada vai para o Google Drive.

## 10. Do roteiro ao "finalizar"

**Ordem:** roteiro em 7 itens → folha de personagens → narração → prévia inteira em 1080 × 1920 → vídeo final. Nenhuma etapa cara começa sem a anterior aprovada. O passo a passo está na skill `animezorde-v2-studio`, com cópia pública em `1FR1TZ/claude-ifritz-videosV2`, pasta `v2/`.

**Ao terminar um vídeo ou uma análise** (rotina pedida pelo dono do canal em 23/12/2026):

1. Cada erro do processo vira uma linha na seção 8, escrita como regra geral. Regra nova substitui a antiga.
2. O mesmo texto vai para o projeto e para o GitHub, e os dois são comparados.
3. Os outros arquivos do repositório só mudam com autorização.
