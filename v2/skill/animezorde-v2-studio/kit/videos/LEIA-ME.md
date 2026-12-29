# Vídeos finalizados do v2

Cada vídeo é uma pasta com três arquivos: `projeto.json.xz` (tudo o que é dele: cenas, cenários, voz, trilha e tempos), `elenco.jpg` e `cenarios.jpg`. Reabrir um deles inteiro:
`bash kit/abre_video.sh <pasta> ~/shorts-v2/<projeto_novo>`. Ler um arquivo sem abrir: `python3 kit/video.py le <pasta> web/story.js`.
Os mais novos estão no fim. O último é o ponto de partida do próximo.

Os oito primeiros (até `chidori`) foram feitos com o boneco de antes do corpo que gira (29/12/2026) e reabrem com o motor deles (`motor-ate-28-12.json.xz`), iguais ao que foi publicado. Para começar um vídeo novo a partir de um deles, `bash kit/update_tools.sh <pasta>` traz
o boneco de hoje; aí confira o elenco na folha, porque alguns penteados daqueles vídeos ainda não dão a volta (lista no `motor.md`).

## `dez-mil-socos`: "Dez mil socos por dia, por gratidão" (Hunter x Hunter, fato da obra)

Primeiro vídeo de anime do v2, finalizado em 23/12/2026: 1080×1920, 91,5 s, 62 planos. O personagem, a roupa e as cenas são desenho nosso; nada da obra é copiado.

Reabrir: `bash kit/abre_video.sh dez-mil-socos ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo`, `python3 tools/dissolve.py`, `bash finish.sh "<Título>" "<Título>"`.

As imagens e a narração ficam soltas aqui; os outros arquivos da tabela estão dentro do `projeto.json.xz`. Ler um: `python3 kit/video.py le dez-mil-socos web/story.js`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | o elenco e os 16 cenários (nome, luz e quadro de cada um), para escolher o que reaproveitar |
| `web/story.js` | os 62 planos. `SHOTS` traz `d` (cena deslocada) e `T` (quadro de cada palavra das cenas novas) |
| `web/world.js` | montanha em quatro estações, subida na neve, parede de riscos, laje de meditação; chama `dojo.js` e `hoje.js` |
| `web/imagens/banquete.jpg` | último quadro da cena `comer`, que aparece no celular; refazer com `bash tools/banquete.sh` se a cena mudar |
| `audio.py` | trilha e efeitos, cada um no quadro da ação |
| `narracao.ogg` | a voz do canal (Puck, Google AI Studio), já com as duas gravações juntas |
| `work/voz.json` | tempo de cada palavra |
| `work/PLAN.md`, `work/FRASES.md` | plano de cenas e cada mudança pedida, com data. Os caminhos `/home/claude/trab/…` citados lá eram da montagem e não existem mais |

A pose de pernas cruzadas do kit foi refeita em 24/12/2026: ao reabrir, a meditação sai com a pose nova. O vídeo publicado tem a antiga.

O elenco e os cartões ficam em `web/socos.js`, `dojo.js`, `hoje.js` e `telas.js`, no `kit/web/`. O fã da vida real aparece sem nome e com desenho genérico.

---

## `cinco-minutos`: "Os cinco minutos que duraram dois meses" (Dragon Ball, bastidor)

Segundo vídeo de anime do v2, finalizado em 24/12/2026: 1080×1920, 91,5 s, 55 planos, corte limpo em todas as trocas. Personagens, cenários e cenas são desenho nosso; nada da obra é
copiado. O menino da sala é inventado, e o vídeo diz isso.

Reabrir: `bash kit/abre_video.sh cinco-minutos ~/shorts-v2/<pasta>` (já refaz as imagens que passam na TV). Depois: `python3 captions.py`, `python3 audio.py`,
`python3 mix.py voice.wav work/music.wav work/sfx.wav`, `bash render_tudo.sh --limpo` e `bash finish.sh "<Título>" "<Título>"`. Sem `dissolve.py`: o corte é limpo.

As imagens e a narração ficam soltas aqui; os outros arquivos da tabela estão dentro do `projeto.json.xz`. Ler um: `python3 kit/video.py le cinco-minutos web/story.js`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | o elenco e os cenários (nome, luz e quadro), para escolher o que reaproveitar |
| `web/story.js` | os 55 planos. `orb` (câmera que gira em volta do assunto), `noSofa` (gente sentada de verdade), `familia`, `naAlmofada` (pernas cruzadas), `parado` (plano que se repete de propósito), `crava` (golpe da bola de luz) |
| `web/planeta.js` | planeta de rocha com cristais, mesetas, ilhas, fendas que abrem, guarda-sol; e o espaço, com o planeta inteiro, em corte e explodindo |
| `web/casa.js` | sala de 1991 e de 2009: janela com rua (dia, tarde, noite, chuva, gente passando), sofá, TV de tubo e TV fina, folhinha que perde folhas, porta do banheiro |
| `web/ponte.js` | trem com cara de TV, trilho feito de páginas, pilhas de mangá sobre nuvens |
| `web/cinco.js`, `tela.js`, `tempos.js` | elenco e cartões; o que passa na TV; o quadro de cada palavra |
| `work/telas_tv.mjs` | refaz as imagens da TV e do balão de pensamento (rodar de novo se mudar personagem ou cenário) |
| `audio.py`, `tools/sons_cena.py` | trilha e efeitos, cada um no quadro da ação |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

As peças que servem para qualquer vídeo estão no `kit/web/`: `reptil.js` (general), `lutador.js`, `relogio3.js`, `fx3.js` e `pano.js`. Lista completa em `references/banco-de-pecas.md`.

---

## `corrida-area51`: "A corrida que quase invadiu a Área 51" (Naruto, história real)

Terceiro vídeo de anime do v2, finalizado em 24/12/2026: 1080×1920, 84,8 s, 219 palavras em 26 frases, 12 lugares, câmera que viaja. Aprovado sem correção: é o ponto de partida do próximo.
Personagens, cenários e cenas são desenho nosso; as pessoas reais da história não têm nome nem se parecem com ninguém.

Reabrir: `bash kit/abre_video.sh corrida-area51 ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `bash finish.sh "<Título>" "<Título>"`. Sem `dissolve.py`: o corte é limpo.
Tudo sai igual ao final, menos os prédios no fundo da torre: a posição deles era sorteada a cada render e agora é fixa.

As imagens e a narração ficam soltas aqui; os outros arquivos da tabela estão dentro do `projeto.json.xz`. Ler um: `python3 kit/video.py le corrida-area51 web/story.js`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | o elenco e os cenários (nome, luz e quadro), para escolher o que reaproveitar |
| `web/story.js` | a ordem dos lugares e as luzes |
| `web/cenas_*.js` | uma função por lugar, com as chaves da câmera e a ação de cada palavra |
| `web/palco.js`, `peca3.js` | atalhos de cena (`cena`, `camera`, `gente`, `ninja`, `cartao`) e peças 3D pequenas |
| `web/deserto.js`, `quartonoite.js`, `torre.js`, `coletiva.js`, `vila.js`, `sofas.js`, `prancheta.js` | os cenários. A `vila` fica dentro do deserto, em z = −300 |
| `web/area.js`, `tempos.js` | elenco e cartões; o quadro de cada palavra |
| `web/capas.js` | as cenas das duas capas |
| `work/foto.mjs` | fotografa o deserto à noite para a tela do quarto (refazer se o deserto mudar) |
| `web/serra.js`, `carro.js`, `estrada.js`, `caminho.js` | prontos e sem uso: estrada de serra à noite, com carro 3D, túnel e ponte |
| `web/festa.js` | pronto e sem uso: festival de verão, com barracas, tambor e fogos |
| `audio.py` | trilha por lugar e efeitos, cada um no quadro da ação |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

As peças que servem para qualquer vídeo estão no `kit/web/`: `viagem.js`, `multidao.js`, `quartel.js` e `verao.js`.

---

## `copo-nen`: "O teste do copo" (Hunter x Hunter, como funciona o Nen)

Quarto vídeo de anime do v2, finalizado em 25/12/2026: 1080×1920, 89,5 s, 27 frases, 9 lugares, câmera que viaja.
Personagens, cenários e cenas são desenho nosso. O copo que explode é exemplo nosso da regra "qualquer outra reação é Especialista"; não é cena da obra.

Reabrir: `bash kit/abre_video.sh copo-nen ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `bash finish.sh "<Título>" "<Título>"`. O corte é limpo.

As imagens e a narração ficam soltas aqui; os outros arquivos estão no `projeto.json.xz`. Ler um: `python3 kit/video.py le copo-nen web/story.js`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | o elenco e os cenários, para escolher o que reaproveitar |
| `web/story.js` | a ordem dos lugares e as luzes |
| `web/copo.js`, `cenas_copo.js` | o copo gigante (vidro que explode, para no ar e volta; água, folha, mergulho, mãos) e as cenas dele |
| `web/salao.js` | salão redondo de seis portas, com letreiro e fios de luz |
| `web/pedreira.js`, `terraco.js`, `tabuleiro.js`, `arquivo.js`, `praia.js`, `show.js` | um lugar por tipo, com o cenário e a cena no mesmo arquivo |
| `web/nen.js`, `cabelo.js` | o elenco e o cabelo curto e liso com franja (`cab: 'anime'`) |
| `web/palco.js` | atalhos de cena; novo: `camLivre`, para volta e perseguição |
| `web/capas.js`, `tools/capas.py` | as cenas e a montagem das duas capas |
| `work/legenda_nomes.json` | nomes que saem coloridos na legenda (apagar num vídeo que não compara personagens) |
| `audio.py` | trilha por lugar e efeitos (água, vidro, baleia de luz, sino) |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

---

## `tres-regras`: "Três regras para sair vivo daqui" (Solo Leveling, história com spoiler do começo)

Quinto vídeo de anime do v2, finalizado em 25/12/2026: 1080×1920, 85,8 s, 25 frases. Quase tudo numa sala só, que a câmera atravessa; saídas para a montanha, o túnel, a escada de luz e a mesa do fã. Foi o ponto de partida do seguinte.
Personagens, estátuas, sala e cenas são desenho nosso; a cena da obra não é refeita.

Reabrir: `bash kit/abre_video.sh tres-regras ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`. O corte é limpo.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | o elenco e os cenários, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das cenas, as luzes e o quadro de cada palavra: `q(frase, 'palavra')` |
| `web/sala.js` | a sala: porta, placas, altar, roda de fogo, gigante; a lista do que se controla está no comentário de `mexeSala` |
| `web/estatuas.js` | estátuas de pedra talhadas em blocos |
| `web/templo.js` | o elenco e a pose de testa no chão (`prostra`) |
| `web/lugares.js` | montanha com portal, túnel cuja parede cai, escada de luz, mesa do fã com miniaturas |
| `web/cenas_a.js` a `cenas_d.js` | as 24 cenas; `corre` (gente correndo) e `poeira` estão na `cenas_a.js` |
| `web/capas.js`, `tools/capas.py` | as cenas e a montagem das duas capas |
| `audio.py` | trilha da sala, ciranda das estátuas e efeitos (pedra, fogo, porta) |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

A primeira chave de cada câmera leva o quadro em que a cena começa (`f`): a deriva é somada a partir dela.

---

## `jogo-de-cartas`: "O jogo que ia sumir em dois capítulos" (Yu-Gi-Oh!, história real do mangá)

Sexto vídeo de anime do v2, finalizado em 26/12/2026: 1080×1920, 87,1 s, 22 frases. A história toda acompanha um pedaço de papel: a carta, e depois a carta de leitor. Seis lugares grandes. Foi o ponto de partida do seguinte.
O jogo de cartas ("Lendas do Baralho"), os dragões, o mago e as páginas são desenho nosso; nada da obra aparece, e o autor nunca é mostrado (só a mesa dele).

Reabrir: `bash kit/abre_video.sh jogo-de-cartas ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`. O corte é limpo.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | cartas, criaturas, elenco e cenários, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das 21 cenas, as luzes e o quadro de cada palavra: `q(frase, 'palavra')` |
| `web/cidade.js`, `web/povo.js` | estádio, praça, placar, portas, vans e a multidão parada (até 7.200 pessoas numa malha) |
| `web/estudio.js` | a mesa de desenho gigante: gaveta, páginas, livro, lixeira, envelopes; `naGaveta` e `pilhaEnv` |
| `web/locais.js` | pátio com a sombra que cresce, arena, montanha de cartas em telhado (`naEncosta`) e Terra |
| `web/baralho.js`, `web/cartas/` | as cartas do nosso jogo: `carta`, `monte`, `vira` |
| `web/feras.js` | `dragao('jade')`, `dragao('tarde')` e `mago()`, em 3D |
| `web/duelo.js` | o elenco, o escudo da polícia e a carta pequena na mão |
| `web/cenas_a.js` a `cenas_d.js` | as cenas; `segura`, `noPeito`, `atras` e `praca` estão na `cenas_a.js` |
| `web/cruza.js` | o que o `tools/cruza.mjs` mede: nenhuma carta entra em outra, na mesa nem na cabeça de ninguém |
| `web/capas.js`, `tools/capas.py` | as cenas e a montagem das duas capas |
| `audio.py` | trilha das cartas (caixinha, pizzicato, cordas) e efeitos (sirene, cartada, cartas voando, rugido) |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

As artes de `web/cartas/` são quadros do próprio motor. A roupa `amigo` já existe em outro arquivo: por isso o amigo desta história é `amiD`.

---

## `kamehameha`: "Kamehameha: o golpe que todo mundo copia" (Dragon Ball, fato da obra e bastidor)

Sétimo vídeo de anime do v2, finalizado em 28/12/2026: 1080×1920, 89,4 s, 224 palavras em 24 frases. Um fio só, copiar: o menino copia o velho, o nome é copiado de um rei, 870 pessoas copiam juntas,
e você copia no espelho. Foi o ponto de partida do seguinte e o modelo da série "como nasceu o golpe".
O velho é o do vídeo modelo do canal, com capacete de bombeiro; o menino é o lutador de quimono verde quando criança. Nada da obra é desenhado; o autor é só uma sombra atrás da porta de papel, a esposa é só um balão, e o rei é só a coroa.

Reabrir: `bash kit/abre_video.sh kamehameha ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`. O corte é limpo.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | personagens e lugares, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das 19 cenas e o quadro de cada palavra: `q(frase, 'palavra')` |
| `web/golpe.js` | o elenco, a energia entre as mãos (`bolaC`) e o volante do carro |
| `web/cenas_a.js` | a abertura e as poses do golpe: `CARGA`, `SOLTA` e `maos`, para qualquer personagem |
| `web/cenas_b.js` a `cenas_f.js` | o pedido de ajuda e os 50 anos; o menino e o carro; o rei e o nome; a sombra e o espelho; o recorde e o final |
| `web/montanha.js`, `web/rua.js`, `web/carro.js` | montanha de 82 rochas que explode e se remonta, castelo, vila; estrada com o carro que se desmancha e as placas |
| `web/praia.js` | casa, mar, céu que passa do dia para a noite; `ceuVivo`, `agua` e `nuvens3` servem em outros lugares |
| `web/ilhas.js` | as oito ilhas que se juntam, a pedra com a coroa e a ilhota no pôr do sol |
| `web/autor.js`, `web/porta.js` | a mesa de madrugada com o balão de fala; a porta de papel com a sombra |
| `web/quarto.js` | o quarto com espelho: um vão com o quarto virado do outro lado |
| `web/campo.js` | o estádio do recorde: 870 pessoas, placar, raios e a bola gigante |
| `web/capas.js`, `tools/capas.py` | as cenas e a montagem das duas capas |
| `audio.py` | trilha (o tema do golpe em quatro climas) e efeitos (carga, disparo, chama, torcida) |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

`raio.js`, `luzes.js`, `peca3.js`, `tartaruga.js` e `capacete.js` já moram no kit. Conferir com `python3 tools/pisca.py` depois de mexer em qualquer câmera.

---

## `chidori`: "Chidori: o golpe que cortou um raio" (Naruto, fato da obra e lenda)

Oitavo vídeo de anime do v2, finalizado em 28/12/2026: 1080×1920, 80,5 s, 223 palavras. Um fio só, o nome do golpe: o erro que vira Chidori, o corte que vira Raikiri, o nome que o Brasil deu, e a espada de museu com a mesma história.
Foi o ponto de partida do seguinte e o segundo da série "como nasceu o golpe". O elenco é um time ninja nosso, uma cor para cada um; nada da obra é desenhado, e o dono da espada é um guerreiro sem nome, dentro de um pergaminho.

Reabrir: `bash kit/abre_video.sh chidori ~/shorts-v2/<pasta>`. Depois: `python3 captions.py`, `python3 audio.py`, `python3 mix.py voice.wav work/music.wav work/sfx.wav`,
`bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`. O corte é limpo.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | personagens e lugares, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das 19 cenas e o quadro de cada palavra: `q(frase, 'palavra')` |
| `web/ninja.js`, `web/cabelos_ninja.js` | o time ninja (`TIME(cor)`), a espada, a bainha e doze cortes de cabelo |
| `web/cenas_a.js` | a abertura, `naMao` (energia em volta da mão), `corre` (com `nin: 1`, a corrida de ninja) e `noArSombra` (sombra de quem pula) |
| `web/cenas_b.js` a `cenas_h.js` | o treino no lago; a corrida na água, o túnel e o resgate; o exame de vista, o presente e a esquiva; o raio cortado; a placa e o aluno; o museu e a lenda; o corredor |
| `web/tormenta.js` | tempestade, escadaria com lanternas e o portão com a placa que racha, vira e troca de nome |
| `web/lago.js`, `web/bambu.js`, `web/museu.js`, `web/corredor.js` | os outros lugares (o quadro do museu é `web/quadro/portao.jpg`, um quadro do próprio vídeo: gerar de novo se o ninja mudar) |
| `web/fulgor.js`, `web/esfera.js`, `web/chuva.js` | raio e faísca, bola de energia, chuva que para no ar |
| `web/passaros.js`, `web/letras.js`, `web/passarinho.js` | bando de até 430 pássaros, letras feitas de pássaros, o mascote com a mala |
| `web/trilho.js`, `web/palco.js` | câmera por chaves soltas; atalhos de cena (`gente`, `ninja`, `camLivre`) |
| `web/capas.js`, `tools/capas.py` | as cenas e a montagem das duas capas |
| `audio.py` | trilha por lugar e efeitos (energia na mão, lâmina, pássaros, pisada na água no passo da animação) |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

Antes de mandar qualquer prévia: `node tools/sentido.mjs` (ninguém anda de ré) e `node tools/cruza.mjs 2` (a energia aparece encostando em cabeça: é de propósito).

---

## `transformacao`: "Por que o vilão espera a transformação" (várias obras, bastidores, teoria e fato)

Nono vídeo de anime do v2, finalizado em 29/12/2026: 1080×1920, 77 s, 216 palavras. Um fio só, a regra: o vilão espera; o motivo de fora da tela é dinheiro, o de dentro é a luz (conta de brincadeira de um professor); e duas vezes em que a regra foi quebrada.
Foi o ponto de partida do seguinte e o primeiro com o **corpo que gira de verdade** e o **corpo de moça**. Elenco e lugares são desenho nosso; as obras só são ditas na fala e na legenda.

Reabrir: `bash kit/abre_video.sh transformacao ~/shorts-v2/<pasta>`. Depois: `bash tools/telas_da_tv.sh stills/tv para vilao loop` (as imagens das TVs já vão prontas; refazer se mudar o elenco), `python3 captions.py`, `python3 audio.py`,
`python3 mix.py voice.wav work/music.wav work/sfx.wav`, `NOHUD=1 bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | personagens e lugares, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das 17 cenas e o quadro de cada palavra. A voz entra 1,3 s depois da imagem (`work/atraso.txt`) |
| `web/transforma.js` | o elenco: vilões, heroína em três fases, estúdio, professor, gigantes, guerreiras e atirador |
| `web/cenas_a.js`, `cenas_b.js`, `cenas_c.js` | o soco no meio da transformação, a caída no chão, os telhados vizinhos com outras lutas iguais, a plateia de pipoca |
| `web/cenas_d.js`, `web/estudio.js` | sair da tela da TV para dentro de um estúdio de anime e dar a volta nele: carteira vazia, desenhista, parede de TVs, caixinha de música com os desenhos do giro, loja de brinquedos |
| `web/cenas_e.js`, `web/aula.js` | a luz esquenta, a aula do professor, o termômetro que sobe até o céu, a pilha de sóis, óculos escuros, a placa que estoura |
| `web/cenas_f.js`, `web/vila.js`, `web/arena.js` | dois gigantes numa cidade em miniatura; três guerreiras em colunas de luz, o tiro no meio, a bronca, o relógio que dispara e tudo do zero |
| `web/magia.js`, `web/simbolos.js` | coluna de luz que racha e estilhaça; interrogações, tontura e brilho em 3D |
| `web/palco.js` | atalhos de cena: `gente` (com `giro` e `rodopio`), `virada`, `senta`, `sentaTras`, `deita`, `corre` |
| `web/capas.js`, `tools/capas.py`, `tools/telas_da_tv.sh` | as capas e as imagens que passam nas TVs |
| `audio.py` | trilha por lugar (oficina, aula, malandro, tambores), pipoca, vidro que estilhaça, "hein?" |
| `narracao.ogg`, `work/voz.json` | a voz do canal e o tempo de cada palavra |

---

## `akira-slide`: "Akira Slide: a freada que todo mundo copiou" (Akira, curiosidade e fato)

Décimo vídeo de anime do v2, finalizado em 29/12/2026: 1080×1920, 79 s, 222 palavras. Um fio só, a cópia: a freada, quem copiou, quantas vezes, e a moto que serviu de inspiração. É o ponto de partida do próximo e o primeiro com **veículos em 3D e gente montada**.
Moto, piloto, elenco e lugares são desenho nosso; a cena do filme não é refeita, e as pessoas reais da história não aparecem.

Reabrir: `bash kit/abre_video.sh akira-slide ~/shorts-v2/<pasta>` (já põe no lugar as imagens do cinema, da página e do mural). Depois: `python3 captions.py`, `python3 audio.py`,
`python3 mix.py voice.wav work/music.wav work/sfx.wav`, `NOHUD=1 bash render_tudo.sh --limpo` e `GANHO=0.8 bash finish.sh "<Título>" "<Título>"`.

| Arquivo | O que é |
|---|---|
| `elenco.jpg`, `cenarios.jpg` | personagens e lugares, para escolher o que reaproveitar |
| `web/story.js`, `web/tempos.js` | a ordem das 21 cenas e o quadro de cada palavra |
| `web/veiculos.js`, `frota.js`, `pilota.js` | os veículos, o que eles deixam no chão e no ar, e quem monta neles |
| `web/cenas_a.js` | a abertura: seis freadas em fila, a criança no velotrol, a confusão e o riso |
| `web/cenas_b.js` | herói, porteira, ninja na tartaruga, piloto, garoto do monstrinho e vampira |
| `web/cenas_c.js`, `cenas_d.js` | a volta em torno da freada, o globo, a página, o cinema; o mural, o rancho, a tesoura, o pincel, a roda e o final |
| `web/avenida.js`, `mundos.js`, `mundos2.js`, `luzes.js` | os lugares e a luz de cada um |
| `web/elenco.js` | o elenco |
| `web/cruza.js` | mede veículos, gente e peças do cenário pela caixa 3D de cada um |
| `web/capas.js`, `tools/capas.py`, `work/telas_tv.mjs` | as capas e as imagens que aparecem dentro das cenas |
| `audio.py` | trilha em lá menor a 125 por minuto, derrapadas, motor, buzina, e a subida dos efeitos na pausa da voz |
| `narracao.ogg`, `work/voz.json` | a voz do canal, já com a pausa da abertura, e o tempo de cada palavra |
