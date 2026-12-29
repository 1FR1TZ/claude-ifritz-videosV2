# 1. Comece aqui

Este guia é para quem nunca viu o projeto. São dois caminhos:

- **[Parte A: usar no Claude](#parte-a-usar-no-claude).** Você conversa, aprova cada etapa e recebe o vídeo. Não precisa programar.
- **[Parte B: rodar no seu computador](#parte-b-rodar-no-seu-computador-opcional).** Para quem quer mexer no motor. É opcional.

Antes, [baixe e assista ao vídeo aprovado](../modelo/o-velho-que-queimou-a-colheita.mp4?raw=true). Ele tem 68 segundos e mostra o boneco, a luz, a legenda e o som. A câmera e o corte de hoje são os dos vídeos mais novos: veja os [lugares de "Akira Slide"](../skill/animezorde-v2-studio/kit/videos/akira-slide/cenarios.jpg).

---

## Parte A: usar no Claude

### O que você precisa

- Uma conta no Claude, aberta no computador (site ou aplicativo).
- **Execução de código e criação de arquivos** ligada: Configurações > Capacidades (*Settings > Capabilities > Code execution and file creation*).
- Uma conta Google, para gerar a voz no Google AI Studio.

Um vídeo completo é um trabalho longo, com muitas etapas, e conta no limite de uso do seu plano.

### Montar tudo (uma vez só)

1. **Baixe tudo.** Na [página inicial do repositório](../../README.md), clique no botão verde **Code** > **Download ZIP** e descompacte. Você vai usar quatro arquivos da pasta `v2`:
   - [`animezorde-v2-studio.skill`](../animezorde-v2-studio.skill?raw=true)
   - [`PROMPT_MESTRE.md`](../PROMPT_MESTRE.md)
   - [`PADRAO_DE_VIDEO.md`](../PADRAO_DE_VIDEO.md)
   - [`SHORT_AI_BLUEPRINT.md`](../SHORT_AI_BLUEPRINT.md)
2. **Instale a skill.** Abra [claude.ai/plugins](https://claude.ai/plugins), clique em Adicionar (*Add*) > *Upload plugin* e escolha o arquivo `.skill`, sem descompactar. Se o seu menu mostrar *Customize*, o caminho é *Customize > Skills > Upload skill*.
3. **Crie um Project** e cole o conteúdo do `PROMPT_MESTRE.md` nas instruções dele, a partir da linha `# PROMPT MESTRE`.
4. **Adicione os outros dois `.md`** aos arquivos do Project.
5. **Teste.** Abra uma conversa dentro do Project e mande:

   ```text
   Qual é o padrão de vídeo deste projeto? Responda em 5 linhas.
   ```

   A resposta tem de falar em 70 a 90 segundos, boneco 2.5D modular, câmera que viaja e entrega em 7 itens. Se não falar, confira as instruções e os arquivos.

O canal é o @animezorde. Se o vídeo for para outro perfil, troque o nome e o contexto antes: veja [Usar em outro canal](4-usar-em-outro-canal.md).

### O que mandar em cada etapa

| Você manda | O que volta | O que você faz |
|---|---|---|
| `Me dê 10 ideias sobre <obra ou tema>` | 10 ideias numeradas, com gancho, final e momentos visuais | escolhe pelo número |
| `Faça a 3` | o roteiro em 7 itens ([exemplo](3-exemplo-de-entrega.md)) | lê em voz alta, confere os fatos e corrige |
| `Roteiro aprovado` | a folha com o elenco inteiro e uma amostra animada dos 10 primeiros segundos | acerta o gancho, aprova o elenco e grava a voz |
| a narração, em anexo | a prévia inteira, em vídeo, com som e legenda | aponta o que mudar |
| `finalizar` | o vídeo final conferido, duas capas, legenda do post e hashtags | assiste no celular e publica |

Quer ver mais do que os 10 segundos antes de gravar? Peça `faça a prévia com a voz-guia`. É uma voz sintética provisória, só para conferir. Ela nunca vai para o vídeo publicado.

### Gravar a voz no Google AI Studio

1. Abra <https://aistudio.google.com/generate-speech>.
2. Cole só a **fala limpa** do roteiro (item 4.1), sem marcações.
3. Escolha a voz **Puck** e, no campo de estilo, cole:

   ```text
   Narrador brasileiro empolgado, tom de conversa entre fãs de anime, ritmo médio e bem claro, sem pressa, pausas naturais no fim de cada frase, suspense na parte final
   ```

4. Gere, ouça até o fim e baixe o áudio. Nome falado errado se resolve escrevendo como se fala: "Sáske", "Toriiáma".
5. Anexe o áudio na conversa. **Se alguma palavra mudou, mande o texto final junto:** é ele que sincroniza a legenda e as cenas.

Não corte nem acelere a voz. No v2, a imagem segue a voz, e não o contrário. Se uma cena precisar de mais tempo, o Claude pode abrir uma pausa entre duas frases.

### Usar os modelos 3D

A skill sozinha traz os modelos usados nos vídeos já feitos. Os kits completos (natureza, cidade, bairro, ruas, castelo, vila medieval, móveis e comida) estão só neste repositório. Quando a história pedir outro cenário, mande:

```text
Use os kits 3D da pasta v2/assets/kenney do repositório https://github.com/1FR1TZ/claude-ifritz-videosV2
```

---

## Parte B: rodar no seu computador (opcional)

Testado em **Linux (Ubuntu)**, com Node 22, Python 3.13, ffmpeg 6.1 e Google Chrome. No **Windows**, use o [WSL](https://learn.microsoft.com/pt-br/windows/wsl/install) com Ubuntu. Direto no Windows ou no Mac, não foi testado.

### Instalar

```bash
sudo apt update && sudo apt install -y git ffmpeg python3-pip
pip install --break-system-packages \
  numpy scipy soundfile pillow opencv-python-headless
```

O Node precisa ser o 22 ou mais novo: [nodejs.org](https://nodejs.org/pt/download). No Ubuntu 22.04, tire o `--break-system-packages` do comando.

### Ver o vídeo modelo funcionando

```bash
git clone https://github.com/1FR1TZ/claude-ifritz-videosV2
cd claude-ifritz-videosV2
bash v2/skill/animezorde-v2-studio/kit/setup.sh ~/shorts-v2/modelo
cd ~/shorts-v2/modelo

# pule esta linha se o Linux já tem o Google Chrome
npx playwright install --with-deps chromium

# três quadros de teste, juntos numa folha
SCALE=0.5 node render.mjs stills/ver "30,700,1010"
python3 sheet.py stills/ver stills/ver.jpg
```

Abra `stills/ver.jpg` e compare com os [quadros do vídeo aprovado](../skill/animezorde-v2-studio/references/modelo-aprovado/quadros.jpg). O projeto usa os modelos 3D direto da pasta do repositório, então não apague nem mude o repositório de lugar.

### Montar o vídeo inteiro

Dentro da pasta do projeto, nesta ordem:

```bash
bash render_tudo.sh          # todos os quadros
python3 tools/dissolve.py    # fusão entre os planos
python3 audio.py             # trilha e efeitos
python3 captions.py          # legenda

# mixagem
python3 mix.py voice.wav work/music.wav work/sfx.wav

# junta tudo em out/modelo.mp4
bash finish.sh "O velho que queimou a colheita" modelo
```

O `render_tudo.sh` leva de 20 a 26 minutos num computador de 2 núcleos, sem placa de vídeo. Para um teste rápido, com a metade do tamanho, use `SCALE=0.5 bash render_tudo.sh`: no nosso teste, levou 7 minutos. Se ele parar no meio, rode de novo, que ele continua de onde estava. Para recomeçar, acrescente `--limpo` no fim.

### Abrir um vídeo de anime já pronto

Os dez vídeos finalizados estão guardados inteiros na skill. Para abrir o mais novo, na pasta do repositório:

```bash
bash v2/skill/animezorde-v2-studio/kit/abre_video.sh akira-slide ~/shorts-v2/akira
cd ~/shorts-v2/akira

# três quadros de teste
NOHUD=1 SCALE=0.5 node render.mjs stills/ver "28,1260,1700"
python3 sheet.py stills/ver stills/ver.jpg
```

Para montar o vídeo inteiro:

```bash
NOHUD=1 bash render_tudo.sh
python3 captions.py
python3 audio.py
python3 mix.py voice.wav work/music.wav work/sfx.wav
GANHO=0.8 bash finish.sh "Akira Slide" akira
```

Aqui não entra o `dissolve.py`: o corte é limpo. Os outros vídeos e o que há em cada um estão na [lista](../skill/animezorde-v2-studio/kit/videos/LEIA-ME.md).

### Fazer um vídeo novo

O melhor ponto de partida é o vídeo mais novo, aberto como acima. Para uma história nova, trocam-se o roteiro, as cenas, o cenário, os desenhos e o som. O passo a passo está no [`SKILL.md`](../skill/animezorde-v2-studio/SKILL.md), e o motor, em [`motor.md`](../skill/animezorde-v2-studio/references/motor.md).

---

**Próximo:** [2. Como nasce um vídeo](2-como-nasce-um-video.md)
