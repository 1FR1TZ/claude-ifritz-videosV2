# v2: mapa da pasta

Está chegando agora? Vá direto para o **[guia, parte 1: Comece aqui](guia/1-comece-aqui.md)**.

## Guia (para gente)

| Documento | O que tem |
|---|---|
| [1. Comece aqui](guia/1-comece-aqui.md) | montar no Claude, gravar a voz e rodar no computador |
| [2. Como nasce um vídeo](guia/2-como-nasce-um-video.md) | as etapas, o que olhar antes de aprovar e a pasta de cada vídeo |
| [3. Exemplo de entrega](guia/3-exemplo-de-entrega.md) | um roteiro completo, nos 7 itens |
| [4. Usar em outro canal](guia/4-usar-em-outro-canal.md) | o que trocar e o que manter |
| [5. Dúvidas e glossário](guia/5-duvidas-e-glossario.md) | perguntas comuns, erros e termos |

## Vídeos prontos

| Arquivo | O que é |
|---|---|
| [`kit/videos/LEIA-ME.md`](skill/animezorde-v2-studio/kit/videos/LEIA-ME.md) | os dez vídeos de anime já finalizados: o que há em cada um e o comando para reabrir |
| [cenários](skill/animezorde-v2-studio/kit/videos/akira-slide/cenarios.jpg) e [elenco](skill/animezorde-v2-studio/kit/videos/akira-slide/elenco.jpg) do mais novo | "Akira Slide", ponto de partida do próximo |

## Vídeo modelo (22/12/2026)

| Arquivo | O que é |
|---|---|
| [`modelo/o-velho-que-queimou-a-colheita.mp4`](modelo/o-velho-que-queimou-a-colheita.mp4?raw=true) | o vídeo aprovado, em 720×1280 (o link baixa o arquivo) |
| [`modelo/plano-a-plano.md`](modelo/plano-a-plano.md) | os 39 planos: fala, cena, luz e câmera. O corte em fusão dele não se usa mais |
| [quadros](skill/animezorde-v2-studio/references/modelo-aprovado/quadros.jpg) e [elenco](skill/animezorde-v2-studio/references/modelo-aprovado/elenco.jpg) | as imagens que servem de comparação |

## Regras (para o Claude e para quem quer o detalhe)

| Documento | O que tem |
|---|---|
| [`PROMPT_MESTRE.md`](PROMPT_MESTRE.md) | as instruções do canal: papel, duração, estrutura, integridade editorial e a entrega em 7 itens |
| [`PADRAO_DE_VIDEO.md`](PADRAO_DE_VIDEO.md) | as travas, o boneco em números, luz, ritmo, legenda, som e voz |
| [`SHORT_AI_BLUEPRINT.md`](SHORT_AI_BLUEPRINT.md) | o dossiê das 5 referências, medido quadro a quadro: retenção, corte, câmera e som |

## Skill e motor

| Arquivo ou pasta | O que é |
|---|---|
| [`animezorde-v2-studio.skill`](animezorde-v2-studio.skill?raw=true) | a skill pronta para instalar no Claude |
| [`skill/animezorde-v2-studio/`](skill/animezorde-v2-studio/) | a mesma skill, aberta: o passo a passo ([`SKILL.md`](skill/animezorde-v2-studio/SKILL.md)), as referências e o **kit** (motor, boneco, cenários, efeitos, sons e conferências) |
| [`banco-de-pecas.md`](skill/animezorde-v2-studio/references/banco-de-pecas.md) | tudo o que já existe para montar uma cena |
| [`motor.md`](skill/animezorde-v2-studio/references/motor.md) | como o motor funciona, para quem vai mexer no código |
| [`padrao-de-qualidade.md`](skill/animezorde-v2-studio/references/padrao-de-qualidade.md) | todos os valores, as travas e o mapa de erros |
| `assets/kenney/` | modelos 3D livres: natureza, cidade, bairro, ruas, castelo, vila medieval, móveis e comida |

## O que vale, em ordem

1. O que o dono do canal disser na conversa.
2. O `PROMPT_MESTRE.md`.
3. O `PADRAO_DE_VIDEO.md`: as travas e os vídeos aprovados.
4. O `SHORT_AI_BLUEPRINT.md`.
5. A skill.

Entre duas regras, vale a mais recente. Em dúvida de ritmo, corte, retenção ou anatomia, valem o dossiê e as travas. Quem trabalha dentro do Project do canal segue a versão de lá, que é a mais atual.

## Para quem for atualizar esta pasta

1. Mude os arquivos dentro de `skill/animezorde-v2-studio/`.
2. Confira: `python3 v2/skill/animezorde-v2-studio/kit/conferir.py`. Ele diz se falta algum arquivo citado, se as instruções estão iguais nos dois lugares e se nada do modelo antigo voltou.
3. Gere o pacote de novo, a partir da raiz do repositório:

   ```bash
   cd v2/skill && rm -f ../animezorde-v2-studio.skill && zip -qrD ../animezorde-v2-studio.skill animezorde-v2-studio -x '*__pycache__*'
   ```

4. Vídeo finalizado entra na própria skill, num arquivo só: `python3 kit/video.py guarda <pasta do projeto> <nome>`. A skill aceita no máximo 200 arquivos e 30 MB sem compressão, e o `conferir.py` mede os dois.

As skills `animated-short-studio` e `cartoon-audio-short` são do modelo antigo e não entram aqui.
