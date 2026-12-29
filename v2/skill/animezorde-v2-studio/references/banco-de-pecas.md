# Banco de peças: o que já existe para montar uma cena

O roteiro prefere estas peças. O que não está aqui é peça nova: sai apontada no roteiro, é criada na biblioteca e passa pela Trava 2 antes das
cenas. Como usar cada uma está em `motor.md`; como elas ficam na tela, em `modelo-aprovado/` e em cada pasta de `kit/videos/` (`elenco.jpg` e `cenarios.jpg`); o que há em cada vídeo, em `kit/videos/LEIA-ME.md`.

**Arquivo de vídeo guardado:** `cinco-minutos: web/casa.js` quer dizer o `web/casa.js` do vídeo `cinco-minutos`. Cada vídeo mora num arquivo só, `kit/videos/<vídeo>/projeto.json.xz`: leia um arquivo com
`python3 kit/video.py le cinco-minutos web/casa.js`, ou abra o projeto inteiro com `bash kit/abre_video.sh`.

## Personagem (`web/boneco.js`)
| Peça | Opções |
|---|---|
| Corpo | `adulto`, `forte`, **`moca`** (mulher adulta, desde 29/12/2026), `velho`, `menino`, **`pitico`** (criança de 4 a 5 anos), `avo`; `mulher` é a de antes, só do elenco do vídeo aprovado. Todos giram de verdade (`giro`, em graus) |
| **Peças de moça** (`web/moca.js`) | `cilios`, `saia` (rodada, com pregas que dão a volta), `laco` na faixa |
| Roupa | quimono (cor, gola e faixa livres), **quimono de luta** (manga curta, calça larga, nó na faixa, ataduras), manto de monge com contas, casaco longo (`haori` + `barra`), capa de palha, cachecol, **moletom** e **camiseta**, toalha; **bermuda**, **macacão**, **capa**; **armadura de escamas** com saiote, ombreira, bracelete e pedra; **quimono de lutador** com sol no peito e munhequeira; peito nu com restos de roupa na faixa; estampa `listra`, `ponto`, `ponto2`; remendos e desgaste de 0 a 1 |
| **Penteados que dão a volta** (`web/penteados.js`, `web/volta.js`) | de moça: `ondas` (até o ombro, pontas para fora), `rabao` (rabo alto com laço), `cachos` (comprido, ondulado, com flor), `trancas` (duas, com laços), `longo`; de rapaz: `ventania` (repicado, franja jogada), `anime`, `solto`, `curto`. Lista completa e como fazer outro: `motor.md`, "Corpo que gira de verdade" |
| **Elmos e chapéus que dão a volta** (`web/chapeus.js`) | `chifres` (elmo com chifres de boi e pedra), `robo` (cúpula com antena), `bruxa` (chapéu com fivela), `profe` (careca com tufos e óculos), `topete`, `juba` |
| Cabelo e cabeça | `coque`, `coquinho`, `curto`, `longo`, `rabo`, `tigela`, `mulher`, `avo`, `lenco`, `chapeu`, `careca`, `capuz`, **`anime`** (curto, liso, com franja caída; `web/cabelo.js`), **`solto`** (mechas longas ao vento); **elmo de lagarto**; **capacete de bombeiro** (`capacete`; `web/capacete.js`); mechas (`tufo`); faixa na testa com ponta ao vento (`fita`), barba curta ou cheia que cresce, bigode fino ou cheio, sobrancelha grossa |
| Roupa de hoje e de trabalho (`web/quartel.js`, `web/verao.js`) | **farda** com quepe e óculos escuros, colete e chapéu de xerife, macacão e fones de cinegrafista, **terno**, **vestido** florido, moletom com capuz de ET, tiara de antenas, chapéu de alumínio e de vaqueiro, viseira, mochila, boia de pato, chapéu de palha, coque alto, cabelo cacheado, roupa de ninja comum com faixa na testa |
| Elenco do vídeo aprovado (`E`) | `velho`, `neto`, `moco`, `avo`, `monge`, `banho`, crianças `k1` e `k2`, moradores `m1` a `m8` |
| Elenco de "Dez mil socos" (`web/socos.js`) | `heroi`, `heroi1`, `heroi2`, `heroiS` (sem camisa), `heroi4` (50 anos), `mestre`, `aluno1` a `aluno4`, `fa`, `moca`, `menino`, `moco1`; quatro roupas do herói em `ROUPAS` |
| Elenco de "O teste do copo" (`copo-nen: web/nen.js`) | `voce` (cabelo `anime`, preto) e um personagem nosso por tipo de Nen: ver `elenco.jpg` |
| Elenco de "O jogo" (`jogo-de-cartas: web/duelo.js`) | `tim` (menino tímido) e `timB` (com capa), `valen` (valentão), `colec` (colecionador careca de terno dourado), `amiD`, `pol` (policial), `cart` (carteiro), `estA` a `estD` (gente de evento); na mão, `escudoP` (escudo transparente) e `cartaM` |
| **Criaturas nossas** (`jogo-de-cartas: web/feras.js`) | `dragao('jade' ou 'tarde')` em 3D, com `asa(q)` e `boca(q)`; `mago()`, com `raio(q)` e `braco(q)`; `cone()` faz tubo que afina, para chifre, cauda e barba |
| Elenco de "Kamehameha" (`kamehameha: web/golpe.js`) | `kVelho` e `mestreB` (o velho com capacete de bombeiro), o mesmo velho em quatro idades (`mes20`, `mes35`, `mes50`, `mes65`), `kMenino` (o lutador de quimono verde quando criança), `kSombra` (só a silhueta: `sombra: cor`), fãs `fa1` a `fa4`; na mão, `bolaC` (energia) e `volante` |
| **Time ninja de "Chidori"** (`chidori: web/ninja.js`) | `nHomem` e `nGuri` (o ninja adulto, de capuz abaixado, e menino), `nHomemO` e `nGuriO` (com o olho dourado de raio, `olhoO`), `nGuriX` (cabelo em pé, no estouro), `nM1` (mestre), `nA2` (amigo de tapa-olho, `tapa`), `nS1` (aluno), `nSenh2` (guerreiro de armadura), `nVis1` e `nVis2` (gente de hoje). `TIME('#cor', { … })` faz a roupa de ninja em qualquer cor. Desenhados e não usados: `nM2`, `nM3`, `nA1`, `nA3`, `nS2`, `nS3` (coque e trança foram reprovados) |
| **Cortes de cabelo novos** (`chidori: web/cabelos_ninja.js`) | `lisoC` (o `anime` com o capuz abaixado), `camadas` (curto, com pontas), `repicado` (médio, em camadas), `arrepiado`, `topete`, `juba`, `curtoB`, `moicano`, `tranca`, `coqueR`, `coqueF`, e o capacete de guerreiro antigo `elmoSam`. Corte novo entra em `CABELO` (`boneco.js`), sem mexer no motor. `tufo` põe mechas em pé, e `fosco: 1` deixa o cabelo preto de verdade, sem brilho cinza |
| **Bichos com o nosso corpo** (`web/bichos.js`, elenco pronto em `web/bicharada.js`) | `bCoelha`, `bCao`, `bGata`, `bUrso`, `bRaposa`, `bRato`: orelha, rabo, focinho e pelo em qualquer personagem (`bicho: { tipo, cor, dentro, dobra }`, `focinho: { tipo, cor, nariz, sobe }`, `pelo`); no quadro, `orelha` (0 em pé, 1 caída, −0,5 de raiva) e `rabo` (−1 a 1); expressão `pidao`. Desenhados para o vídeo arquivado do casal, ainda sem uso |
| **Tartaruga em 3D** (`web/tartaruga.js`) | `tartaruga(cena, escala)`, com `mexe({ passo, cab, olha, pisca, cap })`: anda, recolhe a cabeça e usa capacete |
| **Elenco de "Akira Slide"** (`akira-slide: web/elenco.js`) | quem pilota: `aMoto`, `aCarro`, `aBici`, `aCad` e a criança marrenta `aKid`; um tipo para cada obra: `cHeroi` (capa), `cNinja`, `cEspaco` (piloto), `cTrein` (garoto do monstrinho), `cVamp`, `cRancho`, `cNeon`; `cFa` e a equipe de filmagem `cEqA` e `cEqB` |
| **Peças da criança marrenta** (`web/marrenta.js`) | `jaqueta` (couro), `pirulito`, `capaceteE` (capacete com antenas), `presas` |
| **Elenco de "A transformação"** (`transformacao: web/transforma.js`) | vilões `tVilao` (chifres, roxo e verde-limão), `tNovo` (novato de luvas azuis), `tVilB` (bruxa), `tVilC` (robô); heroína em três fases, `tMoca`, `tMeio`, `tHeroi`; estúdio `tDes` (desenhista) e `tPro` (produtor); `tProf` (professor); gigantes `tGigA` e `tGigB`; guerreiras `tG1`, `tG2`, `tG3`; `tAti` (o atirador); na mão, `varinha`, `carteiraV` (vazia, despeja) e `carteiraC` (cheia), caixa de brinquedo |
| Elenco de "Três regras" (`tres-regras: web/templo.js`) | `fraco` (panela na cabeça, tampa de escudo) e a versão forte `fracoF`, `capitao`, `foge`, `reza`, `cac1` a `cac8`, `fa` (fone); acessórios `panela` e `torre` no `quartel.js`; pose `prostra` (testa no chão) |
| Elenco de "A corrida" (`corrida-area51: web/area.js`) | `corredor` (camiseta verde e antenas), `criador` (moletom roxo), `guarda`, `guardaF`, `general`, `xerife`, `xerife2`, `hotel` (dona do hotel), `reporter`, `cinegra`, `desenhista`; povo `POVO`: `mVaq`, `mET`, `mNin`, `mMoc`, `mAlu`, `mGor`, `mTer`, `mAvo`; `etC` (o ET) |
| Elenco de "Os cinco minutos" (`cinco-minutos: web/cinco.js`) | família: `guri` (menino de capa), `irma`, `vo`, `pai`, `guriG` (o menino crescido); general réptil em três cores: `vil4` (azul e dourado, o usado), `vil5` (verde-limão), `vil6` (verde e cobre); lutador `lut4`; `trilheiro`. Também há `vil1` a `vil3` e `lut1` a `lut3`, desenhados e não usados |
| Pose | **correndo igual ninja** (`tras: 1`, em qualquer vista), em pé, **sentado em sofá** (`modo: 'sofa'`), **pernas cruzadas** no chão ou na almofada (`modo: 'lotus'`, refeita em 24/12/2026), de costas, correndo de frente, andando ou correndo de perfil, ajoelhado, **base de luta** (frente e perfil), **golpe de energia com as duas mãos** (`par`: em concha com a bola no meio, e os pulsos encostados no disparo), **soco** de direita e de esquerda, leque de socos, **lótus**, mãos juntas, mãos no colo, reverência, caído, braço sem força; **objeto erguido acima da cabeça** com as duas mãos e **abraçado no peito** (`motor.md`, "Coisas aos montes e objeto na mão"); braços para qualquer ponto; inclinação do corpo e da cabeça; carregando outro nas costas (`carregando`) |
| Expressão | `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`, `relief_open`, `dazed`, `pained`, `lick`, `proud`, `angry`, `sad`, `determined`, `cry`, `scared`, `grito`, `bufa`, `zen`, `sopra`, `confiante` (foco com meio sorriso), `hein` (sem entender) |
| Reação | `gota`, `veia`, `lagrimas` |
| Objeto na mão | `tocha`, `balde`, `xicara`, `baqueta`, `lampiao`, `vara`, `peixe`, `barquinho`; no `web/socos.js`: `celular`, `arroz`, `caneta`, `palitos`; no `area.js`: `radio`, `microfone`, `filmadora`, `carimbo`; no `cinco.js`: `pipoca`, `revista`, `trico`, `cronometro`, `despertador`, `marreta`, `melancia` |
| Cauda | `volta`, `chao`, `alta`, `curta`, `solta`, com balanço (`web/reptil.js`) |

**Falta para tema de anime e mangá:** uniforme escolar, caderno, bola, boné; chute e defesa. A primeira história que precisar cria a peça, e ela fica no banco.

## Cenário
| Peça | Onde | Nomes |
|---|---|---|
| Natureza e vila | `web/base.js` | `ceu`, `feixes`, `casa` (telhado de palha ou de telha), `pilha` e `queima`, `barco`, `pinheiro`, `lanterna`, `sino`, `tambor`, `torii`, `mar` e `mexeMar`, `onda` e `ondaPos` |
| Textura | `web/base.js` | `pincel` (pincelada visível em qualquer cor) |
| Cenários prontos do vídeo aprovado | `web/world.js` | `costa` (morro, vila, praia e mar), `banheira`, `corte` (terra e mar em corte), `fundo` (casa inundada), `muro`, `rolo` |
| Multidão parada ou pulando | `jogo-de-cartas: web/povo.js` | `criaPovo(cenário, elenco, máximo)`: 5 vistas e 2 poses por pessoa, numa folha só |
| Dojô | `web/dojo.js` | `montaDojo`, `mexeDojo`: pátio, varanda com portas de correr, telhas que voam, portão que abre para a montanha, pedra de treino, mesa de banquete |
| **Estádio com multidão** | `jogo-de-cartas: web/cidade.js` | praça, domo branco, placar com número que muda, portas de correr, cartazes, vans com sirene, ambulância; `PRACA` e `ANEL` (4.200 e 2.800 lugares de gente); de dia, à tarde e à noite |
| **Mesa de desenho gigante** | `jogo-de-cartas: web/estudio.js` | tampo com gaveta de verdade, páginas de mangá nossas, livro, lixeira, luminária, janela, envelopes, carta de criança, dado, pião e dominó; `naGaveta`, `pilhaEnv` |
| Pátio, arena, montanha de cartas, Terra | `jogo-de-cartas: web/locais.js` | sombra que cresce na parede; arena no alto com casas para cartas; montanha em telhado (`naEncosta`); planeta com cintas (`anel`, em `cenas_d.js`) |
| **Cartas do nosso jogo** | `jogo-de-cartas: web/baralho.js` | `carta(i)` (Dragão de Jade, Mago do Trovão, Dragão do Poente), `monte(n)` (milhares numa malha), `vira()` |
| **Montanha que explode, com castelo e vila** | `kamehameha: web/montanha.js`, `rua.js` | 82 rochas que são a montanha e depois voam, castelo em chamas ou de dia, balde, toco que sobra, estrada com carro que explode (`carro.js`), placas que caem |
| **Praia do treino** | `kamehameha: web/praia.js` | casa de palha, mar que mexe, coqueiro que cresce, placa do ano, sol e lua que dão a volta (`ceuVivo`, `agua`, `nuvens3` servem em qualquer lugar) |
| Ilhas que se juntam | `kamehameha: web/ilhas.js` | oito ilhas que deslizam e viram uma, pedra com placa e coroa, placa de madeira que vira, colar de flores, ilhota no pôr do sol |
| Mesa de quem escreve, de madrugada | `kamehameha: web/autor.js` | folha com nomes que vão sendo riscados, luminária, bolas de papel, carimbo, balão de fala que vem de fora do quadro (`fala`): ninguém é desenhado |
| **Porta de papel com sombra** | `kamehameha: web/porta.js` | varanda e jardim à noite, porta acesa por dentro e a sombra de alguém fazendo pose |
| **Quarto com espelho** | `kamehameha: web/quarto.js` | o espelho é um vão, com o mesmo quarto virado do outro lado; o reflexo é outro ator; porta que abre |
| **Estádio do recorde** | `kamehameha: web/campo.js` | gramado à noite com 870 pessoas em fileiras desencontradas, refletores, placar, raios que viram uma bola gigante |
| **Tempestade no templo** | `chidori: web/tormenta.js` | céu de nuvens que se abrem, montanhas, escadaria com lanternas, portão com placa que racha, vira do avesso e troca de nome, bandeirinhas, confete; de noite ou de dia (`dia: true`) |
| **Lago com píer** | `chidori: web/lago.js` | casa de palha, mata, montanhas, vitórias-régias, água que serve de pista de corrida |
| **Bambuzal com boneco giratório** | `chidori: web/bambu.js` | trilha reta, clareira, boneco de treino com alvo e luva (`ponta(giro, lado)`), quadro de letras do exame de vista, placa de aviso, presente com mola; dia, tarde e chuva à noite |
| **Museu** | `chidori: web/museu.js` | sala comprida, quadro com um quadro do próprio vídeo, vitrine com espada em 3D, placa que dá meia-volta, pergaminho animado (`pintaLenda`: o guerreiro saca a espada e corta o raio) |
| **Corredor da casa** | `chidori: web/corredor.js` | 32 m de corredor à noite, com quadros e arandelas, para corrida em velocidade; no fundo, duas portas com placa que acende |
| **Avenida à noite** | `akira-slide: web/avenida.js` | prédios acesos, letreiros, faixas no chão e pórtico com placa que acende |
| **Seis mundos pequenos** | `akira-slide: web/mundos.js` | telhado com holofotes, bambuzal, planeta de areia, campo com porteira que abre, castelo no pôr do sol, rancho com câmera e trilho de filmagem |
| **Cinema, mesa gigante, mural e globo** | `akira-slide: web/mundos2.js` | cinema com o filme passando, mesa com luminária, tesoura, régua, pincel, celular e folha que se pinta, mural de 75 quadros, planeta com veículos em volta |
| **Veículos em 3D** | `akira-slide: web/veiculos.js`, `frota.js`, `pilota.js` | `moto`, `carro`, `bici`, `carrinho` (mercado), `cadeira` (escritório), `velotrol`, `nave`, `motoN` (neon, abre ao meio) e `bicho` (monstrinho lilás de montar); `monta` senta alguém, `desliza` faz a freada, `rastro` deixa marca, poeira e faísca |
| **Telhado da cidade** | `transformacao: web/telhado.js` | fim de tarde: arquibancada de cadeiras de praia (`cadeira`), placa da regra, mureta, cidade em volta e seis telhados vizinhos com a sua coluna de luz (`VIZ`) |
| Aula no telhado | `transformacao: web/aula.js` | quadro-negro de rodinhas, termômetro de 21 m com mercúrio que sobe, pilha de sóis numerados, placa que racha e estoura com um punho gigante |
| **Estúdio de anime** | `transformacao: web/estudio.js` | sala que a câmera percorre numa volta só: TV que serve de passagem, mesa com torres de papel, parede de doze TVs, caixinha de música com os desenhos de um giro, loja de brinquedos com caixa registradora |
| **Cidade murada em miniatura** | `transformacao: web/vila.js` | 330 casas de 30 a 55 cm, muralha, torre do relógio e praça: o boneco vira gigante sem mudar de tamanho; as casas pulam no impacto |
| **Arena no espaço** | `transformacao: web/arena.js` | disco de pedra flutuando, três colunas de luz que estilhaçam, relógio grande, placar do tempo, duas cadeiras de praia |
| **Sala das três regras** | `tres-regras: web/sala.js` | nave de pedra com colunas e tochas, porta de duas folhas que abre e fecha, placas que acendem, altar que sobe, roda de fogo que acende chama por chama, gigante de olhos acesos, raios e pé que pisa |
| **Estátuas de pedra** | `tres-regras: web/estatuas.js` | `estatua(tipo)`: gigante, tambor, flauta, sino, martelo; talhadas em blocos, com `olhos(q)` |
| Montanha com portal, túnel, escada de luz, mesa do fã | `tres-regras: web/lugares.js` | a parede do túnel cai; a escada cresce sob o pé; a mesa tem miniaturas e termina antes de quem está atrás dela |
| **Copo gigante** | `copo-nen: web/copo.js` | quarto à noite em escala 4; copo que explode, para no ar e se remonta; água que enche, transborda, muda de cor e ganha sujeira; folha que anda; mergulho |
| Salão de seis portas | `copo-nen: web/salao.js` | portas coloridas em roda, letreiro, fios de luz ligando os tipos |
| Seis lugares pequenos | `copo-nen: web/pedreira.js`, `terraco.js`, `tabuleiro.js`, `arquivo.js`, `praia.js`, `show.js` | pedreira com pedra que quebra; terraço com sino longe; tabuleiro de peças gigantes; arquivo de gavetas; praia com carrinho de picolé; show com baleia de luz |
| **Deserto com base** | `corrida-area51: web/deserto.js` | estrada reta até o portão (rota `RETA`), hangares com porta que abre, guarita com relógio, cancela, torres, antena, holofotes, estacionamento, van de TV, sofá na estrada; céu `tarde`, `dia`, `noite` ou `passa` (um vira o outro) |
| Cidadezinha de estrada | `corrida-area51: web/vila.js` | hotel de beira de estrada, loja, posto do xerife com mesa e lousa, bandeirinhas, placa de boas-vindas |
| Torre que sobe até o espaço | `corrida-area51: web/torre.js` | blocos com texto, contador de números que rolam, cidade embaixo, nuvens, estrelas, disco voador |
| Coletiva no hangar | `corrida-area51: web/coletiva.js` | púlpito com microfones, painel, avião, plateia de imprensa |
| Quarto à noite, com fachada | `corrida-area51: web/quartonoite.js` | janela por onde a câmera entra, mesa, tela com página que muda, varal de luzes |
| Mar de sofás | `corrida-area51: web/sofas.js` | milhares de sofás com gente sentada, placar, balões de confirmado |
| Estúdio de animação | `corrida-area51: web/prancheta.js` | mesa de luz com folhas que se mexem, livro que abre, quadro de teorias, pilhas de papel |
| Prontos e ainda sem uso | `corrida-area51: web/serra.js`, `festa.js` | estrada de serra à noite com carro 3D, túnel e ponte; festival de verão com barracas, tambor e fogos |
| Hoje em dia | `web/hoje.js` | `montaHoje`, `mexeHoje`: sala (sofá, abajur, TV) e quarto (cama, estante, tripé, folha na parede), com janela que vai do dia para a noite |
| Montanha em quatro estações | `dez-mil-socos: web/world.js` | `cume` (neve, flor, verão, folha; céus de alvorada, dia, tarde e noite; parede de pedra com riscos; laje de meditação; lua grande) e `crista` (subida na neve com pegadas) |
| Neve, folhas, vaga-lumes | mesmo `world.js` | `cai` (neve, flor, folha) e `pisca` (vaga-lumes que podem se juntar num ponto) |
| Planeta de rocha | `cinco-minutos: web/planeta.js` | `montaPlaneta`, `mexePlaneta`: chão com relevo (`ALTP`), cristais, mesetas, ilhas no ar, fendas que abrem e brilham (`racha`), pedra com despertador, guarda-sol, cristais de primeiro plano (`cristais`) |
| Espaço | mesmo `planeta.js` | o planeta inteiro, em corte, rachando e explodindo |
| Sala de 1991 e de 2009 | `cinco-minutos: web/casa.js` | `montaCasa`, `mexeCasa`: sofá, tapete, TV de tubo e TV fina que passam imagem de verdade, janela com rua (dia, tarde, noite, chuva), folhinha que perde folhas, porta do banheiro, almofada |
| Ponte de trem | `cinco-minutos: web/ponte.js` | trem com cara de TV, trilho de páginas que se monta na frente dele, pilhas de mangá sobre nuvens |
| **Luzes pela hora** | `web/luzes.js` | `luzHora(h)` (dia, tarde e noite pela hora), `mistura(a, b, t)` e as luzes `LUZ` de cada lugar do "Kamehameha" |
| Luzes de "A corrida" (as de hoje) | `corrida-area51: web/story.js` | `tarde`, `dia`, `noite`, `alva` (deserto), `vilaL`, `torreL`, `hangarL`, `sofaL`, `estudioL`, `quartoN` |
| Luzes de "Os cinco minutos" | `cinco-minutos: web/story.js` | `plan`, `planC`, `tenso`, `semceu`, `esp` (planeta e espaço); `salaT`, `salaD`, `salaC`, `salaN`, `tvT`, `tvN` (sala à tarde, de dia, na chuva, à noite; olhando para a TV); `pon`. Sol baixo, de trás e de lado |
| Luzes de "Dez mil socos" | `dez-mil-socos: web/story.js` | `neve`, `neveF`, `flor`, `folha`, `tardeC`, `paredeN`, `paredeS`, `noite`, `noiteB`, `dojoT`, `dojoP`, `dojoM`, `lua` |
| Luzes prontas | `web/story.js` | `crep`, `fogoF`, `tarde`, `tardeF`, `noite`, `breu`, `banho`, `corte`, `fundo`, `manha`, `tempo`, `rosa`, `rolo` |
| Modelos 3D Kenney | `v2/assets/kenney/` no repositório | natureza, cidade, bairro, ruas, castelo, vila medieval, móveis, comida |
| Imagem do usuário | `web/imagens.js` | placa, página, wallpaper ou quadro de abertura como fundo de transição |

## Efeito
| Peça | Onde | Nomes |
|---|---|---|
| Contínuos | `web/fx.js` | `energia`, `raio`, `relampago`, `fogo`, `fumaca`, `aura`, `brilhos`, `velocidade` (radial ou reta, em tela cheia) |
| De uma vez | `web/fx.js` | `explosao`, `poeira`, `impacto`, `onda` |
| **Em 3D (preferir estes)** | `web/fx3.js` | bola de energia, aura de chamas, nuvens (poeira, fumaça, explosão), pancada de luz com anel, planeta em pedaços |
| **Raio de energia em 3D** | `web/raio.js` | `criaRaio(cena).por({ bola, suga, raio, fluxo }, f, camp)`: bola nas mãos, faíscas que correm para ela, tubo que cresce das mãos até o alvo com anéis, energia que corre pelo corpo |
| **Coluna de transformação** | `transformacao: web/magia.js` | `criaMagia(cena).por({…})`: coluna, círculo no chão, fitas que giram e estrelas; racha, estilhaça e despenca (`quebra`); `livre` tira tudo da frente dos rostos, `quica` faz cair e quicar |
| **Reações em 3D** | `transformacao: web/simbolos.js` | interrogação, estrelinhas de tontura, brilho de quatro pontas |
| **Raio e faísca** | `chidori: web/fulgor.js` | `criaFulgor(cena).por([fios])`; `fio` (ziguezague), `noFio` (um ponto dele), `crepita` (faíscas em volta), `envolve` (energia em volta da mão inteira; pronto em `naMao`, no `cenas_a.js`) |
| **Bola de energia** | `chidori: web/esfera.js` | `criaEsfera(cena).por([x, y, z, raio], { k, gira }, f)`: correntes que giram, fitas de vento, faíscas e miolo branco |
| **Bando de pássaros, pássaros que escrevem, mascote de mala** | `chidori: web/passaros.js`, `letras.js`, `passarinho.js` | `bando`, `ciranda`; `pontos(['CHI', 'DORI'], n)` dá um lugar da letra para cada pássaro |
| Chuva que para no ar | `chidori: web/chuva.js` | `criaChuva(cena)`, com força, tempo e velocidade |
| Relógios em 3D | `web/relogio3.js` | `despertador3` (pisca, treme, toca), `relogiao3` (gigante, para alguém empurrar o ponteiro) |
| Tira de papel em 3D | `web/pano.js` | `fita` |
| Cartões de "Os cinco minutos" | `cinco-minutos: web/cinco.js` | `folhaC` (folha de calendário), `agosto` (calendário), `pipocas`, `barra` (progresso), `carimbo`, `pensa` (balão de pensamento com imagem), `papelao` (personagem de papelão), `ronco`, `freada`, `riscos`, `vulto`, `cronoMao` (mão com cronômetro) |
| Cartões do vídeo aprovado | `web/arroz.js` | `labareda`, `halo`, `somSino`, `rolo`, `respingo`, `bolhas`, `peixeSalta`, `moeda`, `maoMoedas` (close da luva), `numero`, `olhos` (no escuro) |
| Luta | `web/socos.js` | `rajada` (ar empurrado pelo soco), `linhasPico`, `leque`, `lequeCostas`, `tabuaQ` (tábua que parte), `trapos`, `casaquinho` (roupa que voa) |
| Neve e frio | `web/socos.js` | `nevado` (neve na cabeça), `montao`, `bracoNeve` (braço que sai da neve), `torrao`, `vapor` |
| Luz e gratidão | `web/socos.js` | `ouro` (qualquer personagem feito de luz), `sopro` (respiração dourada), `faiscas`, `ondaChao` |
| Outros | `web/socos.js` | `tracinho` (risco na pedra), `nota` (assobio), `passarinho`, `caido`, `rezando` |
| Telas de celular | `web/telas.js` | `celular` (teclado da senha), `polegar`, `palma`, `nasMaos` (a cena vira vídeo no celular), `aviso`, `luvaLado` |
| Socos seguidos | `dez-mil-socos: web/story.js` | `socoP`, `socoT`, `dupla` (alterna os braços), `alcance`, `ar` |
| Reforço de movimento | `web/anim.js` | `golpeT`, `achata`, `balanco`, `tremor`, `entra` |

## Câmera e passagem
**A câmera atravessa o cenário** (`viagem.js`; por chaves soltas, `chidori: web/trilho.js`): voo rasante, subida de drone, meia-volta, volta completa em alguém, chicote, mergulho numa tela, recuo com a lente fechando (o susto), corrida ao lado do
personagem. Também existem o giro lento (`orb`) e o tremor de impacto. Corte limpo só para mudar de lugar. Sem fusão e sem desfoque de fundo.

## Som
| Peça | Onde | Nomes |
|---|---|---|
| Golpe e corpo | `tools/sons.py` | `impacto3`, `golpe_ar`, `swell`, `passo`, `pouso` |
| Um para cada efeito | `tools/sons.py` | `carga`, `disparo`, `explosao_som`, `relampago_som`, `poeira_som`, `fogo_som`, `fumaca_som`, `aura_som`, `brilho_som`, `onda_som`, `velocidade_som` |
| Trilha por clima | `tools/sons.py` | `tema`: `shonen`, `misterio`, `comedia`, `drama`, `japones` |
| Do vídeo aprovado | `audio.py` | `fogo_grande`, `acende`, `passos`, `taiko`, `sino_bronze`, `tremor_terra`, `louca`, `agua`, `respinga`, `ar`, `madeira`, `moeda_som`, `grilos`, `passarinho`, `plim` |
| De "Dez mil socos" | `dez-mil-socos: audio.py` | soco e corpo: `soco_ar`, `palma`, `pano`, `joelho`, `coracao`, `estrondo`; neve: `neve_passo`, `neve_cai`, `vapor_som`; objetos: `portao`, `tronco`, `risco_pedra`, `rasgo_pano`, `telhas`, `tigela`, `mastiga`, `caneta`; celular: `tecla`, `destrava`, `vibra`; humor: `assobio`, `mola`, `poc`, `careca`, `para_fita`; oração: `reza_sino` |
| **Tudo de uma vez** | `tools/sons_cena.py` | os do vídeo aprovado e os dos três vídeos de anime: `from sons_cena import *` |
| De "Os cinco minutos" | `tools/sons_cena.py` | planeta: `rachadura`, `tensao`, `estouro`, `desliza`; relógio: `tique`, `campainha`; papel: `papel`, `rasgo_papel`, `carimbo_som`, `papelao_som`; casa: `chuvisco`, `clique`, `desliga`, `chuva`, `cigarra`, `corrida`, `descarga`, `sono`, `sininho`; trem: `locomotiva`, `trilhos`, `apito`, `freio`, `martelo`; humor e tensão: `metal`, `bips`, `corda_tensa`, `vidro` |
| De "O teste do copo" | `copo-nen: audio.py` | `enche`, `bolha`, `borbulha`, `estoura` (copo), `choque`, `baleia`, `sinao`, `tini`, `zumbe` |
| De "O jogo" | `jogo-de-cartas: audio.py` | `sirene_som`, `carta_som`, `cartada`, `voam` (muitas cartas), `asas`, `rugido`; trilha: tema `CARTA` na caixinha de música, no pizzicato e nas cordas do clímax, e `leva` (acorde, baixo e bateria juntos) |
| De "Kamehameha" | `kamehameha: audio.py` | `carrega` (energia que cresce), `solta` (disparo), `chama_som`, `queda`, `placa_cai`, `torcida`, `andando` (passos); trilha por lugar: o tema do golpe aparece inteiro, triste, na ponta do pé e com a multidão |
| De "Chidori" | `chidori: audio.py` | `estala` (energia na mão), `bando_som`, `lamina` (corte e saque), `pio`, `voam`; pisada na água no passo da animação; trilha por lugar: tambor de corrida, dedilhado de treino, caixinha de música, samba com cavaquinho e escala antiga no museu |
| De "A transformação" | `transformacao: audio.py` | `estilhaca` e `cacos` (vidro), `sininhos`, `pipocas`, `hein` (dúvida), `arp` e `acorde`; trilha por lugar: corrida de sininhos na luz, oficina com estalo de dedo, professor em cordas beliscadas, vilão malandro no baixo, tambores na arena |
| De "Três regras" | `tres-regras: audio.py` | `pedra_arrasta`, `pancada`, `chama`, `olho`, `correndo`; trilhas `sala` (sino de pedra) e `ciranda` (três tempos, para na palavra) |
| De "A corrida" | `corrida-area51: audio.py` | trilhas por lugar (marcha, mistério, treino, torre, general, faroeste, noite, sofá, clímax, estúdio) e a câmera viajando (`ar`, um sopro por viagem); em `tools/sons_cena.py`, `passo_areia` e `nuvem_som` (poeira que sobe) |
| Multidão | `vozes/` | apagar o fogo, bravos, curiosos, festa, susto, chamado do velho, viva; outras com `tools/voz_guia.py coro` |
