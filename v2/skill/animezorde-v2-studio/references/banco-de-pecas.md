# Banco de peças: o que já existe para montar uma cena

O roteiro prefere estas peças. O que não está aqui é peça nova: sai apontada no roteiro, é criada na biblioteca e passa pela Trava 2 antes das
cenas. Como usar cada uma está em `motor.md`; como elas ficam na tela, em `modelo-aprovado/elenco.jpg` e `quadros.jpg`.

## Personagem (`web/boneco.js`)
| Peça | Opções |
|---|---|
| Corpo | `adulto`, `forte`, `mulher`, `velho`, `menino`, `avo` |
| Roupa | quimono (cor, gola e faixa livres), casaco longo (`haori` + `barra`), toalha; estampa `listra`, `ponto`, `ponto2`; remendo `rem` |
| Cabelo e cabeça | `coque`, `coquinho`, `curto`, `tigela`, `mulher`, `avo`, `lenco`, `chapeu`, `careca`; faixa na testa (`fita`), barba, bigode, sobrancelha grossa |
| Elenco do vídeo aprovado (`E`) | `velho`, `neto`, `moco`, `avo`, `monge`, `banho`, crianças `k1` e `k2`, moradores `m1` a `m8` |
| Pose | em pé, de costas, correndo de frente, andando ou correndo de perfil, ajoelhado; braços para qualquer ponto; inclinação do corpo e da cabeça; carregando outro nas costas (`carregando`) |
| Expressão | `neutral`, `stern`, `grin`, `laugh`, `smile`, `smile_closed`, `whistle`, `nervous`, `shock`, `relief`, `relief_open`, `dazed`, `pained`, `lick`, `proud`, `angry`, `sad`, `determined`, `cry`, `scared`, `grito`, `bufa` |
| Reação | `gota`, `veia`, `lagrimas` |
| Objeto na mão | `tocha`, `balde`, `xicara`, `baqueta`, `lampiao`, `vara`, `peixe`, `barquinho` |

**Falta para tema de anime e mangá:** uniforme escolar, roupa ninja, camisa e calça, jaleco, armadura, cabelo comprido solto, espada, caderno, bola,
cadeira. A primeira história que precisar cria a peça, e ela fica no banco.

## Cenário
| Peça | Onde | Nomes |
|---|---|---|
| Natureza e vila | `web/base.js` | `ceu`, `feixes`, `casa` (telhado de palha ou de telha), `pilha` e `queima`, `barco`, `pinheiro`, `lanterna`, `sino`, `tambor`, `torii`, `mar` e `mexeMar`, `onda` e `ondaPos` |
| Textura | `web/base.js` | `pincel` (pincelada visível em qualquer cor) |
| Cenários prontos do vídeo aprovado | `web/world.js` | `costa` (morro, vila, praia e mar), `banheira`, `corte` (terra e mar em corte), `fundo` (casa inundada), `muro`, `rolo` |
| Luzes prontas | `web/story.js` | `crep`, `fogoF`, `tarde`, `tardeF`, `noite`, `breu`, `banho`, `corte`, `fundo`, `manha`, `tempo`, `rosa`, `rolo` |
| Modelos 3D Kenney | `v2/assets/kenney/` no repositório | natureza, cidade, bairro, ruas, castelo, vila medieval, móveis, comida |
| Imagem do usuário | `web/imagens.js` | placa, página, wallpaper ou quadro de abertura como fundo de transição |

## Efeito
| Peça | Onde | Nomes |
|---|---|---|
| Contínuos | `web/fx.js` | `energia`, `raio`, `relampago`, `fogo`, `fumaca`, `aura`, `brilhos`, `velocidade` (radial ou reta, em tela cheia) |
| De uma vez | `web/fx.js` | `explosao`, `poeira`, `impacto`, `onda` |
| Cartões do vídeo aprovado | `web/arroz.js` | `labareda`, `halo`, `somSino`, `rolo`, `respingo`, `bolhas`, `peixeSalta`, `moeda`, `maoMoedas` (close da luva), `numero`, `olhos` (no escuro) |
| Reforço de movimento | `web/anim.js` | `golpeT`, `achata`, `balanco`, `tremor`, `entra` |

## Câmera e passagem
Aproximação lenta, deslize, voo entre lugares (`via`), inclinação, tremor de impacto, desfoque de fundo; fusão de 8 quadros em toda troca, e corte seco
(`seco: true`) na abertura e no clímax.

## Som
| Peça | Onde | Nomes |
|---|---|---|
| Golpe e corpo | `tools/sons.py` | `impacto3`, `golpe_ar`, `swell`, `passo`, `pouso` |
| Um para cada efeito | `tools/sons.py` | `carga`, `disparo`, `explosao_som`, `relampago_som`, `poeira_som`, `fogo_som`, `fumaca_som`, `aura_som`, `brilho_som`, `onda_som`, `velocidade_som` |
| Trilha por clima | `tools/sons.py` | `tema`: `shonen`, `misterio`, `comedia`, `drama`, `japones` |
| Do vídeo aprovado | `audio.py` | `fogo_grande`, `acende`, `passos`, `taiko`, `sino_bronze`, `tremor_terra`, `louca`, `agua`, `respinga`, `ar`, `madeira`, `moeda_som`, `grilos`, `passarinho`, `plim` |
| Multidão | `vozes/` | apagar o fogo, bravos, curiosos, festa, susto, chamado do velho, viva; outras com `tools/voz_guia.py coro` |
