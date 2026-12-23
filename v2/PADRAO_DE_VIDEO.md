# Padrão de vídeo do ANIMEZORDE V2

Todo vídeo do @animezorde sai neste padrão. O texto é o mesmo no projeto do Claude e no GitHub (`v2/PADRAO_DE_VIDEO.md`).
Última revisão: 23/12/2026, depois de "Dez mil socos por dia".

- **O que vale, em ordem:** a conversa com o dono do canal, as instruções do projeto (Prompt Mestre), este documento, o `SHORT_AI_BLUEPRINT.md` e a skill `animezorde-v2-studio`. Entre duas regras, vale a mais recente.
- **Modelo de imagem, luz, legenda, som e ritmo:** "O velho que queimou a colheita", aprovado em 22/12/2026.
- **Exemplo de tema de anime e ponto de partida do próximo:** "Dez mil socos por dia", finalizado em 23/12/2026.
- **Nada do modelo antigo entra:** nem as skills `animated-short-studio` e `cartoon-audio-short`, nem o repositório `claude-ifritz-videos`.

## 1. O que está travado

- **As travas do dono do canal** estão nas seções 2 (anatomia), 3 (volume, sombra e camadas) e 4 (ritmo). O visual aprovado só muda se ele pedir.
- **Proibido:** 3D realista ou escultórico, detalhe facial a mais e o que quebrar a identidade visual das referências.
- **A obra se reconhece por indícios:** nome na fala e na legenda, cenário do mesmo tipo com desenho nosso, objeto genérico, cor parecida e situação contada do nosso jeito. Personagem protegido, roupa-assinatura, símbolo, fala e cena famosa não são copiados. Pessoa real com nome nunca é desenhada.
- **Pedido de roupa "mais parecida com a do personagem":** mandar 3 ou 4 opções nossas do mesmo tema, para ele escolher.

## 2. O boneco

Trava: `[ANATOMY LOCK - 2.5D MODULAR]`

- **Silhueta adulta de stickman.** Altura em cabeças: adulto 3,5; forte 3,3; mulher 3,4; velho 3,2; menino 2,7; avó 2,4. As outras medidas estão na skill (`padrao-de-qualidade.md`, 1.5).
- **Cabeça:** branca sólida, quase redonda, com contorno grosso.
- **Rosto:** olhos ovais pretos em pé, sobrancelha em traço e boca pequena. Lágrima, gota de suor ou marca de raiva, só quando a cena pede.
- **Tronco:** cápsula, com a mesma altura de frente, em 3/4 e de perfil.
- **Braços e pernas:** tubo escuro e fino, com curva macia no lugar da junta. Mãos em luva, sem dedos. Pés curtos, sem sapato.
- **Roupa:** é o que diz quem é quem. Cada personagem tem uma cor forte e um acessório que se lê de longe.
- **Ainda não existem:** uniforme escolar, roupa ninja, jaleco, terno, armadura, chute e defesa. Peça nova segue a mesma construção, é aprovada na folha de personagens e fica no banco. O que já existe está na skill (`banco-de-pecas.md`).

## 3. Luz, sombra e camadas

Travas: `[VOLUME, SOMBRA & PROFUNDIDADE]` e `[OVERLAP & LAYER LOCK - Z-ORDER]`

- **Boneco:** cel-shading em dois tons, com passagem macia. A luz vem do lado do sol da cena, com um fio fino na borda desse lado, e a sombra puxa a cor do céu. Perto do fogo, um clarão laranja do lado dele.
- **Chão:** a silhueta do boneco projetada para o lado oposto ao sol e uma mancha de contato sob os pés.
- **Entre peças:** sombra do queixo no tronco, da faixa na roupa, do braço no corpo e do cabelo na testa.
- **Camadas, sempre nesta ordem:** cenário 3D → sombras no chão → pernas → roupa → tronco → cabeça e rosto → braços, mãos e objetos → efeitos. De perfil, o braço de trás fica atrás do tronco. Nada atravessa nem troca de lugar.
- **Mundo:** 3D em cel-shading, contorno de nanquim e cores vivas, sempre com céu ou parede no fundo. Só brilha o que emite luz.
- **Luz por atos:** dia na apresentação, fim de tarde quando dá errado, noite no clímax, luz quente na explicação.

## 4. Duração, ritmo e câmera

Trava: `[PACING LOCK]`

| Item | Regra |
| :--- | :--- |
| Duração | 70 a 90 s, contando o vídeo editado inteiro |
| Fala | alvo de **200 a 225 palavras**. As instruções aceitam de 170 a 240, mas a voz do canal fala de 154 a 160 por minuto |
| Blocos | de 8 a 12 s, cada um com uma micro-virada |
| Planos | um a cada 1,5 a 2 s, em média |
| Passagem | fusão de 8 quadros (0,27 s). Corte seco só na abertura (0 a 3 s) e no clímax |
| Pose-chave | firme por 0,6 a 1,2 s, com 1 ou 2 partes em movimento por vez |
| Movimento | entrada e saída longas: gesto de 10 a 14 quadros, deslize de câmera de 20 a 60. Rápido só na abertura, no golpe, no susto e no clímax |
| Vida parada | respiração lenta e piscada a cada 2 a 5 s |
| Câmera | nunca para: no plano parado, empurra devagar |
| Texto na tela | sem título. Além da legenda, só o que faz parte da cena (placa, tela de celular) |

**As cinco partes, num vídeo de 80 s:**

| Parte | Tempo | O que acontece |
| :--- | :--- | :--- |
| 1. Abertura | 0 a 3 s | a ação absurda do gancho já no primeiro quadro; a consequência fecha a frase até uns 5 s |
| 2. Contexto mínimo | até 15 s | só o que falta para quem não lembra do arco |
| 3. Desenvolvimento | 15 a 58 s | perto dos 22 s, a história vira contra o protagonista; a explicação só entra depois de uns 55% |
| 4. Clímax | 58 a 70 s | o ponto que justifica assistir até o fim |
| 5. Encerramento | até o fim | o que é fato, teoria ou lenda, o dado final e o gancho para comentário, debate ou parte 2 |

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

Cada linha saiu de um vídeo feito neste padrão, e a regra vale para todos os próximos.

| O que deu errado | Regra | Conferir |
| :--- | :--- | :--- |
| A legenda apareceu antes da voz, numa pausa sem vírgula | o tempo de cada palavra é medido na gravação, nunca calculado pela frase | no vídeo pronto |
| O vídeo passou de 90 s, com 234 palavras | respeitar o alvo da seção 4; uma lista de ações ("respira, junta as mãos, agradece e soca") conta uns 6 s | no roteiro |
| A roupa rasgada voltou inteira | o que rasga, quebra ou se perde continua assim até o fim, inclusive na abertura que mostra o futuro | na prévia |
| Só um braço socava | golpes em sequência alternam os braços: enquanto um volta, o outro já vai | na prévia |
| A barba branca parecia touca | cabelo branco leva mechas e um acessório de cor forte | na folha de personagens |
| As mãos deram um pulo ao se juntar | cada gesto termina no ponto em que o próximo começa | na prévia |
| A sombra de braços repetidos manchou o peito | braço repetido (leque de golpes) não faz sombra | na prévia |
| Uma pétala cobriu a tela inteira | nada solto a menos de 1,5 m da câmera | na prévia |
| A cena de silêncio parecia travada | nenhuma imagem idêntica por mais de 0,4 s | na prévia |
| A porta soava como pum | nada de rangido ou zumbido grave em pulsos | na prévia com som |
| Dois vídeos finais na conversa, sem saber qual postar | conferir tudo antes de mandar; havendo mais de um, o certo termina em "- definitivo" | na entrega |

## 9. Capa, post e pastas

- **Duas capas:** a principal com a ação, a alternativa com outro ângulo do tema. Número ou palavra de impacto enorme em amarelo, frase em branco e etiqueta vermelha com o nome da obra. Tudo entre 250 e 1670 px, porque a grade do perfil corta em cima e embaixo.
- **Hashtags:** 5, o limite do app do TikTok por post.
- **Rótulo de IA:** desenho e narração sintetizada comum não precisam. Esta regra e a das hashtags foram vistas em 23/12/2026: conferir de novo se o estilo ou a voz mudar.
- **Onde guardar:** nas pastas que o canal já usa, sem perguntar de novo. Capas, narração e texto do post vão para o Google Drive e o OneDrive; o vídeo, só para o OneDrive.

## 10. Do roteiro ao "finalizar"

**Ordem:** roteiro em 7 itens → folha de personagens → narração → prévia em quadros → render completo. Nenhuma etapa cara começa sem a anterior aprovada. O passo a passo e as ferramentas estão na skill `animezorde-v2-studio`, com cópia pública em `1FR1TZ/claude-ifritz-videosV2`, pasta `v2/`.

**Ao terminar um vídeo ou uma análise** (rotina pedida pelo dono do canal em 23/12/2026):

1. Cada erro do processo vira uma linha na seção 8, escrita como regra geral.
2. Sai o que ficou repetido ou velho. Regra nova substitui a antiga.
3. O mesmo texto vai para o projeto e para o GitHub, e os dois são comparados.
4. Os outros arquivos do repositório só mudam com autorização.
