#!/bin/bash
# Reabre um vídeo do v2 já finalizado, inteiro (cenas, cenários, voz, trilha, legenda), num projeto novo: para refazer um trecho, tirar uma
# capa nova ou começar outro vídeo a partir dele.
# uso: bash kit/abre_video.sh <vídeo> ~/shorts-v2/<pasta_nova> [pasta_dos_kits_kenney]        vídeos: a lista de kit/videos/
set -e
KIT="$(cd "$(dirname "$0")" && pwd)"; V="$KIT/videos/$1"; DST="$2"
[ -f "$V/projeto.json.xz" ] && [ -n "$DST" ] || { echo "uso: abre_video.sh <vídeo> <pasta_nova> [kits_kenney]   vídeos: $(cd "$KIT/videos" && ls -d */ | tr -d '/' | tr '\n' ' ')"; exit 1; }
bash "$KIT"/setup.sh "$DST" $3 | grep -v "^Ele já é\|^Vídeo novo"
rm -f "$DST"/work/*.json "$DST"/voice.wav
python3 "$KIT"/video.py abre "$1" "$DST"
cp "$DST"/roteiro.txt "$DST"/script.txt; ffmpeg -y -v error -i "$DST"/narracao.ogg -ac 1 -ar 24000 "$DST"/voice.wav
if [ -f "$DST/work/telas_tv.mjs" ]; then (cd "$DST" && node work/telas_tv.mjs >/dev/null 2>&1) || echo "rode no projeto: node work/telas_tv.mjs (imagens que passam na TV)"; fi   # cenas do próprio vídeo que viram imagem
echo "vídeo '$1' aberto em $DST"
echo "Som e legenda: python3 captions.py && python3 audio.py && python3 mix.py voice.wav work/music.wav work/sfx.wav"
