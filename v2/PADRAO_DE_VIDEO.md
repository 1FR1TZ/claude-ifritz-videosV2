# Padrão de vídeo do ANIMEZORDE V2

Todo vídeo do @animezorde sai neste padrão. O texto é o mesmo no projeto do Claude e no GitHub (`v2/PADRAO_DE_VIDEO.md`).
Última revisão: 30/12/2026, depois de "Kenpachi - Forte demais".

- **O que vale, em ordem:** a conversa com o dono do canal, as instruções do projeto (Prompt Mestre), este documento, o `SHORT_AI_BLUEPRINT.md` e a skill `animezorde-v2-studio`. Entre duas regras, vale a mais recente.
- **Modelos aprovados:** "O velho que queimou a colheita" (imagem, luz, legenda e som) e "O teste do copo" (câmera, cenário e formato "como funciona"). "Kenpachi - Forte demais", com luta de espada e monstro em 3D, é o ponto de partida do próximo.
- **Nada do modelo antigo (v1) entra.**

## 1. O que está travado

- **As travas do dono do canal** estão nas seções 2, 3 e 4. O visual aprovado só muda se ele pedir.
- **Proibido:** 3D realista ou escultórico, detalhe facial a mais (só moça tem cílio) e o que quebrar a identidade das referências.
- **A obra se reconhece por indícios:** nome na fala e na legenda, cenário do mesmo tipo com desenho nosso, objeto genérico e situação contada do nosso jeito. Personagem protegido, roupa-assinatura, símbolo, fala e cena famosa não são copiados. Pessoa real com nome nunca é desenhada.
- **Pedido de personagem "igual" ou "parecido" com o da obra:** dizer não uma vez, sem versão disfarçada (nem só pela cor da roupa ou do cabelo, nem somando os acessórios dele um a um), e mandar opções nossas numeradas. Já a imagem de um personagem original que o dono do canal manda é redesenhada de perto no nosso boneco: contorno, cabelo, roupa e cor.
- **O elenco combina com a obra:** quem representa um personagem citado é do mesmo tipo (herói de capa, vampira, ninja), sexo e papel dele, com desenho nosso, e a ligação é feita pelo nome. Roupa, cabelo e criatura têm cara de anime, e ninguém parece figurante.

## 2. O boneco

Trava: `[ANATOMY LOCK - 2.5D MODULAR]`

- **Silhueta adulta de stickman.** Altura em cabeças: adulto 3,5; forte 3,3; mulher 3,4; velho 3,2; menino 2,7; avó 2,4; criança de 4 a 5 anos, bem menor que o menino. As outras medidas estão na skill.
- **Cabeça:** branca sólida, quase redonda, com contorno grosso. Olhos ovais pretos em pé, sobrancelha em traço e boca pequena. Lágrima, suor ou marca de raiva, só quando a cena pede.
- **Corpo que gira de verdade** (padrão desde 29/12/2026): a cabeça é uma bola, o cabelo dá a volta nela, e o tronco é uma cápsula com espessura e a mesma altura em qualquer ângulo. De lado, vê-se o lado: o braço de trás passa por trás do tronco, e os pés apontam para onde o corpo olha. Nunca o desenho de frente espremido. A virada leva de 8 a 12 quadros ou acontece no corte.
- **Braços e pernas:** tubo escuro e fino, com curva macia no lugar da junta. Mãos em luva, sem dedos. Pés curtos.
- **Moça tem corpo próprio,** nunca o do homem com outro cabelo: ombro estreito, cintura marcada, braços e pernas finos, pernas juntas, dois cílios no canto do olho, sobrancelha fina e, na roupa de luta, saia rodada com calça por baixo e um laço. Cada uma tem o seu penteado (ondas, rabo alto, tranças), nunca curto e espetado.
- **Pose do corpo de verdade.** Sentado, deitado e no ar são poses próprias, nunca o boneco em pé girado. De pernas cruzadas, o joelho sai para o lado e aparece um pé de cada lado. Deitado, o cabelo se espalha no chão.
- **Corrida de ninja:** corpo inclinado, os dois braços para trás, um passo a cada 5 ou 6 quadros, e a câmera correndo junto.
- **Roupa e cabelo:** é o que diz quem é quem. Cada personagem tem uma cor forte, um acessório que se lê de longe e o mesmo cabelo do começo ao fim.
- **Peça nova** (cabelo, chapéu, roupa) dá a volta completa na folha de personagens antes de entrar em cena, e fica no banco da skill (`banco-de-pecas.md`). Cabelo de rapaz é repicado, com franja e pontas.

## 3. Luz, sombra e camadas

Travas: `[VOLUME, SOMBRA & PROFUNDIDADE]` e `[OVERLAP & LAYER LOCK - Z-ORDER]`

- **Boneco:** cel-shading em dois tons, com passagem macia, um fio de luz na borda do lado do sol e sombra puxando a cor do céu. Entre as peças, sombra do queixo, da faixa, do braço e do cabelo.
- **Chão:** a silhueta do boneco projetada para o lado oposto ao sol e uma mancha de contato sob os pés.
- **Camadas, sempre nesta ordem:** cenário 3D → sombras no chão → pernas → roupa → tronco → cabeça e rosto → braços, mãos e objetos → efeitos. Nada atravessa nem troca de lugar. De frente e sentado, as pernas passam para a frente do tronco.
- **Mundo:** 3D em cel-shading, contorno de nanquim contínuo e cores vivas. Só brilha o que emite luz. Estátua é pedra talhada em blocos, nunca o boneco pintado de cinza.
- **Profundidade em toda cena:** cenário nítido até o fundo, sem desfoque. Sol baixo, de trás e de lado: cada objeto tem uma face clara e outra escura, e a sombra comprida vem na direção da câmera. Câmera em ângulo e um pouco alta, para mostrar o chão e o assento. Nunca parede chapada com luz de frente.
- **Efeito é matéria:** energia, poeira, fumaça e explosão são formas 3D sólidas, que somem encolhendo. A energia na mão envolve a mão inteira. O brilho não lava o personagem nem o chão. Facho de luz nasce estreito na lâmpada, abre no chão e some antes de chegar perto da câmera.
- **Tudo apoiado:** o pé pisa inteiro no chão, quem senta tem perna na frente do móvel, e a mão passa inteira na frente do que segura. Sem pano solto em volta de gente nem enfeite que a fala não pede. Nada do fundo termina no ar nem deixa fresta.
- **Todo objeto tem frente:** o punho da luva vai na frente do golpe, o fio da lâmina encontra o alvo, e quem voa vai de bico para a frente.
- **Espada na mão:** o punho fecha no cabo, e a lâmina sai dele em ângulo, nunca na linha do antebraço. No golpe, ela encosta no alvo, e a ponta aparece inteira. Quem luta de espada bate sempre com ela, e quem o enfrenta também tem a sua.
- **Corte de anime:** a linha branca desce, tudo para por um instante, e as metades se separam. Por dentro, uma cor lisa só: sem sangue, sem miolo e sem semente.
- **Gente em veículo:** quadril no assento, mãos no guidão, um pé no chão ou no pedal, rosto visível de lado. Tombado, o veículo se apoia nas rodas de fora, sem entrar no chão.
- **Nada entra em nada:** cada coisa fica inteira na frente ou inteira atrás da outra, e quem está atrás de um móvel fica todo depois da borda.
  - Objeto erguido fica todo acima do cabelo, com as mãos nos cantos de baixo; abraçado, todo na frente do corpo, abaixo do queixo. O que se segura com as duas mãos fica entre elas, com as duas à vista.
  - O que vem em quantidade (carta, folha, gente) tem lugar próprio, em fileira ou camada, nunca sorteado, longe do rosto e das mãos do principal.
  - A câmera também não atravessa nada: gente, árvore, chama, moldura. E ninguém aparece do nada: quem entra vem de fora do quadro ou por uma porta já aberta.
- **Luz por atos:** dia na apresentação, fim de tarde quando dá errado, noite no clímax, luz quente na explicação.

## 4. Duração, ritmo e câmera

Trava: `[PACING LOCK]`

| Item | Regra |
| :--- | :--- |
| Duração | 70 a 90 s, contando o vídeo editado inteiro |
| Fala | alvo de **200 a 225 palavras, em até 26 frases**. A conta da voz do canal: 0,32 s por palavra mais 0,65 s de pausa por frase |
| Blocos | de 8 a 12 s, cada um com uma micro-virada |
| Passagem | no mesmo lugar, a câmera viaja. Corte limpo para mudar de lugar ou na piada. Sem fusão |
| Pose-chave | firme por 0,6 a 1,2 s, com 1 ou 2 partes em movimento por vez |
| Gesto | entrada e saída longas, de 10 a 14 quadros. Rápido só na abertura, no golpe, no susto e no clímax |
| Texto na tela | sem título. Além da legenda, só o que faz parte da cena (placa, tela de celular) |

**Câmera que viaja** (números medidos nos vídeos de referência):

- Cada lugar é um cenário 3D inteiro, com chão, céu e coisas até o horizonte, e a câmera anda por dentro dele. De 10 a 12 lugares por vídeo, ou um lugar grande com três ou quatro saídas dele.
- Todo plano começa num enquadramento e termina em outro: 1,6 vez maior ou menor, ou 40° de giro.
- Uma viagem a cada 1,5 a 5 s, de 0,5 a 1 s cada (meia-volta: 1,4 s ou mais). Arranca e freia macio, com rastro de movimento.
- O caminho passa rente a gente e objetos, por baixo de placa, por porta e por janela. No susto, a câmera recua enquanto a lente fecha, e o fundo cresce atrás do personagem.
- O boneco troca de vista (frente, 3/4, perfil e costas) conforme a câmera dá a volta nele. Multidão se mexe.
- Entre duas viagens, a câmera continua andando devagar. Pausa da voz com mais de 0,7 s pede recuo ou passo de lado.
- **Régua:** `tools/movimento.py`, do kit, mede uma versão pequena do vídeo inteiro antes da versão cheia, e depois o vídeo pronto. Metas: câmera 25, aproximação 22 e profundidade 25 ou mais (% da largura por segundo), e até 8% do tempo parado.

**As cinco partes** são as das instruções do projeto. Num vídeo de 80 s:

- a ação absurda está no primeiro quadro, com o corpo todo em movimento e todo mundo inteiro no quadro (quem ataca, o golpe e o resultado se entendem sem som), a voz entra junto com ele (0,2 s), e o gancho fecha até uns 5 s;
- se a abertura é uma sequência (vários fazendo a mesma coisa), cada um aparece inteiro, completa a ação e fica uns 10 quadros parado antes do próximo. A piada vem no último;
- perto dos 22 s, a história vira contra o protagonista;
- a explicação só entra depois de uns 55%, e o clímax vai de 58 a 70 s;
- o encerramento diz o que é fato, teoria ou lenda, dá o dado final e faz a pergunta.

**Gancho e passagens** (regras fixas do dono do canal, para ideias, ganchos e roteiros):

- **A primeira frase se entende sem conhecer o anime.** Sem nome de personagem, de golpe ou de obra, na fala e na placa, a não ser que o nome seja a própria surpresa. Teste: se alguém que não vê anime perguntar "quem é esse?", refazer.
- **Ela traz uma coisa concreta e um absurdo:** objeto do dia a dia, número, perigo ou contradição ("Esse copo explodiu, e ninguém encostou nele."). Ou levanta uma dúvida que todo mundo já teve ("Você já se perguntou por que o vilão de anime sempre espera a transformação acabar?"). Entre dois fatos verdadeiros, abre o de maior consequência.
- **O gancho é uma frase só, e para aí.** O motivo fica para depois do nome do anime, e a imagem também não o entrega: "Esse homem explodiu uma montanha inteira tentando ajudar."
- **A segunda frase apresenta a história e o anime,** até uns 15 s: "Essa é a história de origem de um dos maiores golpes dos animes: o Kamehameha, de Dragon Ball."
- **Um fio só.** A curiosidade do gancho segue até o fim, e cada parágrafo começa pela última ideia do anterior. O que não é a surpresa cabe em uma frase.
- **Cada público ganha o seu:** quem não conhece entende a situação, e o fã recebe um detalhe ou uma correção perto do fim.
- **O final volta para quem assiste,** com uma pergunta viva, em tom de conversa, que qualquer um responde: "E aí, já soltou um quando ninguém tava olhando? Fala a verdade!"

**Fim seco:** corta na última palavra, com 0,15 s de respiro. Depois da pergunta cabe só um "Comenta aí!". Quando couber, a última frase ou o último quadro emenda no primeiro.

## 5. Legenda

- Uma ou duas palavras por vez; três só quando são curtas. Números em algarismos. Nome de obra não se divide.
- Libre Franklin Black branca, 76 px, contorno preto de 7 px, sem caixa, sem salto e sem palavra colorida. Exceção aprovada em 25/12/2026: num vídeo que compara personagens, o nome de cada um sai na cor do seu grupo.
- Centro em 1351 px do topo (70% da altura), sempre no mesmo lugar e nunca sobre o rosto de um personagem principal.

## 6. Som

- Voz na frente: efeitos uns 12 dB abaixo dela e trilha uns 20 dB abaixo, os dois ainda mais baixos enquanto alguém fala. Volume final entre −14 e −15 LUFS.
- Trilha e efeitos criados em código, sem banco de sons, por causa dos direitos autorais.
- Um som por ação, no quadro em que ela acontece. A pancada forte cai no fim da palavra, nunca em cima dela.

## 7. Voz

- Gerada fora do Claude, no Google AI Studio (`https://aistudio.google.com/generate-speech`), voz Puck, com esta instrução de estilo:
  `Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final`
- Nunca cortada nem acelerada: a imagem segue a voz. Para dar tempo a uma ação, pode abrir uma pausa entre duas frases: os efeitos sobem uns 6 dB nela, e a voz volta no quadro em que a piada chega.
- **Mudou um trecho?** Regravar só ele. Entram apenas as frases novas, na pausa entre frases e com o volume das vizinhas, e cada gesto volta para a sua palavra.
- A voz-guia sintética serve só para a prévia e nunca é publicada.

## 8. Erros que não podem voltar

| O que deu errado | Regra | Conferir |
| :--- | :--- | :--- |
| Legenda antes da voz e frase marcada no lugar errado | medir cada palavra na gravação, uma frase por vez, e conferir no desenho do som antes de animar | ao receber a voz |
| O gancho entregava o motivo, e a fala seguinte não puxava a história | "Gancho e passagens" (seção 4) | no roteiro, lendo em voz alta a emenda de cada parágrafo, e na amostra de 10 s |
| O vídeo passou de 90 s, duas vezes | fazer a conta da seção 4; lista de ações gasta mais | no roteiro |
| A roupa rasgada voltou inteira | o que rasga, quebra ou se perde continua assim até o fim, inclusive na abertura que mostra o futuro | na prévia |
| A abertura passou rápido demais para entender cada derrapada, e a voz demorou a entrar | "As cinco partes" (seção 4) e a pausa entre frases (seção 7) | na amostra da abertura, vendo uma vez só, sem pausar |
| Cinco veículos saíam um de dentro do outro; sinos, sofá, pão e lanterna encostavam em gente | cada coisa tem lugar próprio, com espaço entre uma e outra, inclusive fora do quadro; a checagem é escrita junto com as cenas | `tools/cruza.mjs` e os quadros ampliados, antes da prévia inteira |
| A abertura mostrava só a barriga do monstro, e a luta não se entendia | causa e efeito inteiros no quadro: ele vem, leva o golpe e cai | na amostra da abertura, sem som |
| Só um braço socava, as duas mãos ficaram do mesmo lado da bola de energia, e o soco acertou a luz, não a heroína | golpes seguidos alternam os braços, a energia fica entre as mãos, o golpe encosta no corpo, e quem cai fica no chão até a piada ser lida | na folha e na amostra, no quadro do contato |
| Barba parecia touca, topete parecia boina, menina tinha corpo de homem, e isso só foi visto na prévia inteira | o elenco inteiro, com cabelo, roupa, arma na mão, pose e criatura nova, vai grande na folha antes das cenas, para o dono do canal ver; cabelo branco leva mechas e um acessório de cor forte | na folha de personagens |
| Vídeo com cara de 2D, três vezes; depois, personagem chapado de lado e anatomia quebrada no chão | profundidade (seção 3), câmera que viaja (seção 4), corpo que gira e pose de verdade (seção 2) | na prévia, com a régua; a volta completa e cada pose na folha; `tools/estalos.mjs`, do kit |
| Braços compridos demais para alcançar o copo | quem chega perto é o personagem, e o móvel encolhe se precisar; o braço não cresce | na prévia |
| Facho de luz virou véu, gota e caco cobriram olho | nada transparente nem solto a menos de 1,5 m da câmera ou na frente do rosto | `tools/rosto_livre.mjs`, do kit, e a prévia |
| Quem corria parecia andar de ré, em dois vídeos | quem se move olha para onde vai; a câmera acompanha de lado ou fica para trás, nunca gira na frente dele | `tools/sentido.mjs`, do kit, antes de toda prévia |
| A luva batia com o lado do pulso, e a espada foi segurada ou usada ao contrário, em dois vídeos | "Todo objeto tem frente" e "Espada na mão" (seção 3) | cada objeto ampliado, no quadro do contato |
| Vistos de cima, os personagens viraram tiras finas | câmera com gente em quadro desce no máximo uns 55° | na prévia |
| Placa cortada no fim do plano ou embaixo da legenda, e letra encostada na moldura | texto de cenário inteiro, com folga, e fora da faixa da legenda | primeiro e último quadro da parada, em tamanho cheio e com a legenda |
| Gente afundada no sofá, carta dentro da cabeça, câmera atravessando árvore, folha atravessando o rabo de cavalo novo | "Tudo apoiado" e "Nada entra em nada" (seção 3); mudou cabelo ou roupa, conferir de novo o que passa perto | `tools/cruza.mjs`, com as peças deste vídeo, `tools/pisca.py` e a prévia ampliada em pé, assento, mão e cabeça |
| O céu do fundo terminava num corte reto, visto só com o vídeo pronto | pintura que dá a volta no cenário continua do outro lado, sem emenda; o fundo também se confere | antes de mandar o final, o vídeo inteiro em folhas, um quadro a cada 8 (`tools/revisao.py`, do kit) |
| A cena de silêncio parecia travada, e o calendário piscava | nenhuma imagem idêntica por mais de 0,4 s; objeto fino com contorno contínuo | na prévia |
| A porta soava como pum, e os passos, como tiro | nada de rangido grave em pulsos nem de estalo seco | na prévia com som |
| A checagem dizia "tudo certo" sem ter medido ninguém, ou medindo as peças do vídeo anterior | a ferramenta diz quantas coisas mediu, e zero é erro; teste novo só vale se acusar a versão reprovada | em cada checagem |

## 9. Capa, post e pastas

- **Duas capas:** a principal com a ação, a alternativa com outro ângulo do tema. Número ou palavra de impacto enorme em amarelo, frase em branco e etiqueta vermelha com o nome da obra, tudo entre 250 e 1670 px (a grade do perfil corta o resto).
- **Hashtags:** 5, o limite do app do TikTok por post.
- **Rótulo de IA:** desenho e narração sintetizada não pedem, mas o selo de origem do arquivo (Content Credentials) pode fazer o TikTok pôr o rótulo sozinho. Visto em 24/12/2026.
- **Onde guardar:** o vídeo final e as duas capas (servem também para os Shorts), no OneDrive (`Animezorde`, pastas `Vídeos` e `Capas`), sem perguntar. Havendo mais de um vídeo final, o certo termina em "- definitivo". O texto do post fica na conversa. Nada vai para o Google Drive.

## 10. Do roteiro ao "finalizar"

**Ordem:** roteiro em 7 itens → folha com o elenco inteiro → amostra dos 10 primeiros segundos com voz-guia, onde o gancho se acerta → narração → prévia inteira (720 × 1280 basta) → um quadro de cada lugar em tamanho cheio → vídeo final em 1080 × 1920, idêntico à prévia aprovada. Nenhuma etapa cara começa sem a anterior aprovada. O passo a passo está na skill `animezorde-v2-studio`, com cópia pública em `1FR1TZ/claude-ifritz-videosV2`, pasta `v2/`.

**Ao terminar um vídeo ou uma análise** (rotina pedida pelo dono do canal em 23/12/2026):

1. Cada erro do processo vira uma linha na seção 8, escrita como regra geral. Regra nova substitui a antiga, e o texto fica perto de 16 mil caracteres.
2. Os dois textos, do projeto e do GitHub, são gravados juntos e comparados.
3. Os outros arquivos do repositório só mudam com autorização.
