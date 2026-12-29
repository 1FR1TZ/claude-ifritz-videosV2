# Som: trilha, efeitos e mixagem

Tudo sintetizado em código (`audio.py`), sem banco de sons. O `audio.py` do kit é o do vídeo aprovado: as funções de som (fogo, sino, água, tremor, passos,
multidão) ficam, e os `put(...)` são refeitos para a história nova. Ele escreve `work/music.wav` e `work/sfx.wav` (48 kHz mono). A imagem é fechada antes:
mudou o tempo da imagem, refaz o som. Os valores (níveis, rampas, andamento) estão em `padrao-de-qualidade.md`, 1.7; os erros de som são a família I.

## Biblioteca `tools/sons.py`
```python
import sys; sys.path.insert(0, 'tools'); from sons import *
put(sfx, impacto3(1.0), fr(1192), 0.5)        # golpe que acerta: estalo + corpo + cauda
put(sfx, swell(1.2), fr(1192) - 1.2, 0.3)     # subida que termina no quadro do impacto
mus = tema('shonen', DUR)                     # ou tema('misterio' | 'comedia' | 'drama' | 'japones', DUR, stems=True)
```
- Golpes: `impacto3(forca, peso)`, `golpe_ar()`, `passo()`, `pouso()`.
- Um som para cada efeito do `fx.js`: `carga(d)`, `disparo(d)`, `explosao_som()`, `relampago_som()`, `poeira_som()`, `fogo_som(d)`, `fumaca_som(d)`, `aura_som(d)`,
  `brilho_som()`, `onda_som()`, `velocidade_som(d)`.
- Cada função devolve um array mono a 48 kHz com pico perto de 1: o volume fica no `put` e no `mix.py`.
- Amostra para ouvir tudo: `python3 tools/sons.py` → `out/sons_amostra.wav` e `out/sons_amostra.txt` (tempos).
- Som novo entra na biblioteca (com o nome do efeito) e na amostra, não solto no `audio.py`.
- **Mais de 70 sons de cena prontos** (fogo, água, luta, neve, portão, celular, relógio, papel, TV, trem, chuva, humor) em `tools/sons_cena.py`: `from sons_cena import *`. A lista está no `banco-de-pecas.md`, e o
  `cinco-minutos: audio.py` é o exemplo de uso: cada som entra pelo quadro da palavra (`q(frase, 'palavra')`).

## Trilha
- Uma música contínua, com andamento fixo de 96 a 104 BPM e camadas que entram e saem com sobreposição. Ao usar `tema`, passe `bpm` dentro dessa faixa.
- Na virada principal, a trilha troca de camada (no vídeo aprovado, entra a de mistério por baixo) ou cai para um drone grave, e volta com rampa longa.
- Cada micro-virada pode ganhar uma mudança pequena: uma camada que entra, um acento, um corte de meio compasso. Nunca silêncio.

## Efeitos
- Um efeito por ação, **cada repetição diferente**: `from tools.sfx_vary import vary` e `put(sfx, vary(som(), rng), t)`.
- Golpe que acerta: `impacto3` no quadro do contato; antes dele, `golpe_ar` no movimento ou `swell` terminando no quadro do impacto. Na carga e no disparo, `carga` e
  `disparo` seguem a energia da imagem.
- **Viagem de câmera:** um sopro macio por viagem (`ar(duração, grave, agudo)`), com o meio no pico dela e volume de 0,2 a 0,5: grande e grave no voo, curto e agudo no chicote. A lista de `corrida-area51: audio.py` serve de base.
- O quadro de cada som segue a **mesma curva da animação** e começa no próprio quadro da ação. Som de uma cena não vaza para a cena de antes do corte.
- Gritos e vozerio de multidão: `python3 tools/voz_guia.py coro "Apaga isso!|Para!" vozes/c_apaga.ogg` (várias vozes sintéticas misturadas); usar abafado e baixo, nunca
  por cima de palavra importante.
- Fade de pelo menos 20 ms em todo som.
- **Nada em pulsos graves:** rangido, zumbido ou rasgo com 35 a 170 pulsos por segundo soa como pum. `python3 tools/ouvido.py` depois de cada mixagem; `python3 tools/ouvido.py som.wav 0 1.2` diz com
  o que um som novo se parece.

## Narração
- Trecho regravado: `tools/emenda_voz.py` (regras no padrão, 1.2). Ele iguala o volume das frases novas com o das vizinhas e avisa se o tom ou a pausa destoam.
- Nunca cortada nem acelerada. Trecho que saiu mais alto: `tools/voice_ride.py voice.wav work/voice_ride.wav "t0-t1:-2"` (rampas de 0,3 s).
- O atraso de 0,1 s da voz e o preenchimento até o fim do vídeo são feitos pelo `mix.py`. Passe a gravação original (ou a saída do `voice_ride`), **nunca** uma cópia já
  atrasada à mão: o atraso dobraria.

## Mixagem
- `python3 captions.py` antes (o `mix.py` usa os blocos da legenda para dizer qual palavra ficou coberta).
- `python3 mix.py voice.wav work/music.wav work/sfx.wav` → níveis do vídeo aprovado, `work/mix.wav`, `work/master.wav` (já no volume final) e `work/mix.json`. Leia as linhas que
  ele imprime: níveis, trechos mais cobertos e o aviso, se a voz passar do vídeo. Palavra com folga perto de 0 dB: antes de abaixar o efeito, veja se ela não está marcada onde não há voz
  (`compasso.py`). O volume final é reposto até perto de −14,9 LUFS, no máximo 0,6 dB, para o limitador não achatar a voz.
- `finish.sh` só junta o `work/master.wav` com a imagem e a legenda. Se o MP4 sair abaixo de −14,7 LUFS, `GANHO=0.4 bash finish.sh …` completa, com o pico abaixo de −1 dBFS.
