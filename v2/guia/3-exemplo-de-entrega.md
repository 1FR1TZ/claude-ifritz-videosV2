# 3. Exemplo de entrega: os 7 itens

Todo roteiro do v2 chega neste formato, nesta ordem. O exemplo usa a história do vídeo aprovado.

**O que é real aqui:** a fala, os ganchos, as cenas e os sons são os do vídeo. A direção da voz, a capa, a legenda, as hashtags e a continuidade foram escritas para este guia e ainda não passaram pelo dono do canal.

**O que mudou depois deste vídeo:** hoje o corte é limpo, sem fusão, a câmera viaja pelo cenário e o fim traz uma pergunta em tom de conversa. O formato dos 7 itens é o mesmo. Para ler a fala de um vídeo de anime, na pasta da skill: `python3 kit/video.py le akira-slide roteiro.txt`.

---

## 1. Título interno

O velho que queimou a colheita · `lenda`, com a parte real separada no fim

## 2. Ganchos (2 primeiros segundos)

- **A) Ele queimou um ano inteiro de arroz de propósito, e agora a vila toda corre pra cima dele.** ← escolhido: a ação absurda já está na tela no primeiro quadro, e a última pergunta do vídeo volta para ela
- B) Se o mar fugir de você, não vai olhar. Corre pro outro lado.
- C) Quatrocentas pessoas subiram o morro pra parar um velho, e é só por isso que estão vivas.

## 3. Capa (até 5 palavras)

- **Principal:** ELE QUEIMOU TUDO · etiqueta "LENDA DO JAPÃO"
- **Centralizada:** O MAR FUGIU

A etiqueta também tem de dizer a verdade. Como a cena da multidão é lenda, ela não leva "HISTÓRIA REAL".

## 4. Roteiro completo

### 4.1 Fala limpa

É só isto que se cola no Google AI Studio (<https://aistudio.google.com/generate-speech>), voz **Puck**:

> Ele queimou um ano inteiro de arroz de propósito, e agora a vila toda corre pra cima dele.
>
> Dez minutos antes, está todo mundo na praia, montando uma festa. O chão treme, e ninguém liga.
>
> Só que, do morro, ele vê o mar indo embora. Os barcos encalham, e todo mundo corre pra olhar.
>
> Ele grita lá de cima. Ninguém escuta. Então põe fogo na única coisa que dá pra ver da praia. O neto se desespera: vô, é tudo que a gente tem!
>
> Aí o sino toca, e quatrocentas pessoas sobem gritando: apaga isso! Mas ele não deixa. Está contando cabeças. Quando a última avó chega, ele aponta pro mar.
>
> Ele sabia: tsunami é o oceano inteiro balançando, feito água na banheira. Se a parte baixa chega primeiro, a praia seca. Logo atrás vem a alta.
>
> Quando eles se viram, o mar voltou, mais alto que os telhados. Leva tudo, e não tem ninguém em casa.
>
> Essa é a lenda. Na vida real, estava escuro, e o fogo mostrou o caminho. Depois, ele gastou a fortuna num muro gigante. Noventa e dois anos depois do fogo, o mar voltou, e o muro segurou.
>
> E o homem que pagou por esse muro?

Instrução de estilo:

```text
Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final
```

### 4.2 Direção da voz (não colar no gerador)

| Trecho | Ênfase ou pausa |
|---|---|
| "de propósito" | peso na palavra, sem parar antes do "e agora" |
| "e ninguém liga" | seco, quase dando de ombros |
| "vô, é tudo que a gente tem!" | aflito, sem imitar criança |
| "Está contando cabeças." | mais baixo e mais devagar; respira depois |
| "Ele sabia:" | segura um instante antes de explicar |
| "e não tem ninguém em casa" | alívio, quase sorrindo |
| "e o muro segurou" | firme, com ponto final claro |
| "E o homem que pagou por esse muro?" | sobe no fim e corta |

### 4.3 Imagem e edição, bloco a bloco

`[ANATOMY LOCK - 2.5D MODULAR]` · `[OVERLAP & LAYER LOCK - Z-ORDER]` · `[PACING]`: poses de 0,6 a 1,2 s, uma ou duas partes em movimento por vez, explosão só nos picos.

| Bloco e tempo | FALA (OFF), começo | VISUAL / CENA e micro-virada | SFX | Peças do banco | Corte |
|---|---|---|---|---|---|
| **1** · 0 a 5,4 s | Ele queimou um ano inteiro… | Tocha na pilha, o fogo sobe e a câmera foge. **Virada:** dezenas de moradores correm na direção dele | fogo pegando no quadro 1; passos e gritos | `velho`, `tocha`, `pilha`, `labareda`, `m1` a `m8` com `balde` | fusão |
| **2** · 5,4 a 11,5 s | Dez minutos antes… | Praia com lanternas, tambor e dança. **Virada:** o chá treme na xícara, e um morador dá de ombros | tambor no ritmo da trilha; tremor grave; louça | `lanterna`, `tambor`, `xicara`, `k1` | fusão |
| **3** · 11,5 a 17,3 s | Só que, do morro… | Ele cobre os olhos com a mão e se assusta. A câmera voa até a praia. **Virada:** o mar recua, os barcos tombam e todo mundo corre para lá, rindo | água indo embora; madeira batendo; passos na água | `casa`, `mar`, `barco`, `peixeSalta` | fusão |
| **4** · 17,3 a 27,5 s | Ele grita lá de cima… | Ele vira um pontinho no morro, e na praia ninguém nota. Põe fogo na colheita. **Virada:** o neto chora, e ele acende a segunda pilha | grito que some na distância; fogo grande | `velho`, `neto`, `tocha`, `queima` | fusão |
| **5** · 27,5 a 38,2 s | Aí o sino toca… | O sino chama, a multidão sobe furiosa e ele barra a passagem. **Virada:** números pulam sobre as cabeças, de 393 a 400. A última é a avó, carregada nas costas | sino de bronze; passos; um toque por cabeça, cada vez mais agudo | `sino`, `monge`, `numero`, `carregando`, `avo` | fusão |
| **6** · 38,2 a 47,7 s | Ele sabia: tsunami é… | Um mar com um barquinho balança. **Virada:** a câmera abre, e era a banheira do velho. Depois, a praia em corte: seca primeiro, e a parte alta vem atrás | água de um lado para o outro; mergulho; tremor subindo | `banheira`, `banho`, `corte` | fusão |
| **7** · 47,7 a 54,0 s | Quando eles se viram… | Todos se viram ao mesmo tempo, e a onda passa dos telhados. **Virada:** dentro da casa inundada só boia a xícara do começo, inteira | água crescendo; dois tambores; estouro; tudo abafado | `onda`, `casa`, `fundo`, `bolhas` | fusão (é o clímax: aqui caberia corte seco) |
| **8** · 54,0 a 66,1 s | Essa é a lenda… | A história vira um rolo de pintura, que se fecha. **Virada:** no breu, as fogueiras acendem uma a uma e mostram o caminho. Depois, as moedas, o muro, os 92 anos e a onda que bate e para | papel; fogueiras; moedas; obra; pancada no muro | `rolo`, `olhos`, `maoMoedas`, `moeda`, `muro` | fusão |
| **9** · 66,1 a 68,2 s | E o homem que pagou… | O velho com a tocha apagada, que se acende: é o primeiro quadro do vídeo | faísca e corte | `velho`, `tocha` | corta na última palavra |

Os 39 planos, um por um, estão em [plano a plano](../modelo/plano-a-plano.md).

### 4.4 Duração e palavras

202 palavras · cerca de 71 s na voz Puck. A prévia, com a voz-guia, tem 68 s.

## 5. Legenda do post

Ele queimou a própria colheita, e a vila inteira subiu atrás dele. 🔥🌊 Você correria pro morro ou ficaria olhando o mar? Conta aqui 👇

## 6. Hashtags

`#animezorde` `#lendas` `#japao` `#historia` `#curiosidades`

## 7. Publicação e continuidade

- **Janela:** hipótese para testar, já que não há dados do perfil: quinta-feira, às 19h (horário de Brasília). Compare com os últimos vídeos antes de decidir.
- **Próximo:** "No Japão tem uma pedra que manda você não construir casa dali pra baixo." `[VERIFICAR]` lugar, data e texto da pedra antes do roteiro.

---

## De onde vieram os fatos

É assim que o canal separa lenda e fato antes de escrever:

| No roteiro | Situação | Fonte |
|---|---|---|
| Queimou o arroz, o mar recuou, a vila subiu, cerca de 400 salvos | lenda literária de 1897 | [Lafcadio Hearn](https://sacred-texts.com/bud/gbf/gbf02.htm) |
| Os fogos foram acesos no escuro, para mostrar o caminho | documentado, 1854 | [Governo do Japão](https://www.gov-online.go.jp/pdf/hlj/20221101/hlj202211_24-25_Japans_Initiatives_to_Promote_Tsunami_Preparedness.pdf) |
| Pagou o muro do próprio bolso | documentado, obra de 1855 a 1858 | [Hiromura Embankment](https://en.wikipedia.org/wiki/Hiromura_Embankment) |
| O mar voltou 92 anos depois, e o muro segurou | documentado, 1946; protegeu a maior parte da vila | [The Watchers](https://watchers.news/epicenter/a-soy-sauce-maker-used-fire-to-guide-villagers-through-japans-1854-tsunami-then-funded-a-seawall-that-protected-most-of-hiro-in-1946/) |
| O chá, os baldes, os gritos e a fala do neto | dramatização | |

Houve mortes nos dois tsunamis. Por isso o roteiro diz "o muro segurou", e não "ninguém morreu".

## Num tema de anime, o que muda

- O **bloco 1** é uma frase só, que qualquer pessoa entende sem conhecer o anime.
- O **bloco 2** diz a obra e o arco em uma frase, para quem não lembra.
- O **bloco 8** separa o que está no mangá, o que só existe no anime e o que é teoria dos fãs.
- Se a virada revela algo importante, o roteiro leva `[AVISO DE SPOILER]` antes dela.
- O personagem da obra é citado na fala e na legenda. Na tela, aparece um boneco nosso, com roupa e cenário do mesmo tipo.

---

**Anterior:** [2. Como nasce um vídeo](2-como-nasce-um-video.md) · **Próximo:** [4. Usar em outro canal](4-usar-em-outro-canal.md)
