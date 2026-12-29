# 5. Dúvidas e glossário

- [Dúvidas comuns](#dúvidas-comuns)
- [Problemas no Claude](#problemas-no-claude)
- [Problemas no computador](#problemas-no-computador)
- [Glossário](#glossário)

## Dúvidas comuns

**Preciso saber programar?**
Para usar no Claude, não. Você conversa e aprova. Programar só ajuda se quiser mexer no motor por conta própria.

**Posso usar um personagem famoso de anime?**
Pode falar dele. Na tela, aparece um boneco original, com roupa e cenário do mesmo tipo. Desenhar o personagem, a roupa-assinatura ou o símbolo é cópia, e o canal é monetizado.

**Posso mudar o boneco ou o cenário?**
O estilo é travado, porque foi aprovado assim. Elenco, roupa, cor, objeto e lugar mudam em toda história.

**A voz-guia pode ir para o TikTok?**
Não. É uma voz sintética provisória, só para conferir a prévia. O vídeo publicado leva a narração do Google AI Studio.

**Por que a fala não pode ser acelerada?**
Porque ela já foi escrita para caber. Se ficou longa, corte palavras no roteiro e grave de novo.

**Quanto tempo leva?**
Só o render leva de 20 a 26 minutos, com 2 núcleos e sem placa de vídeo. O resto depende da história e do tempo das aprovações.

**O vídeo modelo tem 68 segundos e usa fusão entre os planos. Está errado?**
Não. A regra dos 70 segundos, o corte limpo e a câmera que viaja vieram depois. Ele é modelo de imagem, legenda e som. Para câmera e ritmo, olhe os vídeos mais novos.

**Posso abrir e estudar os vídeos já finalizados?**
Pode. Os dez estão inteiros na skill, com cenas, trilha e narração. Publicar com essas peças em outro lugar precisa ser combinado com o dono do canal.

**Isso garante monetização?**
Não. O programa de recompensas do TikTok pede vídeo original com mais de um minuto, mas isso é só o mínimo. Confira as regras vigentes, inclusive a de rótulo para conteúdo feito com IA, antes de publicar.

**Um documento contradiz o outro. Qual vale?**
O mais recente. Se a data não ajuda, a ordem é: o que o dono do canal disser, o Prompt Mestre, o Padrão de vídeo, o dossiê e a skill.

## Problemas no Claude

| O que acontece | O que fazer |
|---|---|
| A skill não aparece ou não é usada | Veja se ela está ligada em [claude.ai/plugins](https://claude.ai/plugins) e se a execução de código está ligada nas configurações. Depois, chame pelo nome: digite `/` e escolha `animezorde-v2-studio` |
| O envio da skill falha | Mande o arquivo `.skill` do jeito que baixou, sem descompactar |
| Ele sai do padrão | Confira se a conversa está dentro do Project e se as instruções foram coladas inteiras |
| Outra skill de vídeo entra no meio | Desative a outra. Duas skills parecidas disputam o mesmo pedido |
| O boneco mudou de cara | Peça para comparar com `references/modelo-aprovado/elenco.jpg` antes de continuar |
| A legenda está fora do tempo depois de trocar a voz | Peça para refazer os tempos com a narração nova e o texto final |
| A roupa ou a pose não existe | É peça nova: ele cria, mostra na folha de personagens e guarda no banco |

## Problemas no computador

| Mensagem | O que significa | O que fazer |
|---|---|---|
| `kits Kenney completos não encontrados` | A skill está fora do repositório e só trouxe os modelos dos vídeos já feitos | Passe a pasta dos kits no fim do comando: `bash kit/setup.sh ~/shorts-v2/<nome> <repositório>/v2/assets/kenney` |
| `já tem um projeto` | Já existe um vídeo nessa pasta | Use outro nome |
| `instale o Playwright` | Falta o navegador que desenha os quadros | Na pasta do projeto: `npm i playwright` e `npx playwright install --with-deps chromium` |
| `instale: pip install …` | Faltam bibliotecas do Python | Rode o comando que aparece. No WSL e em servidores, troque `opencv-python` por `opencv-python-headless` |
| `expressão desconhecida` ou `personagem desconhecido` | O nome não existe no elenco | Veja os nomes válidos no [banco de peças](../skill/animezorde-v2-studio/references/banco-de-pecas.md) |
| `sem web/cruza.js` | A checagem de peças atravessadas ainda não sabe o que medir neste vídeo | Peça ao Claude para escrever o `web/cruza.js` junto com as cenas |
| `404 (Not Found)` ou `GPU stall` durante o render | Avisos do navegador, sem efeito no vídeo | Nada. Se terminou com `DONE`, deu certo |
| `INCOMPLETO: … quadros` | O render parou no meio | Rode `bash render_tudo.sh` de novo: ele continua |
| `frames/ já passou pelo dissolve.py` | Os quadros já receberam as fusões | Para refazer tudo: `bash render_tudo.sh --limpo` |
| `faltam quadros` | O filme não tem todos os quadros | Termine o render antes do `finish.sh` |
| `sem work/master.wav` | Falta a mixagem | Rode o `mix.py` antes do `finish.sh` |
| `é do modelo antigo (v1)` | O projeto é do motor anterior | Comece de outro vídeo do v2 ou do `setup.sh` |
| Plantas, pedras e outros modelos somem do cenário, sem mensagem | O repositório foi movido ou apagado, e o projeto perdeu os modelos 3D | Baixe de novo e refaça o link, na pasta do projeto: `ln -sfn <repositório>/v2/assets/kenney web/assets` |

## Glossário

### Imagem
- **2.5D:** personagem desenhado em duas dimensões, com luz e sombra de volume, dentro de um mundo em três dimensões.
- **Modular:** o boneco é montado em peças (cabeça, tronco, braços, roupa), que trocam sem redesenhar tudo.
- **Rig:** o esqueleto do boneco, a estrutura que mantém as peças no lugar.
- **Cel-shading:** sombra em dois tons, como em desenho animado.
- **Rim light (fio de luz):** a linha clara na borda do personagem, do lado do sol.
- **Sombra de contato:** a mancha escura onde o pé toca o chão. Sem ela, o boneco parece flutuar.
- **Z-order (ordem das camadas):** o que fica na frente e o que fica atrás.
- **Clipping:** quando uma peça atravessa outra. É erro.
- **Asset ou prop:** qualquer peça pronta, como uma casa, uma tocha ou um barco.

### Ritmo
- **Plano:** um trecho contínuo de câmera. O vídeo modelo tem 39.
- **Câmera que viaja:** a câmera atravessa o cenário 3D, de um enquadramento a outro, sem cortar.
- **Pose-chave:** a posição que conta a história. Ela fica parada de 0,6 a 1,2 s.
- **Idle:** o movimento mínimo de quem está parado, como respirar e piscar.
- **Ease-in e ease-out:** começar e terminar o movimento devagar.
- **Corte limpo (ou seco):** a troca instantânea. No v2, serve para mudar de lugar ou para a piada.
- **Fusão:** um plano se mistura ao outro. Só o vídeo modelo usa.
- **Micro-virada:** a mudança que renova a atenção a cada 8 a 12 s.

### Roteiro
- **Gancho:** os 2 primeiros segundos, que decidem se a pessoa fica.
- **Payoff:** a recompensa que o gancho prometeu.
- **Ponte:** a palavra ou ideia que liga um parágrafo ao seguinte.
- **Laço (loop):** quando o fim emenda no começo.
- **CTA:** o convite para comentar, salvar ou ver a parte 2.
- **Cânone:** o que vale oficialmente na história da obra.
- **Retenção:** quanto do vídeo as pessoas assistem.

### Som
- **OFF:** a voz do narrador, que não aparece na tela.
- **TTS:** texto que vira fala por computador.
- **SFX:** efeito sonoro.
- **dB:** medida de volume. Cada 6 dB a menos deixam o som com metade da amplitude.
- **LUFS:** o volume médio percebido. O v2 fecha perto de −14,5.
- **Mixagem:** o ajuste do volume de voz, trilha e efeitos.

### Produção
- **Skill:** um pacote de instruções e ferramentas que o Claude usa para um trabalho específico.
- **Project:** um espaço no Claude com instruções, arquivos e conversas do mesmo assunto.
- **Kit:** o motor e as ferramentas que vêm dentro da skill.
- **Trava:** um ponto em que o trabalho para e espera aprovação.
- **Folha de personagens:** a imagem com o elenco de frente, de lado, de costas e com expressões.
- **Prévia:** as imagens do vídeo antes do render.
- **Quadro:** cada imagem do vídeo. São 30 por segundo.
- **Render:** o computador desenhando todos os quadros. É a parte demorada.

---

**Anterior:** [4. Usar em outro canal](4-usar-em-outro-canal.md) · **Início:** [README](../../README.md)
