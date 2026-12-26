# Padrão de vídeo do ANIMEZORDE V2

Todo vídeo do @animezorde sai neste padrão. O texto é o mesmo no projeto do Claude e no GitHub (`v2/PADRAO_DE_VIDEO.md`).
Última revisão: 26/12/2026, depois de "O jogo que ia sumir em dois capítulos".

- **O que vale, em ordem:** a conversa com o dono do canal, as instruções do projeto (Prompt Mestre), este documento, o `SHORT_AI_BLUEPRINT.md` e a skill `animezorde-v2-studio`. Entre duas regras, vale a mais recente.
- **Modelos aprovados:** "O velho que queimou a colheita" (imagem, luz, legenda e som) e "O teste do copo" (câmera, cenário e formato "como funciona"). "O jogo que ia sumir em dois capítulos" é o ponto de partida do próximo.
- **Nada do modelo antigo (v1) entra**, nem o repositório `claude-ifritz-videos`.

## 1. O que está travado

- **As travas do dono do canal** estão nas seções 2, 3 e 4. O visual aprovado só muda se ele pedir.
- **Proibido:** 3D realista ou escultórico, detalhe facial a mais e o que quebrar a identidade das referências.
- **A obra se reconhece por indícios:** nome na fala e na legenda, cenário do mesmo tipo com desenho nosso, objeto genérico e situação contada do nosso jeito. Personagem protegido, roupa-assinatura, símbolo, fala e cena famosa não são copiados. Pessoa real com nome nunca é desenhada.
- **Pedido de personagem "igual" ou "parecido" com o da obra:** dizer não uma vez, sem versão disfarçada (nem só pelas cores da roupa), e mandar opções nossas numeradas. Quem representa um tipo ou personagem citado tem o mesmo sexo e papel dele; a ligação é feita pelo nome. Se o dono do canal manda a imagem de um personagem original, ele é redesenhado no nosso boneco, seguindo a imagem de perto desde a primeira versão: contorno, cabelo, roupa e cor.
- **O elenco combina com a obra:** o papel de cada personagem (general, lutador, mestre) é o mesmo da história contada, e a criatura que inventamos é do mesmo gênero dela (dragão e mago num jogo de cartas de fantasia, não um cacto).

## 2. O boneco

Trava: `[ANATOMY LOCK - 2.5D MODULAR]`

- **Silhueta adulta de stickman.** Altura em cabeças: adulto 3,5; forte 3,3; mulher 3,4; velho 3,2; menino 2,7; avó 2,4. As outras medidas estão na skill.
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
- **Camadas, sempre nesta ordem:** cenário 3D → sombras no chão → pernas → roupa → tronco → cabeça e rosto → braços, mãos e objetos → efeitos. Nada atravessa nem troca de lugar. Exceção: de frente e sentado, as pernas passam para a frente do tronco.
- **Mundo:** 3D em cel-shading, contorno de nanquim contínuo e cores vivas. Só brilha o que emite luz.
- **Estátua é objeto do cenário:** pedra talhada em blocos 3D, com quina, rachadura, musgo e pedestal. Nunca o boneco pintado de cinza.
- **Profundidade em toda cena:** cenário nítido até o fundo, sem desfoque. Sol baixo, de trás e de lado: cada objeto tem uma face clara e outra escura, e a sombra comprida vem na direção da câmera. Câmera em ângulo e um pouco alta, para mostrar o chão e o assento. Nunca parede chapada com luz de frente.
- **Efeito é matéria:** energia, poeira, fumaça e explosão são formas 3D sólidas, que somem encolhendo. O brilho não lava o personagem nem o chão. Facho de luz nasce estreito na lâmpada, abre no chão e some antes de chegar perto da câmera.
- **Tudo apoiado:** o pé pisa inteiro no chão, quem senta tem perna na frente do móvel, e a mão passa inteira na frente do que segura. Sem pano solto em cima ou em volta de gente. Nada do fundo termina no ar nem deixa fresta. A altura do móvel é medida no modelo, não no olho.
- **Nada entra em nada** (pedido do dono do canal em 26/12/2026): cada coisa fica inteira na frente ou inteira atrás da outra, e quem está atrás de um móvel fica todo depois da borda.
  - Objeto erguido fica todo acima do cabelo, com as mãos nos cantos de baixo. Objeto abraçado fica todo na frente do corpo, abaixo do queixo. Ninguém do fundo aparece cortado por ele.
  - O que vem em quantidade (carta, envelope, folha) tem lugar próprio, em fileira, faixa ou camada, nunca posição sorteada.
  - `tools/cruza.mjs`, do kit, mede todos os quadros. A meta é zero.
- **Luz por atos:** dia na apresentação, fim de tarde quando dá errado, noite no clímax, luz quente na explicação.

## 4. Duração, ritmo e câmera

Trava: `[PACING LOCK]`

| Item | Regra |
| :--- | :--- |
| Duração | 70 a 90 s, contando o vídeo editado inteiro |
| Fala | alvo de **200 a 225 palavras, em até 26 frases**. A conta da voz do canal: 0,32 s por palavra mais 0,65 s de pausa por frase |
| Blocos | de 8 a 12 s, cada um com uma micro-virada |
| Passagem | no mesmo lugar, a câmera viaja. Corte limpo para mudar de lugar ou na piada. Sem fusão (vale também onde o dossiê fala em fusão) |
| Pose-chave | firme por 0,6 a 1,2 s, com 1 ou 2 partes em movimento por vez |
| Gesto | entrada e saída longas, de 10 a 14 quadros. Rápido só na abertura, no golpe, no susto e no clímax |
| Texto na tela | sem título. Além da legenda, só o que faz parte da cena (placa, tela de celular) |

**Câmera que viaja** (pedido do dono do canal em 24/12/2026, com números medidos nos vídeos de referência):

- Cada lugar é um cenário 3D inteiro, com chão, céu e coisas até o horizonte, e a câmera anda por dentro dele. De 10 a 12 lugares por vídeo, ou um lugar grande que a câmera atravessa, com três ou quatro saídas dele.
- Todo plano começa num enquadramento e termina em outro: 1,6 vez maior ou menor, ou 40° de giro.
- Uma viagem a cada 1,5 a 5 s, de 0,5 a 1 s cada (meia-volta: 1,4 s ou mais). Arranca e freia macio, com rastro de movimento.
- O caminho passa rente a gente e objetos, por baixo de placa, por porta e por janela. No susto, a câmera recua enquanto a lente fecha, e o fundo cresce atrás do personagem.
- O boneco troca de vista (frente, 3/4, perfil e costas) conforme a câmera dá a volta nele. Multidão se mexe e vai até o horizonte.
- Entre duas viagens, a câmera continua andando devagar. Pausa da voz com mais de 0,7 s pede recuo ou passo de lado.
- **Régua:** `tools/movimento.py`, do kit, mede a prévia e o vídeo pronto. Metas: câmera 25, aproximação 22 e profundidade 25 ou mais (% da largura por segundo), e até 8% do tempo parado.

**As cinco partes** são as das instruções do projeto. Num vídeo de 80 s:

- a ação absurda do gancho está no primeiro quadro, e a consequência fecha a frase até uns 5 s;
- perto dos 22 s, a história vira contra o protagonista;
- a explicação só entra depois de uns 55%, e o clímax vai de 58 a 70 s;
- o encerramento diz o que é fato, teoria ou lenda, dá o dado final e puxa comentário, debate ou parte 2.

**Gancho para públicos diferentes** (regra fixa pedida pelo dono do canal em 25/12/2026; vale para ideias, ganchos e roteiros):

- **A frase de abertura se entende sem conhecer o anime.** Sem nome de personagem, de golpe ou de obra, a não ser que o nome seja a própria surpresa.
- **Ela traz uma coisa concreta e um absurdo:** objeto do dia a dia, número, perigo ou contradição. Quando couber, fala com "você". Exemplo: "Esse copo explodiu, e ninguém encostou nele." Entre dois fatos verdadeiros, abre o de maior consequência: "Esse pedaço de papel botou a polícia de choque na rua e duas pessoas no hospital."
- **O nome da obra só entra depois** que a situação já prendeu, até uns 15 s.
- **Cada público ganha o seu:** quem não conhece entende a situação, quem conhece por alto reconhece a obra, e o fã recebe um detalhe ou uma correção perto do fim.
- **O final volta para quem assiste,** com uma pergunta que qualquer um responde ("já sabe qual é o seu?").
- **Teste:** ler só a primeira frase para alguém que não vê anime. Se a pessoa perguntar "quem é esse?", refazer.

**Fim seco:** corta na última palavra, com 0,15 s de respiro, sem "comenta aí". Quando couber, a última frase emenda na primeira.

## 5. Legenda

- Uma ou duas palavras por vez; três só quando são curtas. Números em algarismos.
- Libre Franklin Black branca, 76 px, contorno preto de 7 px, sem caixa, sem salto e sem palavra colorida. Exceção aprovada em 25/12/2026: num vídeo que compara personagens, o nome de cada um sai na cor do seu grupo.
- Centro em 1351 px do topo (70% da altura), sempre no mesmo lugar e nunca sobre o rosto de um personagem principal.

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
| Legenda antes da voz e frase marcada no lugar errado | medir cada palavra na gravação, uma frase por vez, e conferir no desenho do som antes de animar | ao receber a voz |
| O vídeo passou de 90 s, duas vezes | fazer a conta da seção 4; lista de ações ("respira, junta as mãos, agradece") gasta mais | no roteiro |
| A roupa rasgada voltou inteira | o que rasga, quebra ou se perde continua assim até o fim, inclusive na abertura que mostra o futuro | na prévia |
| Só um braço socava, e as mãos pularam ao se juntar | golpes seguidos alternam os braços, e cada gesto termina onde o próximo começa | na prévia |
| Barba branca parecia touca, pernas cruzadas pareciam almofada e o cabelo novo saiu grande | todo cabelo, roupa, pose e criatura nova vai grande na folha, com tamanho e cor, antes de entrar nas cenas; cabelo branco leva mechas e um acessório de cor forte | na folha de personagens |
| Vídeo com cara de 2D, três vezes | profundidade (seção 3) e câmera que viaja (seção 4) | na prévia, com a régua e ao lado de uma referência |
| Braços compridos demais para alcançar o copo | braço em 3D tem o tamanho do braço do desenho; quem chega perto é o personagem, e o móvel encolhe se precisar | na prévia |
| Facho de luz virou véu na frente da cantora, e gota cobriu olho | nada transparente nem solto a menos de 1,5 m da câmera ou na frente do rosto | na prévia |
| Um piscar caiu bem no susto | sem piscada em susto, grito e raiva | na prévia |
| Olhos dobrados em quem corria, e contorno do fundo por cima de balão e poeira | o rastro da câmera é só do cenário, e o que está na frente tapa também o contorno de trás | na prévia, ampliando |
| Quem corria parecia andar de ré, e outro deslizava de costas | quem se move olha para onde vai; a câmera acompanha de lado ou fica para trás, nunca gira na frente de quem corre | `tools/sentido.mjs`, do kit |
| Vistos de cima, os personagens viraram tiras finas | câmera com gente em quadro desce no máximo uns 55° | na prévia |
| Placa cortada no fim do plano, e nome da carta embaixo da legenda | texto de cenário inteiro, com folga, porque a câmera continua andando, e fora da faixa da legenda | primeiro e último quadro da parada, com a legenda |
| Personagens afundaram no sofá, o tampo da mesa cortou um corpo, e cartas entraram na cabeça das pessoas, na gaveta e umas nas outras | "Tudo apoiado" e "Nada entra em nada" (seção 3) | `tools/cruza.mjs` antes de mandar a prévia, e ela ampliada em pé, assento, mão e cabeça |
| A cena de silêncio parecia travada, e o calendário piscava | nenhuma imagem idêntica por mais de 0,4 s; objeto fino com contorno contínuo | na prévia |
| O pano da família foi consertado e reprovado de novo | enfeite que a fala não pede sai na primeira reclamação, e o defeito é procurado em todas as cenas com a mesma peça | na prévia |
| A porta soava como pum, e os passos, como tiro | nada de rangido grave em pulsos nem de estalo seco | na prévia com som |
| A checagem dizia "tudo certo" sem ter medido ninguém, ou medindo só o centro do rosto | toda ferramenta mede o contorno inteiro e diz quantas coisas mediu; zero medido é erro, e teste novo só vale se acusar a versão reprovada | em cada checagem |
| Dois vídeos finais, sem saber qual postar | havendo mais de um, o certo termina em "- definitivo" | na entrega |

## 9. Capa, post e pastas

- **Duas capas:** a principal com a ação, a alternativa com outro ângulo do tema. Número ou palavra de impacto enorme em amarelo, frase em branco e etiqueta vermelha com o nome da obra, tudo entre 250 e 1670 px (a grade do perfil corta o resto).
- **Hashtags:** 5, o limite do app do TikTok por post.
- **Rótulo de IA:** desenho e narração sintetizada comum não precisam. O arquivo entregue leva um selo de origem (Content Credentials), que o TikTok pode ler e usar para pôr o rótulo sozinho. Visto em 24/12/2026.
- **Onde guardar:** o vídeo final e as duas capas (servem também para os Shorts), no OneDrive (`Animezorde`, pastas `Vídeos` e `Capas`), sem perguntar. O texto do post fica na conversa. Nada vai para o Google Drive.

## 10. Do roteiro ao "finalizar"

**Ordem:** roteiro em 7 itens → folha de personagens → narração → prévia inteira (720 × 1280 basta) → vídeo final em 1080 × 1920, idêntico à prévia aprovada. Nenhuma etapa cara começa sem a anterior aprovada. O passo a passo está na skill `animezorde-v2-studio`, com cópia pública em `1FR1TZ/claude-ifritz-videosV2`, pasta `v2/`.

**Ao terminar um vídeo ou uma análise** (rotina pedida pelo dono do canal em 23/12/2026):

1. Cada erro do processo vira uma linha na seção 8, escrita como regra geral. Regra nova substitui a antiga.
2. Os dois textos, do projeto e do GitHub, são gravados juntos e comparados.
3. Os outros arquivos do repositório só mudam com autorização.
