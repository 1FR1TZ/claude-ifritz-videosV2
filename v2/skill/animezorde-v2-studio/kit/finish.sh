#!/bin/bash
# Acabamento: frames/ + work/master.wav (mix.py) + work/subs.ass (captions.py) -> out/<arquivo>.mp4
# uso: bash finish.sh "<Título>" "<nome do arquivo, sem .mp4>"      GANHO=0.8 na frente soma 0,8 dB, se o volume sair abaixo de −14,7 LUFS
set -e
mkdir -p out; TITLE="$1"; OUT="out/${2:-video}.mp4"; N=$(grep -oE "export const N *= *[0-9]+" web/story.js | grep -oE "[0-9]+$"); F=$(ls frames/f*.jpg | wc -l)
[ "$F" -eq "$N" ] || { echo "faltam quadros: $F de $N"; exit 1; }
grep -q "CORTE_LIMPO = true" web/story.js || [ -d frames/_orig ] || echo "aviso: os quadros ainda não passaram pelo tools/dissolve.py (fusão de 8 quadros nas trocas de plano)"
[ -f work/master.wav ] || { echo "sem work/master.wav: rode python3 mix.py voice.wav work/music.wav work/sfx.wav"; exit 1; }
for f in work/music.wav work/sfx.wav voice.wav; do [ "$f" -nt work/master.wav ] && echo "aviso: $f mudou depois da mixagem (rode o mix.py de novo)"; done
ffmpeg -y -v error -framerate 30 -i frames/f%04d.jpg -i work/master.wav -vf "ass=work/subs.ass:fontsdir=${FONTS:-fonts},format=yuv420p" \
  ${GANHO:+-af volume=${GANHO}dB} -c:v libx264 -preset medium -crf 22 -maxrate 7500k -bufsize 15M -c:a aac -b:a 160k -ac 2 -shortest -movflags +faststart -metadata title="$TITLE" "$OUT"
ffprobe -v error -show_entries format=duration,size -of default=nk=1:nw=1 "$OUT" | paste -sd' '
ffmpeg -hide_banner -i "$OUT" -vf "freezedetect=n=0.001:d=0.4,blackdetect=d=0.1" -af ebur128=peak=true -f null - 2>&1 | grep -E "freeze_(start|duration)|black_start|^\s+I:|Peak:" | tail -12
ffmpeg -y -v error -i "$OUT" -vf "fps=1/3,scale=216:384,tile=8x4" -frames:v 1 out/qa_sheet.jpg
echo "$OUT"
