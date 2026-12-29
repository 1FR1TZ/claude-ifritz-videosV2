#!/bin/bash
# Amostra antes de montar o resto (Trava 2,5 do padrão de qualidade).
#
# Cena piloto: o trecho mais difícil do vídeo (o golpe, a explosão, a transformação), renderizado com som e legenda,
# para o usuário aprovar antes de montar as outras cenas.
#   bash tools/piloto.sh <início_s> <fim_s>          tempos da NARRAÇÃO, em segundos (ex.: 26.5 34.5)
#   -> out/piloto.mp4
#
# Quadros de estilo: 3 quadros na qualidade final (abertura, clímax, final), como arte conceitual.
#   bash tools/piloto.sh estilo <q1,q2,q3>          números de quadro
#   -> stills/estilo.jpg
#
# A voz entra 0,1 s depois da imagem: o quadro de um instante t da narração é round((t + 0,1) × 30).
# Usa work/mix.wav se existir (já está no tempo da imagem); senão, a voz sozinha.
set -e
export CHROME="${CHROME:-$(ls -d /opt/pw-browsers/chromium-*/chrome-linux64/chrome 2>/dev/null | tail -1)}"
if [ "$1" = "estilo" ]; then
  [ -n "$2" ] || { echo "uso: piloto.sh estilo <q1,q2,q3>"; exit 1; }
  rm -rf stills/estilo && node render.mjs stills/estilo "$2" && python3 sheet.py stills/estilo stills/estilo.jpg
  echo "stills/estilo.jpg"; exit 0
fi
[ -n "$2" ] || { echo "uso: piloto.sh <início_s> <fim_s>  |  piloto.sh estilo <q1,q2,q3>"; exit 1; }
A=$(python3 -c "print(round(($1 + 0.1) * 30))"); B=$(python3 -c "print(round(($2 + 0.1) * 30))")
DUR=$(python3 -c "print(round(($B - $A + 1) / 30, 2))")
rm -rf stills/piloto && mkdir -p out && node render.mjs stills/piloto "$A-$B"
M=work/master.wav; [ -f $M ] || M=work/mix.wav   # o master tem o volume do vídeo final
if [ -f $M ]; then AUD=$M; SS=$(python3 -c "print($A / 30)")
else AUD=$(ls -t voice*.wav 2>/dev/null | grep -v pad | head -1); SS=$(python3 -c "print(max(0, $A / 30 - 0.1))"); fi
VF="format=yuv420p"
[ -f work/subs.ass ] && VF="setpts=PTS+$A/30/TB,ass=work/subs.ass:fontsdir=${FONTS:-fonts},setpts=PTS-STARTPTS,format=yuv420p"
ffmpeg -y -v error -framerate 30 -start_number "$A" -i stills/piloto/f%04d.jpg -ss "$SS" -t "$DUR" -i "$AUD" \
  -vf "$VF" -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 160k -shortest out/piloto.mp4
echo "out/piloto.mp4 (quadros $A a $B, $DUR s)"
