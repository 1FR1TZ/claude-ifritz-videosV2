# 4. Usar em outro canal

O método serve para qualquer canal de histórias curtas: anime, história, ciência, lendas. O que muda é o nome, o assunto, a voz e o elenco.

**Antes de tudo:** o boneco, os cenários, os textos e o vídeo modelo são do dono do canal. Combine com ele antes de publicar com essas peças em outro perfil. As peças de terceiros (modelos 3D, fontes, código aberto) têm licença própria, em [LICENCAS.md](../../LICENCAS.md).

## O que trocar

| Onde | O que mudar |
|---|---|
| [`PROMPT_MESTRE.md`](../PROMPT_MESTRE.md), título e seção 1 | nome do canal, link do perfil, público, assunto, tom de voz e as séries que você já tem |
| [`PROMPT_MESTRE.md`](../PROMPT_MESTRE.md), seção 5 | a variedade de ideias: a lista de lá é de anime e mangá |
| [`PADRAO_DE_VIDEO.md`](../PADRAO_DE_VIDEO.md), seção 7 | a voz e a instrução de estilo |
| [`SKILL.md`](../skill/animezorde-v2-studio/SKILL.md), as três primeiras linhas e o começo | nome da skill, descrição e nome do canal |
| [`roteiro.md`](../skill/animezorde-v2-studio/references/roteiro.md) e [`padrao-de-qualidade.md`](../skill/animezorde-v2-studio/references/padrao-de-qualidade.md), parte 1.2 | a voz, a instrução de estilo e a velocidade de fala dela |
| [`entrega.md`](../skill/animezorde-v2-studio/references/entrega.md), partes 3 e 4 | as pastas onde os vídeos são salvos e o repositório |
| [`cover_lib.py`](../skill/animezorde-v2-studio/kit/tools/cover_lib.py) | cores e fonte da capa |
| elenco | cores, roupas e acessórios dos seus personagens |

**Trocou a voz? Meça a velocidade.** A Puck gasta 0,32 s por palavra mais 0,65 s de pausa por frase, e é daí que saem as 200 a 225 palavras em até 26 frases. Para outra voz, grave um texto de umas 200 palavras e veja quantos segundos ele leva.

**A skill precisa de um nome só dela.** O `name:` no topo do `SKILL.md` tem de ser igual ao nome da pasta: letras minúsculas, números e hífen. Depois, compacte a pasta inteira:

```bash
cd v2/skill
zip -qrD ../minha-skill.skill minha-skill
```

O jeito mais fácil é pedir ao próprio Claude, dentro do seu Project:

```text
Adapte este padrão para o meu canal. Nome: … · Link: … · Assunto: … · Público: … · Tom: …
Mostre o que vai mudar antes de alterar.
```

## O que manter para o resultado ficar parecido

São as peças que mais pesam no resultado:

1. **A primeira frase.** Concreta, absurda e clara para quem nunca viu a obra.
2. **A virada perto dos 22 segundos** e a explicação só depois da metade.
3. **A câmera viaja** por dentro do cenário a cada 1,5 a 5 segundos, com a imagem entrando na palavra que ela mostra.
4. **Pose firme.** O personagem para de 0,6 a 1,2 s, e só uma ou duas partes se mexem por vez.
5. **Boneco com volume**, que gira de verdade e pisa no chão, com sombra.
6. **Legenda de uma ou duas palavras**, sempre no mesmo lugar.
7. **Voz na frente de tudo.**
8. **Fim seco**, na última palavra.

## O que não fazer

- Copiar personagem, roupa-assinatura, símbolo, fala ou marca de outra obra ou de outro criador.
- Desenhar pessoa real com nome.
- Usar som, imagem ou código sem licença que permita uso comercial.
- Vender teoria como fato.

---

**Anterior:** [3. Exemplo de entrega](3-exemplo-de-entrega.md) · **Próximo:** [5. Dúvidas e glossário](5-duvidas-e-glossario.md)
