# Entrega: comando "finalizar"

Quando o usuário disser **finalizar**, faça tudo abaixo na ordem. As regras de capa, legenda do post, pastas e nomes estão em `padrao-de-qualidade.md`, 1.9; aqui fica só
o como fazer.

## 0. Revisão pré-publicação
`python3 tools/revisao.py "out/<Título>.mp4" --entrega final`: sem nenhum vermelho (duração, corte final, blocos, cortes secos, volume, legenda, imagem, clarões, capas,
texto e nomes de arquivo). Os amarelos que sobrarem vão no resumo.

## 1. Capas (1080×1920, até 5 palavras)
1. **Fundo:** cada capa é uma cena própria, montada nos cenários do vídeo, num `web/capas.js` (exemplos: `akira-slide: web/capas.js`, `transformacao: web/capas.js`, `chidori: web/capas.js` e `kamehameha: web/capas.js`), sem legenda e com o assunto na metade de baixo. Render em 1,5×, para a borda sair
   lisa: `INIT='{"CAPA":"capa1"}' NOHUD=1 SCALE=1.5 node render.mjs final/bg1 "0"`. O `state()` do `story.js` troca a cena quando existe `window.CAPA`. Enquanto o vídeo final renderiza, a capa se monta numa cópia da pasta (cada pedaço
   do render relê o `web/`): `tar` sem `frames`, `stills` e `out`, e os links `node_modules` e `web/assets` refeitos.
2. **Texto:** `tools/cover_lib.py`, com `cover(fundo, saída, [("TEXTO", "number"), ("RESTO", "white")], "OBRA", centro=False)`. Número ou palavra de impacto enorme em amarelo (`number` ou `impact`), frase em
   branco e etiqueta vermelha com o nome da obra.
   - **Principal:** a ação do gancho, com quem o vídeo segue grande e de frente para a lente.
   - **Alternativa:** outro ângulo do tema, em geral a virada, na versão centralizada.
   - Explosão ou céu importante atrás do título: `veu=0.6`, para o escurecido do topo não esconder. Quadro parado não tem o movimento: pedaços grandes e perto da câmera (torre, pedra) contam que explodiu.
   - O título não encosta no cabelo nem no chapéu de ninguém: baixar o assunto (olhar da câmera mais alto) ou abrir a lente.
3. Olhe as duas antes de salvar, inteiras e em miniatura (recorte 3:4, de 240 a 1680 px). Sombra que no vídeo passa rápido vira mancha na capa parada; gente pela metade na beirada sai ou entra inteira;
   placa à noite ganha luz própria.

## 2. Texto do post (`Hashtags e Títulos - <Título>.txt`)
```
Capa: <até 5 palavras> · Legenda: <1 ou 2 linhas, com pergunta aberta e convite> · Hashtags: <5>

Ganchos: A) … (usado) · B) … · C) …
Janela: <com dados do perfil; sem dados, "hipótese para testar: …, horário de Brasília">
Próximo: <gancho do próximo episódio ou da série>
```
A legenda, as hashtags e a continuidade são as da entrega em 7 itens, já aprovadas; só muda o que o vídeo pronto pedir.

## 3. Pasta do vídeo (OneDrive)
- **Decidido pelo usuário em 24/12/2026:** o vídeo final e as duas capas (servem também para os Shorts) vão para o OneDrive, em `Animezorde`, pastas `Vídeos` e `Capas`. O texto do post fica na conversa. Nada vai para o Google Drive. Não perguntar de novo.
- **Antes de salvar:** listar a pasta. Não duplicar e nunca sobrescrever sem conferir. Se o vídeo já entregue precisar de conserto, o certo entra com ` - definitivo` no nome, e o usuário apaga o outro.
- **Como:** mandar o MP4 e as capas com SendUserFile para obter o `file_uuid` e gravar com `device_commit_files` (achar o caminho listando as pastas). Se o computador não estiver conectado, avisar: o usuário sobe por conta
  própria.

## 4. Repositório do v2 (`1FR1TZ/claude-ifritz-videosV2`, público)
Só com a autorização do usuário para aquele envio, e só conteúdo livre. A exceção é o `PADRAO_DE_VIDEO.md`, que entra na rotina da parte 6. O vídeo entra em `v2/videos/NN-slug/`: `web/*.js` do vídeo, `audio.py`, `roteiro.txt`, `work/` leve e
`entrega/` (capas e texto). O MP4 passa de 50 MB: perguntar antes se ele vai. Nada do repositório antigo é copiado para cá.

## 5. Biblioteca do v2
- `python3 tools/dup_scenes.py add <slug>`: guarda os planos do vídeo, para a checagem de cenas repetidas dos próximos. Copiar o `~/shorts-v2/_cenas/<slug>.npz` para `kit/cenas/`.
- **Vídeo guardado:** `python3 kit/video.py guarda ~/shorts-v2/<slug> <slug>` junta o que é só do vídeo em `kit/videos/<slug>/projeto.json.xz` (antes, tirar de `web/` o que sobrou de vídeos antigos; `import './x.js'` solto, sem `from`, também conta como uso). A narração entra junto. Ao lado dele, soltos, `elenco.jpg` e `cenarios.jpg`; o que há de bom para
  reaproveitar vai no `kit/videos/LEIA-ME.md`. O pacote da skill aceita no máximo 200 arquivos e 30 MB **sem compressão** (limite na documentação da plataforma, visto em 29/12/2026): o `conferir.py` mede os dois. Testar com `bash kit/abre_video.sh <slug> /tmp/teste` e comparar alguns
  quadros com os do vídeo final: têm de sair iguais, e o `audio.py` tem de rodar até o fim. O aviso "kit: missing" no render é modelo 3D que falta no `kit/assets-min.tar.gz`: abrir o pacote, juntar o `.glb` (e o `Textures/colormap.png` do kit dele) e fechar de novo. Projeto reaberto que não carrega e só diz `Timeout`: falta um arquivo de `web/`; comparar com a pasta do vídeo.
- `python3 tools/catalogo_cenarios.py`: atualiza a folha dos cenários aprovados.
- **Peça nova** (roupa, cabelo, objeto, pose, cenário, efeito, som) volta para o `kit/` desta skill e entra no `banco-de-pecas.md`. As cores e o elenco de cada vídeo ficam no
  projeto dele, e o vídeo aprovado continua sendo o exemplo do kit. Testar com `bash kit/setup.sh /tmp/teste` e um render de 2 quadros.

## 6. Regras e pacote
- **Regra nova:** cada correção pedida neste vídeo vira regra geral na família certa (`padrao-de-qualidade.md`, Parte 5), com uma linha no Histórico.
- **Padrão de vídeo, no Project e no GitHub** (rotina pedida pelo usuário em 23/12/2026: ao terminar um vídeo ou uma análise, ainda mais quando houve erro):
  1. Ler `claude/PADRAO_DE_VIDEO.md` e baixar `v2/PADRAO_DE_VIDEO.md`. Se estiverem diferentes, juntar antes de mexer.
  2. Cada erro do processo vira uma linha na seção 8: o que deu errado, a regra geral e a etapa em que se confere. Regra que já existe é ajustada, não repetida.
  3. Tirar o que se repete (entre as seções, com as instruções do Project ou com esta skill) e o que venceu. O texto fica em até uns 16 mil caracteres: o que entra tira ou junta algo. As seções 4 e 7
     mantêm o número, porque o dossiê e o guia apontam para elas.
  4. Gravar um arquivo só e usar o mesmo nos dois: `project_write` com `local_path` e um commit apenas desse arquivo. O `version` devolvido pelo `project_write` é o sha256
     do texto; tem de ser igual ao `sha256sum` do arquivo baixado de novo do GitHub.
  5. Dizer ao usuário o que entrou, o que saiu e o que mais no repositório ficou para trás. Os outros arquivos, só com autorização.
- **Pacote:** `python3 kit/conferir.py` tem de dizer "tudo certo" (ele olha também dentro dos vídeos guardados). Depois, a pasta `animezorde-v2-studio` inteira num zip, `animezorde-v2-studio.skill`, enviado ao usuário. **Uma skill salva aceita no máximo 200 arquivos e 30 MB sem compressão** (os modelos 3D vão
  juntos no `kit/assets-min.tar.gz`, e cada vídeo, num `projeto.json.xz`, por causa disso): se passar, juntar ou comprimir arquivos, e tirar primeiro o que se refaz com um comando (as imagens das TVs, por exemplo).

## 7. Resumo
Terminar com um resumo curto do que foi salvo e onde, com o que ficou pendente.

## 8. Depois de publicado
Se o usuário mandar a curva de retenção (2 a 3 dias depois): `python3 tools/retencao.py "out/<Título>.mp4" "0:100,3:78,…"` (ou um CSV) → `out/retencao.md` e
`stills/retencao.jpg`, com a queda no gancho e as quatro maiores quedas (plano e frase de cada uma). A causa de cada queda vira regra pela Parte 5 do padrão.
