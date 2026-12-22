# Entrega: comando "finalizar"

Quando o usuário disser **finalizar**, faça tudo abaixo na ordem. As regras de capa, legenda do post, pastas e nomes estão em `padrao-de-qualidade.md`, 1.9; aqui fica só
o como fazer.

## 0. Revisão pré-publicação
`python3 tools/revisao.py "out/<Título>.mp4" --entrega final`: sem nenhum vermelho (duração, corte final, blocos, cortes secos, volume, legenda, imagem, clarões, capas,
texto e nomes de arquivo). Os amarelos que sobrarem vão no resumo.

## 1. Capas (1080×1920, até 5 palavras)
1. Fundo sem legenda e com o assunto na metade de baixo: `CAMOVR='{"pos":[...],"look":[...],"fov":44}' node render.mjs final/bg1 "<quadro>"`.
2. Texto: `tools/cover_lib.py`, com `cover(fundo, saída, [("TEXTO", "white"), ("IMPACTO", "impact")], "ETIQUETA", centro=False)`.
   - **Principal:** a mais chamativa (etiqueta vermelha, ex.: "HISTÓRIA REAL", "TEORIA", "BASTIDORES"). A etiqueta diz a verdade: teoria não leva "HISTÓRIA REAL".
   - **Alternativa:** outro ângulo do tema ou a versão centralizada.
3. Olhe as duas antes de salvar. A primeira capa do v2 vai para o usuário aprovar o estilo.

## 2. Texto do post (`Hashtags e Títulos - <Título>.txt`)
```
Capa: <até 5 palavras> · Legenda: <1 ou 2 linhas, com pergunta aberta e convite> · Hashtags: <3 a 6>

Ganchos: A) … (usado) · B) … · C) …
Janela: <com dados do perfil; sem dados, "hipótese para testar: …, horário de Brasília">
Próximo: <gancho do próximo episódio ou da série>
```
A legenda, as hashtags e a continuidade são as da entrega em 7 itens, já aprovadas; só muda o que o vídeo pronto pedir.

## 3. Pastas (OneDrive e Google Drive)
- **No primeiro "finalizar" do v2:** perguntar se os vídeos novos vão para as pastas do canal ou para pastas só do v2.
- **Antes de salvar:** listar cada pasta de destino. Não duplicar e nunca sobrescrever sem conferir.
- **OneDrive** (computador do usuário): mandar cada arquivo com SendUserFile para obter o `file_uuid` e gravar com `device_commit_files` nas subpastas de `Animezorde`, no
  OneDrive dele (achar o caminho listando as pastas). Se o computador não estiver conectado, avisar: o usuário sobe por conta própria.
- **Google Drive** (`ANIMEZORDE › Vídeos Animados`), tudo menos o vídeo: binários com `create_file`, usando `base64Content: sha256:<hash>:<caminho>` e
  `disableConversionToGoogleType: true`, a partir do diretório de trabalho; o `.txt` com `textContent`; limite de ~7 MB por arquivo. O conector não troca o conteúdo de um
  arquivo: para substituir, criar o novo e mandar o antigo para a lixeira.

## 4. Repositório do v2 (`1FR1TZ/claude-ifritz-videosV2`, público)
Só com a autorização do usuário para aquele envio, e só conteúdo livre. O vídeo entra em `v2/videos/NN-slug/`: `web/*.js` do vídeo, `audio.py`, `roteiro.txt`, `work/` leve e
`entrega/` (capas e texto). O MP4 passa de 50 MB: perguntar antes se ele vai. Nada do repositório antigo é copiado para cá.

## 5. Biblioteca do v2
- `python3 tools/dup_scenes.py add <slug>`: guarda os planos do vídeo, para a checagem de cenas repetidas dos próximos.
- `python3 tools/catalogo_cenarios.py`: atualiza a folha dos cenários aprovados.
- **Peça nova** (roupa, cabelo, objeto, pose, cenário, efeito, som) volta para o `kit/` desta skill e entra no `banco-de-pecas.md`. As cores e o elenco de cada vídeo ficam no
  projeto dele, e o vídeo aprovado continua sendo o exemplo do kit. Testar com `bash kit/setup.sh /tmp/teste` e um render de 2 quadros.

## 6. Regras e pacote
- **Regra nova:** cada correção pedida neste vídeo vira regra geral na família certa (`padrao-de-qualidade.md`, Parte 5), com uma linha no Histórico.
- **Project:** se a regra mudou o que o usuário vê, atualizar também `claude/PADRAO_DE_VIDEO.md`.
- **Pacote:** a pasta `animezorde-v2-studio` inteira num zip, `animezorde-v2-studio.skill`, enviado ao usuário.

## 7. Resumo
Terminar com um resumo curto do que foi salvo e onde, com o que ficou pendente.

## 8. Depois de publicado
Se o usuário mandar a curva de retenção (2 a 3 dias depois): `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"` (ou um CSV) → `out/retencao.md` e
`stills/retencao.jpg`, com a queda no gancho e as quatro maiores quedas (plano e frase de cada uma). A causa de cada queda vira regra pela Parte 5 do padrão.
