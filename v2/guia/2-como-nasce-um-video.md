# 2. Como nasce um vídeo

Do tema ao post, com o que cada um faz, o que olhar antes de aprovar e onde fica cada arquivo.

## O caminho inteiro

| Etapa | Quem faz | O que sai | Aprovação |
|---|---|---|---|
| 1. Pedido | você | obra, arco, recorte e objetivo | |
| 2. Ideias | Claude | 10 opções numeradas | você escolhe |
| 3. Roteiro | Claude | os 7 itens da entrega | **Trava 1** |
| 4. Personagens e plano | Claude | a folha do elenco e a tabela frase × ação | **Trava 2** |
| 5. Voz | você | a narração, gerada no Google AI Studio | |
| 6. Cena piloto | Claude | 3 a 6 s prontos, só se houver roupa, pose ou efeito novo | **Trava 2,5** |
| 7. Prévia | Claude | uma imagem por frase e três por plano | **Trava 3** |
| 8. Som, render e legenda | Claude | o MP4 pronto | **Trava 4** |
| 9. Finalizar | Claude | capas, legenda, hashtags e pastas | você publica |
| 10. Depois de publicado | os dois | a curva de retenção vira regra nova | |

**Por que tantas travas?** Trocar uma frase no roteiro é rápido. Trocar depois do vídeo pronto obriga a refazer a voz, as cenas e o render, que sozinho leva de 20 a 26 minutos. Cada trava pega o erro enquanto ele ainda é barato.

## O que olhar antes de aprovar

### O roteiro (Trava 1)
- A primeira frase mostra alguém **fazendo algo absurdo**? Sem data, sem nome, sem "você sabia".
- Dá para **desenhar** cada frase? Se não dá, ela está explicando demais.
- Cada parágrafo **emenda** no anterior, ou parece uma lista de fatos?
- Está claro o que é fato, teoria, lenda e opinião?
- Lido em voz alta, sem correr, ele passa de 70 segundos?
- A última frase dá vontade de responder?

### Os personagens (Trava 2)
- Dá para reconhecer cada um **de longe**, só pela cor e pelo acessório?
- Cabeça branca redonda, dois olhos ovais em pé, luva sem dedos, tronco com a mesma altura em todos os giros?
- Lembra a obra **sem copiar** ninguém?

### A prévia (Trava 3)
- Cubra o texto. Só com as imagens, dá para entender a história?
- Cada frase tem a sua ação, no momento da palavra?
- Algum rosto está cortado, na borda ou atrás da legenda?
- Todo mundo está com o pé no chão e com sombra?

### O vídeo pronto (Trava 4)
- Assista **no celular**, uma vez com som e outra sem.
- A voz está sempre na frente da trilha e dos efeitos?
- Em algum momento dá vontade de pular?
- Ele corta na última palavra, sem sobra?

## A anatomia do roteiro

Cinco partes, com os tempos de um vídeo de 80 segundos. Os exemplos são do vídeo aprovado.

| Parte | Tempo | Para que serve | Exemplo |
|---|---|---|---|
| **1. Abertura** | 0 a 3 s | a ação absurda já acontecendo; a consequência fecha a frase | "Ele queimou um ano inteiro de arroz de propósito, e agora a vila toda corre pra cima dele." |
| **2. Contexto mínimo** | até 15 s | só o que falta para entender o jogo | "Dez minutos antes, está todo mundo na praia, montando uma festa." |
| **3. Desenvolvimento** | 15 a 58 s | blocos de 8 a 12 s, cada um com a sua virada; a história vira contra o herói perto dos 22 s | "O neto se desespera: vô, é tudo que a gente tem!" |
| **4. Virada ou clímax** | 58 a 70 s | o que justifica assistir até o fim | "Leva tudo, e não tem ninguém em casa." |
| **5. Encerramento** | até o fim | o que é fato ou lenda, o dado final e o gancho para comentar | "E o homem que pagou por esse muro?" |

**O molde do vídeo aprovado** é o do azarão com um mecanismo escondido: alguém faz uma coisa absurda, todo mundo fica contra, e uma explicação simples, comparada com algo de casa, prova que ele estava certo. Aqui, o tsunami é a água balançando na banheira. Três das cinco referências estudadas seguem esse mesmo molde.

**Micro-virada** é qualquer mudança que renova a atenção: uma pose nova, uma reação no rosto, a câmera que se aproxima, um lugar diferente ou uma informação que contraria a anterior.

O roteiro completo, nos 7 itens, está em [3. Exemplo de entrega](3-exemplo-de-entrega.md).

## O que o Claude confere sozinho

Estas ferramentas rodam dentro da pasta do vídeo. Elas não substituem o olho, mas pegam o que cansa procurar.

| Ferramenta | O que ela procura |
|---|---|
| `script_check.py` | palavras, duração, blocos longos, passagens secas entre parágrafos e frases difíceis de mostrar |
| `ritmo.mjs` | poses que não param, partes demais se mexendo juntas, corte seco fora do lugar |
| `qa_layout.mjs` | rosto cortado ou coberto, personagem flutuando, texto em cima de rosto |
| `frase_sheet.py` | monta a folha com uma imagem por frase |
| `triptych.py` | monta a folha com começo, meio e fim de cada plano |
| `cotovelos.mjs` e `camera_check.mjs` | cotovelo que salta e tranco de câmera |
| `lookmatch.py` | brilho, contraste e cor comparados com o vídeo aprovado |
| `dup_scenes.py` | cena parecida com a de um vídeo anterior |
| `revisao.py` | o vídeo pronto: duração, corte final, volume, legenda, clarões, capa e textos |
| `retencao.py` | depois de publicado, liga cada queda da curva ao plano e à frase |

Estão todas em [`kit/tools/`](../skill/animezorde-v2-studio/kit/tools/).

## A pasta de um vídeo

Cada vídeo mora em `~/shorts-v2/<nome>/`.

| Arquivo ou pasta | O que é |
|---|---|
| `roteiro.txt` | a fala limpa, um parágrafo por bloco |
| `voice.wav` | a narração |
| `web/story.js` | o filme: planos, câmera, luz e personagens de cada quadro |
| `web/world.js` | os cenários 3D |
| `web/arroz.js` | os desenhos da história (num vídeo novo, o arquivo leva o nome dela) |
| `web/boneco.js` | o boneco: corpos, roupas, cabelos e objetos de mão |
| `audio.py` | a trilha e os efeitos, criados em código |
| `work/` | tempos de cada frase, plano de cenas, legenda e som mixado |
| `stills/` | prévias e folhas de conferência |
| `frames/` | os quadros do filme |
| `out/` | o MP4 |
| `final/` | capas e texto do post |

## Quando algo sai errado

Cada correção pedida vira uma **regra geral**, com um teste que pega o mesmo erro no próximo vídeo. É assim que o padrão melhora. O mapa dos erros, em nove famílias, está na Parte 3 do [padrão de qualidade](../skill/animezorde-v2-studio/references/padrao-de-qualidade.md).

---

**Anterior:** [1. Comece aqui](1-comece-aqui.md) · **Próximo:** [3. Exemplo de entrega](3-exemplo-de-entrega.md)
